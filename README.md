# myKicks

**[Chơi ngay trên trình duyệt](https://gachoinhac.github.io/mykicks/)** (bản chơi với máy, chưa có online)

Bóng đá arcade 3D cho trình duyệt và thiết bị cảm ứng. Hai đội có thủ môn, AI theo đội hình, bóng nảy ở biên và trở lại giữa sân sau khi ghi bàn.

## Chạy dự án

```sh
pnpm install
pnpm dev
```

Mở [sảnh myKicks](http://127.0.0.1:5197). Chọn **Đá với máy**, hoặc **Chơi cùng bạn** rồi **Tạo phòng** và nhập mã sáu ký tự từ một thiết bị khác. Khi thử qua mạng LAN, hai máy mở cùng địa chỉ IP của máy chạy Vite trên cổng 5197. Vite chuyển tiếp WebSocket qua cổng 8797.

```sh
pnpm check
pnpm test
pnpm build
```

Khi triển khai, phục vụ `client/dist` qua HTTPS và chuyển tiếp `/ws` đến `server/dist/index.js`. Với ứng dụng Capacitor hoặc backend ở domain riêng, đặt `VITE_WS_URL=wss://your-host/ws` trước lúc build. Để đưa lên nơi chỉ phục vụ tệp tĩnh như GitHub Pages, chạy `pnpm build:pages`. Bản này nằm trong `client/dist-pages`, ẩn phần tạo và vào phòng online, các chế độ chơi khác giữ nguyên.

PWA và các API yêu cầu ngữ cảnh an toàn hoạt động trên HTTPS hoặc localhost.

## Tranh sân

Trong `client/src/assets/venues/art/`, `sidelines-v1.png` là bản gốc 1254 × 1254. Game tải `sidelines-v1.webp` qua khóa `venueMurals` trong `assetManifest.ts`. Ba dải từ trên xuống ứng với Công viên, Sân phố và Bờ biển. Khi đổi bố cục ảnh, chỉnh các mốc trong `venues/murals.ts`. Có thể dùng lại `paintMural(canvas, venue)` cho một canvas khác, ưu tiên tỉ lệ 3:1.

## Cảnh và nhân vật 3D

Bối cảnh là buổi chiều tan học: nắng vàng thấp, cỏ xanh đậm, bạn cùng lớp ngồi xem với balo và xe đạp. Mọi mô hình được dựng bằng mã Three.js, không cần tải tệp GLB.

- `assets/characters/roster.ts` là danh sách mười học sinh: tên, màu da, kiểu tóc, chiều cao, kiểu áo, nét mặt, dáng đứng và phụ kiện. Thêm hoặc sửa nhân vật tại đây.
- `game/sculpt.ts` có `loft`, `tube` và `Sculpt` để gộp nhiều khối thành một mesh có màu theo đỉnh.
- `assets/characters/character.ts` dựng cầu thủ và trọng tài trên bộ xương 14 khớp, mười kiểu tóc. Mặt vẽ đơn giản, thân thiện trong `faces.ts`, áo trong `jersey.ts`. `game/rig.ts` điều khiển chuyển động. Gọi `rig.dispose()` khi bỏ một nhân vật.
- `game/nature.ts` vẽ mặt sân, cỏ, cây, hoa và bầu trời. Cỏ lấy màu từ chính tấm vẽ sân nên vạch vôi chạy liền trên ngọn cỏ.
- `assets/characters/folk.ts` dựng mười kiểu khán giả, với các dáng đứng, ngồi ghế, ngồi đất, đạp xe và lái xe máy. `game/crowd.ts` vẽ khán giả bằng instancing. Cầu thủ và khán giả dùng chung chất liệu mờ `matte()` (độ nhám 0,8, không kim loại, không viền mực) và bóng tiếp đất `contactShadow()` trong `game/vfx.ts`.
- `assets/venues/props.ts` có mười phụ kiện (xe đẩy, ghế, thùng đá, giỏ dã ngoại...). `vehicles.ts` có xe van, xe địa hình, bán tải, xe máy và xe đạp có người lái. `landscape.ts` có cây, đá, đài phun nước, cổng, nhà phố, đường và vách đá.
- `game/scenery.ts` bố trí ba sân Công viên, Sân phố và Bờ sông từ các mô hình trên.
- `game/ghosts.ts` vẽ bóng mờ theo màu đội phía sau cầu thủ, chỉ khi đang dash.
- `game/life.ts` lo xe cộ, xe đạp, người đi bộ, chim và lá rơi. Người đi bộ dừng lại xem khi trận đấu hấp dẫn. Xe nhường người qua vạch ở Sân phố. Chỉnh số lượng và làn đường trong `layoutFor`.
- `game/matchAssets.ts` có bóng, khung thành, lưới và sơ đồ đội hình 3D. Chọn cách hiện sơ đồ trong **Cài đặt, Hình ảnh**.
- `ui/icons.ts` là bộ biểu tượng SVG dùng chung cho thanh công cụ, dải phím và phát lại. Hình trên nút cảm ứng và cần di chuyển nằm trong `input/touchArt.ts`.
- `ui/ui.css` là toàn bộ giao diện giấy thủ công. Màu, chữ và kích thước chung nằm trong `:root` của tệp này. Vàng chỉ dùng cho nút chính và mục đang chọn, xanh chỉ cho đội Xanh, cam chỉ cho đội Cam.
- `ui/markup.ts` là HTML của mọi màn, `ui/labels.ts` là tên gọi dùng chung, `ui/i18n.ts` là bảng dịch sáu ngôn ngữ. `tests/interface.test.ts` báo lỗi khi có chữ chưa dịch hoặc dòng dịch thừa.
- Chữ dùng Be Vietnam Pro, nằm trong `ui/fonts/` theo giấy phép OFL, nên game không tải phông từ mạng.

Thiết bị cảm ứng và máy có từ 4 luồng CPU trở xuống dùng ít cỏ và bóng đổ nhẹ hơn. Nếu tốc độ khung hình thấp, game tự giảm cỏ rồi giảm độ phân giải.

## Âm thanh

`game/sounds.ts` tự tổng hợp mọi hiệu ứng và bài nhạc nền, không dùng tệp ngoài. `soundWorker.ts` tạo âm ở luồng nền, `audio.ts` phối theo sân, thời tiết, ngày đêm và diễn biến trận. Tắt riêng nhạc nền trong **Cài đặt, Âm thanh**.

Nghe thử ngoài game bằng `pnpm sounds`, tệp WAV nằm trong `output/am-thanh/`. Để dùng bài nhạc khác, ví dụ bài làm bằng Suno, chép tệp MP3 vào `client/public/` rồi khai báo khóa `music` trong `assetManifest.ts`. Các khóa `shot`, `pass`, `goal` thay từng hiệu ứng theo cùng cách.

## Chơi

Mỗi trận có 5 phút thi đấu. Đồng hồ dừng khi ăn mừng. Với máy, nút tạm dừng, phím Esc, P hoặc nút Start dừng hẳn trận, chọn **Đá tiếp** thì đếm 3, 2, 1 rồi bóng lăn. Hết trận, chọn **Đá tiếp**, xem lại các bàn hoặc **Về sảnh**. Với gamepad, A là đá tiếp, B là về sảnh. Phòng online tự tái đấu sau 6 giây và đổi lượt giao bóng. Chủ phòng chọn sân Công viên, Sân phố hoặc Bờ biển cho cả phòng.

P1 có mũi tên và vòng vàng. P2 trên cùng máy có ký hiệu hồng. Số áo, tên và thể lực của bạn hiện ở góc dưới bên trái.

Cần ảo và các nút Sút, Chuyền, Chọc khe, Lốp, Tăng tốc hiện khi chạm màn hình và ẩn khi bấm phím. Bật **Luôn hiện nút cảm ứng** trong Cài đặt nếu muốn giữ chúng. Góc nhìn mặc định **Êm mắt** đứng yên và chỉ lia nhẹ khi bóng ra gần mép hình. Nút máy quay hoặc phím C đổi sang Toàn sân, Bám bóng, Cận bóng. Trên điện thoại cầm dọc, trận đấu tự xoay ngang; nút xoay trên thanh công cụ bật tắt việc này (`platform/shell.ts`). Góc mỗi nút có ký hiệu phím theo bàn phím hoặc gamepad đang dùng. Trận offline tự chuyển điều khiển sang đồng đội nhận bóng, trừ thủ môn.

Chọn ngày hoặc đêm, nắng, mưa hoặc tuyết ở sảnh hay trong **Cài đặt, Hình ảnh**. Mọi lựa chọn được nhớ cho lần sau.

Ở 5v5, 7v7 và 11v11, trọng tài áp dụng ném biên, phạt góc, phát bóng và việt vị. Game tự đưa bóng vào cuộc sau thông báo để trận đấu tiếp tục nhanh. Việt vị được xét khi đồng đội chuyền và thổi khi cầu thủ đó tham gia chạm bóng. Sân nhỏ giữ cơ chế bóng nảy ở biên.

- Di chuyển bằng WASD hoặc các phím mũi tên. Mở **Cài đặt, Điều khiển** để chọn hai người trên cùng bàn phím, tay cầm hoặc cảm ứng, và đổi phím. Phím đã đổi được nhớ.
- Chuyền bằng nút Chuyền, đưa bóng vào khoảng trống bằng Chọc khe, lốp bằng Lốp. Giữ Tăng tốc trong lúc nhấn Lốp để tự tâng, rồi nhấn Sút khi bóng đang lên trong tầm chân. Giữ Tăng tốc để chạy nhanh. Muốn tranh bóng thì bấm Tăng tốc khi đã sát và quay mặt về phía quả bóng. Tranh hụt thì chạy chậm một nhịp và mất thể lực. Khi sút hoặc móc bóng, giữ hướng lên hoặc xuống để chọn góc. Thủ môn ôm bóng ở gần người và đẩy bóng ra khi chỉ với tới bằng đầu ngón tay. Tăng tốc tốn thể lực: đầy bình chạy được 3 giây, hồi đầy trong 5 giây, và khi cạn phải hồi 30% mới tăng tốc lại được. Chỉnh ở đầu hàm `movePlayer` trong `shared/physics.ts`.
- Chạm vào mã phòng trên HUD để sao chép.

Mức Dễ, Vừa, Khó chỉ đổi đối thủ, đồng đội luôn đá ở một mức riêng. Các con số nằm trong bảng `levels` của `server/src/botAI.ts`. Luật sút, thủ môn và tranh bóng nằm trong `shared/physics.ts`. `tests/gameplay.test.ts` đá thử nhiều trận để giữ ba mức đúng thứ tự.

## Phát lại bàn thắng

Sau mỗi bàn, đoạn phát lại tự chạy. Trận offline chờ đến khi xem xong. Trận online dùng đoạn ngắn hơn và đóng khi bóng lăn trở lại. Bật **Luôn bỏ qua** để không hiện phát lại nữa. Trong phòng online, bỏ qua là một phiếu: khi mọi người đang kết nối đều đồng ý, máy chủ cho cả phòng đá tiếp cùng lúc. Nút xem lại trên thanh công cụ mở kho tám pha gần nhất, gồm cả các cú móc bóng không thành bàn. Kho mất khi tải lại trang.

| Thao tác | Phím |
| --- | --- |
| Dừng hoặc phát | Space |
| Lùi hoặc tiến từng chút | ← → |
| Xem lại từ đầu | R |
| Đổi tốc độ: tự động, 1×, 0.5×, 0.25× | V |
| Đổi góc máy, hoặc chọn thẳng | C, hoặc 1 đến 5 |
| Xoay và thu phóng góc tự do | Kéo trên sân, lăn chuột hoặc chụm hai ngón |
| Bỏ qua | Esc hoặc Enter |
