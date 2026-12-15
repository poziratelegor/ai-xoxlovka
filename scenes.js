// Animated cut-paper illustrations, 600 × 400 local coordinates.
function illustrate(c,id,t){
 const ink='#382c23',wood='#985732',gold='#efbb69',cream='#fff0cf',red='#a23d32',pine='#25463e'
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const oval=(x,y,w,h,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
 function poly(color,...a){c.fillStyle=color;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()}
 function line(x,y,X,Y,color,w=4){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function spin(x,y,r,f){c.save();c.translate(x,y);c.rotate(r);f();c.restore()}
 function man(x,y,r,shirt,walk=0){
 spin(x,y,0,()=>{
 for(const k of [-1,1]){line(7*k,-42,k*(12+walk),0,ink,12);line(k*(12+walk)-4,0,k*(12+walk)+10,0,ink,7)}
 spin(0,-42,r,()=>{
 rect(-13,-55,26,59,shirt);rect(-14,-11,28,6,wood)
 oval(1,-67,13,16,gold);poly(ink,-12,-68,14,-73,7,-87,-12,-81);poly(ink,-9,-64,12,-59,5,-47)
 line(-3,-40,9,-20,shirt,12);line(9,-20,34,-26,shirt,11);oval(34,-26,6,6,gold)
 })
 })
 }
 function bag(x,y){oval(x,y,20,25,'#d8ad71');poly(gold,x-13,y-33,x+10,y-33,x,y-13);line(x-8,y-21,x+7,y-21,ink);line(x-10,y-9,x-13,y+12,cream,2)}
 c.clearRect(0,0,600,400)
 c.save();c.beginPath();c.roundRect(5,5,590,390,32);c.clip()
 rect(0,0,600,400,'#f2e1bf');oval(472,83,55,55,'#e9a354')
 for(let i=0;i<28;i++){let x=i*24,y=172+32*Math.sin(i*.52);poly('#98a189',x-50,267,x,y,x+50,267)}
 rect(0,260,600,140,'#c7b48a')
 if(id==='mill'){
 for(let y=118;y<342;y+=17){rect(100,y,148,16,wood);rect(100,y,148,3,'#b7794c')}
 poly(ink,74,120,168,32,273,120);rect(130,265,49,80,ink)
 for(let i=0;i<6;i++){const x=(i*104+t*83)%710-110;line(x,45+i*33,x+48,45+i*33,cream,3)}
 line(170,164,413,164,ink,15);line(400,160,400,319,wood,19)
 function gear(x,y,r,a){
 spin(x,y,a,()=>{for(let j=0;j<12;j++)spin(0,0,j*Math.PI/6,()=>rect(-6,-r-7,12,15,ink))
 oval(0,0,r,r,ink);oval(0,0,r-8,r-8,gold);for(let j=0;j<6;j++)spin(0,0,j*Math.PI/3,()=>rect(-4,-r,8,r,wood));oval(0,0,9,9,ink)})
 }
 gear(346,164,42,t*1.65);gear(406,219,35,-t*1.98+.16)
 for(let k=0;k<2;k++){
 let y=323-k*29
 rect(308,y,190,21,ink);oval(403,y+21,95,21,ink);oval(403,y,95,23,k?'#958675':'#beac90')
 for(let j=0;j<12;j++){let a=j*.524+(k?t*1.98:0);if(Math.sin(a)>0)rect(399+91*Math.cos(a),y+23*Math.sin(a),9,15,cream)}
 }
 oval(403,294,19,6,ink)
 for(let i=0;i<4;i++)spin(170,164,t*1.65+.45+i*Math.PI/2,()=>{rect(-5,-149,10,149,ink);rect(0,-147,33,104,red);for(let j=-142;j<-44;j+=15)rect(0,j,32,3,gold)})
 oval(170,164,16,16,gold)
 if(t>6)for(let j=0;j<20;j++)oval(502+j%5*5,323+(j*21+t*70)%56,3,3,cream)
 }else if(id==='salt'){
 rect(0,0,600,400,ink)
 for(let y=0;y<400;y+=28)rect(0,y,600,25,'#65422e')
 for(let x of [37,503]){rect(x,40,63,110,gold);rect(x+29,40,6,110,ink);rect(x,92,63,6,ink)}
 rect(0,326,600,74,wood);rect(165,251,272,103,ink)
 for(let i=0;i<12;i++){let x=195+i*19;poly(i%2?gold:'#e25d24',x-16,338,x+9*Math.sin(t*5+i),288+24*Math.sin(t*8+i),x+16,338)}
 rect(139,225,322,48,'#252922');oval(300,226,161,28,ink);oval(300,226,151,20,'#9eb9ae')
 for(let i=0;i<24;i++){let f=(i*.135+t*.29)%1;c.globalAlpha=(1-f)*.62*Math.min(1,t/2);oval(185+i*10+Math.sin(t+i)*18,216-f*190,11+f*21,15+f*27,cream)}c.globalAlpha=1
 for(let i=0;i<Math.max(0,t-5)*7;i++)oval(190+i*47%230,215+i*9%23,6,4,cream)
 line(101,190,263+Math.cos(t*2)*43,233,gold,7);man(97,312,.34+.11*Math.sin(t*2),red)
 c.save();c.translate(600,0);c.scale(-1,1);man(94,325,.14+.2*Math.cos(t),cream);line(140,253,232,219+Math.sin(t)*11,gold,7);c.restore()
 }else{
 rect(0,246,600,154,'#41716d')
 for(let i=0;i<27;i++){let x=(i*67+t*18)%650-50;line(x,258+i*31%137,x+32,258+i*31%137,'#abc3ae',2)}
 const x=218+Math.max(0,1-t/5)**2*282
 spin(x,Math.sin(t*3)*2,0,()=>{
 poly(ink,0,260,370,260,329,325,46,325);poly(wood,20,273,347,273,323,306,48,306)
 rect(243,193,77,69,cream);rect(230,182,102,14,red);rect(260,208,32,24,pine);rect(208,66,6,197,ink);poly(red,214,67,273,82,214,95)
 man(173,256,.1*Math.sin(t*2),pine)
 if(t>=7.5)bag(100,234);if(t>=9.9)bag(60,233)
 })
 for(let i=0;i<4;i++)rect(12+54*i,258,19,99,ink)
 rect(0,244,218,22,wood);rect(0,242,218,6,gold)
 bag(35,220);bag(71,220);bag(55,175)
 if(t>5)line(180,244,319,258,wood,9)
 const phase=Math.min(1,Math.max(0,(t-5)/2.5))
 const worker=116+phase*163
 man(worker,239+phase*10,.16,red,t>5&&phase<1?Math.sin(t*13)*10:0)
 if(phase<1)bag(worker+40,174+phase*20)
 man(43+Math.min(1,Math.max(0,(t-7.5)/2.4))*197,243,.14,cream,Math.sin(t*9)*6)
 if(t>7.5&&t<9.9)bag(82+(t-7.5)*82,180)
 }
 c.restore()
}
const captions={
 mill:['Ветер вращает крылья','Вал передаёт движение шестерням','Верхний жернов растирает зерно в муку'],
 salt:['Под чреном разводят огонь','Вода из рассола испаряется','Остаются кристаллы соли'],
 pier:['Баржа приближается к пристани','Рабочие укладывают сходни','Мешки переносят на борт']
}
let closeScene=()=>{}
async function playScene(id,ar,emit,finish){
 const canvas=document.querySelector('#stage'),c=canvas.getContext('2d'),label=document.querySelector('#line')
 const art=document.createElement('canvas');art.width=600;art.height=400
 const video=document.createElement('video');video.muted=true;video.playsInline=true
 let stream,raf,audio,dead=false,found=false,elapsed=0,prev=0,last=-100,marker,beat=-1,ended=false
 const detector=new AR.Detector({dictionaryName:'ARUCO_MIP_36h12',maxHammingDistance:2})
 function stop(){dead=true;cancelAnimationFrame(raf);stream?.getTracks().forEach(t=>t.stop());audio?.close();video.srcObject=null}
 closeScene=stop
 document.querySelector('#sound').onclick=async function(){
 if(!audio){audio=new AudioContext();await audio.resume()}else if(audio.state==='running')await audio.suspend();else await audio.resume()
 this.textContent=audio.state==='running'?'Выключить звук':'Включить звук'
 }
 function frame(now){
 const dt=Math.min(.1,(now-prev)/1000);prev=now
 if(ar){
 if(video.readyState<2){raf=requestAnimationFrame(frame);return}
 const w=canvas.width=540,h=canvas.height=Math.round(w*video.videoHeight/video.videoWidth)
 c.drawImage(video,0,0,w,h)
 if(now-last>75){
 last=now
 const old=marker
 marker=detector.detect(c.getImageData(0,0,w,h)).find(m=>m.id===17+['mill','salt','pier'].indexOf(id))
 if(old&&!marker)emit('lost')
 if(marker&&!found){found=true;emit('marker')}
 }
 if(!marker){label.textContent='Наведите камеру на метку этой точки целиком';raf=requestAnimationFrame(frame);return}
 }
 elapsed=Math.min(11,elapsed+dt)
 illustrate(art.getContext('2d'),id,elapsed)
 c.save()
 if(ar){
 const [a,b,d,e]=marker.corners
 // Local basis from opposite edges, centered on marker.
 c.setTransform((b.x-a.x+d.x-e.x)/800,(b.y-a.y+d.y-e.y)/800,(e.x-a.x+d.x-b.x)/800,(e.y-a.y+d.y-b.y)/800,(a.x+b.x+d.x+e.x)/4,(a.y+b.y+d.y+e.y)/4)
 c.translate(-300,-200)
 }else{c.clearRect(0,0,600,400)}
 c.drawImage(art,0,0);c.restore()
 if(audio?.state==='running'&&beat!==Math.floor(elapsed*2)&&!ended){
 beat=Math.floor(elapsed*2);const o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=[196,294,392,330,247,294][beat%6];g.gain.setValueAtTime(.07,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.36);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.4)
 }
 label.textContent=(ended?'Готово · ':'')+captions[id][elapsed<4?0:elapsed<7?1:2]
 if(elapsed>=11&&!ended){ended=true;emit(ar?'finish':'previewEnd');finish()}
 if(!ended||ar)raf=requestAnimationFrame(frame)
 }
 try{
 if(ar){
 if(!isSecureContext)throw Error('Нужен HTTPS или localhost')
 if(!navigator.mediaDevices?.getUserMedia)throw Error('Браузер не поддерживает камеру')
 stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
 if(dead){stop();return}
 video.srcObject=stream;await video.play();if(dead)return;emit('camera')
 }else emit('preview')
 raf=requestAnimationFrame(frame)
 }catch(e){
 if(dead)return
 stop();emit('error')
 label.textContent=({NotAllowedError:'Доступ запрещён. Разрешите камеру в настройках сайта.',NotFoundError:'Камера не найдена.',NotReadableError:'Камера занята.'})[e.name]||e.message
 canvas.hidden=true;canvas.style.display='none';document.querySelector('#fallback').hidden=false
 }
}
