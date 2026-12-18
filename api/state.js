import {randomUUID as uid} from 'node:crypto'
const ids=['mill','salt','pier']
const initial=()=>({
 points:ids.map((id,i)=>({id,n:['Мельница','Солеварня','Пристань'][i],pos:i+1,
 text:['Как ветер превращает зерно в муку? Проследите путь от крыльев до жерновов.','Загляните в варницу и посмотрите, как из рассола получали соль.','Встречайте баржу и проследите за погрузкой мешков с солью.'][i],
 story:['Ветер вращал крылья. Через вал и зубчатую передачу движение передавалось верхнему жернову. Между камнями зерно перемалывалось в муку.','Солевары нагревали рассол в большой плоской ёмкости — чрене. Вода уходила с паром, а кристаллы соли оставались на дне.','По Каме соль отправляли в другие города. У пристани груз переносили на судно, распределяя мешки по палубе.'][i],
 hint:'Наведите камеру на квадратную метку целиком. Оставьте вокруг неё белое поле.',image:id,v:1})),
 drafts:{},history:[],roles:{vera:'operator',lev:'editor',ira:'admin'},config:{free:false,price:200,version:'2'},
 sessions:{},users:{},events:[],reviews:[],requests:[],log:[]})
const profile=(name='Гость')=>({name,id:uid(),done:[],orders:[],consents:[],analytics:false,contact:false,epoch:uid(),pass:false})
const check=(v,error='Доступ запрещён')=>{if(!v)throw Object.assign(Error(error),{status:403})}
const valid=s=>typeof s==='string'&&/^[a-f0-9-]{36}$/.test(s)
const str=(s,n=500)=>String(s||'').trim().slice(0,n)
function run(d,sid,b,key){
 const {action:a,id}=b,t=Date.now(),date=new Date(t).toISOString()
 if(!valid(sid)||!d.sessions[sid]){sid=uid();d.sessions[sid]={who:'guest',staff:null,profiles:{}}}
 const s=d.sessions[sid],role=d.roles[s.staff],admin=role==='admin',staff=!!role&&role!=='disabled'
 function current(){
 if(!s.profiles[s.who]){
 const u=profile(({anna:'Анна',ivan:'Иван'})[s.who]);s.profiles[s.who]=u.id;d.users[u.id]=u
 }
 return d.users[s.profiles[s.who]]
 }
 let u=current(),p=d.points.find(x=>x.id===id),result
 const allowed=pt=>pt==='mill'||d.config.free||u.pass
 const audit=(what)=>d.log.unshift({date,by:s.staff,what})
 const mine=()=>d.requests.filter(r=>r.user===u.id)
 if(b.user)check(b.user===u.id,'Обновите профиль')
 if(['report','save','publish','status','settings','resolve','exit'].includes(a))check(s.ticket&&s.ticket===b.ticket)
 switch(a){
 case 'get':break
 case 'login':
 check(['anna','ivan','guest'].includes(id))
 if(id!=='guest'&&s.who==='guest'){
 const old=u; s.who=id;u=current();u.done=[...new Set([...u.done,...old.done])]
 }else{s.who=id;u=current()}break
 case 'staff':
 check(key&&b.key===key&&['vera','lev','ira'].includes(id)&&d.roles[id]!=='disabled','Проверьте ключ и роль')
 s.staff=id;s.ticket=uid();audit('Вход');break
 case 'exit':s.staff=null;break
 case 'consent':{
 const purpose=b.purpose
 check(['analytics','contact'].includes(purpose)&&(purpose!=='contact'||s.who!=='guest'))
 u[purpose]=b.value===true
 if(purpose==='analytics')u.epoch=uid()
 if(purpose==='contact'&&!u.contact)d.reviews.filter(r=>r.user===u.id).forEach(r=>r.email='')
 u.consents.unshift({purpose,value:u[purpose],date,version:d.config.version});break}
 case 'sync':
 check(Array.isArray(b.items)&&b.items.length<=100)
 for(const e of b.items){
 if(!ids.includes(e.point)||!valid(e.id)||!valid(e.visit)||e.user!==u.id)continue
 if(e.kind==='progress'){if(allowed(e.point)&&!u.done.includes(e.point))u.done.push(e.point);continue}
 if(!u.analytics||e.epoch!==u.epoch||d.events.some(x=>x.id===e.id))continue
 if(!['card','correct','wrong','qr','camera','marker','finish','preview','previewEnd','error','lost','download'].includes(e.kind))continue
 if(!allowed(e.point)&&!['card','correct','wrong','qr','download'].includes(e.kind))continue
 d.events.push({user:u.id,point:e.point,kind:e.kind,id:e.id,visit:e.visit,time:Math.min(Number(e.time)||t,t),free:d.config.free})
 }break
 case 'pay':{
 check(valid(b.order)&&p&&id!=='mill')
 result=u.orders.find(x=>x.order===b.order)
 if(result)break
 check(!allowed(id)&&b.price===d.config.price&&['Успех','Отмена','Отклонено'].includes(b.outcome),'Условия изменились. Обновите страницу')
 result={order:b.order,price:b.price,outcome:b.outcome,date,point:id}
 u.orders.unshift(result);if(b.outcome==='Успех')u.pass=true;break}
 case 'review':
 check(p&&['Всё получилось','Не видно метку','Не работает камера','Не загрузилась сцена','Нужна помощь'].includes(b.text))
 d.reviews.unshift({id:uid(),date,point:id,text:b.text,user:u.id,email:u.contact?s.who+'@example.test':'',status:'Новый'});break
 case 'request':
 check(['Удаление','Копия'].includes(id))
 if(!mine().some(x=>x.type===id&&!x.result))d.requests.unshift({type:id,user:u.id,id:uid(),date})
 break
 case 'resolve':{
 check(admin)
 const r=d.requests.find(x=>x.id===id&&!x.result);check(r)
 const x=d.users[r.user]
 if(r.type==='Копия')r.result=JSON.stringify({...x,events:d.events.filter(e=>e.user===x.id),reviews:d.reviews.filter(e=>e.user===x.id)},null,2)
 else{
 for(const k of ['events','reviews','requests'])d[k]=d[k].filter(e=>e.user!==x.id||e===r)
 const fresh=profile(x.name)
 for(const session of Object.values(d.sessions))for(const k in session.profiles)if(session.profiles[k]===x.id)session.profiles[k]=fresh.id
 delete d.users[x.id];d.users[fresh.id]=fresh;r.user=fresh.id;r.result='Данные удалены. Создан пустой демопрофиль.';u=current()
 }
 audit('Обработан запрос · '+r.type);break}
 case 'status':{
 check(role==='operator'||admin)
 const r=d.reviews.find(x=>x.id===id);check(r&&['В работе','Закрыт'].includes(b.status));r.status=b.status;audit('Отзыв · '+b.status);break}
 case 'save':case 'publish':{
 check((role==='editor'||admin)&&p)
 let x={...p}
 for(const k of ['text','story','hint','n']){x[k]=str(b[k],k==='n'?50:700);check(x[k],'Заполните все поля')}
 check(ids.includes(b.image)&&[1,2,3].includes(+b.pos));x.image=b.image;x.pos=+b.pos
 if(b.content){
 const c=b.content,clean=v=>{check(typeof v==='string'&&v.trim()&&v.length<=700&&!/[<>]/.test(v),'Заполните поля без угловых скобок, до 700 знаков');return v.trim()}
 const pairs=(arr,n)=>{check(Array.isArray(arr)&&arr.length===n);return arr.map(row=>{check(Array.isArray(row)&&row.length===2);return row.map(clean)})}
 check(Array.isArray(c.quiz)&&c.quiz.length===2)
 x.content={title:clean(c.title),fact:clean(c.fact),unit:clean(c.unit),history:pairs(c.history,3),qa:pairs(c.qa,5),quiz:c.quiz.map(row=>{
 check(Array.isArray(row)&&Array.isArray(row[1])&&row[1].length===3&&[0,1,2].includes(row[2]))
 return [clean(row[0]),row[1].map(clean),row[2],clean(row[3])]
 })}
 }
 if(a==='save')d.drafts[id]=x
 else{d.history.push({date,points:structuredClone(d.points)});d.points.find(y=>y.pos===x.pos).pos=p.pos;Object.assign(p,x,{v:p.v+1});delete d.drafts[id]}
 audit((a==='save'?'Черновик · ':'Публикация · ')+id);break}
 case 'settings':
 check(admin&&Number.isInteger(+b.price)&&+b.price>0&&+b.price<100000&&str(b.version,30))
 for(const k of ['vera','lev']){check(['editor','operator','disabled'].includes(b[k]));d.roles[k]=b[k]}
 audit('Настройки · '+d.config.version+' → '+str(b.version,30))
 d.config={price:+b.price,free:b.free===true,version:str(b.version,30)};break
 case 'report':check(staff);break
 default:check(false)
 }
 const data={configured:!!key,localKey:!process.env.VERCEL&&key==='museum-local',staffRoles:d.roles,points:d.points,config:d.config,u,who:s.who,requests:mine(),result}
 if(['report','staff','save','publish','status','settings','resolve'].includes(a)){
 check(s.staff)
 data.office={role:d.roles[s.staff],name:s.staff,ticket:s.ticket}
 if((admin||role==='editor')&&a!=='staff')Object.assign(data.office,{drafts:d.drafts})
 if((admin||role==='operator')&&a!=='staff'){
 const since=Number(b.since)||0, filter=x=>!b.filter||b.filter===x
 const events=d.events.filter(e=>e.time>=since&&filter(e.point)&&(typeof b.freeFilter!=='boolean'||b.freeFilter===e.free))
 const count=k=>events.filter(e=>e.kind===k).length
 let visits=new Set(),steps=[]
 for(const k of ['qr','camera','marker','finish']){
 visits=new Set(events.filter(e=>e.kind===k&&(k==='qr'||visits.has(e.visit))).map(e=>e.visit));steps.push(visits.size)
 }
 const users=Object.values(d.users)
 Object.assign(data.office,{steps,cards:count("card"),answers:count("correct")+count("wrong"),correct:count("correct"),preview:count('preview'),end:count('previewEnd'),ar:count('finish'),lost:count('lost'),errors:count('error'),
 purchases:users.flatMap(x=>x.orders).filter(o=>o.outcome==='Успех'&&filter(o.point)&&Date.parse(o.date)>=since).length,
 routes:users.filter(x=>x.done.length===3).length,reviews:d.reviews.map(({user,...rest})=>rest),
 health:ids.map(point=>({point,last:events.filter(x=>x.point===point).at(-1)})).map(({point,last})=>({point,time:last?.time,kind:last?.kind}))})
 }
 if(admin&&a!=='staff')Object.assign(data.office,{log:d.log,roles:d.roles,tickets:d.requests.map(({result,...r})=>({...r,closed:!!result}))})
 }
 return {sid,data}
}
export async function processRequest(req,res,transaction,key){
 res.setHeader('Cache-Control','private, no-store');res.setHeader('Content-Type','application/json')
 try{
 check(req.method==='POST'&&req.headers['x-museum']==='1'&&req.body&&JSON.stringify(req.body).length<=64000)
 const cookie=req.headers.cookie?.match(/(?:^|; *)kh=([a-f0-9-]+)/)?.[1]
 const {sid,data}=await transaction(raw=>{
 const db=raw?JSON.parse(raw):initial()
 if(!db.guide2){
 db.guide2=true
 if(raw){db.config.version='2.'+db.config.version
 }
 }
 const out=run(db,cookie,req.body,key)
 return [JSON.stringify(db),out]})
 if(cookie!==sid)res.setHeader('Set-Cookie','kh='+sid+'; HttpOnly; Path=/; SameSite=Lax; Max-Age=2592000'+(process.env.VERCEL?'; Secure':''))
 res.end(JSON.stringify(data))
 }catch(e){res.statusCode=e.status||503;res.end(JSON.stringify({error:e.status?e.message:'База недоступна. Проверьте подключение Upstash.'}))}
}
async function redis(...args){
 const env=process.env
 const response=await fetch(env.UPSTASH_REDIS_REST_URL||env.KV_REST_API_URL,{method:'POST',headers:{Authorization:'Bearer '+(env.UPSTASH_REDIS_REST_TOKEN||env.KV_REST_API_TOKEN),'Content-Type':'application/json'},body:JSON.stringify(args)})
 const x=await response.json();if(!response.ok||x.error)throw Error('Redis');return x.result
}
async function cloud(fn){
 const key='khokhlovka:v1:'+(process.env.VERCEL_ENV||'preview')
 for(let i=0;i<8;i++){
 const raw=await redis('GET',key),[next,out]=fn(raw)
 if(next===raw||await redis('EVAL',"if (redis.call('GET',KEYS[1]) or '')==ARGV[1] then redis.call('SET',KEYS[1],ARGV[2]);return 1 end return 0",1,key,raw||'',next))return out
 }
 throw Error('Conflict')
}
export default function handler(req,res){return processRequest(req,res,cloud,process.env.STAFF_KEY)}
