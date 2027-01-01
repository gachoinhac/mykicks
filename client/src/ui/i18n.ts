export const languages = {vi:'Tiếng Việt',en:'English',th:'ไทย','zh-CN':'简体中文',ko:'한국어',es:'Español'} as const
export type Language = keyof typeof languages
const locales=Object.keys(languages) as Language[]
const dictionary=new Map(`
Ngôn ngữ|Language|ภาษา|语言|언어|Idioma
Vào sân!|Kick off!|ลงสนาม!|开球！|킥오프!|¡A la cancha!
Rủ bạn cùng lớp. Đá đến khi đèn đường sáng.|Bring your classmates. Play until the lamps come on.|ชวนเพื่อนร่วมชั้น เล่นจนไฟถนนติด|叫上同学，踢到路灯亮起。|반 친구들과 가로등이 켜질 때까지.|Llama a tu clase. Jugad hasta que se enciendan las farolas.
Di chuyển|Move|เคลื่อนที่|移动|이동|Mover
Đội hình|Team size|ขนาดทีม|队伍人数|팀 인원|Tamaño de equipo
Sân bóng 3D|3D pitch|สนามฟุตบอล 3 มิติ|3D 球场|3D 축구장|Campo 3D
Công viên|Park|สวนสาธารณะ|公园|공원|Parque
Sân phố|Street court|สนามข้างถนน|街头球场|길거리 경기장|Cancha callejera
Bờ biển|Waterfront|ริมทะเล|海滨|해안|Paseo marítimo
Đá với máy|Play vs bots|เล่นกับบอต|对战电脑|봇과 경기|Contra bots
Về sảnh|Lobby|ล็อบบี้|返回大厅|로비로|Al inicio
Đá tiếp|Play on|เล่นต่อ|继续踢|계속하기|Seguir
Tạo phòng|Create room|สร้างห้อง|创建房间|방 만들기|Crear sala
Mã phòng|Room code|รหัสห้อง|房间代码|방 코드|Código de sala
Đóng|Close|ปิด|关闭|닫기|Cerrar
Điều khiển|Controls|การควบคุม|操作|조작|Controles
Pha trước|Previous clip|คลิปก่อนหน้า|上一段|이전 장면|Jugada anterior
Pha sau|Next clip|คลิปถัดไป|下一段|다음 장면|Jugada siguiente
Xem lại từ đầu|Restart replay|เล่นใหม่|从头播放|처음부터|Repetir desde el inicio
Lùi một khung hình|Back one frame|ถอยหนึ่งเฟรม|后退一帧|한 프레임 뒤로|Retroceder un fotograma
Tiến một khung hình|Forward one frame|เดินหน้าหนึ่งเฟรม|前进一帧|한 프레임 앞으로|Avanzar un fotograma
Phát hoặc dừng|Play or pause|เล่นหรือหยุด|播放或暂停|재생/일시정지|Reproducir o pausar
Tốc độ phát|Playback speed|ความเร็ว|播放速度|재생 속도|Velocidad
Góc máy|Camera angle|มุมกล้อง|机位|카메라 앵글|Ángulo de cámara
Xem lại các bàn thắng|Watch the goals|ดูประตูย้อนหลัง|回看进球|골 다시 보기|Ver los goles
Sơ đồ đội hình 3D|3D formation board|แผนผังทีม 3 มิติ|3D 阵型图|3D 포메이션 보드|Pizarra táctica 3D
Lúc giao bóng|At kick-off|ตอนเริ่มเล่น|开球时|킥오프 때|En el saque
Êm mắt|Steady|นิ่ง|平稳|안정|Estable
Toàn sân|Whole pitch|ทั้งสนาม|全场|경기장 전체|Campo entero
Bám bóng|Chase|ตามบอล|追球|공 따라가기|Persecución
Đổi góc nhìn|Change view|เปลี่ยนมุมมอง|切换视角|시점 변경|Cambiar vista
Xoay ngang|Turn sideways|หมุนแนวนอน|横屏|가로로 돌리기|Girar en horizontal
Nhạc nền|Background music|เพลงประกอบ|背景音乐|배경 음악|Música de fondo
Luôn hiện|Always|แสดงตลอด|始终显示|항상 표시|Siempre
Tắt|Off|ปิด|关闭|끄기|Desactivada
Cận bóng|Ball close-up|ตามบอลระยะใกล้|足球特写|공 근접|Cerca del balón
Thời tiết|Weather|สภาพอากาศ|天气|날씨|Clima
Bỏ qua|Skip|ข้าม|跳过|건너뛰기|Saltar
Ánh sáng|Lighting|แสง|光照|조명|Iluminación
Ngày|Day|กลางวัน|白天|낮|Día
Đêm|Night|กลางคืน|夜晚|밤|Noche
Toàn màn hình|Fullscreen|เต็มหน้าจอ|全屏|전체 화면|Pantalla completa
Mưa|Rain|ฝน|雨|비|Lluvia
Tuyết|Snow|หิมะ|雪|눈|Nieve
Trái|Left|ซ้าย|左侧|왼쪽|Izquierda
Phải|Right|ขวา|右侧|오른쪽|Derecha
Kích thước nút|Button size|ขนาดปุ่ม|按钮大小|버튼 크기|Tamaño de botones
Âm thanh|Sound|เสียง|声音|소리|Sonido
Tắt âm thanh|Mute sound|ปิดเสียง|静音|음소거|Silenciar
Bật âm thanh|Unmute sound|เปิดเสียง|取消静音|음소거 해제|Activar sonido
Sảnh trận đấu|Match lobby|ล็อบบี้การแข่งขัน|比赛大厅|경기 로비|Sala de partido
Nhấn phím…|Press a key…|กดปุ่ม…|按下按键…|키를 누르세요…|Pulsa una tecla…
Đang dựng sân…|Setting up the pitch…|กำลังเตรียมสนาม…|正在布置球场…|경기장 준비 중…|Preparando la cancha…
Đang kết nối…|Connecting…|กำลังเชื่อมต่อ…|正在连接…|연결 중…|Conectando…
Đang kết nối lại…|Reconnecting…|กำลังเชื่อมต่อใหม่…|正在重新连接…|다시 연결 중…|Reconectando…
Phòng {code}|Room {code}|ห้อง {code}|房间 {code}|방 {code}|Sala {code}
Mã phòng {code}|Room code {code}|รหัสห้อง {code}|房间代码 {code}|방 코드 {code}|Código de sala {code}
Mã phòng cần đủ 6 ký tự.|The room code needs 6 characters.|รหัสห้องต้องมี 6 ตัวอักษร|房间代码须为 6 位。|방 코드는 6자리여야 합니다.|El código debe tener 6 caracteres.
Không thể kết nối. Có thể chơi với máy.|Could not connect. You can play against bots.|เชื่อมต่อไม่ได้ คุณยังเล่นกับบอตได้|无法连接。你可以与电脑对战。|연결할 수 없습니다. 봇과 플레이할 수 있습니다.|No se pudo conectar. Puedes jugar contra bots.
Ném biên|Throw-in|ทุ่มบอล|界外球|스로인|Saque de banda
Phạt góc|Corner kick|เตะมุม|角球|코너킥|Saque de esquina
Phát bóng|Goal kick|เตะจากประตู|球门球|골킥|Saque de meta
Việt vị|Offside|ล้ำหน้า|越位|오프사이드|Fuera de juego
Cập nhật game|Game update|อัปเดตเกม|游戏更新|게임 업데이트|Actualización del juego
Cập nhật|Update|อัปเดต|更新|업데이트|Actualizar
Bản mới đã sẵn sàng.|An update is ready.|อัปเดตพร้อมแล้ว|更新已就绪。|업데이트가 준비되었습니다.|Hay una actualización disponible.
Cần WebGL để hiển thị sân 3D. Thử bật tăng tốc đồ họa trong trình duyệt.|The 3D pitch needs WebGL. Enable graphics acceleration in your browser.|สนาม 3 มิติต้องใช้ WebGL ลองเปิดการเร่งกราฟิกในเบราว์เซอร์|3D 球场需要 WebGL。请尝试开启浏览器图形加速。|3D 경기장에는 WebGL이 필요합니다. 브라우저에서 그래픽 가속을 켜 보세요.|La cancha 3D requiere WebGL. Activa la aceleración gráfica en el navegador.
Không kết nối được máy chủ.|Unable to connect to the server.|เชื่อมต่อเซิร์ฟเวอร์ไม่ได้|无法连接服务器。|서버에 연결할 수 없습니다.|No se pudo conectar al servidor.
Địa chỉ máy chủ không hợp lệ.|Invalid server address.|ที่อยู่เซิร์ฟเวอร์ไม่ถูกต้อง|服务器地址无效。|서버 주소가 올바르지 않습니다.|La dirección del servidor no es válida.
Phản hồi máy chủ không hợp lệ.|Invalid server response.|การตอบกลับของเซิร์ฟเวอร์ไม่ถูกต้อง|服务器响应无效。|서버 응답이 올바르지 않습니다.|La respuesta del servidor no es válida.
Phòng đã được mở ở một phiên khác.|This room is open in another session.|ห้องนี้เปิดอยู่ในเซสชันอื่น|此房间已在其他会话中打开。|다른 세션에서 이 방을 열었습니다.|La sala está abierta en otra sesión.
Đã quá thời gian kết nối lại.|Reconnection timed out.|หมดเวลาเชื่อมต่อใหม่|重新连接超时。|재연결 시간이 초과되었습니다.|Se agotó el tiempo para reconectar.
Phiên bản máy chủ không tương thích.|Incompatible server version.|เวอร์ชันเซิร์ฟเวอร์ไม่รองรับ|服务器版本不兼容。|호환되지 않는 서버 버전입니다.|La versión del servidor no es compatible.
Không tìm thấy phòng.|Room not found.|ไม่พบห้อง|房间不存在。|방을 찾을 수 없습니다.|No se encontró la sala.
Phòng đã đầy.|Room is full.|ห้องเต็ม|房间已满。|방이 가득 찼습니다.|La sala está llena.
Máy chủ đã đạt giới hạn số phòng.|Room limit reached.|จำนวนห้องถึงขีดจำกัดแล้ว|已达到房间数量上限。|방 개수 한도에 도달했습니다.|Se alcanzó el límite de salas.
Kết nối này đã ở trong một phòng.|This connection is already in a room.|การเชื่อมต่อนี้อยู่ในห้องแล้ว|此连接已加入房间。|이 연결은 이미 방에 참가 중입니다.|Esta conexión ya está en una sala.
Thông điệp hoặc phiên bản giao thức không hợp lệ.|Invalid message or protocol version.|ข้อความหรือเวอร์ชันโปรโตคอลไม่ถูกต้อง|消息或协议版本无效。|메시지 또는 프로토콜 버전이 올바르지 않습니다.|El mensaje o la versión del protocolo no es válido.
Đối thủ|Opponents|คู่แข่ง|对手|상대|Rivales
Sân|Pitch|สนาม|球场|경기장|Cancha
Trời|Sky|ท้องฟ้า|天空|하늘|Cielo
Ra sân|Play|ลงสนาม|上场|경기|Jugar
Luyện tập|Training|ฝึกซ้อม|训练|훈련|Entrenar
Câu lạc bộ|Club|สโมสร|俱乐部|클럽|Club
Các màn chính|Main screens|หน้าหลัก|主要界面|주요 화면|Pantallas principales
Dễ|Easy|ง่าย|简单|쉬움|Fácil
Vừa|Medium|ปานกลาง|普通|보통|Media
Khó|Hard|ยาก|困难|어려움|Difícil
Nắng|Sunny|แดดออก|晴|맑음|Sol
Chơi cùng bạn|Play with friends|เล่นกับเพื่อน|和朋友玩|친구와 하기|Jugar con amigos
Tạo phòng rồi gửi mã cho bạn. Phòng dùng đội hình và sân bạn đang chọn.|Create a room and send the code to your friends. It uses the team size and pitch you have chosen.|สร้างห้องแล้วส่งรหัสให้เพื่อน ห้องจะใช้ขนาดทีมและสนามที่คุณเลือกไว้|创建房间并把代码发给朋友。房间使用你当前选择的人数和球场。|방을 만들고 친구에게 코드를 보내세요. 지금 고른 인원과 경기장을 사용합니다.|Crea una sala y envía el código. Usará el tamaño de equipo y la cancha que has elegido.
Có mã phòng rồi?|Already have a code?|มีรหัสห้องแล้ว?|已有房间代码？|방 코드가 있나요?|¿Ya tienes un código?
Vào phòng|Join|เข้าห้อง|加入|참가|Entrar
Cài đặt|Settings|ตั้งค่า|设置|설정|Ajustes
Tạm dừng|Paused|หยุดชั่วคราว|暂停|일시정지|Pausa
Đá lại từ đầu|Start over|เริ่มใหม่|重新开始|처음부터 다시|Empezar de nuevo
Rời trận|Leave match|ออกจากการแข่ง|离开比赛|경기 나가기|Salir del partido
{home} {score} {away}, còn {time}|{home} {score} {away}, {time} left|{home} {score} {away} เหลือ {time}|{home} {score} {away}，剩余 {time}|{home} {score} {away}, 남은 시간 {time}|{home} {score} {away}, quedan {time}
Trận online vẫn đang chạy.|The online match keeps going.|การแข่งออนไลน์ยังดำเนินต่อ|在线比赛仍在进行。|온라인 경기는 계속 진행됩니다.|El partido en línea sigue en marcha.
Chép mã|Copy code|คัดลอกรหัส|复制代码|코드 복사|Copiar código
Chép mã {code}|Copy code {code}|คัดลอกรหัส {code}|复制代码 {code}|코드 {code} 복사|Copiar código {code}
Đã chép mã phòng.|Room code copied.|คัดลอกรหัสห้องแล้ว|房间代码已复制。|방 코드를 복사했습니다.|Código copiado.
Hình ảnh|Picture|ภาพ|画面|화면|Imagen
Chơi bằng|Play with|เล่นด้วย|操作方式|조작 방식|Jugar con
Bàn phím|Keyboard|คีย์บอร์ด|键盘|키보드|Teclado
Hai người|Two players|สองคน|双人|2인|Dos jugadores
Tay cầm|Gamepad|จอยเกม|手柄|게임패드|Mando
Cảm ứng|Touch|สัมผัส|触屏|터치|Táctil
Sút|Shoot|ยิง|射门|슛|Tiro
Chuyền|Pass|ส่ง|传球|패스|Pase
Chọc khe|Through|แทงทะลุ|直塞|스루|Al hueco
Lốp|Chip|ชิพ|挑球|칩|Globo
Tăng tốc|Dash|เร่ง|冲刺|질주|Sprint
Móc bóng|Bicycle kick|ตีลังกายิง|倒钩|오버헤드 킥|Chilena
Bóng bổng ở gần thì móc bóng|Near a ball in the air: bicycle kick|บอลลอยอยู่ใกล้: ตีลังกายิง|球在身边腾空时：倒钩|공이 가까이 떠 있으면 오버헤드 킥|Con el balón en el aire y cerca: chilena
Chuyền cho bạn phía trước mặt|To the teammate you are facing|ส่งให้เพื่อนที่อยู่ตรงหน้า|传给面前的队友|바라보는 동료에게|Al compañero que tienes delante
Đưa bóng vào khoảng trống|Into the open space|ส่งเข้าพื้นที่ว่าง|传向空当|빈 공간으로|Al espacio libre
Giữ Tăng tốc rồi bấm: tự tâng bóng|While holding Dash: pop the ball up|กดเร่งค้างไว้แล้วกด: ยกบอลให้ตัวเอง|按住冲刺再按：把球挑起|질주를 누른 채 누르면 공을 띄움|Con Sprint pulsado: eleva el balón
Giữ để chạy nhanh. Bấm khi sát đối thủ để tranh bóng|Hold to run fast. Press near a rival to win the ball|กดค้างเพื่อวิ่งเร็ว กดตอนใกล้คู่แข่งเพื่อแย่งบอล|按住快跑。靠近对手时按下抢球|누르면 질주. 상대 가까이에서 눌러 공 뺏기|Mantén para correr. Pulsa junto al rival para robar
Mở khóa {name}! Xem trong Câu lạc bộ.|{name} unlocked! See it in the Club.|ปลดล็อก {name} แล้ว! ดูได้ที่สโมสร|已解锁{name}！到俱乐部查看。|{name} 잠금 해제! 클럽에서 확인하세요.|¡{name} desbloqueado! Míralo en el Club.
WASD hoặc phím mũi tên|WASD or the arrow keys|WASD หรือปุ่มลูกศร|WASD 或方向键|WASD 또는 방향키|WASD o las flechas
Xanh dùng WASD, Cam dùng phím mũi tên|Teal uses WASD, Orange uses the arrow keys|เขียวใช้ WASD ส้มใช้ปุ่มลูกศร|青队用 WASD，橙队用方向键|청록은 WASD, 주황은 방향키|Verde usa WASD, Naranja usa las flechas
Cần trái hoặc phím chữ thập|Left stick or D-pad|สติ๊กซ้ายหรือปุ่มทิศทาง|左摇杆或十字键|왼쪽 스틱 또는 방향 패드|Palanca izquierda o cruceta
Kéo cần tròn trên màn hình|Drag the round stick on the screen|ลากจอยวงกลมบนหน้าจอ|拖动屏幕上的圆形摇杆|화면의 둥근 스틱을 끌기|Arrastra la palanca de la pantalla
Cần trái|Left stick|สติ๊กซ้าย|左摇杆|왼쪽 스틱|Palanca izq.
Cần điều khiển|Joystick|จอยควบคุม|摇杆|조이스틱|Joystick
Đổi phím {action}, đang là {key}|Change the key for {action}, now {key}|เปลี่ยนปุ่ม {action} ตอนนี้คือ {key}|更改{action}按键，当前为 {key}|{action} 키 변경, 현재 {key}|Cambiar la tecla de {action}, ahora {key}
Bấm vào một phím để đổi.|Press a key button to change it.|กดที่ปุ่มเพื่อเปลี่ยน|点击按键即可更改。|키를 눌러 바꿀 수 있습니다.|Pulsa una tecla de la lista para cambiarla.
Phím này đang dùng để di chuyển. Chọn phím khác.|That key moves the player. Choose another one.|ปุ่มนี้ใช้เคลื่อนที่อยู่ เลือกปุ่มอื่น|该键用于移动，请选择其他按键。|이동에 쓰는 키입니다. 다른 키를 고르세요.|Esa tecla mueve al jugador. Elige otra.
Đã về phím mặc định.|Keys are back to standard.|คืนค่าปุ่มเริ่มต้นแล้ว|已恢复默认按键。|기본 키로 되돌렸습니다.|Teclas restablecidas.
Về mặc định|Reset keys|คืนค่าเริ่มต้น|恢复默认|기본값으로|Restablecer
Vị trí cần điều khiển|Joystick side|ตำแหน่งจอยควบคุม|摇杆位置|조이스틱 위치|Lado del joystick
Luôn hiện nút cảm ứng|Always show touch buttons|แสดงปุ่มสัมผัสตลอด|始终显示触控按钮|터치 버튼 항상 표시|Mostrar siempre los botones táctiles
Giữ phím chơi cho game, không để trình duyệt dùng|Keep game keys for the game, not the browser|ใช้ปุ่มเกมกับเกมเท่านั้น ไม่ให้เบราว์เซอร์ใช้|游戏按键只用于游戏，不触发浏览器|게임 키를 브라우저가 쓰지 않게 하기|Reservar las teclas para el juego, no para el navegador
Góc nhìn|View|มุมมอง|视角|시점|Vista
Luôn bỏ qua đoạn xem lại|Always skip replays|ข้ามรีเพลย์เสมอ|始终跳过回放|리플레이 항상 건너뛰기|Saltar siempre las repeticiones
Luôn bỏ qua|Always skip|ข้ามเสมอ|始终跳过|항상 건너뛰기|Saltar siempre
Tỉ số trận đấu|Match score|คะแนนการแข่งขัน|比赛比分|경기 점수|Marcador del partido
Thời gian còn lại|Time left|เวลาที่เหลือ|剩余时间|남은 시간|Tiempo restante
Hiệp {half}|Half {half}|ครึ่ง {half}|半场 {half}|하프 {half}|Parte {half}
Hết hiệp 1|Half-time|จบครึ่งแรก|上半场结束|전반 종료|Fin de la primera parte
Xanh|Teal|เขียว|青队|청록|Verde
Cam|Orange|ส้ม|橙队|주황|Naranja
{name} (bạn)|{name} (you)|{name} (คุณ)|{name}（你）|{name} (나)|{name} (tú)
{team} ghi bàn!|{team} scores!|{team} ทำประตู!|{team}进球！|{team} 득점!|¡Gol de {team}!
{what}, bóng của {team}|{what}, {team} ball|{what} บอลของ{team}|{what}，{team}球权|{what}, {team} 공|{what} para {team}
Hết giờ!|Full time!|หมดเวลา!|比赛结束！|경기 종료!|¡Final!
Hết giờ|Full time|หมดเวลา|时间到|시간 종료|Tiempo cumplido
Đủ 5 bàn!|First to five!|ครบ 5 ประตู!|率先进五球！|5골 달성!|¡Cinco goles!
Đủ 5 bàn|First to five goals|ครบ 5 ประตู|率先进五球|5골 먼저 달성|Primero en llegar a cinco
Hòa!|Draw!|เสมอ!|平局！|무승부!|¡Empate!
{team} thắng!|{team} wins!|{team} ชนะ!|{team}获胜！|{team} 승리!|¡Gana {team}!
Bàn thắng|Goals|ประตู|进球|골|Goles
Chưa có bàn nào.|No goals this time.|ยังไม่มีประตู|没有进球。|골이 없습니다.|Sin goles esta vez.
Bóng đổi hướng|Deflected|บอลเปลี่ยนทาง|折射|굴절|Rebote
Trận|Match|แข่ง|比赛|경기|Partido
thắng|win|ชนะ|胜利|승리|victoria
{count} bàn|{count} goals|{count} ประตู|{count} 球|{count}골|{count} goles
kỹ thuật|skills|ทักษะ|技巧|기술|técnica
bài tập|drill|แบบฝึก|训练|훈련|ejercicio
thử thách ngày|daily challenge|ภารกิจรายวัน|每日挑战|일일 도전|reto diario
Cấp {level}|Level {level}|เลเวล {level}|{level} 级|레벨 {level}|Nivel {level}
Cấp {level}, còn {xp} XP lên cấp {next}|Level {level}, {xp} XP to level {next}|เลเวล {level} อีก {xp} XP ถึงเลเวล {next}|{level} 级，再得 {xp} XP 升到 {next} 级|레벨 {level}, 레벨 {next}까지 {xp} XP|Nivel {level}, faltan {xp} XP para el {next}
Xem {count} bàn|Watch goals ({count})|ดูประตู ({count})|看进球（{count}）|골 보기 ({count})|Ver goles ({count})
Trận mới sau {seconds} giây|Next match in {seconds} s|นัดถัดไปใน {seconds} วินาที|{seconds} 秒后开始下一场|{seconds}초 후 다음 경기|Próximo partido en {seconds} s
Xem lại|Replay|ภาพย้อนหลัง|回放|다시 보기|Repetición
Tua đoạn xem lại|Seek in the replay|เลื่อนรีเพลย์|拖动回放|리플레이 탐색|Buscar en la repetición
Tốc độ {speed}|Speed {speed}|ความเร็ว {speed}|速度 {speed}|속도 {speed}|Velocidad {speed}
tự động|auto|อัตโนมัติ|自动|자동|auto
Góc {angle}|View: {angle}|มุม {angle}|机位：{angle}|앵글: {angle}|Cámara: {angle}
điện ảnh|cinematic|ภาพยนตร์|电影|시네마틱|cine
truyền hình|broadcast|ถ่ายทอดสด|转播|중계|televisión
sau khung thành|behind goal|หลังประตู|球门后|골대 뒤|tras la portería
theo bóng|follow ball|ตามบอล|跟随足球|공 추적|seguir balón
tự do|free|อิสระ|自由|자유|libre
{team} ghi bàn, {score}|{team} scores, {score}|{team} ทำประตู {score}|{team}进球，{score}|{team} 득점, {score}|Gol de {team}, {score}
{team} móc bóng, {score}|{team} bicycle kick, {score}|{team} ตีลังกายิง {score}|{team}倒钩，{score}|{team} 오버헤드 킥, {score}|Chilena de {team}, {score}
Bỏ qua xem lại {votes}/{need}, chờ người còn lại|Skip replay {votes}/{need}, waiting for the others|ข้ามรีเพลย์ {votes}/{need} รอผู้เล่นอื่น|跳过回放 {votes}/{need}，等待其他玩家|리플레이 건너뛰기 {votes}/{need}, 다른 플레이어 대기 중|Saltar repetición {votes}/{need}, esperando a los demás
Chuyền!|Pass!|ส่ง!|传球！|패스!|¡Pase!
Chọc khe!|Through ball!|แทงทะลุช่อง!|直塞！|스루 패스!|¡Al hueco!
Lốp bóng!|Chip!|ชิพ!|挑球！|칩!|¡Globo!
Sút!|Shot!|ยิง!|射门！|슛!|¡Tiro!
Cản phá!|Save!|เซฟ!|扑救！|선방!|¡Parada!
Móc bóng!|Bicycle kick!|ตีลังกายิง!|倒钩！|오버헤드 킥!|¡Chilena!
Mất kết nối. Đang chơi với máy.|Connection lost. Playing against bots.|การเชื่อมต่อขาด กำลังเล่นกับบอต|连接中断，正在对战电脑。|연결이 끊겨 봇과 경기 중입니다.|Conexión perdida. Juegas contra bots.
Bài tập|Drills|แบบฝึก|训练项目|훈련 목록|Ejercicios
Khống chế bóng|First touch|จับบอล|停球|볼 컨트롤|Control
Nhận và giữ bóng trong chân|Collect the ball and keep it|รับบอลและเก็บไว้กับเท้า|接球并控在脚下|공을 받아 발밑에 두기|Recibe el balón y quédatelo
Chạy tới quả bóng đang nằm gần bạn. Chạm được bóng là xong.|Run to the ball lying near you. Touching it is enough.|วิ่งไปหาบอลที่อยู่ใกล้คุณ แตะบอลได้ก็ผ่าน|跑向身边的球，碰到球即完成。|가까이 있는 공으로 달려가세요. 공에 닿으면 끝입니다.|Corre hacia el balón que tienes cerca. Basta con tocarlo.
Dẫn bóng|Dribbling|เลี้ยงบอล|带球|드리블|Conducción
Dẫn bóng qua khoảng trống|Carry the ball through open space|เลี้ยงบอลผ่านพื้นที่ว่าง|带球穿过空当|빈 공간으로 공 몰기|Lleva el balón por el espacio libre
Vừa chạy vừa giữ Tăng tốc cho tới khi đạt tốc độ cao nhất.|Keep running and hold Dash until you reach top speed.|วิ่งพร้อมกดเร่งค้างไว้จนถึงความเร็วสูงสุด|边跑边按住冲刺，直到达到最高速度。|달리면서 질주를 누른 채 최고 속도에 도달하세요.|Corre con Sprint pulsado hasta alcanzar la velocidad máxima.
Chuyền chính xác cho đồng đội|Find a teammate with a pass|ส่งให้เพื่อนร่วมทีมอย่างแม่นยำ|准确传给队友|동료에게 정확히 패스|Pasa con precisión a un compañero
Quay mặt về phía đồng đội rồi bấm Chuyền.|Face a teammate and press Pass.|หันหน้าไปหาเพื่อนร่วมทีมแล้วกดส่ง|面向队友，然后按传球。|동료를 바라보고 패스를 누르세요.|Mira hacia un compañero y pulsa Pase.
Khi bạn mình chạy lên, bấm Chọc khe để đưa bóng vào khoảng trống phía trước.|When a teammate runs forward, press Through to play the ball into the space ahead.|เมื่อเพื่อนวิ่งขึ้นหน้า กดแทงทะลุเพื่อส่งบอลเข้าพื้นที่ว่างข้างหน้า|队友前插时，按直塞把球传到前方空当。|동료가 앞으로 뛰면 스루를 눌러 앞 공간으로 공을 보내세요.|Cuando un compañero corra hacia delante, pulsa Al hueco para enviarle el balón al espacio.
Lốp bóng qua đầu đối thủ|Lift the ball over an opponent|ชิพบอลข้ามคู่แข่ง|把球挑过对手头顶|상대 머리 위로 공 띄우기|Eleva el balón sobre un rival
Khi đối thủ chắn trước mặt, bấm Lốp để bóng bay qua đầu.|When an opponent blocks the way, press Chip to send the ball over.|เมื่อคู่แข่งขวางอยู่ กดชิพให้บอลลอยข้ามไป|对手挡在面前时，按挑球让球飞过头顶。|상대가 막아서면 칩을 눌러 공을 넘기세요.|Si un rival te cierra el paso, pulsa Globo para pasar el balón por encima.
Chạy nhanh rồi dứt điểm|Run fast, then finish|วิ่งเร็วแล้วจบสกอร์|快速突破后射门|빠르게 달려 마무리|Corre rápido y remata
Giữ Tăng tốc để thoát đối thủ, rồi bấm Sút.|Hold Dash to get away, then press Shoot.|กดเร่งค้างเพื่อหนีคู่แข่ง แล้วกดยิง|按住冲刺甩开对手，再按射门。|질주로 상대를 따돌린 뒤 슛을 누르세요.|Mantén Sprint para escapar y pulsa Tiro.
Đưa bóng về phía khung thành|Send the ball at the goal|ยิงบอลไปที่ประตู|把球踢向球门|골대로 공 보내기|Envía el balón a portería
Dẫn bóng tới gần khung thành, quay mặt về phía đó rồi bấm Sút.|Take the ball close to the goal, face it and press Shoot.|พาบอลเข้าใกล้ประตู หันหน้าไปทางนั้นแล้วกดยิง|带球靠近球门，面向球门再按射门。|골대 가까이 가서 골대를 보고 슛을 누르세요.|Acércate a la portería, mírala y pulsa Tiro.
Phối hợp|Combination|ประสานงาน|配合|연계 플레이|Combinación
Chuyền, chọc khe rồi sút|Pass, through ball, shot|ส่ง แทงทะลุ แล้วยิง|传球、直塞、射门|패스, 스루, 슛|Pase, pase al hueco y tiro
Làm đủ ba pha theo thứ tự: Chuyền, Chọc khe, Sút.|Do all three in order: Pass, Through, Shoot.|ทำครบสามอย่างตามลำดับ: ส่ง แทงทะลุ ยิง|依次完成：传球、直塞、射门。|순서대로 세 가지: 패스, 스루, 슛.|Haz las tres en orden: Pase, Al hueco, Tiro.
Tự tâng rồi móc bóng|Pop it up, then a bicycle kick|ยกบอลแล้วตีลังกายิง|自己挑球再倒钩|공을 띄우고 오버헤드 킥|Elévalo y remata de chilena
Giữ Tăng tốc và bấm Lốp để tự tâng bóng, rồi bấm Sút khi bóng còn trên không.|Hold Dash and press Chip to pop the ball up, then press Shoot while it is in the air.|กดเร่งค้างแล้วกดชิพเพื่อยกบอล จากนั้นกดยิงขณะบอลยังลอยอยู่|按住冲刺并按挑球把球挑起，球在空中时按射门。|질주를 누른 채 칩으로 공을 띄우고, 공이 떠 있을 때 슛을 누르세요.|Con Sprint pulsado, usa Globo para elevar el balón y pulsa Tiro mientras está en el aire.
3 sao: xong trong 15 giây|3 stars: done in 15 seconds|3 ดาว: เสร็จใน 15 วินาที|3 星：15 秒内完成|별 3개: 15초 안에 완료|3 estrellas: en 15 segundos
2 sao: xong trong 35 giây|2 stars: done in 35 seconds|2 ดาว: เสร็จใน 35 วินาที|2 星：35 秒内完成|별 2개: 35초 안에 완료|2 estrellas: en 35 segundos
1 sao: hoàn thành|1 star: done|1 ดาว: ทำสำเร็จ|1 星：完成|별 1개: 완료|1 estrella: completado
{count} sao|{count} stars|{count} ดาว|{count} 星|별 {count}개|{count} estrellas
{count} trên 27 sao|{count} of 27 stars|{count} จาก 27 ดาว|{count}/27 星|별 27개 중 {count}개|{count} de 27 estrellas
Bắt đầu|Start|เริ่ม|开始|시작|Empezar
Xong bài {name}: {stars} sao, +{xp} XP|{name} done: {stars} stars, +{xp} XP|จบ{name}: {stars} ดาว +{xp} XP|完成{name}：{stars} 星，+{xp} XP|{name} 완료: 별 {stars}개, +{xp} XP|{name} superado: {stars} estrellas, +{xp} XP
Chọn bài khác|Another drill|เลือกแบบฝึกอื่น|换个训练|다른 훈련|Otro ejercicio
{name}: giờ tới {action}|{name}: now {action}|{name}: ต่อไป {action}|{name}：接下来{action}|{name}: 다음은 {action}|{name}: ahora {action}
Xong thử thách ngày! Nhận 100 XP và Vệt bóng vàng.|Daily challenge done! You get 100 XP and the Golden trail.|ภารกิจรายวันสำเร็จ! รับ 100 XP และลูกบอลหางทอง|每日挑战完成！获得 100 XP 和金色尾迹。|일일 도전 완료! 100 XP와 황금 궤적을 받았습니다.|¡Reto diario superado! Ganas 100 XP y la Estela dorada.
Trận thắng|Wins|ชนะ|胜场|승리|Victorias
Đường chuyền|Passes|การส่ง|传球数|패스|Pases
Lốp bóng|Chips|การชิพ|挑球数|칩|Globos
Huy hiệu|Badges|เหรียญตรา|徽章|배지|Insignias
Bàn đầu tiên|First goal|ประตูแรก|首个进球|첫 골|Primer gol
Ghi 1 bàn|Score 1 goal|ทำ 1 ประตู|进 1 球|1골 넣기|Marca 1 gol
Vua móc bóng|Bicycle king|ราชาตีลังกา|倒钩之王|오버헤드 왕|Rey de la chilena
Móc bóng 1 lần|Do 1 bicycle kick|ตีลังกายิง 1 ครั้ง|倒钩 1 次|오버헤드 킥 1번|Haz 1 chilena
Năm trận thắng|Five wins|ชนะห้านัด|五场胜利|5승|Cinco victorias
Thắng 5 trận|Win 5 matches|ชนะ 5 นัด|赢 5 场|5경기 승리|Gana 5 partidos
Máy ghi bàn|Goal machine|จอมถล่มประตู|进球机器|골 머신|Máquina de goles
Ghi 10 bàn|Score 10 goals|ทำ 10 ประตู|进 10 球|10골 넣기|Marca 10 goles
Đã đạt|Earned|ได้รับแล้ว|已获得|달성|Conseguida
Trang phục|Outfits|ชุดแต่ง|装扮|꾸미기|Equipación
Áo lớp|Class shirt|เสื้อห้อง|班服|반 티셔츠|Camiseta de clase
Bóng hoàng hôn|Sunset ball|บอลยามเย็น|日落足球|노을 공|Balón atardecer
Áo vô địch|Champion shirt|เสื้อแชมป์|冠军球衣|챔피언 유니폼|Camiseta de campeón
Giày dạ quang|Neon boots|รองเท้านีออน|荧光球鞋|네온 축구화|Botas de neón
Vệt bóng vàng|Golden trail|ลูกบอลหางทอง|金色尾迹|황금 궤적|Estela dorada
Có sẵn|Always yours|มีอยู่แล้ว|默认拥有|기본 제공|Ya disponible
Ghi 10 bàn để mở|Score 10 goals to unlock|ทำ 10 ประตูเพื่อปลดล็อก|进 10 球解锁|10골을 넣으면 열림|Marca 10 goles para abrirla
Đạt 250 XP để mở|Reach 250 XP to unlock|ถึง 250 XP เพื่อปลดล็อก|达到 250 XP 解锁|250 XP를 모으면 열림|Llega a 250 XP para abrirlas
Xong thử thách ngày để mở|Finish a daily challenge to unlock|ทำภารกิจรายวันเพื่อปลดล็อก|完成每日挑战解锁|일일 도전을 끝내면 열림|Supera un reto diario para abrirla
Đang dùng|In use|ใช้อยู่|使用中|사용 중|En uso
Bấm để dùng|Press to use|กดเพื่อใช้|点击使用|눌러서 사용|Pulsa para usar
Thử thách ngày|Daily challenge|ภารกิจรายวัน|每日挑战|일일 도전|Reto diario
Ghi 3 bàn trong ngày. Thưởng 100 XP và Vệt bóng vàng.|Score 3 goals today. Win 100 XP and the Golden trail.|ทำ 3 ประตูในวันเดียว รับ 100 XP และลูกบอลหางทอง|当天进 3 球，奖励 100 XP 和金色尾迹。|하루에 3골을 넣으면 100 XP와 황금 궤적을 받습니다.|Marca 3 goles en un día. Ganas 100 XP y la Estela dorada.
{count} trên 3 bàn|{count} of 3 goals|{count} จาก 3 ประตู|{count}/3 球|3골 중 {count}골|{count} de 3 goles
Hôm nay xong rồi. Mai có thử thách mới.|Done for today. A new one comes tomorrow.|วันนี้เสร็จแล้ว พรุ่งนี้มีภารกิจใหม่|今天已完成，明天有新挑战。|오늘은 끝! 내일 새 도전이 열립니다.|Hecho por hoy. Mañana habrá otro.
Mùa tháng {month}/{year}|Season {month}/{year}|ฤดูกาล {month}/{year}|{year} 年 {month} 月赛季|{year}년 {month}월 시즌|Temporada {month}/{year}
Hạng {rank}, {points} điểm|{rank} rank, {points} points|ระดับ{rank} {points} คะแนน|{rank}段位，{points} 分|{rank} 등급, {points}점|Rango {rank}, {points} puntos
Còn {points} điểm lên hạng {rank}|{points} points to {rank}|อีก {points} คะแนนถึงระดับ{rank}|再得 {points} 分升到{rank}|{rank}까지 {points}점|Faltan {points} puntos para {rank}
Bạn đang ở hạng cao nhất.|You are at the top rank.|คุณอยู่ระดับสูงสุดแล้ว|你已达到最高段位。|최고 등급입니다.|Estás en el rango más alto.
Đồng|Bronze|ทองแดง|青铜|브론즈|Bronce
Bạc|Silver|เงิน|白银|실버|Plata
Vàng|Gold|ทอง|黄金|골드|Oro
`.trim().split('\n').map(row=>{const fields=row.split('|'); return [fields[0],fields]}))
export const translations:ReadonlyMap<string,string[]>=dictionary
let language:Language='vi'
try {
  const saved=localStorage.getItem('mykicks.language')
  if (saved && locales.includes(saved as Language)) language=saved as Language
} catch {}
const listeners=new Set<()=>void>()
export const getLanguage=()=>language
export const hasTranslation=(source:string)=>dictionary.has(source)
export function onLanguageChange(listener:()=>void) {
  listeners.add(listener)
  return ()=>listeners.delete(listener)
}
export function setLanguage(next:Language) {
  if (!locales.includes(next) || next===language) return
  language=next
  try { localStorage.setItem('mykicks.language',next) } catch {}
  for (const listener of listeners) listener()
}
export function t(source:string,values:Record<string,string|number>={}) {
  const label=dictionary.get(source)?.[locales.indexOf(language)] || source
  return label.replace(/\{(\w+)\}/g,(match,key)=>Object.hasOwn(values,key)?String(values[key]):match)
}
export function statusSource(message:string) {
  const errors:Record<string,string>={
    'Room not found.':'Không tìm thấy phòng.',
    'Room is full.':'Phòng đã đầy.',
    'Room limit reached.':'Máy chủ đã đạt giới hạn số phòng.',
    'This connection is already in a room.':'Kết nối này đã ở trong một phòng.',
    'Reconnect window expired.':'Đã quá thời gian kết nối lại.',
    'Invalid message or protocol version.':'Thông điệp hoặc phiên bản giao thức không hợp lệ.',
  }
  return Object.hasOwn(errors,message)?errors[message]:message
}
