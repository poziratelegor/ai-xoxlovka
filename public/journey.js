// Numbers in routes correspond to printed point numbers, starting at one.
const programs=[
 ['Три истории Хохловки','От мельничного крыла до погрузки соли на Каме.',[1,2,3],35],
 ['Соль земли Пермской','Проследите путь рассола от скважины до баржи.',[14,13,2,3],25],
 ['Один день из жизни предков','Загляните во двор, найдите сени и узнайте, как берегли зерно.',[18,6,7,10,17],40],
 ['Инженеры прошлого','Разберите три задачи мастеров. Как поймать ветер, поднять воду и сохранить соль?',[1,14,3],30],
 ['Тайны Хохловки','Семейный поиск. Кто первым заметит самые важные детали построек?',[5,8,9,11,12],35]]
const notes=[
 ['Промыслы','Семья Рахмановых молола зерно под Очёром. Крылья этой мельницы можно было развернуть вместе с крышей.','Какой частью мельницы управлял рычаг?','Шатром с крыльями.'],
 ['Промыслы','В Никольской варнице рассол нагревали в плоской железной ёмкости. Жар печи служил ещё и для просушки соли.','Найдите, куда выходил пар.','Над крышей поднимается деревянная вытяжка.'],
 ['Промыслы','У воды стоит Никольский амбар. Здесь удобно представить, как соль отправляли вниз по Каме.','Что отделяет пол от сырой земли?','Бревенчатые клети.'],
 ['Вход','Здесь удобно собрать группу перед прогулкой. Сверьте схему с указателями и сохраните материалы, пока есть сеть.','Как узнать, что материалы доступны без связи?','На главной у скачанных сцен появится отметка «готово офлайн».'],
 ['Архитектура','Церковь из Тохтарева срубили в 1694 году. Пройдите взглядом вдоль здания от входа до алтаря.','Почему такую композицию называют «кораблём»?','Части здания вытянуты вдоль одной оси, как корпус судна.'],
 ['Быт','Избу из Яшкина сложили из сосновых брёвен. Углы лучше всего показывают, как держатся стены.','Поищите выступающие за угол концы брёвен.','При рубке «в обло» концы брёвен выступают наружу за место соединения.'],
 ['Быт','Двор соединяет жилую часть усадьбы и хозяйственные постройки. Представьте путь от двери избы до запасов зимой.','Зачем укрывать проходы под общей крышей?','Так легче работать в непогоду, а снег не заметает проходы.'],
 ['Архитектура','Башню из Торговища восстановили после пожара в 1905 году. В Хохловке она оказалась одной из первых построек.','Где четыре стороны превращаются в восемь?','Нижний сруб четырёхугольный. Над ним стоит восьмигранная часть с бойницами.'],
 ['Архитектура','Пожарное депо из Скобелевки построили в 1906 году. Пока внизу ждал обоз, наверху дежурили наблюдатели.','Что первым замечал дозорный днём?','Дым над крышами. Для раннего предупреждения над депо устроена вышка.'],
 ['Быт','В доме из Большой Гадьи по обе стороны сеней располагались жилые комнаты. Посмотрите, как повторяются окна.','Что разделяет две жилые половины дома?','Сени — проходное помещение между двумя избами.'],
 ['Архитектура','Колокольню из села Сыра построили в 1781 году. Её высота около 30 метров. Проследите, как сруб переходит в площадку звона.','Почему у площадки такие большие проёмы?','Через открытые проёмы звон свободно расходится вокруг.'],
 ['Архитектура','Церковь из села Янидор построена в 1702 году. В XX веке в здании некоторое время хранили зерно.','Что старше — эта церковь или Богородицкая?','Богородицкая старше на восемь лет. Она построена в 1694 году.'],
 ['Промыслы','Ларь служил отстойником между башней и варницей. При переезде в музей его погрузили на баржу целиком.','Что за светлые потёки на стенках?','Вода испарялась, а соль оставалась на просоленном дереве.'],
 ['Промыслы','Башня укрывала оборудование, которое поднимало солёную воду из скважины. Дальше рассол шёл в ларь.','Найдите путь воды из башни. Из чего сделана труба?','Рассол перемещался по деревянной трубе. Следующая остановка — ларь.'],
 ['Быт','На становище можно представить ночлег охотника вдали от деревни. Обратите внимание на очаг рядом с навесом.','Как называется костёр из длинных брёвен?','Нодья. Она может долго давать тепло во время ночлега.'],
 ['Быт','В овине сушили снопы, на гумне обмолачивали колосья. Обе работы предшествовали помолу.','Зачем было сушить снопы перед обмолотом?','Из сухих колосьев зерно отделяется легче.'],
 ['Быт','Общественный амбар из Хохловки построили в 1906 году. Зерно распределяли по восьми отдельным отсекам.','Как называлось такое отделение для зерна?','Сусек. Запасы в нём берегли от сырости, а для проветривания оставляли продухи.'],
 ['Быт','Усадьбу привезли из деревни Дёма. Её хозяин добывал камень для жерновов. Так история этого дома связана с мельницей.','Для чего мельнику два плоских камня?','Зерно растирается в зазоре между верхним и нижним камнями.']]
const stampNames=['Мельник','Солевар','Речник','Путник','Зодчий','Плотник','Хозяин двора','Дозорный','Пожарный','Хранитель дома','Звонарь','Летописец','Хранитель рассола','Мастер подъёма','Следопыт','Хлебороб','Хранитель зерна','Каменотёс']
const inFile=typeof standalone!=='undefined'
let book,route,mode,spot=0,currentDraft=false,currentTab='history',scannerStop=()=>{}
const keyBook=()=> 'kh-journal-'+U.id
function initBook(){
 book=JSON.parse(localStorage[keyBook()]||'null')||{stamps:[],saved:[],route:0,mode:'museum',size:'short',answers:{}}
 mode=book.mode;route=programs[book.route]
 if(book.route===0)route[2]=P.map(p=>['mill','salt','pier'].indexOf(p.id)+1)
}
function saveBook(){localStorage[keyBook()]=JSON.stringify(book)}
const nameAt=n=>n<=3?P.find(p=>p.id===places[n-1][3]).n:places[n-1][2]
const urlAt=n=>places[n-1][3]||'place?n='+n
const stamped=n=>book.stamps.includes(n)
const remaining=()=>route[2].filter(n=>!stamped(n))
const progress=()=>route[2].length-remaining().length+' из '+route[2].length
const timeFor=r=>mode==='museum'?'около '+r[3]+' мин':'около '+r[2].length*3+' мин'
const icons=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22Z M9 2V19 M15 5V22','M2 9V3H8M16 3H22V9M22 15V21H16M8 21H2V15M6 12H18','M12 6Q7 2 2 4V20Q7 18 12 22Q17 18 22 20V4Q17 2 12 6V22']
function navBar(){
 return '<nav class="dock">'+[['','Главная'],['map','Карта'],[mode==='museum'&&!inFile?'scanner':'routes',mode==='museum'&&!inFile?'Сканер':'Маршруты'],['journal','Дневник']].map(([k,title],i)=>'<a href="/'+k+'" '+(path===k?'aria-current="page"':'')+'><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'+title+'</a>').join('')+'</nav>'
}
function switcher(){return '<div class="seg">'+['museum','home'].map((k,i)=>btn('mode:'+k,i?'Я дома':'Я в музее',mode===k?'':'light')).join('')+'</div>'}
function itinerary(){
 return '<div class="stops">'+route[2].map((n,i)=>link(urlAt(n),(stamped(n)?'✓ ':String(i+1).padStart(2,'0')+'　')+nameAt(n)+(n===remaining()[0]?'  →':''),stamped(n)?'past':'')).join('')+'</div>'
}
function home(){
 const n=remaining()[0],museumMode=mode==='museum'
 layout(switcher()+'<section class="hero"><img src="/cover.jpg" alt=""><span class="eyebrow">Хохловка · Пермский край</span><h1>Ожившие<br>истории</h1><p>'+ (museumMode?'Найдите постройки на карте, наведите камеру на метку и загляните внутрь мельницы.':'Загляните под крышу мельницы, выпарите соль и отправьте груз по Каме. Камера не нужна.')+'</p><small>'+esc(route[0])+' · '+timeFor(route)+'</small>'+link(n?urlAt(n):'journal',n?(remaining().length===route[2].length?'Начать':'Продолжить')+' → '+nameAt(n):'Получить открытку →','btn')+'</section><div class="row"><h2>'+esc(route[0])+'</h2><b>'+progress()+'</b></div>'+itinerary()+'<p>'+link('routes','Выбрать другой маршрут →')+'</p><a class="maplink" href="/map"><div><b>Карта Хохловки</b><br>18 мест · 3 истории с AR</div><strong>↗</strong></a>'+(museumMode&&!inFile?box('<h3>Перед прогулкой</h3><p id="cached">Проверяем файлы…</p>'+btn('download','Скачать маршрут')):'')+'<h2>Три истории с анимацией</h2><div class="grid">'+P.map(p=>'<a class="card" href="/'+p.id+'"><img src="/'+p.image+'.jpg" alt=""><div class="pad"><b class="eyebrow">'+(access(p)?'Открыто':'Анимация по пропуску')+'</b><h3>'+esc(p.n)+'</h3>'+esc(stories[p.id].title)+'</div></a>').join('')+'</div><p class="muted">Время ориентировочное. Все тексты и задания бесплатны. Иллюстрации из паспорта проекта.</p>',true)
 if(museumMode&&!inFile)cacheStatus()
}
function routesPage(){
 layout('<h2>Выберите прогулку</h2>'+switcher()+programs.map((r,i)=>box('<b class="eyebrow">'+timeFor(r)+' · '+r[2].length+' '+(r[2].length===5?'остановок':'остановки')+' '+(book.route===i?' · выбран':'')+'</b><h3>'+esc(r[0])+'</h3><p>'+esc(r[1])+'</p><p class="muted">'+r[2].map(n=>esc(nameAt(n))).join(' → ')+'</p>'+btn('choose:'+i,'Выбрать маршрут',book.route===i?'':'red'))).join('')+'<small>Время рассчитано для демонстрации. На прогулке ориентируйтесь на разрешённые проходы.</small>')
}
function journal(){
 const done=!remaining().length
 layout('<p class="eyebrow">Дневник путешественника</p><h2>Паспорт исследователя</h2><b>'+esc(route[0])+' · '+progress()+'</b><p>Ответьте на вопрос в разделе «Задания», чтобы получить печать. Печати учитываются во всех прогулках на этом устройстве.</p><div class="seals">'+route[2].map(n=>'<a class="'+(stamped(n)?'earned':'')+'" href="/'+urlAt(n)+'"><strong>'+(stamped(n)?'✣':n)+'</strong>'+stampNames[n-1]+'<small>'+esc(nameAt(n))+'</small></a>').join('')+'</div>'+ (done?box('<h3>Прогулка завершена</h3><p>Сохраните открытку с вашими печатями.</p>'+btn('postcard','Скачать открытку','red')):link(urlAt(remaining()[0]),'Дальше · '+nameAt(remaining()[0]),'btn red'))+'<p>'+link('routes','Сменить маршрут')+'</p><h3>Все печати · '+book.stamps.length+' / 18</h3>'+book.stamps.map(n=>link(urlAt(n),stampNames[n-1])).join(' · ')+'<h3>Избранное</h3>'+ (book.saved.map(n=>'<p>'+link(urlAt(n),nameAt(n))+'</p>').join('')||'Нажмите «В избранное» на карточке экспоната.')+'<p class="muted">Дневник хранится только в этом браузере.</p>'+btn('clearbook','Очистить дневник'))
}
async function postcard(){
 const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=900
 const c=canvas.getContext('2d'),im=new Image();im.src=inFile?photos.cover:'/cover.jpg';await im.decode()
 c.fillStyle='#f3ebdd';c.fillRect(0,0,1200,900);c.drawImage(im,0,im.height*.15,im.width,im.width*.4,0,0,1200,480)
 c.fillStyle='#24372f';c.font='bold 30px Georgia';c.fillText('ХОХЛОВКА    /    '+new Date().toLocaleDateString('ru-RU'),54,543)
 c.font='58px Georgia';c.fillText(route[0],54,620,1090)
 route[2].forEach((n,i)=>{const x=600+(i-(route[2].length-1)/2)*220;c.fillStyle=c.strokeStyle='#a23d32';c.lineWidth=3;c.beginPath();c.arc(x,727,59,0,2*Math.PI);c.stroke();c.textAlign='center';c.font='65px serif';c.fillText('✣',x,749);c.font='22px Georgia';c.fillText(stampNames[n-1],x,831,210)})
 const a=document.createElement('a');a.download='Khokhlovka.png';a.href=canvas.toDataURL();a.click()
}
function onward(n){
 const j=route[2].indexOf(n)
 const other=[...route[2].slice(j+1),...route[2].slice(0,Math.max(j,0))].find(x=>!stamped(x))
 return other?link(urlAt(other),'Дальше · '+nameAt(other)+' →','btn'):link('journal',remaining().length?'К дневнику':'Забрать открытку →','btn red')
}
function award(n){
 if(currentDraft)return
 if(!stamped(n)){book.stamps.push(n);saveBook()}
 return '<section class="reward"><b>✣ Печать «'+stampNames[n-1]+'» получена</b><p>'+progress()+' · '+esc(route[0])+'</p>'+onward(n)+'</section>'
}
function readAloud(text,b){
 const voice=window.speechSynthesis
 if(!voice)return toast('Озвучивание недоступно. Прочитайте текст в карточке.')
 if(voice.speaking){voice.cancel();b.textContent='Слушать';return}
 const u=new SpeechSynthesisUtterance(text);u.lang='ru-RU';u.rate=.93
 u.onend=()=>b.textContent='Слушать';u.onerror=e=>{u.onend();if(!['interrupted','canceled'].includes(e.error))toast('Русский голос недоступен на этом устройстве')}
 b.textContent='Остановить';voice.speak(u)
}
function pointPage(n,draft=false,p=null){
 spot=n;currentDraft=draft;p=p||currentPoint()
 const id=places[n-1][3],s=stories[id],note=notes[n-1],title=p?.n||nameAt(n)
 const position=route[2].indexOf(n)
 const intro=p&&(draft||p.v>1)?p.text:s?.intro||note[1]
 const action=id&&access(p)&&mode==='museum'&&!inFile&&!draft?btn('ar',['Оживить мельницу','Оживить варницу','Оживить пристань'][n-1],'red'):''
 const buttons=!id?'':draft||access(p)?'<div class="stack">'+action+btn(draft?'test':'preview',mode==='home'||inFile?'Смотреть историю':'Смотреть без камеры',action?'light':'red')+'</div>'+(action?'<details><summary>Как навести камеру</summary>'+esc(p.hint)+'<p>'+link('print?point='+id,'Открыть метку')+'</p></details>':''):box('<b>Две анимации · '+C.price+' ₽</b><p>Демо. Списаний нет. Можно пройти все задания бесплатно.</p>'+btn('buy','Оформить гостевой пропуск','red'))
 layout('<div class="row"><small>'+esc(position<0?'Вне текущей прогулки':route[0]+' · '+(position+1)+' / '+route[2].length)+'</small>'+link('map?n='+n,'На карте')+'</div>'+(s?'<img class="storypic" alt="'+esc(title)+'" src="/'+p.image+'.jpg">':'')+'<div class="eyebrow">'+esc(s?s.origin:note[0])+' · '+(s?'3–5 мин':'1–2 мин')+'</div><h1 class="storytitle">'+esc(s?s.title:title)+'</h1><p>'+esc(intro)+'</p>'+buttons+'<div class="row start">'+btn('listen','Слушать')+btn('saveplace',book.saved.includes(n)?'★ В избранном':'☆ В избранное')+'</div><div class="tabs">'+['История','Устройство','Задания','Факты'].map((v,i)=>btn('tab:'+i,v)).join('')+'</div><div id="panel"></div><div id="reward"></div>'+(draft?btn('office','В редактор'):id&&!inFile?box('<details><summary>Оставить отзыв</summary><select id="review"><option>Всё получилось</option><option>Не видно метку</option><option>Не работает камера</option><option>Не загрузилась сцена</option><option>Нужна помощь</option></select><p>'+(U.contact?'Контакт · '+D.who+'@example.test':'Без контакта')+'</p>'+btn('review','Отправить отзыв')+'</details>'):''))
 showTab(location.hash==='#inside'?1:location.hash==='#ask'?3:location.hash==='#quiz'?2:0)
 if(stamped(n)&&!draft)$('#reward').innerHTML=award(n)
}
function detail(p,draft=false){pointPage(places.findIndex(x=>x[3]===p.id)+1,draft,p)}
function currentPoint(){return currentDraft?draftPoint():P.find(p=>p.id===places[spot-1][3])}
function narrative(){
 const p=currentPoint(),s=stories[p?.id],note=notes[spot-1]
 if(book.size==='family')return note[1]+' '+note[2]
 const base=p?.story||note[1]
 return base+(book.size==='long'&&s?' '+s.history.map(row=>row.join('. ')).join('. '):'')
}
function showTab(i){
 currentTab=i
 const p=currentPoint(),id=p?.id,s=stories[id],note=notes[spot-1],panel=$('#panel')
 document.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
 if(i===0)panel.innerHTML='<label>Как рассказать?'+select('size',{short:'Коротко',family:'Для всей семьи',long:'Подробнее'},book.size)+'</label><p>'+esc(narrative())+'</p>'+(!s&&book.size==='long'?'<p>'+esc(note[2]+' '+note[3])+'</p>':'')+(s?'<div class="fact"><strong>'+esc(s.fact)+'</strong>'+esc(s.unit)+'</div>':'')+btn('tab:2',stamped(spot)?'Повторить задание':'Получить печать →','red')
 if(i===1){
 panel.innerHTML=id==='mill'?cutaway():s?'<canvas id="mechanism" width="600" height="400"></canvas><div class="chapters">'+s.chapters.map(([n],j)=>btn('still:'+j,n)).join('')+'</div><p id="stilltext"></p><small>Схематическая реконструкция</small>':box('<h3>Найдите деталь</h3>'+esc(note[2])+'<p>'+esc(note[3])+'</p>')
 if(id==='mill')part(0);else if(s)still(0)
 }
 if(i===2){
 panel.innerHTML=s?'<div id="quiz" data-id="'+id+'"></div>':box('<h3>'+esc(note[2])+'</h3><p>Попробуйте ответить, затем сверьтесь с подсказкой.</p>'+btn('reveal','Показать ответ')+'<div id="clue"></div>')
 if(s)quiz(id)
 }
 if(i===3)panel.innerHTML=(s?questions(id).split('<div id="quiz"')[0]:box('<h3>Проверьте наблюдательность</h3>'+esc(note[2])+'<details><summary>Объяснение</summary>'+esc(note[3])+'</details>'))+'<h3>Источники</h3>'+(s?s.sources:[[atlas,'План музея'],[fieldGuide,'Ураловед · Описание территории']]).map(([u,n])=>'<p><a target="_blank" rel="noopener" href="'+u+'">'+esc(n)+' ↗</a></p>').join('')+'<small>Иллюстрации и реконструкции условны.</small>'
}
function still(j){
 const id=places[spot-1][3];illustrate($('#mechanism').getContext('2d'),id,[5,12,22][j]);$('#stilltext').textContent=stories[id].chapters[j][1]
}
document.addEventListener('change',e=>{if(e.target.id==='size'){book.size=e.target.value;saveBook();showTab(0)}})
function enhanceMap(){
 const sheet=$('.land svg')
 if(!sheet?.insertAdjacentHTML)return
 const line=route[2].map(n=>places[n-1].slice(0,2).join(',')).join(' ')
 sheet.insertAdjacentHTML('beforeend','<polyline fill="none" points="'+line+'" stroke="#fff9dc" stroke-width="13"/><polyline fill="none" points="'+line+'" stroke="#973e27" stroke-width="6" stroke-dasharray="10 6"/>')
 $('.atlas').insertAdjacentHTML('beforebegin','<div class="filters"><input id="search" type="search" placeholder="Найти место" aria-label="Поиск по названию">'+select('group',{'':'Все места',ar:'С AR',route:'На маршруте',Быт:'Быт',Архитектура:'Архитектура',Промыслы:'Промыслы'},'')+'</div><div id="matches"></div>')
 function find(){
 const q=$('#search').value.trim().toLowerCase().replaceAll('ё','е'),g=$('#group').value
 const hits=[]
 document.querySelectorAll('[data-place].pin').forEach((b,i)=>{
 const n=i+1,ok=(places[i][2]+' '+nameAt(n)+' '+(n===2?'Солеварня':'')).toLowerCase().replaceAll('ё','е').includes(q)&&(!g||g==='ar'&&i<3||g==='route'&&route[2].includes(n)||g===notes[i][0])
 b.hidden=!ok;if(ok)hits.push(i)
 if(stamped(n))b.textContent='✓'
 })
 $('#matches').innerHTML=g||q?hits.map(i=>'<button class="light" data-place="'+i+'">'+esc(nameAt(i+1))+'</button>').join('')||'Мест не найдено':''
 }
 $('#group').onchange=find;$('#search').oninput=find;find()
}
function showPlace(i){
 const n=i+1,j=route[2].indexOf(n)
 $('#placeList').value=i
 document.querySelectorAll('[data-place]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.place===i)))
 $('#place').innerHTML=box('<b class="eyebrow">'+n+' · '+notes[i][0]+(j>=0?' · Шаг '+(j+1):'')+(stamped(n)?' · Пройдено ✓':'')+'</b><h3>'+esc(nameAt(n))+'</h3><p>'+esc(notes[i][1])+'</p>'+link(urlAt(n),'Открыть карточку →','btn red'))
}
async function scanner(){
 layout('<h2>Сканер меток</h2><p>Наведите камеру на большую квадратную метку. Для QR-кода можно использовать обычную камеру телефона.</p><canvas id="scan" width="540" height="405"></canvas><p id="hint">Запрашиваем доступ…</p>'+btn('stopscan','Остановить')+'<h3>Открыть вручную</h3>'+P.map(p=>'<p>'+link(p.id,p.n+' →')+'</p>').join(''))
 const video=document.createElement('video'),canvas=$('#scan'),ctx=canvas.getContext('2d',{willReadFrequently:true}),det=new AR.Detector({dictionaryName:'ARUCO_MIP_36h12',maxHammingDistance:2})
 video.muted=true;video.playsInline=true
 let stream,closed=false,frame
 scannerStop=()=>{closed=true;clearTimeout(frame);stream?.getTracks().forEach(x=>x.stop());video.srcObject=null}
 try{
 stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
 if(closed)return scannerStop()
 video.srcObject=stream;await video.play()
 function track(){
 if(closed)return
 canvas.height=Math.round(540*video.videoHeight/video.videoWidth);ctx.drawImage(video,0,0,540,canvas.height)
 const m=det.detect(ctx.getImageData(0,0,540,canvas.height)).find(x=>[17,18,19].includes(x.id))
 if(m){scannerStop();location.assign('/'+places[m.id-17][3]);return}
 $('#hint').textContent='Держите всю метку в кадре';frame=setTimeout(track,110)
 }
 track()
 }catch{scannerStop();$('#hint').textContent='Камера недоступна. Выберите экспонат ниже.'}
}
window.addEventListener('pagehide',()=>scannerStop())
document.addEventListener('visibilitychange',()=>{if(document.hidden&&path==='scanner'){scannerStop();if($('#hint'))$('#hint').textContent='Сканирование остановлено. Обновите страницу для запуска.'}})
function onAnswer(id,i,yes){
 if(currentDraft)return
 const n=places.findIndex(a=>a[3]===id)+1
 emit(yes?'correct':'wrong',id)
 if(!yes)return
 book.answers[id]=[...new Set([...(book.answers[id]||[]),i])];saveBook()
 if(book.answers[id].length===2&&$('#reward'))$('#reward').innerHTML=award(n)
 else if($('#reward'))$('#reward').innerHTML='<p>Первый ответ принят. Ответьте на второй вопрос, чтобы получить печать.</p>'
}
async function journeyAction(k,id,el){
 switch(k){
 case 'mode':book.mode=id;mode=id;saveBook();return path==='routes'?routesPage():home()
 case 'choose':book.route=+id;saveBook();initBook();return home()
 case 'tab':window.speechSynthesis?.cancel();showTab(+id);$('.tabs')?.scrollIntoView?.({block:'nearest'});return
 case 'listen':return readAloud(narrative(),el)
 case 'still':return still(+id)
 case 'saveplace':book.saved=book.saved.includes(spot)?book.saved.filter(x=>x!==spot):[...book.saved,spot];saveBook();el.textContent=book.saved.includes(spot)?'★ В избранном':'☆ В избранное';return
 case 'reveal':$('#clue').innerHTML='<p>'+esc(notes[spot-1][3])+'</p>'+btn('mark','Я нашёл ответ','red');return
 case 'mark':$('#reward').innerHTML=award(spot);$('#reward').scrollIntoView({block:'nearest'});return
 case 'postcard':return postcard()
 case 'clearbook':if(confirm('Удалить печати и избранное этого дневника?')){delete localStorage[keyBook()];initBook();journal()}return
 case 'stopscan':scannerStop();$('#hint').textContent='Сканирование остановлено';return
 case 'goquiz':closeScene();detail(point);showTab(2);$('#panel').scrollIntoView();return
 }
}
const baseNarratives=JSON.parse(JSON.stringify(stories))
function useEdits(p){
 const s=stories[p.id],x=p.content||baseNarratives[p.id]
 for(const k of ['title','fact','unit','qa','quiz','history'])s[k]=x[k]??baseNarratives[p.id][k]
}
function editorMore(p){
 const s=p.content||stories[p.id]
 const list=(key,label,a)=>'<details><summary>'+label+'</summary>'+a.map((row,i)=>row.map((v,j)=>field(key+i+'_'+j,(i+1)+' · '+(j?'Текст':'Заголовок'),v,!!j)).join('')).join('')+'</details>'
 return '<details><summary>Заголовок и главный факт</summary>'+field('heading','Заголовок',s.title)+field('number','Факт',s.fact)+field('caption','Пояснение',s.unit)+'</details>'+list('history','Историческая справка',s.history)+list('qa','Вопросы экскурсоводу',s.qa)+'<details><summary>Задания и ответы</summary>'+s.quiz.map(([q,answers,right,why],i)=>field('quiz'+i,'Задание '+(i+1),q)+answers.map((a,j)=>field('a'+i+j,'Вариант '+(j+1),a)).join('')+'<label>Правильный вариант'+select('ok'+i,{0:1,1:2,2:3},right)+'</label>'+field('why'+i,'Объяснение',why,true)).join('')+'</details>'
}
function edited(){
 const read=k=>$('#'+k).value.trim(),pairs=(k,n)=>Array.from({length:n},(_,i)=>[read(k+i+'_0'),read(k+i+'_1')])
 return {title:read('heading'),fact:read('number'),unit:read('caption'),qa:pairs('qa',5),history:pairs('history',3),quiz:[0,1].map(i=>[read('quiz'+i),[0,1,2].map(j=>read('a'+i+j)),+read('ok'+i),read('why'+i)])}
}
