import {randomInt, randomUUID} from 'node:crypto'
import {performance} from 'node:perf_hooks'
import {WebSocket} from 'ws'
import {formats} from '../../shared/formats'
import {makeMatch, skipGoalBreak, step, watchingGoal, hz} from '../../shared/physics'
import {maxPlayers, version, type ServerMessage, type SkipVote} from '../../shared/protocol'
import {idle, type Format, type InputState, type Match} from '../../shared/types'
import {botInputs} from './botAI'

const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const graceMs=25_000
const frameMs=1000/hz
const inputTimeoutMs=300
const maxBufferedBytes=128*1024
const queueSize=12

interface Peer {
  room:Room
  id:number
  token:string
  socket:WebSocket|null
  expires:number
  lastSeq:number
  lastInputAt:number
  current:InputState
  pending:InputState[]
}
interface Room {
  code:string
  match:Match
  slots:Map<number,Peer>
  nextTeam:0|1
  /** Players who asked to skip the goal replay now showing. */
  skips:Set<number>
}

export function send(socket:WebSocket,message:ServerMessage) {
  if (socket.readyState===WebSocket.OPEN && socket.bufferedAmount<maxBufferedBytes) socket.send(JSON.stringify(message))
}

export class RoomManager {
  private readonly rooms=new Map<string,Room>()
  private readonly peers=new Map<WebSocket,Peer>()
  private readonly timer:ReturnType<typeof setInterval>
  private lastTick=performance.now()

  constructor(private readonly maxRooms:number) {
    this.timer=setInterval(()=>this.advance(),frameMs)
  }

  get size() {return this.rooms.size}

  dispose() {clearInterval(this.timer)}

  create(socket:WebSocket,format:Format,venue?:Match['venue']) {
    if (this.peers.has(socket)) return this.error(socket,'This connection is already in a room.')
    if (this.rooms.size>=this.maxRooms) return this.error(socket,'Room limit reached.')
    let code:string
    do {
      code=Array.from({length:6},()=>alphabet[randomInt(alphabet.length)]).join('')
    } while (this.rooms.has(code))
    this.rooms.set(code,{code,match:makeMatch(format,venue),slots:new Map(),nextTeam:0,skips:new Set()})
    this.join(socket,code)
  }

  join(socket:WebSocket,code:string,token?:string) {
    if (this.peers.has(socket)) return this.error(socket,'This connection is already in a room.')
    const room=this.rooms.get(code)
    if (!room) return this.error(socket,'Room not found.')
    this.expire(room,performance.now())
    if (token!==undefined) {
      const reserved=[...room.slots.values()].find(p=>p.token===token)
      if (!reserved) return this.error(socket,'Reconnect window expired.')
      this.attach(reserved,socket)
      return
    }
    const count=formats[room.match.format].count
    if (room.slots.size>=Math.min(count*2,maxPlayers)) return this.error(socket,'Room is full.')
    const available=(team:0|1)=>room.match.players
      .filter(p=>p.team===team && !room.slots.has(p.id))
      .sort((a,b)=>Number(a.keeper)-Number(b.keeper)||b.id-a.id)
    const player=available(room.nextTeam)[0]??available(room.nextTeam===0?1:0)[0]
    const peer:Peer={room,id:player.id,token:randomUUID(),socket:null,expires:0,lastSeq:0,lastInputAt:0,current:idle,pending:[]}
    room.slots.set(player.id,peer)
    room.nextTeam=player.team===0?1:0
    player.ack=0
    this.attach(peer,socket)
  }

  input(socket:WebSocket,input:InputState) {
    const peer=this.peers.get(socket)
    if (!peer || input.seq<=peer.lastSeq) return
    peer.lastSeq=input.seq
    peer.lastInputAt=performance.now()
    if (peer.pending.length===queueSize) peer.pending.shift()
    peer.pending.push(input)
  }

  voteSkip(socket:WebSocket) {
    const peer=this.peers.get(socket)
    if (peer && watchingGoal(peer.room.match)) peer.room.skips.add(peer.id)
  }

  /** Counts connected players only, so someone who dropped out cannot hold up the rest. */
  private settleSkips(room:Room):SkipVote|undefined {
    if (!watchingGoal(room.match)) {
      room.skips.clear()
      return
    }
    if (!room.skips.size) return
    const present=[...room.slots.values()].filter(peer=>peer.socket)
    const votes=present.filter(peer=>room.skips.has(peer.id)).length
    if (votes && votes===present.length) skipGoalBreak(room.match)
    return [votes,present.length]
  }

  disconnect(socket:WebSocket) {
    const peer=this.peers.get(socket)
    if (!peer) return
    this.peers.delete(socket)
    peer.socket=null
    peer.expires=performance.now()+graceMs
    peer.pending.length=0
    peer.current={...idle,seq:peer.room.match.players[peer.id].ack}
  }

  private attach(peer:Peer,socket:WebSocket) {
    if (peer.socket) {
      this.peers.delete(peer.socket)
      peer.socket.close(4001,'Session resumed on another socket')
    }
    peer.socket=socket
    peer.expires=0
    peer.lastInputAt=0
    peer.pending.length=0
    const player=peer.room.match.players[peer.id]
    player.held=0
    peer.current={...idle,seq:player.ack}
    peer.lastSeq=peer.current.seq
    this.peers.set(socket,peer)
    send(socket,{type:'welcome',v:version,code:peer.room.code,token:peer.token,player:peer.id,match:peer.room.match})
  }

  private error(socket:WebSocket,message:string) {
    send(socket,{type:'error',message})
  }

  private expire(room:Room,now:number) {
    for (const [id,peer] of room.slots) {
      if (!peer.socket && peer.expires<=now) room.slots.delete(id)
    }
  }

  private advance() {
    const now=performance.now()
    const frames=Math.min(5,Math.floor((now-this.lastTick)/frameMs))
    if (!frames) return
    this.lastTick=Math.max(this.lastTick+frames*frameMs,now-frameMs)
    for (const [code,room] of this.rooms) {
      this.expire(room,now)
      if (!room.slots.size) this.rooms.delete(code)
    }
    for (let frame=0;frame<frames;frame++) {
      for (const room of this.rooms.values()) {
        const humans=new Map<number,InputState>()
        for (const [id,peer] of room.slots) {
          if (!peer.socket) continue
          peer.current=peer.pending.shift()??peer.current
          humans.set(id,now-peer.lastInputAt>inputTimeoutMs?{...idle,seq:peer.current.seq}:peer.current)
        }
        const inputs=botInputs(room.match,humans)
        // The covering bot preserves the disconnected client's acknowledgement.
        for (const [id,peer] of room.slots) {
          const input=inputs.get(id)
          if (!peer.socket && input) input.seq=peer.current.seq
        }
        step(room.match,inputs)
        const skip=this.settleSkips(room)
        if (room.match.tick%3===0) {
          const data=JSON.stringify({type:'state',match:room.match,skip} satisfies ServerMessage)
          for (const peer of room.slots.values()) {
            const socket=peer.socket
            if (socket?.readyState===WebSocket.OPEN && socket.bufferedAmount<maxBufferedBytes) socket.send(data)
          }
        }
      }
    }
  }
}
