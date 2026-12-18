import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {randomUUID as uid} from 'node:crypto'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
const folder=mkdtempSync(tmpdir()+'/kh-')
const url='http://127.0.0.1:3127'
let server,cookie='',ticket
async function start(){
 server=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:3127,DB_FILE:folder+'/demo.sqlite',STAFF_KEY:'test'}})
 await once(server.stdout,'data')
}
async function stop(){server.kill();await once(server,'exit')}
async function send(action,extra={},status=200){
 const r=await fetch(url+'/api/state',{method:'POST',headers:{'X-Museum':'1',cookie,'Content-Type':'application/json'},body:JSON.stringify({action,ticket,...extra})})
 cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
 const data=await r.json();assert.equal(r.status,status,action+': '+data.error)
 return data
}
async function login(id){ticket=(await send('staff',{id,key:'test'})).office.ticket}
test('Полный сценарий на временной SQLite',async t=>{
 await start()
 try{
 await t.test('Покупка без выбора демопрофиля',async()=>{
 const x=await send('get');assert.equal(x.who,'guest')
 const y=await send('pay',{order:uid(),id:'pier',outcome:'Успех',price:200})
 assert.equal(y.u.pass,true);assert.equal(y.who,'guest');cookie=''
 })
 await t.test('Прямые страницы, гостевой прогресс и запрет на доступ',async()=>{
 for(const route of ['/','/mill?qr=1','/salt','/pier','/admin','/print','/cv.js','/mill.svg','/sw.js'])assert.equal((await fetch(url+route)).status,200)
 const {u}=await send('get')
 assert.equal(u.analytics,false)
 await send('report',{},403);await send('login',{id:'ira'},403);await send('staff',{id:'ira',key:'bad'},403)
 await send('sync',{items:['mill','salt'].map(point=>({point,visit:uid(),kind:'progress',user:u.id,id:uid()}))})
 assert.deepEqual((await send('login',{id:'anna'})).u.done,['mill'])
 })
 await t.test('Три результата оплаты, идемпотентность и перезапуск',async()=>{
 for(const outcome of ['Отмена','Отклонено','Успех']){
 const data={order:uid(),outcome,price:200,id:'salt'}
 const {u,result}=await send('pay',data)
 assert.equal(u.pass,outcome==='Успех')
 assert.deepEqual((await send('pay',{...data,outcome:'Успех'})).result,result)
 }
 await stop();await start()
 const {u}=await send('get');assert.ok(u.pass);assert.equal(u.orders.length,3)
 })
 await t.test('Согласие, повторы, отчёт и отзыв',async()=>{
 const {u}=await send('consent',{purpose:'analytics',value:true})
 const visit=uid(),items=['qr','camera','marker','finish','preview','previewEnd','progress'].map(kind=>({kind,id:uid(),point:'salt',user:u.id,visit,epoch:u.epoch}))
 await send('sync',{items});await send('sync',{items});await send('consent',{purpose:'analytics',value:false})
 await send('sync',{items:[{...items[4],id:uid()}]})
 await send('review',{id:'salt',text:'Всё получилось'})
 await login('vera')
 const {office:o}=await send('report',{filter:'salt'});assert.deepEqual(o.steps,[1,1,1,1]);assert.equal(o.preview,1);assert.equal(o.purchases,1)
 await send('status',{id:o.reviews[0].id,status:'В работе'})
 await send('publish',{id:'mill'},403);await send('settings',{},403)
 })
 await t.test('Черновик, публикация, права и бесплатный доступ',async()=>{
 await login('lev');let x=(await send('get')).points[0]
 const content={title:'От зерна до муки',fact:'1966',unit:'Год',qa:Array(5).fill(['Вопрос','Ответ']),history:Array(3).fill(['Год','Текст']),quiz:Array(2).fill(['Вопрос',['а','б','в'],0,'Почему'])}
 const data={...x,n:'Новое имя',pos:3,content}
 await send('save',{...data,content:{...content,title:'<html>'}},403)
 await send('save',data);assert.equal((await send('get')).points[0].n,x.n)
 await send('publish',data);assert.equal((await send('get')).points[0].n,data.n);assert.deepEqual((await send('get')).points[0].content,content)
 await login('ira')
 await send('settings',{free:true,version:'2',price:300,vera:'disabled',lev:'editor'})
 assert.equal((await send('get')).config.free,true)
 await send('staff',{id:'vera',key:'test'},403)
 })
 await t.test('Копия и удаление',async()=>{
 for(const id of ['Копия','Удаление']){
 const r=(await send('request',{id})).requests[0]
 await send('resolve',{id:r.id});const x=await send('get')
 assert.ok(x.requests[0].result)
 if(id==='Удаление'){assert.equal(x.u.pass,false);assert.equal(x.u.orders.length,0)}
 }
 })
 }finally{await stop();rmSync(folder,{recursive:true})}
})
