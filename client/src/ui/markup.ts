import {formatIds} from '../../../shared/types'
import {cameraModes} from '../game/cameraModes'
import {drills} from '../game/progression'
import {actionArt,ballArt,moveArt} from '../input/touchArt'
import {choiceMarkup} from './choice'
import {languages} from './i18n'
import {icon,type IconName} from './icons'
import {boardNames,cameraNames,deviceNames,difficultyNames,teamNames,venueNames,weatherNames} from './labels'
import {replayMarkup} from './replayControls'

const pictures={
  park:new URL('./venues/park.webp',import.meta.url).href,
  street:new URL('./venues/street.webp',import.meta.url).href,
  waterfront:new URL('./venues/waterfront.webp',import.meta.url).href,
}
export const drillArt=[ballArt,moveArt,actionArt('pass'),actionArt('thru'),actionArt('chip'),actionArt('dash'),actionArt('shot'),
  `<span class="combo">${actionArt('pass')}${actionArt('thru')}${actionArt('shot')}</span>`,actionArt('shot')]
/** Actions to press in each drill, in order. */
export const drillKeys=[[],['dash'],['pass'],['thru'],['chip'],['dash','shot'],['shot'],['pass','thru','shot'],['dash','chip','shot']] as const

const iconButton=(id:string,picture:IconName,label:string,more='')=>
  `<button type="button" id="${id}" class="icon-button" title="${label}" aria-label="${label}" ${more}>${icon(picture)}</button>`
const check=(name:string,label:string,more='')=>
  `<label class="check" ${more}><input type="checkbox" data-toggle="${name}"><span>${label}</span></label>`
const field=(label:string,body:string,more='')=>`<div class="field" ${more}><p class="label" aria-hidden="true">${label}</p>${body}</div>`

const pairs=<T extends string>(names:Record<T,string>,order=Object.keys(names) as T[])=>order.map(value=>[value,names[value]] as const)
const daylight=[['day','Ngày','sun'],['night','Đêm','moon']] as const
const weather=choiceMarkup('weather','Thời tiết',pairs(weatherNames))

const torn=(id:string,x:number,y:number,frequency:string,scale:number)=>
  `<filter id="${id}" x="-${x}%" y="-${y}%" width="${100+2*x}%" height="${100+2*y}%"><feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`

const side=(team:0|1)=>`<span class="side" data-team="${team}"><span>${teamNames[team]}</span><b>0</b></span>`

/** Every screen of the game as one string. `online` is false in the build that has no game server. */
export const markup=(online:boolean)=>`
  <svg class="paper-filters" aria-hidden="true">${torn('torn',3,12,'.055',7)}${torn('torn-scrap',15,18,'.075',6)}</svg>
  <div class="world" id="world" aria-label="Sân bóng 3D"><p class="pitch-loading" role="status">Đang dựng sân…</p></div>

  <div id="hud" class="hud" hidden>
    <div class="scrap hud-left">${iconButton('pause','pause','Tạm dừng','aria-haspopup="dialog"')}</div>
    <div class="hud-mid">
      <div class="score" id="score" role="group" aria-label="Tỉ số trận đấu">${side(0)}<span class="clock"><time id="timer" aria-label="Thời gian còn lại">30:00</time><small id="half"></small></span>${side(1)}</div>
      <div id="match-note" class="match-note scrap" hidden><span id="note-text" role="status"></span><button type="button" id="note-action" class="link" hidden></button></div>
    </div>
    <div class="scrap hud-right">
      ${iconButton('highlights','replay','Xem lại các bàn thắng','hidden')}
      ${iconButton('turn','turn','Xoay ngang','aria-pressed="false" hidden')}
      ${iconButton('view','camera','Đổi góc nhìn')}
    </div>
    <div class="hud-foot">
      <div id="player-one" class="player-card scrap"></div>
      <div id="hints" class="keys scrap" hidden></div>
      <div id="player-two" class="player-card scrap" hidden></div>
    </div>
  </div>
  <div id="goal" class="shout-out" aria-live="polite" hidden></div>
  <div id="action-callout" class="action-callout" aria-live="polite" hidden></div>
  <div id="countdown" class="countdown" role="status" hidden></div>
  <div id="touch" class="touch-layer" hidden></div>
  ${replayMarkup}
  <div id="skip-note" class="scrap skip-note" role="status" hidden></div>

  <section id="result" class="result" aria-labelledby="result-title" hidden>
    <div class="torn result-card">
      <h2 id="result-title" class="marked"></h2>
      <p id="result-info" class="quiet"></p>
      <div class="result-score">
        <b class="flip" data-team="0"></b><b class="flip" data-team="1"></b>
        <div id="result-xp" class="result-xp"><strong id="xp-total"></strong><p id="xp-parts" class="quiet"></p><div class="bar"><i id="xp-bar"></i></div><p id="xp-next"></p></div>
      </div>
      <div class="result-goals"><h3>Bàn thắng</h3><ol id="result-goals"></ol></div>
    </div>
    <div class="result-actions">
      <button type="button" id="round-next" class="primary"><span>Đá tiếp</span>${icon('arrowOn')}</button>
      <button type="button" id="round-review" class="button">${icon('restart')}<span></span></button>
      <button type="button" id="round-back" class="button">Về sảnh</button>
      <p id="next-round" class="scrap" hidden></p>
    </div>
  </section>

  <section id="lobby" class="lobby" data-page="play" aria-label="Sảnh trận đấu">
    <header class="lobby-top">
      <div class="wordmark"><img src="./icons/icon-192.png" alt=""><span translate="no">my<em>Kicks</em></span></div>
      <nav class="tabs scrap" aria-label="Các màn chính">
        <button type="button" data-open="play">Ra sân</button><button type="button" data-open="training">Luyện tập</button><button type="button" data-open="club">Câu lạc bộ</button>
      </nav>
      <div class="level scrap"><b id="career-level"></b><div class="bar"><i id="career-xp"></i></div></div>
      <div class="tools scrap">${iconButton('mute','sound','Tắt âm thanh','aria-pressed="false"')}${iconButton('settings','settings','Cài đặt','aria-haspopup="dialog"')}</div>
    </header>
    <div class="page play" data-page="play">
      <div class="headline"><h1>Vào sân!</h1><p class="scrap">Rủ bạn cùng lớp. Đá đến khi đèn đường sáng.</p></div>
      <div class="dock">
        <div class="dock-teams">
          ${field('Đội hình',choiceMarkup('format','Đội hình',formatIds.map(id=>[id,id] as const)))}
          ${field('Đối thủ',choiceMarkup('difficulty','Đối thủ',pairs(difficultyNames)))}
        </div>
        <div class="dock-venue">${field('Sân',`<div class="venues" role="group" aria-label="Sân" data-choice="venue">${pairs(venueNames).map(([id,name])=>
          `<button type="button" data-value="${id}" aria-pressed="false"><img src="${pictures[id]}" alt=""><span>${name}</span></button>`).join('')}</div>`)}</div>
        <div class="dock-sky">${field('Trời',choiceMarkup('daylight','Ánh sáng',daylight)+weather)}</div>
        <div class="dock-go">
          <button type="button" class="primary" id="solo">${ballArt}<span>Đá với máy</span></button>
          <button type="button" class="button" id="friends-open" aria-haspopup="dialog" ${online?'':'hidden'}>Chơi cùng bạn</button>
        </div>
      </div>
    </div>
    <div class="page training torn" data-page="training" hidden>
      <div class="drills">
        <header><h1>Luyện tập</h1><b id="star-count"></b></header>
        <div class="drill-grid" role="group" aria-label="Bài tập">${drills.map(({name,task},index)=>
          `<button type="button" class="drill" data-drill="${index}" aria-pressed="false">${drillArt[index]}<span><b>${name}</b><span>${task}</span><span class="stars"></span></span></button>`).join('')}</div>
      </div>
      <div class="drill-detail">
        <h2 id="drill-name"></h2>
        <p id="drill-how"></p>
        <div id="drill-keys" class="drill-keys"></div>
        <ul class="star-rules"><li>3 sao: xong trong 15 giây</li><li>2 sao: xong trong 35 giây</li><li>1 sao: hoàn thành</li></ul>
        <button type="button" class="primary" id="training-start"><span>Bắt đầu</span>${icon('arrowOn')}</button>
      </div>
    </div>
    <div class="page club torn" data-page="club" hidden>
      <div class="club-main">
        <header><h1>Câu lạc bộ</h1><b id="club-xp"></b></header>
        <dl id="career-stats" class="career-stats"></dl>
        <h2>Huy hiệu</h2>
        <ul id="badges" class="badges"></ul>
        <h2>Trang phục</h2>
        <div id="cosmetics" class="cosmetics" role="group" aria-label="Trang phục"></div>
      </div>
      <div class="club-side">
        <h2>Thử thách ngày</h2>
        <p>Ghi 3 bàn trong ngày. Thưởng 100 XP và Vệt bóng vàng.</p>
        <div class="bar"><i id="daily-bar"></i></div>
        <p id="daily-task" class="quiet"></p>
        <h2 id="season-name"></h2>
        <p id="season-rank"></p>
        <div class="bar"><i id="season-bar"></i></div>
        <p id="season-next" class="quiet"></p>
      </div>
    </div>
  </section>

  <div id="toast" class="toast" role="status" hidden></div>
  <div id="updates" class="updates"></div>

  <dialog id="friends" class="friends" aria-labelledby="friends-title">
    <form method="dialog">${iconButton('friends-close','close','Đóng','value="close" formnovalidate').replace('type="button"','type="submit"')}</form>
    <h2 id="friends-title">Chơi cùng bạn</h2>
    <p>Tạo phòng rồi gửi mã cho bạn. Phòng dùng đội hình và sân bạn đang chọn.</p>
    <button type="button" class="primary" id="create">Tạo phòng</button>
    <form id="join"><label for="join-code">Có mã phòng rồi?</label><div><input id="join-code" maxlength="6" placeholder="Mã phòng" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="button">Vào phòng</button></div></form>
    <p id="status" role="status"></p>
  </dialog>

  <dialog id="controls" class="pause" aria-labelledby="pause-title">
    <div class="pause-menu">
      <h2 id="pause-title">Tạm dừng</h2>
      <p id="pause-score"></p>
      <button type="button" class="primary" id="resume"><span>Đá tiếp</span>${icon('arrowOn')}</button>
      <button type="button" class="button" id="restart">Đá lại từ đầu</button>
      <button type="button" class="button" id="leave">Rời trận</button>
      <button type="button" class="button" id="room-code" hidden></button>
    </div>
    <div class="torn settings-sheet">
      <div class="settings-head">
        <div class="settings-tabs" role="tablist" aria-label="Cài đặt">${[['input','Điều khiển'],['picture','Hình ảnh'],['sound','Âm thanh'],['language','Ngôn ngữ']].map(([id,name])=>
          `<button type="button" role="tab" id="tab-${id}" data-tab="${id}" aria-controls="panel-${id}">${name}</button>`).join('')}</div>
        ${iconButton('settings-close','close','Đóng')}
      </div>
      <div class="panel" role="tabpanel" id="panel-input" aria-labelledby="tab-input">
        ${field('Chơi bằng',choiceMarkup('device','Chơi bằng',pairs(deviceNames,['keys','2p','gamepad','touch'])))}
        <div id="bindings" class="bindings"></div>
        <p class="binding-foot" id="binding-foot"><span id="binding-note" role="status"></span><button type="button" class="link" id="binding-reset">Về mặc định</button></p>
        <div class="split" id="touch-options">
          ${field('Vị trí cần điều khiển',choiceMarkup('stick','Vị trí cần điều khiển',[['left','Trái'],['right','Phải']]))}
          ${field('Kích thước nút','<input type="range" id="size" min="44" max="76" aria-label="Kích thước nút">')}
        </div>
        <div class="split">${check('overlay','Luôn hiện nút cảm ứng','id="overlay-option"')}${check('capture','Giữ phím chơi cho game, không để trình duyệt dùng','id="capture-option"')}</div>
      </div>
      <div class="panel" role="tabpanel" id="panel-picture" aria-labelledby="tab-picture" hidden>
        ${field('Góc nhìn',choiceMarkup('camera','Góc nhìn',pairs(cameraNames,[...cameraModes])))}
        <div class="split">${field('Ánh sáng',choiceMarkup('daylight','Ánh sáng',daylight))}${field('Thời tiết',weather)}</div>
        ${field('Sơ đồ đội hình 3D',choiceMarkup('board','Sơ đồ đội hình 3D',pairs(boardNames)))}
        ${check('autoSkip','Luôn bỏ qua đoạn xem lại')}
        ${check('fullscreen','Toàn màn hình')}
      </div>
      <div class="panel" role="tabpanel" id="panel-sound" aria-labelledby="tab-sound" hidden>
        ${check('sound','Âm thanh')}
        ${check('music','Nhạc nền')}
      </div>
      <div class="panel" role="tabpanel" id="panel-language" aria-labelledby="tab-language" hidden>
        ${choiceMarkup('language','Ngôn ngữ',Object.entries(languages),'languages')}
      </div>
    </div>
  </dialog>`

