"""Checks the exported GLB files in Blender and writes qa_report.json plus a staging .blend. Changes no GLB.
blender -b --factory-startup -P tools/export-assets/audit_blender.py -- mykicks_assets"""
import bpy,bmesh,json,os,re,sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree
ROOT=os.path.abspath(sys.argv[sys.argv.index('--')+1]);M=json.load(open(os.path.join(ROOT,'manifest.json'),encoding='utf8'))
FILE=re.compile(r'^(body_(kid|adult)_base_underwear(_[a-z_]+)?_v\d\d|body_dog_[a-z_]+_v\d\d|head_(player|npc)_[a-z_]+_v\d\d|hair_[a-z_]+|top_[a-z0-9_]+|btm_[a-z_]+|sock_[a-z_]+|shoe_[a-z_]+|gear_gk_[a-z_]+|acc_[a-z_]+|prop_[a-z_]+_\d\d|vfx_[a-z_]+|anim_[a-z_]+_v\d\d)\.glb$')
ROUGH={'mat_skin':(.65,.75),'mat_cloth':(.80,.92),'mat_hair':(.45,.55),'mat_glass':(0,.15)}
bpy.ops.wm.read_factory_settings(use_empty=True)
report={'blender':bpy.app.version_string,'files':[],'characters':[]};world={}
for asset in [a for a in M['assets'] if a['file'].endswith('.glb')]:
    path=asset['file'];before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT,path))
    new=[o for o in bpy.data.objects if o not in before];col=bpy.data.collections.new(os.path.basename(path)[:-4]);bpy.context.scene.collection.children.link(col)
    for o in new:
        for c in list(o.users_collection): c.objects.unlink(o)
        col.objects.link(o)
    bpy.context.view_layer.update();issues=[];row={'file':path,'meshes':[],'issues':issues}
    if not FILE.match(os.path.basename(path)): issues.append('file name breaks the convention')
    rigs=[o for o in new if o.type=='ARMATURE'];parts=[o for o in new if o.type=='MESH' and any(o.name.startswith(n) for n in asset['meshes'])]
    if asset.get('skinned'):
        bones={b.name for r in rigs for b in r.data.bones};missing=[b for b in M['bones'] if b not in bones]
        if missing: issues.append('missing bones: '+', '.join(missing))
        gone=[s for s in M['sockets'] if not any(o.name.split('.')[0]==s for o in new) and s not in bones]
        if gone: issues.append('missing sockets: '+', '.join(gone))
    slots=[s.material for o in parts for s in o.material_slots if s.material]
    if asset.get('vfx'):
        if rigs or any(re.search('body|head|hair|jersey|shorts|shoe|sock',o.name) for o in parts): issues.append('an effect holds part of a character')
    elif asset.get('animation'):
        if parts or not bpy.data.actions: issues.append('an animation needs a skeleton, a clip and no mesh')
    else:
        # Nothing that glows or fades may sit in a character or a prop.
        for m in slots:
            b=next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
            if b is None or (b.inputs['Emission Strength'].default_value>0 and max(b.inputs['Emission Color'].default_value[:3])>0): issues.append(m.name+': glows, so an effect may be baked in')
    if '01_base_bodies' in path and 'dog' not in path and not any(o.name.startswith('mesh_body_underwear') for o in parts): issues.append('no underwear mesh')
    for o in parts:
        if not asset.get('vfx') and any(abs(s-1)>1e-4 for s in o.matrix_world.to_scale()): issues.append(o.name+': scale not applied')
        mesh=o.data;bm=bmesh.new();bm.from_mesh(mesh);bm.transform(o.matrix_world);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
        bmesh.ops.dissolve_degenerate(bm,edges=bm.edges,dist=1e-6);bm.faces.ensure_lookup_table()
        open_edges=sum(len(e.link_faces)==1 for e in bm.edges);many=sum(len(e.link_faces)>2 for e in bm.edges)
        # A closed island with a negative volume is inside out.
        # The inner wall of thick cloth is such an island too, but it lies within a larger one that is the right way round.
        seen=set();islands=0;inside=0;closed=[]
        for f in bm.faces:
            if f.index in seen: continue
            islands+=1;stack=[f];seen.add(f.index);faces=[]
            while stack:
                a=stack.pop();faces.append(a)
                for e in a.edges:
                    for b in e.link_faces:
                        if b.index not in seen: seen.add(b.index);stack.append(b)
            if all(len(e.link_faces)==2 for a in faces for e in a.edges) and len(faces)>8:
                volume=sum(a.verts[0].co.dot(a.verts[k].co.cross(a.verts[k+1].co)) for a in faces for k in range(1,len(a.verts)-1));p=[v.co for a in faces for v in a.verts]
                closed.append((volume,[min(q[i] for q in p) for i in range(3)],[max(q[i] for q in p) for i in range(3)]))
        cavities=sum(any(w>-v and all(c[i]<=a[i]+1e-4 and d[i]>=b[i]-1e-4 for i in range(3)) for w,c,d in closed) for v,a,b in closed if v<-1e-9);inside=sum(v<-1e-9 for v,_,_ in closed)-cavities
        low=min(v.co.z for v in bm.verts);tris=sum(len(f.verts)-2 for f in bm.faces)
        row['meshes'].append({'name':o.name,'triangles':tris,'islands':islands,'open_edges':open_edges,'edges_over_2_faces':many,'inverted_islands':inside,'inner_walls':cavities,'lowest':round(low,4),'materials':[s.material.name for s in o.material_slots]})
        if inside: issues.append(f'{o.name}: {inside} closed parts inside out')
        world[(path,o.name.split('.')[0])]=([v.co.copy() for v in bm.verts],[v.normal.copy() for v in bm.verts],BVHTree.FromBMesh(bm));bm.free()
        for s in o.material_slots:
            name=re.sub(r'\.\d+$','',s.material.name);
            if asset.get('vfx'): continue
            bsdf=next((n for n in s.material.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
            if not name.startswith('mat_'): issues.append('material name: '+name)
            for key,(a,b) in ROUGH.items():
                if name.startswith(key) and bsdf and not a-.001<=bsdf.inputs['Roughness'].default_value<=b+.001: issues.append(f"{name}: roughness {bsdf.inputs['Roughness'].default_value:.2f}")
    if path.startswith('06_props') or '/shoe_' in path or 'body_dog' in path:
        low=min(x['lowest'] for x in row['meshes'])
        if abs(low)>.012: issues.append(f'lowest point {low*100:.1f} cm from the ground')
    report['files'].append(row)
# Clearance in the rest pose: how much of the underwear and hidden skin pokes out through the clothes.
def poke(body,clothes,covered=None):
    points,normals,_=body;out=0;all_=0;worst=0;spots=set()
    for p,n in zip(points,normals):
        hits=[t.ray_cast(p+n*.0002,n,.12) for t in clothes];back=[t.ray_cast(p-n*.0002,-n,.012) for t in clothes]
        over=any(h[0] is not None for h in hits)
        under=[h for h in back if h[0] is not None and h[1].dot(n)>.3]
        if over: all_+=1
        # Under a hem the normal points down past the cloth; what counts is whether a viewer in front of it sees it.
        elif under and (n.xy.length>1e-3 and any(t.ray_cast(p+n*.0002,Vector((n.x,n.y,0)).normalized(),.3)[0] is not None for t in clothes)): all_+=1
        elif under: all_+=1;out+=1;spots.add(tuple(round(q,2) for q in p));worst=max(worst,max(h[3] for h in under))
    return {'checked':all_,'outside':out,'worst_mm':round(worst*1000,1),'spots':sorted(spots)[:40]}
for key,c in M['characters'].items():
    s=c['slots']
    if 'dog' in s['body']: continue
    find=lambda slot:[t for (f,_),(_,_,t) in world.items() if f==s.get(slot)]
    clothes=find('top')+find('bottom');under=world[(s['body'],'mesh_body_underwear')]
    skin=world[(s['body'],'mesh_body_skin')];pick=[i for i,p in enumerate(skin[0]) if p.z<.07];feet=([skin[0][i] for i in pick],[skin[1][i] for i in pick],None)
    report['characters'].append({'name':c['name'],'underwear_vs_clothes':poke(under,clothes),'feet_vs_shoes':poke(feet,find('shoe'))})
json.dump(report,open(os.path.join(ROOT,'qa_report.json'),'w',encoding='utf8'),ensure_ascii=False,indent=1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT,'mykicks_staging_v02.blend'),compress=True)
print('AUDIT files',len(report['files']),'with issues',sum(bool(f['issues']) for f in report['files']))
