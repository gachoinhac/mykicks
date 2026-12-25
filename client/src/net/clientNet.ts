import {formats} from '../../../shared/formats'
import {clamp,hz,movePlayer,watchingGoal} from '../../../shared/physics'
import {version,type ClientMessage,type ServerMessage,type SkipVote} from '../../../shared/protocol'
import type {Format,InputState,Match,PlayerSnapshot} from '../../../shared/types'

export type NetStatus = 'idle' | 'connecting' | 'connected' | 'reconnecting' | 'offline'
type Request = Extract<ClientMessage,{type:'create'|'join'}>
const tickMs = 1000/hz
const interpolationTicks = 6
const reconnectGrace = 25_000
const maxPending = hz*2
const lerp = (a:number,b:number,t:number) => a+(b-a)*t
const playing = (match:Match) => match.remainingTicks > 0 && match.pause === 0

function defaultEndpoint() {
  const configured = import.meta.env.VITE_WS_URL?.trim()
  if (configured) return configured
  const url = new URL('/ws',location.href)
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:'
  return url.href
}

export class ClientNet {
  status: NetStatus = 'idle'
  code = ''
  error = ''
  player: number | null = null
  match: Match | null = null
  /** Votes to skip the goal replay now showing. */
  skip: SkipVote | null = null
  voted = false
  private socket: WebSocket | null = null
  private token = ''
  private seq = 0
  private pending: InputState[] = []
  private frames: Match[] = []
  private predicted: PlayerSnapshot | null = null
  private receivedAt = 0
  private renderTick = 0
  private drawnAt = 0
  private correctionX = 0
  private correctionZ = 0
  private retryId = 0
  private handshakeId = 0
  private retryUntil = 0
  private retryDelay = 300

  constructor(private readonly url=defaultEndpoint()) {}

  create(format:Format,venue?:Match['venue']) {
    this.disconnect()
    this.connect({v:version,type:'create',format,venue})
  }

  join(code:string) {
    this.disconnect()
    const normalized = code.trim().toUpperCase()
    if (!/^[A-Z2-9]{6}$/.test(normalized)) {
      this.fail('Mã phòng cần có 6 ký tự.')
      return
    }
    this.connect({v:version,type:'join',code:normalized})
  }

  disconnect() {
    this.closeSocket()
    window.clearTimeout(this.retryId)
    this.status = 'idle'
    this.error = this.code = this.token = ''
    this.player = null
    this.match = null
    this.skip = null
    this.voted = false
    this.predicted = null
    this.frames = []
    this.pending = []
    this.seq = 0
    this.retryUntil = 0
    this.retryDelay = 300
  }

  private closeSocket() {
    window.clearTimeout(this.handshakeId)
    const socket = this.socket
    this.socket = null
    socket?.close()
  }

  private fail(message:string) {
    this.closeSocket()
    window.clearTimeout(this.retryId)
    this.status = 'offline'
    this.error = message
    this.retryUntil = 0
  }

  private connect(request:Request) {
    const resume = request.type === 'join' && !!request.token
    window.clearTimeout(this.retryId)
    this.status = resume ? 'reconnecting' : 'connecting'
    this.error = ''
    let socket: WebSocket
    try {
      socket = new WebSocket(this.url)
    } catch {
      this.fail('Địa chỉ máy chủ không hợp lệ.')
      return
    }
    this.socket = socket
    this.handshakeId = window.setTimeout(() => {
      if (this.socket !== socket) return
      this.closeSocket()
      this.onDisconnect()
    },resume ? Math.min(4000,Math.max(0,this.retryUntil-Date.now())) : 4000)
    socket.onopen = () => {
      if (this.socket === socket) socket.send(JSON.stringify(request))
    }
    socket.onmessage = event => {
      if (this.socket !== socket || typeof event.data !== 'string') return
      try {
        this.receive(JSON.parse(event.data) as ServerMessage)
      } catch {
        this.fail('Phản hồi máy chủ không hợp lệ.')
      }
    }
    socket.onclose = event => {
      if (this.socket !== socket) return
      this.closeSocket()
      if (event.code === 4001) {
        this.fail('Phòng đã được mở ở một phiên khác.')
        return
      }
      this.onDisconnect()
    }
  }

  private onDisconnect() {
    if (!this.code || !this.token) {
      this.fail('Không kết nối được máy chủ.')
      return
    }
    const now = Date.now()
    if (!this.retryUntil) this.retryUntil = now+reconnectGrace
    if (now >= this.retryUntil) {
      this.fail('Đã quá thời gian kết nối lại.')
      return
    }
    this.status = 'reconnecting'
    this.retryId = window.setTimeout(() => {
      if (Date.now() >= this.retryUntil) {
        this.fail('Đã quá thời gian kết nối lại.')
        return
      }
      this.connect({v:version,type:'join',code:this.code,token:this.token})
    },Math.min(this.retryDelay,Math.max(80,this.retryUntil-now-350)))
    this.retryDelay = Math.min(2500,this.retryDelay*1.6)
  }

  private receive(message:ServerMessage) {
    switch (message.type) {
      case 'error':
        this.fail(message.message)
        break
      case 'welcome': {
        const own = message.match.players.find(player => player.id === message.player)
        if (message.v !== version || !own) {
          this.fail('Phiên bản máy chủ không tương thích.')
          return
        }
        window.clearTimeout(this.handshakeId)
        this.status = 'connected'
        this.code = message.code
        this.token = message.token
        this.player = message.player
        this.seq = own.ack
        this.pending = []
        this.frames = []
        this.predicted = null
        this.retryUntil = 0
        this.retryDelay = 300
        this.accept(message.match)
        break
      }
      case 'state':
        if (this.status === 'connected' && this.match && message.match.tick > this.match.tick) {
          this.accept(message.match)
          this.skip = message.skip ?? null
          if (!watchingGoal(message.match)) this.voted = false
        }
    }
  }

  private accept(match:Match) {
    const own = match.players.find(player => player.id === this.player)
    if (!own) return
    const previous = this.predicted
    const changedRound = this.match !== null && this.match.round !== match.round
    const running = !changedRound && playing(match) && this.match !== null && playing(this.match) && this.frames.length > 0
    if (changedRound) this.frames = []
    this.match = match
    this.receivedAt = performance.now()
    if (!this.frames.length) {
      this.renderTick = match.tick-interpolationTicks
      this.drawnAt = this.receivedAt
    }
    this.frames.push(match)
    if (this.frames.length > 9) this.frames.shift()
    this.pending = changedRound || !playing(match) ? [] : this.pending.filter(input => input.seq > own.ack)
    this.predicted = {...own}
    if (playing(match)) {
      for (const input of this.pending) movePlayer(this.predicted,input,formats[match.format],match.ball.owner === own.id)
    }
    const dx = previous ? previous.x-this.predicted.x+this.correctionX : 0
    const dz = previous ? previous.z-this.predicted.z+this.correctionZ : 0
    const smooth = running && Math.hypot(dx,dz)<2.5
    this.correctionX = smooth ? dx : 0
    this.correctionZ = smooth ? dz : 0
  }

  /** Asks the room to skip the replay. Play resumes once every connected player agrees. */
  voteSkip() {
    const socket = this.socket
    if (this.voted || this.status !== 'connected' || !this.match || !watchingGoal(this.match) || socket?.readyState !== WebSocket.OPEN) return
    this.voted = true
    socket.send(JSON.stringify({v:version,type:'skip'} satisfies ClientMessage))
  }

  update(input:InputState): Match | null {
    const socket = this.socket
    if (this.status !== 'connected' || !this.match || !socket || socket.readyState !== WebSocket.OPEN) return this.match
    if (socket.bufferedAmount > 32_768) return this.match
    const sample = {...input,seq:++this.seq}
    const message: ClientMessage = {v:version,type:'input',input:sample}
    socket.send(JSON.stringify(message))
    if (this.predicted && playing(this.match)) {
      this.pending.push(sample)
      if (this.pending.length > maxPending) this.pending.shift()
      movePlayer(this.predicted,sample,formats[this.match.format],this.match.ball.owner === this.player)
    }
    return this.match
  }

  draw(): Match | null {
    const latest = this.match
    if (!latest || latest.remainingTicks === 0) return latest
    const now = performance.now()
    const elapsed = Math.max(0,now-this.drawnAt)
    this.drawnAt = now
    const advance = Math.min(100,elapsed)/tickMs
    const ideal = latest.tick-interpolationTicks+(now-this.receivedAt)/tickMs
    const adjustment = clamp((ideal-this.renderTick-advance)*.12,-advance*.22,advance*.22)
    this.renderTick = Math.min(latest.tick,Math.max(this.frames[0].tick-interpolationTicks,this.renderTick+advance+adjustment))
    const decay = Math.exp(-elapsed/80)
    this.correctionX *= decay
    this.correctionZ *= decay
    const target = this.renderTick
    const nextIndex = this.frames.findIndex(frame => frame.tick >= target)
    const b = nextIndex < 0 ? latest : this.frames[nextIndex]
    const a = nextIndex < 0 ? latest : this.frames[Math.max(0,nextIndex-1)]
    const restartTransition=Boolean(a.restart)!==Boolean(b.restart)
    const blend = a === b || restartTransition || (a.pause > 0 && b.pause === 0) ? 1 : clamp((target-a.tick)/(b.tick-a.tick),0,1)
    const players = b.players.map((p,index) => {
      if (p.id === this.player && this.predicted && playing(b)) {
        return {...this.predicted,x:this.predicted.x+this.correctionX,z:this.predicted.z+this.correctionZ}
      }
      const previous = a.players[index]
      const q = previous?.id === p.id ? previous : a.players.find(candidate=>candidate.id===p.id) ?? p
      const angle = Math.atan2(Math.sin(p.facing-q.facing),Math.cos(p.facing-q.facing))
      return {...p,x:lerp(q.x,p.x,blend),z:lerp(q.z,p.z,blend),facing:q.facing+angle*blend}
    })
    const ball = {...b.ball,x:lerp(a.ball.x,b.ball.x,blend),y:lerp(a.ball.y,b.ball.y,blend),z:lerp(a.ball.z,b.ball.z,blend)}
    const local = players.find(player=>player.id===this.player)
    if (local && latest.ball.owner === this.player && playing(latest) && playing(b)) {
      ball.owner = this.player
      ball.x = local.x+Math.cos(local.facing)*.68
      ball.z = local.z+Math.sin(local.facing)*.68
      ball.y = latest.ball.y
    }
    return {...b,players,ball}
  }
}
