import {formatIds, type Format, type Match} from '../../../shared/types'
import {icon,type IconName} from './icons'
import {replayMarkup} from './replayControls'
import {classmate} from '../assets/characters/roster'
import {hz,virtualMatchTicks} from '../../../shared/physics'
import {getLanguage,hasTranslation,languages,onLanguageChange,setLanguage,statusSource,t,type Language} from './i18n'

export function notebook(root:HTMLElement) {
  root.innerHTML = `
    <svg class="paper-filters" aria-hidden="true"><filter id="torn" x="-3%" y="-8%" width="106%" height="118%"><feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="torn-scrap" x="-15%" y="-15%" width="130%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
    <div class="world" id="world" aria-label="Sân bóng 3D"><p class="pitch-loading" role="status">Đang dựng sân…</p></div>
    <header class="top">
      <button class="wordmark" id="home" aria-label="myKicks, về sảnh"><img src="./icons/icon-192.png" alt=""><span><em>my</em>Kicks</span></button>
      <div class="score" id="score" aria-label="Tỉ số trận đấu"><span class="teal">00</span><b>:</b><span class="orange">00</span><time id="timer" aria-label="Thời gian còn lại">30:00</time><i class="clock-track" aria-hidden="true"><b id="clock-progress"></b></i></div>
      <div class="tools">
        <button id="highlights" title="Xem lại các bàn thắng" aria-label="Xem lại các bàn thắng" hidden>${icon('replay')}</button>
        <button id="view" title="Đổi góc nhìn" aria-label="Đổi góc nhìn" hidden>${icon('view')}</button>
        <button id="turn" title="Xoay ngang" aria-label="Xoay ngang" aria-pressed="false" hidden>${icon('turn')}</button>
        <button id="mute" title="Âm thanh" aria-label="Tắt âm thanh" aria-pressed="false">${icon('sound')}</button>
        <button id="night" title="Ngày đêm và thời tiết" aria-label="Ngày đêm và thời tiết" aria-haspopup="dialog">${icon('sun')}</button>
        <button id="fullscreen" title="Toàn màn hình" aria-label="Toàn màn hình" aria-pressed="false">${icon('expand')}</button>
        <button id="settings" title="Điều khiển" aria-label="Cài đặt điều khiển">${icon('settings')}</button>
      </div>
    </header>
    <div id="match-note" class="match-note" aria-live="polite"></div>
    <div id="identity" class="identity"></div>
    <div id="goal" class="goal" aria-live="polite" hidden></div>
    <nav id="round-end" class="round-end" aria-label="Kết thúc trận" hidden>
      <button type="button" id="round-back">${icon('arrowBack')}<span>Về sảnh</span></button>
      <button type="button" id="round-next"><span>Đá tiếp</span>${icon('arrowOn')}</button>
    </nav>
    <div id="replay-frame" class="replay-frame" aria-hidden="true" hidden><i></i><i></i><i></i><i></i><span>REPLAY</span></div>
    ${replayMarkup}
    <div id="skip-note" class="skip-note" role="status" hidden></div>
    <div id="action-callout" class="action-callout" aria-live="polite" hidden></div>
    <div id="touch" class="touch-layer" hidden></div>
    <div id="updates" class="updates"></div>
    <section id="lobby" class="lobby" aria-label="Sảnh trận đấu">
      <div class="sheet">
        <span class="tape" aria-hidden="true"></span>
        <p class="eyebrow">TAN HỌC RỒI, RA SÂN THÔI</p>
        <h1 id="lobby-heading">Vào sân!</h1>
        <p class="intro">Rủ bạn cùng lớp. Đá đến khi đèn đường sáng.</p>
        <fieldset><legend>Đội hình</legend>
          <div class="formats">${formatIds.map(f=>`<button type="button" data-format="${f}" aria-pressed="${f==='3v3'}">${f}</button>`).join('')}</div>
        </fieldset>
        <label class="venue">Sân bóng <select id="venue"><option value="park">Công viên</option><option value="street">Sân phố</option><option value="waterfront">Bờ biển</option></select></label>
        <button class="primary" id="solo">Đá với máy <span>↗</span></button>
        <div class="online"${import.meta.env.VITE_ONLINE==='off'?' hidden':''}>
          <button id="create">Tạo phòng</button>
          <form id="join"><input aria-label="Mã phòng" maxlength="6" placeholder="Mã phòng" autocapitalize="characters" autocomplete="off"><button>Vào</button></form>
        </div>
        <section class="career" aria-label="Tiến trình người chơi">
          <div class="career-head"><div><span class="eyebrow">MYKICKS CLUB</span><h2>Hành trình cầu thủ</h2></div><b id="career-level">LV 1</b></div>
          <div class="xp-track"><i id="career-xp"></i></div>
          <p id="career-stats" class="career-stats">0 XP · 0 thắng · 0 bàn</p>
          <div class="career-actions">
            <button type="button" id="training-open">⚽ Training · 9 bài</button>
            <button type="button" id="club-open">🏆 Thành tích & mùa giải</button>
          </div>
          <div id="training-panel" class="career-panel" hidden>
            <label>Bài tập <select id="drill"><option value="0">01 · First Touch</option><option value="1">02 · Dribbling</option><option value="2">03 · PASS</option><option value="3">04 · THRU</option><option value="4">05 · CHIP</option><option value="5">06 · DASH</option><option value="6">07 · SHOT</option><option value="7">08 · Combo</option><option value="8">09 · Bicycle Kick</option></select></label>
            <p id="drill-description">Khống chế bóng và giữ quyền kiểm soát.</p>
            <button type="button" class="primary" id="training-start">Bắt đầu luyện tập ↗</button>
          </div>
          <div id="club-panel" class="career-panel" hidden>
            <div id="achievement-list"></div>
            <p id="daily-task">Daily: Ghi 3 bàn trong ngày · Thưởng 100 XP + vật phẩm.</p>
            <p id="season-rank">Season ranking · 0 điểm</p>
            <label>Trang phục <select id="cosmetic"></select></label>
            <p id="collection">Bộ sưu tập: Classic Kit, Sunset Ball</p>
          </div>
        </section>
        <p id="status" role="status"></p>
      </div>
    </section>
    <dialog id="controls" class="sheet controls">
      <form method="dialog"><button class="close" aria-label="Đóng">×</button></form>
      <h2>Điều khiển</h2>
      <p id="room-code" hidden></p>
      <label>Thiết bị <select id="mode"><option value="keys">KEYS</option><option value="2p">2P TEAL / 2P ORANGE · Cùng máy</option><option value="gamepad">GAMEPAD</option><option value="touch">TOUCH</option></select></label>
      <label>Độ khó AI <select id="difficulty"><option value="rookie">Rookie · Dễ</option><option value="street" selected>Street Rivals · Vừa</option><option value="champions">Champions · Khó</option></select></label>
      <label>Camera <select id="camera"><option value="steady">Êm mắt</option><option value="wide">Toàn sân</option><option value="auto">Bám bóng</option><option value="close">Cận bóng</option></select></label>
      <label>Sơ đồ đội hình 3D <select id="formation-board"><option value="kickoff">Lúc giao bóng</option><option value="always">Luôn hiện</option><option value="off">Tắt</option></select></label>
      <label>Tự bỏ qua phát lại <input id="auto-skip-setting" type="checkbox"></label>
      <label>Nhạc nền <input id="music" type="checkbox" checked></label>
      <label>Hiện nút cảm ứng <input id="touch-overlay" type="checkbox"></label>
      <label>Khóa phím chơi trong trận <input id="key-capture" type="checkbox" checked></label>
      <div id="bindings">
        <p><strong>KEYS</strong> · WASD hoặc phím mũi tên để di chuyển.</p>
        <p><strong>2P</strong> · Teal dùng WASD, F/G/H/Shift trái/T. Orange dùng phím mũi tên, J/K/L/Shift phải/I.</p>
        <p><strong>GAMEPAD</strong> · Stick trái, B sút, A chuyền, LB lốp, RB tăng tốc, LT chọc khe.</p>
        <p>Giữ DASH để tranh bóng. Giữ DASH khi nhấn CHIP để tự tâng. Nhấn SHOT khi bóng bổng ở gần để móc bóng.</p>
        <p>DASH tốn thể lực, xem ở vòng vàng dưới chân. Cạn thể lực thì chạy thường một lúc để hồi.</p>
      </div>
      <div class="remaps" id="remaps"></div>
      <label>Vị trí cần ảo <select id="stick"><option value="left">Trái</option><option value="right">Phải</option></select></label>
      <label>Kích thước nút <input type="range" id="size" min="44" max="76" value="54"></label>
    </dialog>
    <dialog id="atmosphere" class="sheet controls">
      <form method="dialog"><button class="close" aria-label="Đóng">×</button></form>
      <h2>Ngày đêm và thời tiết</h2>
      <label>Ánh sáng <select id="daylight"><option value="day">Ngày</option><option value="night">Đêm</option></select></label>
      <label>Thời tiết <select id="weather"><option value="clear">Trời quang</option><option value="rain">Mưa</option><option value="snow">Tuyết</option></select></label>
    </dialog>
    <footer id="hints" class="hints" hidden></footer>
  `
  const el=<T extends HTMLElement=HTMLElement>(id:string)=>root.querySelector<T>('#'+id)!
  {
    const label=document.createElement('label')
    label.className='venue language'
    label.append('Ngôn ngữ ')
    const dropdown=document.createElement('select')
    dropdown.dataset.language=''
    for (const [locale,name] of Object.entries(languages)) dropdown.add(new Option(name,locale))
    dropdown.onchange=()=>setLanguage(dropdown.value as Language)
    el('controls').querySelector('h2')!.after(label)
    label.append(dropdown)
  }
  const text: [Text,string][]=[]
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node=walker.currentNode as Text
    if (hasTranslation(node.data.trim())) text.push([node,node.data])
  }
  const attributes=[...root.querySelectorAll('[aria-label],[title],[placeholder]')].flatMap(element=>
    ['aria-label','title','placeholder'].flatMap(name=>{
      const value=element.getAttribute(name)
      return value===null?[]:[{element,name,value}]
    }),
  )
  let statusMessage=''
  const status=(message:string)=>{statusMessage=message;el('status').textContent=t(statusSource(message))}
  function localize() {
    document.documentElement.lang=getLanguage()
    for (const [node,source] of text) node.data=source.replace(source.trim(),t(source.trim()))
    for (const {element,name,value} of attributes) element.setAttribute(name,t(value))
    for (const dropdown of root.querySelectorAll<HTMLSelectElement>('[data-language]')) dropdown.value=getLanguage()
    status(statusMessage)
  }
  onLanguageChange(localize)
  localize()
  function select(format:Format) {
    root.querySelectorAll<HTMLButtonElement>('[data-format]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.format===format)))
  }
  function score(m:Match,clockRate=1) {
    const seconds=Math.ceil(m.remainingTicks/hz*clockRate)
    const timer=el('timer')
    const label=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
    if (timer.textContent!==label) timer.textContent=label
    timer.classList.toggle('urgent',seconds<=10)
    const duration=virtualMatchTicks(m.format,clockRate)
    el<HTMLElement>('clock-progress').style.transform=`scaleX(${Math.max(0,Math.min(1,1-m.remainingTicks/duration))})`
    const scores=[el('score').querySelector('.teal')!,el('score').querySelector('.orange')!]
    m.score.forEach((n,i)=>{
      const value=String(n).padStart(2,'0')
      if (scores[i].textContent!==value) scores[i].textContent=value
    })
  }
  function celebration(m:Match) {
    const goal=el('goal')
    if (m.restartTicks>0) {
      const [a,b]=m.score
      const winner=a===b?t('Hòa'):t('{team} thắng',{team:a>b?'Teal':'Orange'})
      const result=winner+' '+a+'–'+b+' · '+t('Trận mới sau {seconds}s',{seconds:Math.ceil(m.restartTicks/hz)})
      goal.hidden=false
      if (goal.textContent!==result) goal.textContent=result
      return
    }
    if (m.restart) {
      const labels={throwIn:'Ném biên',corner:'Phạt góc',goalKick:'Phát bóng',offside:'Việt vị'}
      const message=t(labels[m.restart.kind])+' · '+(m.restart.team===0?'Teal':'Orange')
      goal.hidden=false
      if (goal.textContent!==message) goal.textContent=message
      return
    }
    goal.hidden=!(m.pause>0 && m.event?.kind==='goal')
    const message=t('{team} GHI BÀN!',{team:m.event?.team===0?'TEAL':'ORANGE'})
    if (!goal.hidden && goal.textContent!==message) goal.textContent=message
  }
  function note(m:Match,player:number,online:string,second:number|null) {
    const side=m.players[player]?.team===1?'Orange':'Teal'
    const identity=el('identity')
    const number=player%(m.players.length/2)+1
    const name=classmate(m.players[player]?.team??0,number-1).name
    const who=second===null?t('Bạn')+' · '+name+' · '+side+' #'+number:'P1 · '+side+' #'+number+' / P2 · '+(side==='Teal'?'Orange':'Teal')+' #'+(second%(m.players.length/2)+1)
    if (identity.textContent!==who) identity.textContent=who
    const label=online?m.format+' · '+online:m.format
    const note=el('match-note')
    if (note.textContent!==label) note.textContent=label
  }
  /** Speech bubble over the player who did something, or a plain banner when no kind is given. */
  function say(text:string,kind?:string,who?:string) {
    const bubble=el('action-callout')
    bubble.replaceChildren(text)
    if (who) {
      const small=document.createElement('small')
      small.textContent=who
      bubble.append(small)
    }
    if (kind) bubble.dataset.kind=kind
    else {
      delete bubble.dataset.kind
      bubble.classList.remove('speech')
    }
  }
  function pointBubble(at:{x:number;y:number}|undefined) {
    const bubble=el('action-callout')
    bubble.classList.toggle('speech',Boolean(at))
    if (!at) return
    const half=bubble.offsetWidth/2+8,top=bubble.offsetHeight+90
    bubble.style.setProperty('--x',String(Math.round(Math.max(half,Math.min(root.clientWidth-half,at.x)))))
    bubble.style.setProperty('--y',String(Math.round(Math.max(top,Math.min(root.clientHeight-120,at.y)))))
  }
  function skipVotes(votes:readonly [number,number]|null,mine:boolean,watching:boolean) {
    const count=votes?votes.join('/'):'',note=el('skip-note')
    if (el('skip-votes').textContent!==count) el('skip-votes').textContent=count
    el('skip-replay').setAttribute('aria-pressed',String(Boolean(votes)&&mine))
    note.hidden=!votes || watching
    if (!votes) return
    const text=t('Bỏ qua phát lại {votes}/{need} · chờ người còn lại',{votes:votes[0],need:votes[1]})
    if (note.textContent!==text) note.textContent=text
  }
  /** Way on from a finished match, kept just under the torn result banner. */
  function roundEnd(show:boolean) {
    const nav=el('round-end')
    if (nav.hidden===show) {
      nav.hidden=!show
      root.classList.toggle('round-over',show)
      if (show && !matchMedia('(pointer: coarse)').matches) el('round-next').focus({preventScroll:true})
    }
    if (!show) return
    const banner=el('goal'),top=banner.offsetTop+banner.offsetHeight+'px'
    if (nav.style.top!==top) nav.style.top=top
  }
  function showMatch(active:boolean,touch:boolean,hints:[key:string,label:string][]) {
    el('lobby').hidden=active
    el('touch').hidden=!(active && touch)
    el('hints').hidden=!(active && !touch)
    el('hints').replaceChildren(...hints.map(([key,label],i)=>{
      const strip=document.createElement('span'),cap=document.createElement('kbd')
      strip.classList.toggle('move',i===0)
      cap.textContent=key
      strip.append(cap)
      const name=label.toLowerCase()
      if (['shot','pass','chip','dash','thru'].includes(name)) strip.insertAdjacentHTML('beforeend',icon(name as IconName))
      strip.append(label)
      return strip
    }))
    el('match-note').hidden=!active
    root.classList.toggle('playing',active)
  }
  return {el,status,select,score,celebration,note,say,pointBubble,roundEnd,skipVotes,showMatch}
}
