"""Clones the finished character set into templates/characters in three layers that can be replaced one at a time.
python tools/export-assets/template.py [assets folder] [target folder]. The target must not exist yet."""
import json,os,re,shutil,sys
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(os.path.dirname(HERE))
SRC=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else os.path.join(ROOT,'mykicks_assets'))
OUT=os.path.abspath(sys.argv[2] if len(sys.argv)>2 else os.path.join(ROOT,'templates','characters'))
if os.path.exists(OUT): sys.exit(OUT+' already exists; move it away first')
read=lambda *p:open(os.path.join(*p),encoding='utf8').read()
def write(text,*p):
    path=os.path.join(OUT,*p);os.makedirs(os.path.dirname(path),exist_ok=True);open(path,'w',encoding='utf8',newline='\n').write(text)
def copy(source,*p):
    path=os.path.join(OUT,*p);os.makedirs(os.path.dirname(path),exist_ok=True);shutil.copy2(source,path)

HOME={'01_base_bodies':'character-base/bodies','02_heads_hair':'character-base/heads-hair','03_wardrobe':'outfits/clothes','04_footwear':'outfits/footwear','05_gear_accessories':'outfits/accessories'}
def home(file):
    folder,name=file.split('/')
    if folder=='08_vfx': return 'vfx-shader/effects/'+name
    if folder=='animations': return 'animations/'+name
    if folder=='07_textures_shared': return ('character-base/textures/' if name.startswith('tex_face') else 'outfits/textures/')+name
    return HOME[folder]+'/'+name if folder in HOME else None

old=json.loads(read(SRC,'manifest.json'));people={}
for asset in old['assets']:
    target=home(asset['file'])
    if target: copy(os.path.join(SRC,asset['file']),*target.split('/'))
for key,one in old['characters'].items():
    base={s:home(f) for s,f in one['slots'].items() if s in('body','head','hair')};outfit={s:home(f) for s,f in one['slots'].items() if s not in base}
    people[key]={**{k:v for k,v in one.items() if k not in('slots','sockets')},'base':base,'outfit':outfit,'sockets':{s:home(f) for s,f in one['sockets'].items()}}
write(json.dumps({**{k:old[k] for k in('units','up','forward','ground','bones','sockets','boneNote','vfxNote')},'characters':people,'animations':{k:{**v,'file':home(v['file'])} for k,v in old['animations'].items()},'vfx':{k:{**v,'file':home(v['file'])} for k,v in old['vfx'].items()}},ensure_ascii=False,indent=1),'manifest.json')

# Sculpting sources, so a face or a garment can be changed and not only re-used.
for name,layer in {'sculpt.py':'character-base','people.py':'character-base','players.py':'character-base','grandpa.py':'character-base','puppy.py':'character-base','solids.py':'character-base','limbs.py':'character-base','run.sh':'character-base','bodies.py':'outfits','wardrobe.py':'outfits','dress.sh':'outfits'}.items():
    copy(os.path.join(ROOT,'tools','heads',name),layer,'source',name)

code=read(ROOT,'client/src/game/vfx.ts');cut=lambda a,b:code[code.index(a):code.index(b)]
matte=cut('/**\n * Matte miniature look','let knit:').replace('attribute float grain;','attribute float _grain;\n        #define grain _grain').replace("<common>\\nattribute float _grain;\n        #define grain _grain'","<common>\\nattribute float _grain;\\n#define grain _grain\\n'")
write("import * as T from 'three'\n\n"+matte+cut('let knit:','/**\n * Blends with the ground')+'''const looks=new Map<string,T.MeshStandardMaterial>()
/** The game's surface for a material out of a GLB file. Geometry carries its surface kind in `_GRAIN`. */
export function surface(from:T.Material) {
  const {color,map}=from as T.MeshStandardMaterial,key=color.getHex()+'|'+(map?.uuid??'')
  let look=looks.get(key)
  if (!look) {
    looks.set(key,look=matte({color,map,vertexColors:true}))
    look.name=from.name
  }
  return look
}
let depth:T.MeshDepthMaterial|undefined
export const thinShadow=()=>depth??=softShadow()
''','vfx-shader','surfaces.ts')
ground=cut('/**\n * Blends with the ground','export function outlined')
write("import * as T from 'three'\n\n"+ground.rstrip()+'\n','vfx-shader','ground-shadow.ts')
ghosts=read(ROOT,'client/src/game/ghosts.ts');shaders=ghosts[ghosts.index('const vertexShader'):ghosts.index('interface Ghost')]
write(read(HERE,'template','dash-ghosts.ts').replace('//SHADERS\n',shaders),'vfx-shader','dash-ghosts.ts')
write(read(HERE,'template','effects.ts'),'vfx-shader','effects.ts')
for name in ('vfx_blender.py',): copy(os.path.join(HERE,name),'vfx-shader','source',name)
write(read(HERE,'template','character.ts'),'character.ts');write(read(HERE,'template','README.md'),'README.md')
files=[os.path.join(d,f) for d,_,fs in os.walk(OUT) for f in fs];missing=[f for p in people.values() for f in [*p['base'].values(),*p['outfit'].values(),*p['sockets'].values()] if not os.path.exists(os.path.join(OUT,f))]
print(len(people),'characters,',len(files),'files,',round(sum(map(os.path.getsize,files))/1e6,1),'MB, missing',missing)
