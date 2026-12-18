const fs=require('fs'),vm=require('vm'),{createCanvas,loadImage}=require('@napi-rs/canvas'),assert=require('assert')
;(async()=>{
for(const id of ['mill','salt','pier']){
 const im=await loadImage(Buffer.from(fs.readFileSync('public/'+id+'.svg','utf8').replace('<svg ','<svg width="200" height="200" ')))
 const video=createCanvas(540,400),g=video.getContext('2d')
 Object.assign(video,{videoWidth:540,videoHeight:400,play:async()=>{},readyState:4})
 const stage=createCanvas(600,400),label={},els={'#stage':stage,'#sound':{},'#line':label,'#fallback':{hidden:true}}
 stage.style={}
 let tick,stopped=false
 const ctx=vm.createContext({console,isSecureContext:true,navigator:{mediaDevices:{getUserMedia:async()=>({getTracks:()=>[{stop(){stopped=true}}]})}},document:{addEventListener(){},querySelector:x=>els[x],createElement:x=>x==='video'?video:createCanvas(600,400)},requestAnimationFrame:f=>{tick=f},cancelAnimationFrame(){}})
 const run=s=>vm.runInContext(s,ctx)
 for(const f of ['cv','aruco','guide','scenes'])run(fs.readFileSync('public/'+f+'.js','utf8'))
 const events=[]
 await run('playScene')(id,true,x=>events.push(x),()=>events.push('done'))
 for(let i=0;i<=248;i++){
 g.fillStyle='white';g.fillRect(0,0,540,400)
 if(i!==15)g.drawImage(im,10+i,100)
 tick(i*100)
 if(i===15)assert(label.textContent.includes('Верните метку'))
 }
 run('closeScene()');assert(stopped)
 assert.deepEqual(events,['camera','marker','lost','finish','done'])
 await run('playScene')(id,false,x=>events.push(x),()=>events.push('done'))
 for(let i=0;i<=246;i++)tick(i*100)
 assert.deepEqual(events.slice(-3),['preview','previewEnd','done'])
 ctx.navigator.mediaDevices.getUserMedia=async()=>{throw {name:'NotAllowedError'}}
 await run('playScene')(id,true,x=>events.push(x),()=>{})
 assert(!els['#fallback'].hidden&&label.textContent.includes('запрещён'))
 console.log(id,events)
}
})()
