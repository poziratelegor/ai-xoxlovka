import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {DatabaseSync} from 'node:sqlite'
import {processRequest} from './api/state.js'
const db=new DatabaseSync(process.env.DB_FILE||'demo.sqlite')
db.exec('CREATE TABLE IF NOT EXISTS store(id INTEGER PRIMARY KEY, data TEXT)')
if(process.argv.includes('--reset')){db.exec('DELETE FROM store');process.exit()}
function transaction(fn){
 db.exec('BEGIN IMMEDIATE')
 try{
 const [state,result]=fn(db.prepare('SELECT data FROM store WHERE id=1').get()?.data)
 db.prepare('INSERT OR REPLACE INTO store VALUES (1,?)').run(state)
 db.exec('COMMIT');return result
 }catch(e){db.exec('ROLLBACK');throw e}
}
http.createServer(async(req,res)=>{
 const p=new URL(req.url,'http://localhost').pathname
 if(p==='/api/state'){
 let s='';req.setEncoding('utf8')
 for await(const part of req){s+=part;if(s.length>64000){res.writeHead(413).end();return}}
 try{req.body=JSON.parse(s)}catch{}
 return processRequest(req,res,transaction,process.env.STAFF_KEY||'museum-local')
 }
 const f=/^\/[\w-]+\.(js|html|css|jpg|svg)$/.test(p)?p:'/index.html'
 try{const file=await readFile('public'+f)
 res.setHeader('Content-Type',({js:'application/javascript',css:'text/css',html:'text/html',jpg:'image/jpeg',svg:'image/svg+xml'})[f.split('.').pop()]+'; charset=utf-8')
 res.end(file)}catch{res.writeHead(404).end()}
}).listen(process.env.PORT||3000,'127.0.0.1',()=>console.log('http://localhost:'+(process.env.PORT||3000)))
