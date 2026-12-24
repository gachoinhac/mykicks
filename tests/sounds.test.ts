import assert from 'node:assert/strict'
import test from 'node:test'
import {createSong,createSound,RATE,songSeconds,soundNames} from '../client/src/game/sounds'

test('every sound is audible, finite and never clips',()=>{
  for (const name of soundNames) {
    const data=createSound(name)
    let peak=0,power=0
    for (const x of data) { assert.ok(Number.isFinite(x),name);peak=Math.max(peak,Math.abs(x));power+=x*x }
    assert.ok(peak>.15&&peak<1,`${name} peak ${peak}`)
    assert.ok(Math.sqrt(power/data.length)>.005,`${name} is nearly silent`)
  }
})

test('the song loops without a click',()=>{
  const [left,right]=createSong()
  assert.equal(left.length,Math.round(songSeconds*RATE))
  for (const side of [left,right]) {
    let step=0
    for (let i=1;i<side.length;i++) step=Math.max(step,Math.abs(side[i]-side[i-1]))
    assert.ok(Math.abs(side[0]-side[side.length-1])<=step*.6)
    assert.ok(side.every(x=>Number.isFinite(x)&&Math.abs(x)<=.81))
  }
})
