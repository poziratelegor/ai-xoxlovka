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
 const clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>clamp(v)**2*(3-2*clamp(v))
 const chapter=Math.min(2,Math.floor(t/8)),s=t-8*chapter
 const sin=Math.sin,cos=Math.cos,pi=Math.PI
 function wash(y,h,a,b){
 const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);rect(0,y,600,h,g)
 }
 function beam(x,y,w,h,col=wood){
 rect(x,y,w,h,col);rect(x,y,w,2,'#f2c08088');rect(x,y+h-3,w,3,'#22170988')
 for(let j=0;j<6;j++)rect(x+w*(.1+.12*j),y+h*(.27+.37*sin(j*9)**2),w*.09,1,'#2c201d66')
 }
 function cabin(x,y,w,h){
 for(let j=0;j<10;j++){beam(x,y+j*h/10,w,h/10,j%2?'#a85f34':'#b57444');oval(x+4,y+(j+.5)*h/10,5,h/20,'#eab875')}
 poly(ink,x-13,y,x+w*.47,y-w*.29,x+w+16,y);poly('#855036',x+6,y-4,x+w*.47,y-w*.23,x+w-7,y-4)
 rect(x+w*.39,y+h*.51,w*.23,h*.49,ink)
 }
 function sky(){
 wash(0,300,'#84babb','#ffdaa0');oval(456,91,52,52,'#ffeac0')
 for(let i=0;i<7;i++){let x=(i*139+t*6)%730-90,y=53+i%3*38;oval(x,y,65,5,'#fff6d895');oval(x-15,y-5,27,10,'#fff6d895')}
 for(let i=0;i<60;i++){
 const x=i*11,y=196+26*sin(i*.19)+23*sin(i*3)
 poly(i%2?'#6f8873':'#577566',x-37,286,x,y,x+37,286)
 }
 for(let i=0;i<4;i++){const x=490-i*25+t%8*5,y=66+i%2*16;line(x-8,y+4*sin(t*4+i),x,y+4,pine,2);line(x,y+4,x+9,y+3*sin(t*4+i),pine,2)}
 }
 function interior(){
 wash(0,400,'#281e1b','#805035')
 for(let i=0;i<18;i++)beam(0,i*23,600,23,i%2?'#613926':'#6f422e')
 for(const x of [28,506]){rect(x,43,66,122,ink);rect(x+5,48,56,110,'#ffda93');rect(x+30,43,7,120,ink);rect(x,94,66,8,ink);poly('#ffdc8e29',x,151,x+61,61,x+172,384,x+84,385)}
 for(let j=0;j<60;j++)oval((j*71+sin(j+t)*11)%600,(j*47+400-t*8%400)%400,1.5,1.5,'#ffe4a977')
 }
 function wheel(x,y,r,angle,n,col){
 spin(x,y,angle,()=>{
 for(let j=0;j<n;j++)spin(0,0,j*pi*2/n,()=>{rect(-8,-r-10,16,25,ink);rect(-6,-r-10,12,22,col)})
 for(let j=0;j<8;j++)spin(0,0,j*pi/4,()=>beam(0,-7,r,14,col))
 c.strokeStyle=col;c.lineWidth=17;c.beginPath();c.arc(0,0,r-8,0,pi*2);c.stroke()
 oval(0,0,25,25,ink);oval(0,0,18,18,gold);rect(-8,-8,16,16,red)
 })
 }
 function water(y){
 wash(y,400-y,'#82b7b0','#215862')
 for(let j=0;j<50;j++){let x=(j*89+t*13)%685-60;rect(x,y+6+j*39%(395-y),j%2?32:55,2,j%3?'#f4edc96e':'#173f4899')}
 }
 function shine(x,y,r,col){
 const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#f6ac3600');rect(x-r,y-r,2*r,2*r,g)
 }
 function dust(x,y,k){
 for(let j=0;j<36;j++){
 const f=(s*1.4+j*.137)%1
 oval(x+sin(j*9)*k*f,y+f*90,2.5,3.5,j%2?cream:gold)
 }}
 function pipes(){
 sky();rect(0,267,600,150,'#a99a66')
 cabin(38,97,112,200);cabin(364,166,184,122)
 rect(51,117,82,172,ink);rect(74,205,30,185,'#366975')
 rect(80,211,12,170,'#95cfd1')
 rect(84,134+cos(s*4)*22,9,126,gold)
 wheel(91,155,29,s*2,9,wood)
 beam(102,204,278,15);rect(104,205,275,7,'#60b9be')
 for(let i=0;i<9;i++)rect(105+(i*33+80*s)%266,205,10,3,cream)
 rect(337,213,223,144,ink);rect(346,220,205,125,'#316269')
 let top=314-81*smooth(s/4)
 rect(346,top,205,344-top,'#83c9c4')
 for(let j=0;j<42;j++){const f=smooth((s-2-j%7*.3)/4);oval(352+(j*43)%190,top+5+(335-top)*(f+(1-f)*((j*13)%20)/22),3,3,ink)}
 beam(327,349,246,19);rect(195,218,13,102,wood);rect(0,362,172,30,ink)
 for(let i=0;i<6;i++)rect(83,231+(i*26+160-s*20)%140,6,9,'#efefc7')
 }
 function furnace(){
 interior();rect(128,225,344,140,'#311d19')
 for(let j=0;j<6;j++){beam(128,250+j*19,57,19,'#9f4b32');beam(415,250+j*19,57,19,'#9f4b32')}
 shine(302,325,161,'#ff9822')
 for(let i=0;i<19;i++){let x=198+i*11;poly(i%2?'#ffd776':'#f46926',x-13,347,x+12*sin(t*5+i),290+24*sin(t*7+i),x+13,347)}
 beam(164,348,270,12)
 for(const x of [158,439])line(x,0,x,219,ink,5)
 rect(118,210,364,47,'#272729');oval(300,212,182,28,'#161d23');oval(300,211,170,22,'#96c1b2')
 for(let i=0;i<24;i++)oval(153+i*13,210+9*sin(i*4),1+3*sin(i+t*5)**2,2,cream)
 for(let j=0;j<44;j++){
 let f=(j*.133+t*.26)%1;c.globalAlpha=(1-f)*.55*clamp(s/3)
 oval(157+j*6.4+sin(j+t)*18,209-f*213,9+f*32,15+f*32,cream)
 }c.globalAlpha=1
 man(76,322,.18+.13*sin(t*2),red);line(112,245,270+32*cos(t*2),218,gold,6)
 c.save();c.translate(600,0);c.scale(-1,1);man(81,324,.2+.15*cos(t),cream);line(122,252,238,213+sin(t)*9,gold,6);c.restore()
 }
 function crystals(){
 interior();beam(121,99,364,23);rect(126,121,11,162,wood);rect(466,121,11,162,wood)
 oval(303,303,244,67,ink);oval(303,299,230,57,'#779d94')
 function crystal(x,y,r){
 poly('#fff5dc',x-r,y,x,y-r,x+r,y,x,y+r)
 poly('#a8c9c7',x-r,y,x,y+r,x,y)
 poly('#d4e3cf',x+r,y,x,y+r,x,y)}
 for(let j=0;j<98;j++){
 const x=129+(j*47)%330,y=284+39*sin(j*6.1)
 const f=smooth((s-2-j%15*.2)/2.4)
 const r=clamp((s+.2-j%9*.16)/2)*10
 crystal(x,y+(91-35*sin((x-129)/330*pi)-j%13-y)*f,r)
 }
 let f=smooth((s-2)/3);spin(320,320-f*222,-.4+f*.7,()=>{beam(-32,-5,272,11);poly('#b87546',-85,-29,-8,-23,13,18,-90,19)})
 for(let i=0;i<20;i++)oval(127+(i*73)%356,245-((t*25+i*13)%138),13,21,'#fff6df29')
 }
 function port(){
 sky();const level=318-smooth((t-6)/6)*57;water(level)
 for(let j=0;j<5;j++){let x=24+j*41;for(let i=0;i<7;i++)beam(x,232+i*14,31,14,'#67452e')}
 cabin(24,98,180,140);beam(11,235,257,16)
 if(chapter===0){
 rect(35,108,157,121,'#463328')
 for(let j=0;j<3;j++){const x=38+52*j;poly(cream,x,226,x+23,209-j*14-s*5,x+48,226);rect(x-2,108,6,121,wood)}
 beam(123,51,161,12);rect(148,61,21,69,ink);bag(169,33);dust(159,114,11)
 return
 }
 const x=220+(1-smooth(s/7))*(chapter===1?395:0)
 spin(x,level-257+sin(t*3)*2,0,()=>{
 poly(ink,0,251,365,251,331,317,44,317)
 for(let k=0;k<4;k++)beam(14+k*8,258+k*13,337-k*15,13,k===3?red:wood)
 rect(238,188,76,64,cream);beam(228,178,94,13,red);rect(257,201,31,26,pine);rect(211,58,6,199,ink)
 poly(red,217,59,270,77+6*sin(t*4),217,92)
 line(214,89,326,252,ink,2);line(214,89,76,252,ink,2)
 man(175,250,.12*sin(t*2),pine)
 for(let j=0;j<3;j++)if(chapter===2&&s>=2.45*(j+1))bag(140-40*j,225)
 })
 if(chapter===2){
 line(168,234,295,257,wood,10)
 for(let j=0;j<3;j++){
 const f=clamp((s-j*2.45)/2.45)
 if(f>=1||f<=0)continue
 man(120+f*(202-j*39),235+19*f,.22,j%2?cream:red,10*sin(t*13));bag(156+f*(202-j*39),169+19*f)
 }}
 for(let j=0;j<3;j++)bag(39+j*40,210)
 }
 c.clearRect(0,0,600,400);c.save();c.beginPath();c.roundRect(4,4,592,392,23);c.clip()
 rect(0,0,600,400,'#f5d9a7')
 if(id==='mill'){
 if(!chapter){
 sky();rect(0,263,600,140,'#b49f64')
 for(let j=0;j<280;j++){const x=j*79%600,y=285+j*59%130;line(x,y,x+5+sin(j+t*3)*5,y-14,j%2?'#edd295':'#9a874b',2)}
 cabin(180,142,178,200)
 const f=smooth((s-1)/3)
 poly(ink,153,147,253,42,392,147)
 poly('#885237',155,145,253,42,294,145)
 line(286,103,351+131*f,312,wood,10);man(368+131*f,345,-.16,red,9*sin(t*9)*sin(f*pi))
 for(let i=0;i<6;i++)line(20+(s*94+i*67)%480,54+i*33,95+(s*94+i*67)%480,54+i*33,'#fff7dcaa',3)
 spin(256-34*f,146,0,()=>{
 c.scale(.28+.72*f,1)
 for(let i=0;i<4;i++)spin(0,0,.53+i*pi/2+Math.max(0,s-2)**1.5*.54,()=>{beam(0,-5,142,10,ink);rect(35,3,107,29,'#be4d32');for(let k=0;k<8;k++)rect(36+k*14,1,3,32,gold)})
 oval(0,0,16,16,gold);oval(0,0,8,8,ink)})
 }else if(chapter===1){
 interior();beam(0,134,297,33);for(let j=0;j<6;j++)rect((j*42+s*76)%235,145,18,6,gold)
 beam(396,230,29,171);wheel(254,148,106,t*.95,24,'#ce8247')
 spin(414,245,0,()=>{c.scale(1,.62);wheel(0,0,81,-t*.95*24/18,18,gold)})
 shine(347,207,44+14*sin(t*3),'#ffea9cbb')
 for(let i=0;i<4;i++)rect(405,271+(i*31+t*51)%117,10,12,gold)
 }else{
 interior();poly(wood,176,15,418,15,318,125,270,125);beam(161,12,267,24);dust(294,119,10)
 for(let k=0;k<2;k++){
 const y=272-k*61
 rect(114,y,367,46,ink);oval(298,y+46,184,41,'#574940');oval(298,y,184,41,k?'#c7b499':'#928373')
 for(let i=0;i<24;i++){let a=i*pi/12+(k?t*1.3:0);if(sin(a)>0)rect(290+176*cos(a),y+39*sin(a),14,41,'#92816f')
 if(k)line(298+31*cos(a),y+9*sin(a),298+174*cos(a),y+39*sin(a),'#756652',2)}
 }
 oval(298,211,29,8,ink);line(436,271,536,312,wood,17);dust(529,308,11);bag(523,380)
 }
 }else if(id==='salt')[pipes,furnace,crystals][chapter]()
 else port()
 const fade=Math.min(clamp(s*3+.15),clamp((8-s)*3))
 if(chapter&&s<.4)rect(0,0,600,400,'rgba(32,27,21,'+(1-fade)+')')
 c.restore()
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
 let paused=false,completed=false,shown=-1
 const hold=document.querySelector('#hold'),bar=document.querySelector('#bar')
 const chapters=document.querySelectorAll?.('[data-chapter]')||[]
 if(hold)hold.onclick=()=>{paused=!paused;hold.textContent=paused?'Продолжить':'Пауза'}
 chapters.forEach((b,i)=>b.onclick=()=>{
 if(dead)return
 elapsed=i*8;paused=false;hold.textContent='Пауза'
 if(ended&&!ar)raf=requestAnimationFrame(frame)
 ended=false
 })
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
 const border=document.querySelector('#frame')
 if(border)border.hidden=!!marker
 if(!marker){label.textContent=found?'Пауза. Верните метку в рамку, чтобы продолжить.':'Наведите камеру на метку этой точки целиком';raf=requestAnimationFrame(frame);return}
 }
 const lever=document.querySelector('#lever')
 const power=lever?Number(lever.value)/100:1
 const rate=id==='mill'?Math.cos((1-power)*Math.PI/2):power
 if(!paused)elapsed=Math.min(24,elapsed+dt*(rate<.001?0:rate))
 const chapter=Math.min(2,Math.floor(elapsed/8))
 if(bar)bar.style.width=(elapsed/24*100)+'%'
 if(chapter!==shown){shown=chapter;chapters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chapter)))}
 illustrate(art.getContext('2d'),id,elapsed)
 c.save()
 if(ar){
 const [a,b,d,e]=marker.corners
 // Local basis from opposite edges, centered on marker.
 c.setTransform((b.x-a.x+d.x-e.x)/800,(b.y-a.y+d.y-e.y)/800,(e.x-a.x+d.x-b.x)/800,(e.y-a.y+d.y-b.y)/800,(a.x+b.x+d.x+e.x)/4,(a.y+b.y+d.y+e.y)/4)
 c.translate(-300,-200)
 }else{c.clearRect(0,0,600,400)}
 c.drawImage(art,0,0);c.restore()
 if(audio?.state==='running'&&beat!==Math.floor(elapsed*2)&&!ended&&!paused){
 beat=Math.floor(elapsed*2);const o=audio.createOscillator(),g=audio.createGain()
 o.type=id==='salt'?'triangle':'sine';o.frequency.value=({mill:[196,294,392,330,247,294],salt:[130,196,247,196,330,247],pier:[147,220,294,370,330,220]})[id][beat%6];g.gain.setValueAtTime(.07,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.36);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.4)
 }
 const text=rate<.001?'Движение остановилось. Сдвиньте ползунок вправо.':(elapsed>=24?'Готово · ':'')+stories[id].chapters[chapter][1];if(label.textContent!==text)label.textContent=text
 if(elapsed>=24&&!ended){ended=true;if(!completed){completed=true;emit(ar?'finish':'previewEnd');finish()}}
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
 if(document.querySelector('#frame'))document.querySelector('#frame').hidden=true;canvas.hidden=true;canvas.style.display='none';document.querySelector('#fallback').hidden=false
 }
}
