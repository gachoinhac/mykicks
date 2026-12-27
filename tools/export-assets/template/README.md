# Template nhân vật myKicks

Bản sao độc lập của bộ nhân vật trong game. Ba lớp tách rời, thay lớp này không phải sửa lớp kia.

| Lớp | Thư mục | Gồm |
|---|---|---|
| Character Base | `character-base/` | Thân có lớp mặc trong, đầu, mắt, tóc, ảnh mặt, nguồn điêu khắc trong `source/` |
| Trang phục | `outfits/` | Áo, quần, tất, giày, phụ kiện, ảnh áo đấu, nguồn dựng quần áo trong `source/` |
| VFX/Shader | `vfx-shader/` | `surfaces.ts` (da, tóc, vải, lông, nhựa trong), `ground-shadow.ts` (bóng dưới chân), `dash-ghosts.ts` (bóng mờ khi dash), `effects.ts` và `effects/` (hào quang, khiên, vòng mặt đất, hiệu ứng tay) |
| Hoạt ảnh | `animations/` | 9 động tác dùng chung: đứng, chạy, chạy nhanh, sút, ném, móc bóng, 3 kiểu ăn mừng |

`manifest.json` ghi mỗi nhân vật dùng file nào, tư thế đứng và màu da. `character.ts` ghép ba lớp lại.

```ts
const manifest=await (await fetch('/characters/manifest.json')).json()
const na=await Character.load('/characters/',manifest.characters.na)
scene.add(na.root)

await na.wear('top',manifest.characters.vy.outfit.top)   // thay áo
na.takeOff('acc_glasses')                                  // bỏ phụ kiện
await na.play(manifest.animations.run)                     // chạy; gọi na.update(dt) mỗi khung hình

const ring=(await Effect.load('/characters/',manifest.vfx.ground_ring_ice)).attach(na.root)
const aura=(await Effect.load('/characters/',manifest.vfx.aura_ice)).attach(na.root)
aura.remove()                                              // tắt hào quang, vòng mặt đất vẫn còn
```

- Đơn vị mét, hướng lên là +Y, mặt nhìn về +Z, chân ở y = 0.
- 22 xương cùng tên ở mọi file, nên trang phục chạy theo xương của thân đang mặc. Áo quần cầu thủ đổi được cho nhau; đồ khán giả may theo dáng riêng từng người.
- VFX nằm ở file riêng, không có thân hay quần áo và không vẽ vào ảnh màu của nhân vật. Vòng mặt đất, hiệu ứng thân và hiệu ứng tay bật tắt riêng. Mỗi lúc nên dùng một nguyên tố.
- Khán giả được tạc sẵn trong tư thế đứng của mình; đặt mọi xương về 0 thì tay buông thẳng như cầu thủ.
- Nhân vật mới: thêm file đầu và tóc vào `character-base/`, thêm một mục vào `manifest.json`.
- Mở GLB ở phần mềm khác vẫn thấy đủ khối và màu, nhưng không có sợi tóc, vân vải và lông, vì phần đó do `surfaces.ts` vẽ.
- File nguồn `.py` chạy trong Blender ở `tools/heads/` của myKicks, vì chúng ghi kết quả vào game.
