import {createServer} from 'node:http'
import {performance} from 'node:perf_hooks'
import {WebSocketServer, WebSocket} from 'ws'
import {decode, version} from '../../shared/protocol'
import {RoomManager,send} from './roomManager'

function integer(name:string,fallback:number,min:number,max:number) {
  const value=process.env[name]
  if (value===undefined) return fallback
  const n=Number(value)
  if (!Number.isInteger(n) || n<min || n>max) throw new Error(`Invalid ${name}`)
  return n
}

const port=integer('PORT',8797,0,65535)
const host=process.env.HOST??'0.0.0.0'
const allowedOrigins=new Set((process.env.ALLOWED_ORIGINS??'').split(',').map(o=>o.trim()).filter(Boolean))
const rooms=new RoomManager(integer('MAX_ROOMS',100,1,10000))
const maxSockets=integer('MAX_SOCKETS',300,1,20000)
const server=createServer((request,response)=>{
  if (request.method==='GET' && (request.url==='/health' || request.url==='/healthz')) {
    response.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'})
    response.end(JSON.stringify({ok:true,version,rooms:rooms.size}))
    return
  }
  response.writeHead(404).end()
})
const wss=new WebSocketServer({noServer:true,maxPayload:1024,perMessageDeflate:false})

server.on('upgrade',(request,socket,head)=>{
  const path=request.url?.split('?')[0]
  const origin=request.headers.origin
  const forbidden=allowedOrigins.size>0 && (!origin || !allowedOrigins.has(origin))
  if (path!=='/ws' || forbidden || wss.clients.size>=maxSockets) {
    const status=path!=='/ws'?'404 Not Found':forbidden?'403 Forbidden':'503 Service Unavailable'
    socket.end(`HTTP/1.1 ${status}\r\nConnection: close\r\n\r\n`)
    return
  }
  wss.handleUpgrade(request,socket,head,ws=>wss.emit('connection',ws))
})

const alive=new WeakSet<WebSocket>()
wss.on('connection',socket=>{
  alive.add(socket)
  socket.on('pong',()=>alive.add(socket))
  socket.on('error',()=>socket.terminate())
  socket.on('close',()=>rooms.disconnect(socket))
  let at=performance.now()
  let budget=120
  socket.on('message',(raw,binary)=>{
    const now=performance.now()
    budget=Math.min(120,budget+(now-at)*.09)
    at=now
    if (budget<1) return socket.close(1008,'Message rate exceeded')
    budget--
    const message=binary?null:decode(raw.toString())
    if (!message) {
      send(socket,{type:'error',message:'Invalid message or protocol version.'})
      return
    }
    if (message.type==='create') rooms.create(socket,message.format,message.venue)
    else if (message.type==='join') rooms.join(socket,message.code,message.token)
    else if (message.type==='skip') rooms.voteSkip(socket)
    else rooms.input(socket,message.input)
  })
})

const heartbeat=setInterval(()=>{
  for (const socket of wss.clients) {
    if (!alive.delete(socket)) socket.terminate()
    else socket.ping()
  }
},10_000)
function shutdown() {
  clearInterval(heartbeat)
  rooms.dispose()
  for (const socket of wss.clients) socket.terminate()
  wss.close()
  server.close()
}
process.once('SIGINT',shutdown)
process.once('SIGTERM',shutdown)
server.listen(port,host,()=>{
  const address=server.address()
  console.log(`myKicks multiplayer listening on ${host}:${typeof address==='object'&&address?address.port:port}`)
})
