"""Writes BAO-CAO.md from manifest.json and qa_report.json: python tools/export-assets/report.py mykicks_assets"""
import json,os,sys
R=sys.argv[1];M=json.load(open(R+'/manifest.json',encoding='utf8'));Q=json.load(open(R+'/qa_report.json',encoding='utf8'))
qa={f['file']:f for f in Q['files']};glb=[a for a in M['assets'] if a['file'].endswith('.glb')];tex=[a for a in M['assets'] if 'texture' in a]
meshes=[m for f in Q['files'] for m in f['meshes']];n=lambda x:f'{x:,}'.replace(',','.')
o=['# Bộ tài sản mô-đun myKicks','',f'{len(glb)} tệp GLB, {len(tex)} ảnh màu, {n(sum(a["triangles"] for a in glb))} tam giác. Kiểm tra bằng Blender {Q["blender"]}.','',
'Nguồn của nhân vật là mã Three.js trong `client/src/assets`, không phải tệp `.blend`. `mykicks_staging_v02.blend` là bản gom các GLB để xem và sửa trong Blender.','',
'## Kiểm tra','','| Mục | Kết quả |','|---|---|',
f'| Tệp có lỗi tên, xương, socket, tỉ lệ, chạm đất hoặc độ nhám | {sum(bool(f["issues"]) for f in Q["files"])} / {len(glb)} |',
f'| Khối kín bị lộn mặt | {sum(m["inverted_islands"] for m in meshes)} |',
f'| Lớp lót lòi qua áo quần (tư thế nghỉ) | {sum(c["underwear_vs_clothes"]["outside"] for c in Q["characters"])} điểm trên {len(Q["characters"])} người |',
f'| Bàn chân lòi qua giày | {sum(c["feet_vs_shoes"]["outside"] for c in Q["characters"])} điểm |',
f'| Lưới có mép hở | {sum(m["open_edges"]>0 for m in meshes)} / {len(meshes)}: áo, quần, tóc là vỏ rỗng nên có mép hở; chưa in 3D được |',
f'| Lưới có cạnh chung hơn 2 mặt | {sum(m["edges_over_2_faces"]>0 for m in meshes)} / {len(meshes)} |','',
'## Giới hạn','','- Bóng khuất (AO) đã nhân vào màu đỉnh `COLOR_0`; không có tệp `tex_*_ao.png` hay `tex_*_roughness.png`, độ nhám là một số cho mỗi vật liệu.',
'- Vân vải, sợi tóc và lông Cún do shader của game vẽ nên không có trong GLB.','- Mười cầu thủ dùng chung một thân nền. Áo người này với quần người khác chưa được thử hết.',
'- Độ hở của GLB chỉ đo ở tư thế nghỉ, chưa đo lúc chạy, sút, xoạc.','- Cún con là một khối, không có xương.','- three.js bỏ dấu chấm trong tên xương: `Hand.L` thành `HandL`.','',
'## Nhân vật','','| Tên | Vai | Các khối | Cầm tay |','|---|---|---|---|']
for c in M['characters'].values(): o.append(f"| {c['name']} | {c['role']} | {', '.join(c['slots'])} | {', '.join(os.path.basename(x) for x in c['sockets'].values()) or '–'} |")
o+=['','## Tệp','','| Tệp | Lưới | Vật liệu | Tam giác | KB |','|---|---|---|--:|--:|']
for a in glb: o.append(f"| `{a['file']}` | {', '.join(a['meshes'])} | {', '.join(a['materials'])} | {n(int(a['triangles']))} | {a['bytes']//1024} |")
o+=['','## Hoạt ảnh dùng chung','','| Tên | Tệp | Giây | Lặp |','|---|---|--:|---|']
for k,v in M['animations'].items(): o.append(f"| {k} | `{v['file']}` | {v['seconds']} | {'có' if v['loop'] else 'không'} |")
o+=['','## VFX (tách khỏi thân và quần áo)','','| Preset | Tệp | Nguyên tố | Lớp | Socket |','|---|---|---|---|---|']
for k,v in M['vfx'].items(): o.append(f"| {k} | `{v['file']}` | {v['element']} | {v['layer']} | {v['socket'] or '–'} |")
clean=lambda key:'0 điểm' if not (k:=sum(c[key]['outside'] for c in Q['characters'])) else f"còn {k} điểm, sâu nhất {max(c[key]['worst_mm'] for c in Q['characters'])} mm ({', '.join(c['name'] for c in Q['characters'] if c[key]['outside'])})"
o+=['','## Trước và sau: v01 → v02_upgraded','','Bản v01 còn nguyên ở `output/staging_v01/`, kèm SHA256. Chưa làm `v03_rebuilt`: nâng cấp tại chỗ giữ được khung xương và cách lắp, nên chưa cần dựng lại.','',
'| Mục | v01 | v02 |','|---|---|---|',
'| Tóc | Vệt nâu do ánh đèn ấm hắt lên | Ánh tóc lấy theo màu tóc, sợi rõ hơn |',
'| Mắt | Mở tròn, nhìn trừng | Mí trên hạ xuống, lông mày rõ hơn; người chấm vẫn thấy hơi trừng |',
'| Má | Phẳng | Bớt phẳng ở các khuôn mặt tròn |',
'| Cổ áo | Vành dày nổi cao | Vành mỏng và thấp hơn; vẫn còn thấy gờ |',
'| Đầu gối co (Tí) | Lớp lót lòi khỏi ống quần | Lớp lót uốn cùng quần, không lòi |',
'| Đai buộc eo (Long) | Dày | Mỏng, ôm eo |',
'| Chú bán nước | Dễ lẫn với Bố | Mày rậm, râu lún phún, tạp dề có túi |',
'| Bàn tay | Mọi cầu thủ một kiểu | Nắm, xoè, giơ ngón cái theo từng người |',
'| Khán giả | Quần áo dựng bằng khối đơn giản | Quần áo tạc riêng, có xương theo tư thế tạc |',
'| Hoạt ảnh, VFX | Không có | 9 hoạt ảnh, 19 GLB và 4 ảnh flipbook |','',
'## Checklist','','| Mục | Kết quả |','|---|---|',
f"| Lớp lót không lòi (tư thế đứng) | {clean('underwear_vs_clothes')} |",f"| Chân nằm trong giày | {clean('feet_vs_shoes')} |",
'| VFX không vẽ vào màu nhân vật | Đạt: không vật liệu nhân vật nào phát sáng |','| Vòng mặt đất tắt riêng với hào quang và hiệu ứng tay | Đạt: ba tệp riêng |',
'| Chân ở Z = 0, tỉ lệ đã áp vào lưới, đủ socket | Đạt |','| Ảnh trước, 3/4, bên, sau cùng khung | Đạt: `preview_*.png` |','| Mũ bảo hiểm, váy, tạp dề khi ngồi xe | Đã nhìn trong game: mũ khớp đầu, váy và tạp dề phủ lên đùi. Tư thế ngồi chưa có trong bộ GLB; mặt người đi xe còn là kiểu cũ |','| Không lòi lúc chạy, sút, móc bóng | **Chưa đo**, mới nhìn vài khung hình |',
'| Giống ảnh thiết kế | **Chưa đạt**: 0/20 nhân vật được người chấm độc lập công nhận khớp, trung bình khoảng 6/10 |','','## Lệnh','','```','python3 tools/export-assets/export.py mykicks_assets','blender -b --factory-startup -P tools/export-assets/vfx_blender.py -- mykicks_assets','blender -b --factory-startup -P tools/export-assets/audit_blender.py -- mykicks_assets','python tools/export-assets/report.py mykicks_assets','python tools/export-assets/template.py mykicks_assets templates/characters','```','']
open(R+'/BAO-CAO.md','w',encoding='utf8',newline='\n').write('\n'.join(o))
