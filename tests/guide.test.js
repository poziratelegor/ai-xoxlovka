import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import fs from 'node:fs'
const files=name=>fs.readFileSync('public/'+name,'utf8')
function sandbox(){
 const nodes={},listeners=[]
 const document={querySelector:k=>nodes[k]??={dataset:{},style:{},scrollIntoView(){}},querySelectorAll:()=>[],addEventListener:(k,f)=>{if(k==='click')listeners.push(f)}}
 const ctx=vm.createContext({document,window:{addEventListener(){}},location:{pathname:'/',search:''},crypto,URLSearchParams,navigator:{},localStorage:{},scrollTo(){},console})
 const run=s=>vm.runInContext(s,ctx)
 for(const file of ['cv','aruco','qr','scenes','guide','journey','app'])run(files(file+'.js').split('boot().catch(e=>toast(e.message))')[0])
 run("set({points:Object.keys(stories).map((id,i)=>({id,n:id,image:id,pos:i+1,v:1,text:'',hint:'',story:''})),who:'guest',u:{name:'Гость',done:[],orders:[],consents:[]},config:{version:'2',free:true},requests:[],staffRoles:{ira:'admin'}})")
 return {run,nodes,click:dataset=>listeners.forEach(f=>f({target:{dataset,setAttribute(){},closest(){}}}))}
}
test('18 мест, три карточки, четыре детали разреза, шесть заданий',()=>{
 const {run,nodes,click}=sandbox()
 run('home()');assert.match(nodes['#app'].innerHTML,/maplink/)
 run('mapPage()');assert.equal(run('places.length'),18)
 for(let i=0;i<18;i++){click({place:String(i)});assert.ok(nodes['#place'].innerHTML.includes('Открыть карточку'))}
 for(const id of ['mill','salt','pier']){
 run("detail(P.find(p=>p.id==='"+id+"'))")
 assert.equal(run("stories."+id+".qa.length"),5)
 run('showTab(2)');nodes['#quiz'].dataset.id=id
 for(let j=0;j<2;j++){
 run("quiz('"+id+"',"+j+")")
 const k=run('stories.'+id+'.quiz['+j+'][2]')
 click({answer:j+'-'+((k+1)%3)});assert.match(nodes['#answer'].innerHTML,/ещё раз/)
 click({answer:j+'-'+k});assert.match(nodes['#answer'].innerHTML,/Верно/)
 }
 }
 for(let j=0;j<4;j++){click({part:String(j)});assert.match(nodes['#explain'].innerHTML,/magnify/)}
})
test('Документы, профиль, вход и статические файлы',()=>{
 const {run,nodes}=sandbox()
 for(const name of run('Object.keys(paperwork)')){run("documentPage('"+name+"')");assert.match(nodes['#app'].innerHTML,/Редакция/)}
 run('personal()');assert.match(nodes['#app'].innerHTML,/согласия на контакт/)
 run('staffLogin()');assert.match(nodes['#app'].innerHTML,/STAFF_KEY/)
 run('D.localKey=true;staffLogin()');assert.equal(nodes['#secret'].value,'museum-local')
 for(const f of run('base'))assert.ok(fs.existsSync('public'+f))
})
test('Пять прогулок, все остановки, дневник и переключение режима',async()=>{
 const {run,nodes}=sandbox()
 for(let i=0;i<5;i++){
 await run("journeyAction('choose','"+i+"')")
 for(const n of run("route[2]")){
 run('pointPage('+n+')')
 for(let j of [0,2,3])run('showTab('+j+')')
 if(n>3){await run("journeyAction('reveal')");await run("journeyAction('mark')")}
 else run("onAnswer(places[spot-1][3],0,true);onAnswer(places[spot-1][3],1,true)")
 }
 assert.equal(run('remaining().length'),0)
 run('journal()');assert.match(nodes['#app'].innerHTML,/Скачать открытку/)
 }
 await run("journeyAction('mode','home')");assert.match(nodes['#app'].innerHTML,/Камера не нужна/)
 run('initBook()');assert.equal(run('mode'),'home')
})
