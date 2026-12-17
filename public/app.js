const $=s=>document.querySelector(s),app=$('#app'),uuid=()=>crypto.randomUUID(),path=location.pathname.slice(1),params=new URLSearchParams(location.search)
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
const btn=(cmd,text,cls='light')=>'<button class="'+cls+'" data-act="'+cmd+'">'+esc(text)+'</button>'
const link=(url,text,cls='')=>'<a class="'+cls+'" href="/'+url+'">'+esc(text)+'</a>'
const box=x=>'<section class="box">'+x+'</section>',date=x=>new Date(x).toLocaleString('ru-RU')
let D,P,U,C,point,visit=uuid(),offline=false,timer,editing='mill',filter='',days=0,model='',active=false,qrSent=false,order=uuid()
const names={anna:'Анна',ivan:'Иван',guest:'Гость',ira:'Ирина',vera:'Вера',lev:'Лев'}
const roles={admin:'Администратор',editor:'Редактор',operator:'Оператор',disabled:'Вход закрыт'}
function toast(x){$('#notice').textContent=x;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',4200)}
function set(data){
 D=data;P=D.points.sort((a,b)=>a.pos-b.pos);U=D.u;C=D.config;point=P.find(x=>x.id===path)
 if(path!=='admin')localStorage.route=JSON.stringify({...D,office:undefined,result:undefined,requests:[],u:{...U,orders:[],consents:[]}})
}
async function api(action='get',extra={}){
 const r=await fetch('/api/state',{method:'POST',headers:{'Content-Type':'application/json','X-Museum':'1'},body:JSON.stringify({action,user:action==='get'?undefined:U?.id,...extra}),signal:AbortSignal.timeout(9000)})
 const x=await r.json()
 if(!r.ok)throw Error(x.error)
 return x
}
const ready='kh-12',base=['/guide.js','/inside.jpg','/index.html','/style.css','/app.js','/scenes.js','/qr.js','/cv.js','/aruco.js','/cover.jpg']
const files=p=>['/'+p.image+'.jpg','/'+p.id+'.svg']
const access=p=>C.free||U.pass||p.id==='mill'
const next=p=>P.find(x=>x.pos>p.pos&&!U.done.includes(x.id))||P.find(x=>x.id!==p.id&&!U.done.includes(x.id))
const sw=navigator.serviceWorker?.register('/sw.js').catch(()=>null)
async function cacheStatus(){
 if(!window.caches||!$('#cached'))return
 const c=await caches.open(ready)
 const ok=async paths=>(await Promise.all(paths.map(x=>c.match(x)))).every(Boolean)
 const shell=await ok(base)
 let rows=[]
 for(const p of P)rows.push(esc(p.n)+' · '+(!access(p)?'нужен пропуск':shell&&await ok(files(p))?'готово офлайн':'нужно скачать'))
 if($('#cached'))$('#cached').innerHTML=rows.join('<br>')
}
async function download(){
 if(!navigator.onLine)throw Error('Для первой загрузки подключитесь к сети')
 if(!await sw||!window.caches)throw Error('Для загрузки нужен HTTPS или localhost')
 await navigator.serviceWorker.ready
 const c=await caches.open(ready)
 try{
 $('#cached').textContent='Загружаем маршрут…'
 await c.addAll([...new Set([...base,...P.flatMap(files)])])
 for(const p of P)if(access(p))emit('download',p.id)
 toast('Маршрут сохранён')
 }catch{toast('Не все файлы доступны. Проверьте сеть и свободное место.')}finally{cacheStatus()}
}
function queue(method,value){
 return new Promise((resolve,reject)=>{
 const o=indexedDB.open('kh-sync',1)
 o.onupgradeneeded=()=>o.result.createObjectStore('events',{keyPath:'id'})
 o.onerror=()=>reject(o.error)
 o.onsuccess=()=>{
 const db=o.result,tx=db.transaction('events','readwrite'),s=tx.objectStore('events')
 const q=method==='del'?value.forEach(k=>s.delete(k)):s[method](...(value?[value]:[]))
 tx.oncomplete=()=>{db.close();resolve(q?.result)};tx.onabort=()=>reject(tx.error)
 }
 })
}
let syncing=false
async function sync(){
 if(syncing||!navigator.onLine||!U||offline)return
 syncing=true
 try{
 for(;;){
 const items=(await queue('getAll')).filter(e=>e.user===U.id).sort((a,b)=>a.time-b.time).slice(0,100)
 if(!items.length)break
 await api('sync',{items});await queue('del',items.map(e=>e.id))
 }
 }catch{toast('Синхронизация отложена до подключения')}finally{syncing=false}
}
async function emit(kind,id=path){
 if(path==='admin'||!U.analytics&&kind!=='progress')return
 await queue('put',{id:uuid(),time:Date.now(),visit,kind,point:id,user:U.id,epoch:U.epoch});sync()
}
function layout(body,wide=false){
 closeScene();active=false
 app.innerHTML='<header>'+link('','✣  Хохловка','brand')+'<div class="row">'+link('map','Карта')+link('data',U.name+' · Профиль')+'</div></header>'+
 (offline?'<b>Без сети · доступны сохранённые сцены</b>':'')+
 '<div class="'+(wide?'':'narrow')+'">'+body+'</div><footer><b>Демостенд</b>'+link('documents','Документы и согласия')+link('policy','Политика обработки данных')+link('terms','Условия использования')+link('support','Поддержка')+link('print','Таблички')+link('admin','Сотрудникам')+'</footer>'
 scrollTo(0,0)
}
const art=p=>'<img class="art" src="/'+p.image+'.jpg" alt="'+esc(p.n)+'"><small>Иллюстрация из паспорта проекта</small>'
const profiles=()=>'<h3>Выберите демопрофиль</h3><p>Вымышленные взрослые посетители. Для семьи доступен гостевой режим.</p><div class="row start">'+['anna','ivan','guest'].filter(x=>D.who!==x).map(x=>btn('login:'+x,x==='guest'?'Выйти в гостевой режим':names[x])).join('')+'</div>'
function home(){
 const n=P.find(x=>!U.done.includes(x.id))
 layout('<section class="hero"><img src="/cover.jpg" alt=""><div class="eyebrow">Пермский край · Музей под открытым небом</div><h1>Ожившие<br>истории</h1><p>Три экспоната в дополненной реальности</p>'+link((n||P[0]).id,(n?U.done.length?'Продолжить':'Начать маршрут':'Пройти ещё раз')+'  →','btn')+'</section><a href="/map" class="maplink"><div><b>Карта Хохловки</b><br>18 мест · 3 истории с AR</div><strong>↗</strong></a><div class="row"><h2>Точки маршрута</h2><div>'+U.done.length+' из 3<div class="progress">'+P.map((p,i)=>'<i class="'+(i<U.done.length?'on':'')+'"></i>').join('')+'</div></div></div><div class="grid">'+P.map(p=>'<a class="card" href="/'+p.id+'"><img src="/'+p.image+'.jpg" alt=""><div class="pad"><b class="eyebrow">0'+p.pos+' · '+(U.done.includes(p.id)?'Пройдено ✓':access(p)?'Доступно':'По пропуску')+'</b><h3>'+esc(p.n)+' ↗</h3><p>'+esc(p.v===1?stories[p.id].intro:p.text)+'</p></div></a>').join('')+'</div><small>Иллюстрации из паспорта проекта · Схема маршрута условная</small>'+box('<div class="row"><div><h3>Для прогулки без сети</h3><div id="cached">Проверяем файлы…</div></div>'+btn('download','Скачать маршрут')+'</div>'),true)
 cacheStatus()
}
function detail(p,draft=false){
 layout('<p class="eyebrow">'+(draft?'Черновик · ': '')+'Точка 0'+p.pos+' / 03</p><h1>'+esc(p.n)+'</h1>'+art(p)+'<p class="eyebrow">'+stories[p.id].origin+'</p><h2>'+stories[p.id].title+'</h2><p>'+esc(draft||p.v>1?p.text:stories[p.id].intro)+'</p><div class="row start">'+(p.id==='mill'?'<a href="#inside">Заглянуть внутрь ↓</a>':'')+'<a href="#ask">Вопросы и ответы ↓</a>'+link('map','На карте')+'</div>'+
 (draft||access(p)?'<div class="stack">'+(draft?'':btn('ar','Открыть AR','red'))+btn(draft?'test':'preview','Предпросмотр без камеры')+'</div><p>'+esc(p.hint)+'</p>'+link('print?point='+p.id,'Показать метку на другом экране'):box('<h3>Пропуск на две точки · '+C.price+' ₽</h3>Демо. Списаний нет.'+(D.who==='guest'?profiles():'<p>'+btn('buy','Оформить пропуск','red')+'</p>')))+
 '<p>'+esc(p.story)+'</p><small>Стилизованная реконструкция. Детали быта и механизма условны.</small>'+
 learn(p.id)+(draft?'<p>'+btn('office','Вернуться к редактированию')+'</p>':box('<details><summary>Оставить отзыв</summary><select id="review"><option>Всё получилось</option><option>Не видно метку</option><option>Не работает камера</option><option>Не загрузилась сцена</option><option>Нужна помощь</option></select><p>'+(U.contact?'Контакт · '+D.who+'@example.test':'Без контакта · '+link('data','Мои данные'))+'</p>'+btn('review','Отправить отзыв')+'</details>')))
 quiz(p.id);if(p.id==='mill')part(0)
 if(location.hash==='#inside'||location.hash==='#ask')$(location.hash)?.scrollIntoView()
}
async function scene(p,ar){
 closeScene();active=true
 const draft=path==='admin'
 app.innerHTML='<div class="viewer"><header><b>'+(ar?'AR · Камера':'Предпросмотр без камеры')+'</b>'+btn('close','Закрыть')+'</header><h3>'+esc(p.n)+'</h3><canvas id="stage" width="600" height="400"></canvas><div class="ruler"><div id="bar"></div></div><p id="line" role="status">'+(ar?'Разрешите доступ к камере':'Запускаем сцену…')+'</p><div class="chapters">'+stories[p.id].chapters.map(([n],i)=>'<button class="light" data-chapter="'+i+'">'+n+'</button>').join('')+'</div><div hidden id="fallback">'+btn('preview','Предпросмотр без камеры')+'</div><div class="row start"><button class="light" id="hold">Пауза</button><button class="light" id="sound">Включить звук</button>'+btn(ar?'ar':'preview','Повторить')+'</div><p id="next"></p><small>Иллюстрация · условная реконструкция</small><p>'+esc(p.story)+'</p>'+questions(p.id)+'</div>'
 quiz(p.id)
 scrollTo(0,0)
 await playScene(p.id,ar,emit,()=>{
 if(draft)return
 if(!U.done.includes(p.id))U.done.push(p.id)
 set(D)
 emit('progress')
 const n=next(p)
 $('#next').innerHTML=link(n?n.id:'',n?'Далее · '+n.n+' →':'Маршрут пройден ✓','btn red')
 })
}
function pay(){
 order=uuid()
 layout('<h2>Тестовый пропуск</h2>'+box('<h3>Солеварня и пристань</h3><p>Один пропуск для текущего профиля. Доступ сохраняется в этом браузере до удаления данных или сброса стенда.</p><b>'+C.price+' ₽ · Демо. Списаний нет</b><p>'+link('pass','Условия тестовой покупки')+'</p>')+'<h3>Подтвердите результат</h3><div class="stack">'+['Успех','Отклонено','Отмена'].map((x,i)=>btn('pay:'+x,x,i?'light':'red')).join('')+'</div>')
}
function personal(){
 layout('<h2>Мои данные</h2>'+box('<h3>'+U.name+' · '+U.done.length+' из 3</h3>'+(U.pass?'Пропуск активен':'Без пропуска')+profiles())+box('<h3>Добровольные согласия</h3><p>Версия '+esc(C.version)+' · '+link('policy','Как используются данные')+'<br>'+link('analytics','Текст согласия на аналитику')+'<br>'+link('contact','Текст согласия на контакт')+'</p>'+['analytics','contact'].map((x,i)=>i&&D.who==='guest'?'': '<label><input type="checkbox" data-consent="'+x+'" '+(U[x]?'checked':'')+'> '+(i?'Добавлять '+D.who+'@example.test к отзыву':'Разрешить аналитику посещений и ошибок')+'</label>').join('')+'<details><summary>Журнал согласий</summary>'+U.consents.map(x=>'<p>'+date(x.date)+' · v'+esc(x.version)+' · '+(x.purpose==='analytics'?'Аналитика':'Контакт')+' · '+(x.value?'дано':'отозвано')+'</p>').join('')+'</details>')+box('<h3>Запросы по данным</h3><p>Удаление сбросит прогресс, пропуск, заказы и отзывы после обработки администратором.</p><div class="row start">'+btn('request:Копия','Запросить копию')+btn('request:Удаление','Запросить удаление')+'</div>'+D.requests.map(r=>'<details><summary>'+r.type+' · '+(r.result?'Обработано':'Ожидает')+'</summary><pre>'+esc(r.result)+'</pre></details>').join(''))+box('<h3>История заказов</h3>Демо. Списаний нет.'+(U.orders.map(o=>'<p>'+date(o.date)+' · '+o.price+' ₽ · '+o.outcome+'</p>').join('')||'<p>Заказов нет</p>')))
}
function qr(url){
 const q=new QRCode(0,0);q.addData(url);q.make()
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 '+(q.moduleCount+8)+' '+(q.moduleCount+8)+'" shape-rendering="crispEdges"><rect x="-4" y="-4" width="100%" height="100%" fill="white"/>'
 q.modules.forEach((r,y)=>r.forEach((v,x)=>{if(v)s+='<rect x="'+x+'" y="'+y+'" width="1" height="1"/>'}))
 return s+'</svg>'
}
function printPage(){
 layout('<div class="noPrint">'+btn('print','Печать / PDF','red')+' '+link('print','Все точки')+(location.hostname==='localhost'?'<p>Для телефона печатайте с домена Vercel. Сейчас QR ведёт на localhost.</p>':'')+'</div>'+P.filter(p=>!params.has('point')||params.get('point')===p.id).map(p=>{
 const url=location.origin+'/'+p.id+'?qr=1'
 return '<section class="plate"><b>ХОХЛОВКА · 0'+p.pos+'</b><h1>'+esc(p.n)+'</h1><p>'+esc(p.v===1?stories[p.id].intro:p.text)+'</p>1. Сканируйте QR телефоном и выберите «Открыть AR».<br>'+qr(url)+'<br><small>'+esc(url)+'</small><p>2. '+esc(p.hint)+'</p><a href="/'+p.id+'.svg"><img src="/'+p.id+'.svg" alt="AR-метка"></a><p>AR-метка · '+esc(p.n)+'</p></section>'
 }).join(''),true)
}
const select=(id,dict,value)=>'<select aria-label="'+esc(id)+'" id="'+id+'">'+Object.entries(dict).map(([k,v])=>'<option value="'+esc(k)+'" '+(k==value?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'
const field=(id,title,v,long=false)=>'<label>'+title+(long?'<textarea id="'+id+'" maxlength="700">'+esc(v)+'</textarea>':'<input id="'+id+'" value="'+esc(v)+'">')+'</label>'
const fields=keys=>Object.fromEntries(keys.split(' ').map(k=>[k,$('#'+k).value]))
const titles=()=>Object.fromEntries(P.map(p=>[p.id,p.n]))
function staffLogin(){
 const local=D.localKey
 layout('<h2>Вход для сотрудников</h2>'+box('<h3>Какой ключ вводить?</h3>'+(local?'Локальная версия. Для всех трёх профилей ключ <b>museum-local</b>. Он уже подставлен.':D.configured?'У всех профилей общий ключ. Получите его у владельца проекта.':'Ключ пока не настроен. Владелец проекта должен задать STAFF_KEY и заново развернуть сайт.')+'<details><summary>Настройка для владельца Vercel</summary>Project → Settings → Environment Variables → STAFF_KEY. Придумайте длинное случайное значение, сохраните для нужной среды и выполните Redeploy. Вводите сюда само значение. Токен базы сюда вводить нельзя.</details>')+box('<form id="staff"><label>Демопрофиль'+select('staffId',Object.fromEntries(Object.entries(D.staffRoles).filter(([k,v])=>v!=='disabled').map(([k,v])=>[k,names[k]+' · '+roles[v]])),'ira')+'</label><label>Ключ стенда<input id="secret" type="password" autocomplete="current-password" required></label><button>Войти</button></form>'))
 if(local)$('#secret').value='museum-local'
 $('#staff').onsubmit=async e=>{e.preventDefault();try{const x=await api('staff',{id:$('#staffId').value,key:$('#secret').value});sessionStorage.ticket=x.office.ticket;await office()}catch(e){toast(e.message)}}
}
async function office(){
 if(!sessionStorage.ticket)return staffLogin()
 try{
 set(await api('report',{ticket:sessionStorage.ticket,filter,since:days?Date.now()-days*86400000:0,freeFilter:model?model==='free':null}))
 }catch(e){staffLogin();toast(e.message);return}
 const o=D.office,admin=o.role==='admin',t=titles()
 let html='<div class="row"><h2>Кабинет музея</h2>'+btn('exit','Выйти')+'</div><b>'+names[o.name]+' · '+roles[o.role]+'</b>'
 if(o.steps){
 const [q,a,m,f]=o.steps
 const metrics=x=>'<div class="stats">'+Object.entries(x).map(([k,v])=>'<div><b>'+v+'</b>'+k+'</div>').join('')+'</div>'
 const labels={qr:'QR',camera:'Камера',marker:'Метка',finish:'AR завершено',preview:'Предпросмотр',previewEnd:'Предпросмотр завершён',error:'Ошибка камеры',lost:'Потеря метки',download:'Загрузка офлайн'}
 html+=box('<h3>Отчёт по посещениям</h3><div class="grid"><label>Точка'+select('filter',{'':'Все точки',...t},filter)+'</label><label>Период'+select('days',{0:'Всё время',1:'За сутки',7:'За неделю',30:'За 30 дней'},days)+'</label><label>Доступ к сценам'+select('model',{'':'Обе модели',free:'Бесплатно',paid:'С пропуском'},model)+'</label></div>'+btn('apply','Обновить отчёт')+'<p>QR → камера → метка → завершение AR</p>'+metrics({'Открытия QR':q,'Камера':a,'Метка найдена':m,'AR до конца':f,'Конверсия':q?Math.round(100*f/q)+'%':'—'})+'<p>Один визит — одно открытие страницы по QR. Учитываем последовательные шаги с согласием. Конверсия — завершения в этой группе / открытия QR. Повторы внутри визита считаются один раз.</p>'+metrics({'Запуски предпросмотра':o.preview,'До конца без камеры':o.end,'Все завершения AR':o.ar,'Ошибки камеры':o.errors,'Потери метки':o.lost,'Успешные заказы':o.purchases,'Маршруты целиком':o.routes})+'<p class="muted">Здесь считаются события, включая повторы и входы без QR. Заказы — по точке покупки и периоду, независимо от модели. Маршруты — все профили с тремя отметками за всё время в любом режиме. Стартовых событий нет.</p><h3>Последние сигналы по фильтру</h3>'+o.health.map(x=>esc(t[x.point])+' · '+(x.time?date(x.time)+' · '+labels[x.kind]:'нет данных')).join('<br>'))
 html+=box('<h3>Отзывы · все точки</h3>'+(o.reviews.map(r=>'<hr>'+esc(t[r.point])+' · '+date(r.date)+' · '+r.status+'<p>'+esc(r.text)+' '+esc(r.email)+'</p>'+(r.status==='Закрыт'?'':btn('status:'+r.id,r.status==='Новый'?'Взять в работу':'Закрыть обращение'))).join('')||'Пока пусто'))
 }
 if(o.drafts){
 const p=o.drafts[editing]||P.find(x=>x.id===editing)
 html+=box('<h3>Редактор маршрута</h3>'+select('editing',t,editing)+'<p>Версия '+p.v+(o.drafts[editing]?' · есть черновик':' · опубликовано')+'</p>'+field('n','Название',p.n)+field('text','Подпись',p.text,true)+field('story','История',p.story,true)+field('hint','Инструкция',p.hint,true)+'<label>Иллюстрация'+select('image',{mill:'Мельница',pier:'Пристань',salt:'Солеварня'},p.image)+'</label><label>Позиция (обмен местами)'+select('pos',{1:1,2:2,3:3},p.pos)+'</label><div class="row start">'+btn('save','Сохранить черновик')+btn('draft','Посмотреть черновик')+btn('publish','Опубликовать','red')+'</div>')
 }
 if(admin){
 const r={operator:roles.operator,editor:roles.editor,disabled:roles.disabled}
 html+=box('<h3>Доступ и документы</h3><label><input type="checkbox" id="free" '+(C.free?'checked':'')+'> Все сцены бесплатны</label>'+field('price','Сумма пропуска, ₽',C.price)+field('version','Версия комплекта документов',C.version)+'<div class="grid"><label>Вера'+select('vera',r,o.roles.vera)+'</label><label>Лев'+select('lev',r,o.roles.lev)+'</label></div>'+btn('settings','Сохранить настройки'))+box('<h3>Запросы по данным</h3>'+(o.tickets.map(r=>'<p>'+r.type+' · '+date(r.date)+' · '+r.user.slice(0,8)+' '+(r.closed?'Выполнено':btn('resolve:'+r.id,r.type==='Копия'?'Выдать копию':'Удалить демоданные'))+'</p>').join('')||'Нет запросов'))+box('<h3>Журнал действий</h3>'+o.log.map(x=>date(x.date)+' · '+names[x.by]+' · '+esc(x.what)).join('<br>'))
 }
 layout(html,true)
 if($('#editing'))$('#editing').onchange=e=>{editing=e.target.value;office()}
}
const draftPoint=()=>D.office.drafts[editing]||P.find(p=>p.id===editing)
async function handle(k,id,el){
 const staff=(action,args={})=>api(action,{id,ticket:sessionStorage.ticket,...args})
 switch(k){
 case 'zoom':el.textContent=$('.land').classList.toggle('large')?'Уменьшить −':'Увеличить +';return
 case 'download':return download()
 case 'print':return print()
 case 'login':
 await sync();set(await api('login',{id}));await queue('clear');return boot()
 case 'preview':case 'test':case 'ar':{
 const p=path==='admin'?draftPoint():point
 if(offline){const c=await caches.open(ready);for(const f of [...base,...files(p)])if(!await c.match(f))throw Error('Не все материалы сохранены. Скачайте маршрут при подключении.')}
 return scene(p,k==='ar')}
 case 'close':if(offline&&navigator.onLine){closeScene();return boot()}return path==='admin'?detail(draftPoint(),true):detail(point)
 case 'review':await api('review',{id:path,text:$('#review').value});toast('Отзыв отправлен');return
 case 'buy':return pay()
 case 'pay':{
 set(await api('pay',{id:path,outcome:id,order,price:C.price}))
 const ok=D.result.outcome==='Успех'
 return layout('<h2>'+D.result.outcome+'</h2><p>Демо. Списаний нет.</p><p>'+(ok?'Доступ к обеим сценам открыт.':'Пропуск не оформлен.')+'</p>'+(ok?link(path,'К сцене','btn'):btn('buy','Повторить попытку'))+' '+link('data','История заказов'))
 }
 case 'request':set(await api('request',{id}));return personal()
 case 'exit':await staff('exit');sessionStorage.removeItem('ticket');return staffLogin()
 case 'apply':filter=$('#filter').value;days=+$('#days').value;model=$('#model').value;return office()
 case 'office':return office()
 case 'save':case 'publish':case 'draft':
 set(await staff(k==='draft'?'save':k,{id:editing,...fields('n text story hint image pos')}))
 if(k==='draft')return detail(draftPoint(),true)
 toast(k==='save'?'Черновик сохранён':'Изменения опубликованы');break
 case 'settings':await staff(k,{free:$('#free').checked,...fields('price version vera lev')});toast('Настройки сохранены');break
 case 'status':await staff(k,{status:el.textContent==='Взять в работу'?'В работе':'Закрыт'});break
 case 'resolve':if(!confirm('Обработать запрос? Удаление нельзя отменить.'))return;await staff(k);break
 }
 return office()
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act]');if(!el)return
 el.disabled=true
 try{const [k,id]=el.dataset.act.split(':');await handle(k,id,el)}
 catch(e){toast(navigator.onLine?e.message:'Нужно подключение к сети')}finally{el.disabled=false}
})
document.addEventListener('change',async e=>{
 const purpose=e.target.dataset.consent;if(!purpose)return
 const value=e.target.checked
 try{
 if(purpose==='analytics'&&!value){
 U.analytics=false;localStorage.revoke=U.id
 const all=await queue('getAll');await queue('del',all.filter(x=>x.kind!=='progress'&&x.user===U.id).map(x=>x.id))
 set(D)
 }
 set(await api('consent',{purpose,value}));if(purpose==='analytics')delete localStorage.revoke
 personal()
 }catch{personal();toast(localStorage.revoke?'Сбор остановлен. Отзыв отправим при подключении.':'Нужна сеть')}
})
async function boot(){
 try{
 let data=await api()
 if(localStorage.revoke===data.u.id){U=data.u;data=await api('consent',{purpose:'analytics',value:false});delete localStorage.revoke}
 set(data);offline=false
 }catch(e){
 if(!localStorage.route||path==='admin'){app.innerHTML='<h2>Нет подключения</h2><p>'+esc(e.message)+' · Для первого входа нужна сеть.</p>'+link(path,'Повторить','btn');return}
 set(JSON.parse(localStorage.route));offline=true
 }
 const pending=await queue('getAll').catch(()=>[])
 for(const x of pending)if(x.user===U.id&&x.kind==='progress'&&!U.done.includes(x.point))U.done.push(x.point)
 sync()
 if(path==='admin')return office()
 if(point){detail(point);if(params.get('qr')==='1'&&!qrSent){qrSent=true;emit('qr')};return}
 if(path==='data')return personal()
 if(path==='print')return printPage()
 if(path==='map')return mapPage()
 if(path==='documents')return layout('<h2>Документы и согласия</h2>'+box(docLinks())+'<p>Образцы для демонстрации. Управляйте выбором в разделе «Мои данные».</p>')
 if(Object.hasOwn(paperwork,path))return documentPage(path)
 home()
}
window.addEventListener('online',()=>{if(!active)boot();else {offline=false;sync()}})
window.addEventListener('pagehide',()=>closeScene())
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)$('[data-act=close]')?.click()})
window.addEventListener('pageshow',e=>{if(e.persisted)boot()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active)$('[data-act=close]')?.click()})
window.addEventListener('storage',e=>{if(e.key==='route'&&(!e.newValue||JSON.parse(e.newValue).u.id!==U?.id))location.reload()})
boot().catch(e=>toast(e.message))
