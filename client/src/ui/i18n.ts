export const languages = {vi:'Tiếng Việt',en:'English',th:'ไทย','zh-CN':'简体中文',ko:'한국어',es:'Español'} as const
export type Language = keyof typeof languages
const locales=Object.keys(languages) as Language[]
const dictionary=new Map(`
Ngôn ngữ|Language|ภาษา|语言|언어|Idioma
SÂN PHỐ / BÓNG ĐÁ ARCADE|STREET PITCH / ARCADE FOOTBALL|สนามข้างถนน / ฟุตบอลอาร์เคด|街头球场 / 街机足球|길거리 경기장 / 아케이드 축구|CANCHA CALLEJERA / FÚTBOL ARCADE
Vào sân!|Kick off!|ลงสนาม!|开球！|킥오프!|¡A la cancha!
Phối hợp nhanh. Lốp bóng. Tung cú móc.|Pass fast. Chip it up. Hit a bicycle kick.|ส่งไว ตักบอล แล้วตีลังกายิง|快速传球，挑球，倒钩射门。|빠르게 패스하고 띄워서 오버헤드 킥!|Pasa rápido, eleva el balón y remata de chilena.
TAN HỌC RỒI, RA SÂN THÔI|SCHOOL'S OUT, LET'S PLAY|เลิกเรียนแล้ว ไปเตะบอลกัน|放学啦，去踢球|학교 끝났다, 축구하러 가자|SE ACABÓ LA CLASE, A JUGAR
Rủ bạn cùng lớp. Đá đến khi đèn đường sáng.|Bring your classmates. Play until the lamps come on.|ชวนเพื่อนร่วมชั้น เล่นจนไฟถนนติด|叫上同学，踢到路灯亮起。|반 친구들과 가로등이 켜질 때까지.|Llama a tu clase. Jugad hasta que se enciendan las farolas.
Di chuyển|Move|เคลื่อนที่|移动|이동|Mover
Đội hình|Team size|ขนาดทีม|队伍人数|팀 인원|Tamaño de equipo
Sân bóng|Pitch|สนาม|球场|경기장|Cancha
Sân bóng 3D|3D pitch|สนามฟุตบอล 3 มิติ|3D 球场|3D 축구장|Campo 3D
Công viên|Park|สวนสาธารณะ|公园|공원|Parque
Sân phố|Street court|สนามข้างถนน|街头球场|길거리 경기장|Cancha callejera
Bờ biển|Waterfront|ริมทะเล|海滨|해안|Paseo marítimo
Đá với máy|Play against bots|เล่นกับบอต|对战电脑|봇과 경기|Jugar contra bots
Về sảnh|Lobby|ล็อบบี้|返回大厅|로비로|Al inicio
Đá tiếp|Play on|เล่นต่อ|继续踢|계속하기|Seguir
Tạo phòng|Create room|สร้างห้อง|创建房间|방 만들기|Crear sala
Mã phòng|Room code|รหัสห้อง|房间代码|방 코드|Código de sala
Vào|Join|เข้าร่วม|加入|참가|Unirse
Đóng|Close|ปิด|关闭|닫기|Cerrar
Điều khiển|Controls|การควบคุม|操作|조작|Controles
Cài đặt điều khiển|Control settings|ตั้งค่าการควบคุม|操作设置|조작 설정|Configurar controles
Thiết bị|Device|อุปกรณ์|设备|장치|Dispositivo
2P TEAL / 2P ORANGE · Cùng máy|2P TEAL / 2P ORANGE · Local|2P TEAL / 2P ORANGE · เครื่องเดียวกัน|2P TEAL / 2P ORANGE · 本地双人|2P TEAL / 2P ORANGE · 로컬|2P TEAL / 2P ORANGE · Local
Điện ảnh|Cinematic|ภาพยนตร์|电影|시네마틱|Cine
Truyền hình|Broadcast|ถ่ายทอดสด|转播|중계|Televisión
Sau khung thành|Behind goal|หลังประตู|球门后|골대 뒤|Tras la portería
Theo bóng|Follow ball|ตามบอล|跟随足球|공 추적|Seguir balón
Tự do|Free|อิสระ|自由|자유|Libre
BÀN THẮNG|GOAL|ประตู|进球|골|GOL
Pha trước|Previous clip|คลิปก่อนหน้า|上一段|이전 장면|Jugada anterior
Pha sau|Next clip|คลิปถัดไป|下一段|다음 장면|Jugada siguiente
Tua đoạn phát lại|Seek replay|เลื่อนรีเพลย์|拖动回放|리플레이 탐색|Buscar en la repetición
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
Tự bỏ qua|Auto-skip|ข้ามอัตโนมัติ|自动跳过|자동 건너뛰기|Saltar siempre
Tự bỏ qua phát lại|Auto-skip replays|ข้ามรีเพลย์อัตโนมัติ|自动跳过回放|리플레이 자동 건너뛰기|Saltar repeticiones
Bỏ qua phát lại {votes}/{need} · chờ người còn lại|Skip replay {votes}/{need} · waiting for the others|ข้ามรีเพลย์ {votes}/{need} · รอผู้เล่นอื่น|跳过回放 {votes}/{need} · 等待其他玩家|리플레이 건너뛰기 {votes}/{need} · 다른 플레이어 대기 중|Saltar repetición {votes}/{need} · esperando a los demás
Nhạc nền|Background music|เพลงประกอบ|背景音乐|배경 음악|Música de fondo
Luôn hiện|Always|แสดงตลอด|始终显示|항상 표시|Siempre
Tắt|Off|ปิด|关闭|끄기|Desactivada
Camera|Camera|กล้อง|镜头|카메라|Cámara
Tự động|Auto|อัตโนมัติ|自动|자동|Automática
Cận bóng|Ball close-up|ตามบอลระยะใกล้|足球特写|공 근접|Cerca del balón
Ngang sân|Sideline|ข้างสนาม|边线视角|사이드라인|Lateral
Thời tiết|Weather|สภาพอากาศ|天气|날씨|Clima
Phát lại|Replay|ภาพย้อนหลัง|回放|다시 보기|Repetición
Bỏ qua|Skip|ข้าม|跳过|건너뛰기|Saltar
Ngày đêm và thời tiết|Day, night and weather|กลางวัน กลางคืน และสภาพอากาศ|昼夜与天气|낮·밤 및 날씨|Día, noche y clima
Ánh sáng|Lighting|แสง|光照|조명|Iluminación
Ngày|Day|กลางวัน|白天|낮|Día
Đêm|Night|กลางคืน|夜晚|밤|Noche
Toàn màn hình|Fullscreen|เต็มหน้าจอ|全屏|전체 화면|Pantalla completa
Thoát toàn màn hình|Exit fullscreen|ออกจากโหมดเต็มหน้าจอ|退出全屏|전체 화면 종료|Salir de pantalla completa
Hiện nút cảm ứng|Show touch controls|แสดงปุ่มสัมผัส|显示触控按钮|터치 조작 표시|Mostrar controles táctiles
Khóa phím chơi trong trận|Capture game keys during play|ล็อกปุ่มเกมขณะเล่น|比赛中捕获游戏按键|경기 중 게임 키 사용 고정|Capturar teclas durante el partido
Trời quang|Clear|ฟ้าใส|晴天|맑음|Despejado
Mưa|Rain|ฝน|雨|비|Lluvia
Tuyết|Snow|หิมะ|雪|눈|Nieve
Vị trí cần ảo|Joystick side|ตำแหน่งจอยเสมือน|虚拟摇杆位置|가상 스틱 위치|Lado del joystick
Trái|Left|ซ้าย|左侧|왼쪽|Izquierda
Phải|Right|ขวา|右侧|오른쪽|Derecha
Kích thước nút|Button size|ขนาดปุ่ม|按钮大小|버튼 크기|Tamaño de botones
Âm thanh|Sound|เสียง|声音|소리|Sonido
Tắt âm thanh|Mute sound|ปิดเสียง|静音|음소거|Silenciar
Bật âm thanh|Unmute sound|เปิดเสียง|取消静音|음소거 해제|Activar sonido
Đổi ngày đêm|Toggle day and night|สลับกลางวันและกลางคืน|切换昼夜|낮과 밤 전환|Alternar día y noche
Tỉ số|Score|คะแนน|比分|점수|Marcador
Sảnh trận đấu|Match lobby|ล็อบบี้การแข่งขัน|比赛大厅|경기 로비|Sala de partido
myKicks, về sảnh|myKicks, back to lobby|myKicks กลับล็อบบี้|myKicks，返回大厅|myKicks, 로비로|myKicks, volver a la sala
Bạn|You|คุณ|你|나|Tú
Hòa|Draw|เสมอ|平局|무승부|Empate
{team} thắng|{team} wins|{team} ชนะ|{team} 获胜|{team} 승리|Gana {team}
Trận mới sau {seconds}s|Next match in {seconds}s|นัดถัดไปใน {seconds} วิ|{seconds} 秒后开始下一场|{seconds}초 후 다음 경기|Próximo partido en {seconds} s
{team} GHI BÀN!|{team} SCORES!|{team} ทำประตู!|{team} 进球！|{team} 득점!|¡GOL DE {team}!
MÓC BÓNG!|BICYCLE KICK!|ตีลังกายิง!|倒钩射门！|오버헤드 킥!|¡CHILENA!
CHUYỀN!|PASS!|ส่ง!|传球！|패스!|¡PASE!
CHỌC KHE!|THROUGH BALL!|แทงบอลทะลุช่อง!|直塞！|스루 패스!|¡PASE AL HUECO!
LỐP BÓNG!|CHIP!|ชิพ!|挑球！|칩!|¡GLOBO!
SÚT!|SHOT!|ยิง!|射门！|슛!|¡TIRO!
CẢN PHÁ!|SAVE!|เซฟ!|扑救！|선방!|¡PARADA!
Nhấn phím…|Press a key…|กดปุ่ม…|按下按键…|키를 누르세요…|Pulsa una tecla…
Đang dựng sân…|Setting up the pitch…|กำลังเตรียมสนาม…|正在布置球场…|경기장 준비 중…|Preparando la cancha…
Đang kết nối…|Connecting…|กำลังเชื่อมต่อ…|正在连接…|연결 중…|Conectando…
Đang kết nối lại…|Reconnecting…|กำลังเชื่อมต่อใหม่…|正在重新连接…|다시 연결 중…|Reconectando…
Phòng {code}|Room {code}|ห้อง {code}|房间 {code}|방 {code}|Sala {code}
Mã phòng {code}|Room code {code}|รหัสห้อง {code}|房间代码 {code}|방 코드 {code}|Código de sala {code}
Mã phòng cần đủ 6 ký tự.|The room code needs 6 characters.|รหัสห้องต้องมี 6 ตัวอักษร|房间代码须为 6 位。|방 코드는 6자리여야 합니다.|El código debe tener 6 caracteres.
Mất kết nối · Chơi với máy|Connection lost · Playing with bots|การเชื่อมต่อขาด · เล่นกับบอต|连接中断 · 对战电脑|연결 끊김 · 봇과 경기|Conexión perdida · Jugando contra bots
Không thể kết nối. Có thể chơi với máy.|Could not connect. You can play against bots.|เชื่อมต่อไม่ได้ คุณยังเล่นกับบอตได้|无法连接。你可以与电脑对战。|연결할 수 없습니다. 봇과 플레이할 수 있습니다.|No se pudo conectar. Puedes jugar contra bots.
Ném biên|Throw-in|ทุ่มบอล|界外球|스로인|Saque de banda
Phạt góc|Corner kick|เตะมุม|角球|코너킥|Saque de esquina
Phát bóng|Goal kick|เตะจากประตู|球门球|골킥|Saque de meta
Việt vị|Offside|ล้ำหน้า|越位|오프사이드|Fuera de juego
Sao chép mã phòng khi chơi online|Copy room code when online|คัดลอกรหัสห้องเมื่อเล่นออนไลน์|在线时复制房间代码|온라인 방 코드 복사|Copiar código de sala en línea
Cập nhật game|Game update|อัปเดตเกม|游戏更新|게임 업데이트|Actualización del juego
Cập nhật|Update|อัปเดต|更新|업데이트|Actualizar
Bản mới đã sẵn sàng.|An update is ready.|อัปเดตพร้อมแล้ว|更新已就绪。|업데이트가 준비되었습니다.|Hay una actualización disponible.
Có bản mới. Bạn có thể cập nhật khi rời trận.|Update available after leaving the match.|อัปเดตได้หลังออกจากการแข่งขัน|离开比赛后可更新。|경기를 나간 후 업데이트할 수 있습니다.|Puedes actualizar al salir del partido.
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
· WASD hoặc phím mũi tên để di chuyển.|· Move with WASD or arrows.|· เคลื่อนที่ด้วย WASD หรือลูกศร|· 使用 WASD 或方向键移动。|· WASD 또는 방향키로 이동.|· Muévete con WASD o las flechas.
· Teal dùng WASD, F/G/H/Shift trái/T. Orange dùng phím mũi tên, J/K/L/Shift phải/I.|· Teal: WASD, F/G/H/Left Shift/T. Orange: arrows, J/K/L/Right Shift/I.|· Teal: WASD, F/G/H/Shift ซ้าย/T ส่วน Orange: ลูกศร, J/K/L/Shift ขวา/I|· Teal：WASD、F/G/H/左 Shift/T；Orange：方向键、J/K/L/右 Shift/I。|· Teal: WASD, F/G/H/왼쪽 Shift/T. Orange: 방향키, J/K/L/오른쪽 Shift/I.|· Teal: WASD, F/G/H/Mayús izquierda/T. Orange: flechas, J/K/L/Mayús derecha/I.
· Stick trái, B sút, A chuyền, LB lốp, RB tăng tốc, LT chọc khe.|· Left stick, B shoot, A pass, LB chip, RB dash, LT through ball.|· สติ๊กซ้าย, B ยิง, A ส่ง, LB ตัก, RB เร่ง, LT แทงทะลุช่อง|· 左摇杆移动，B 射门，A 传球，LB 挑球，RB 冲刺，LT 直塞。|· 왼쪽 스틱, B 슛, A 패스, LB 띄우기, RB 질주, LT 스루패스.|· Palanca izquierda, B tiro, A pase, LB globo, RB sprint, LT pase al hueco.
DASH tốn thể lực, xem ở vòng vàng dưới chân. Cạn thể lực thì chạy thường một lúc để hồi.|DASH uses energy, shown by the yellow ring at your feet. When it runs out, jog for a moment to recover.|DASH ใช้พลังงาน ดูได้จากวงแหวนสีเหลืองที่เท้า ถ้าหมดให้วิ่งปกติสักพักเพื่อฟื้น|DASH 会消耗体力，脚下的黄色圆环显示剩余量。耗尽后请正常跑动片刻来恢复。|DASH는 체력을 씁니다. 발밑의 노란 고리로 확인하세요. 바닥나면 잠시 그냥 뛰어 회복하세요.|DASH gasta energía, visible en el anillo amarillo a tus pies. Si se agota, corre normal un momento para recuperarla.
Giữ DASH để tranh bóng. Giữ DASH khi nhấn CHIP để tự tâng. Nhấn SHOT khi bóng bổng ở gần để móc bóng.|Hold DASH to challenge. Hold DASH and press CHIP to pop it up. Press SHOT near an airborne ball for a bicycle kick.|กด DASH ค้างเพื่อแย่งบอล กด DASH ค้างแล้วกด CHIP เพื่อยกบอลให้ตัวเอง กด SHOT ใกล้บอลลอยเพื่อตีลังกายิง|按住 DASH 抢球。按住 DASH 并按 CHIP 挑球。当球在身边腾空时，按 SHOT 倒钩。|DASH를 눌러 공을 빼앗으세요. DASH를 누른 채 CHIP으로 공을 띄우세요. 공이 떠 있을 때 SHOT으로 오버헤드 킥을 하세요.|Mantén DASH para disputar el balón. Mantén DASH y pulsa CHIP para elevarlo. Pulsa SHOT cerca del balón en el aire para rematar de chilena.
`.trim().split('\n').map(row=>{const fields=row.split('|'); return [fields[0],fields]}))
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
    'Mã phòng cần có 6 ký tự.':'Mã phòng cần đủ 6 ký tự.',
  }
  return Object.hasOwn(errors,message)?errors[message]:message
}
