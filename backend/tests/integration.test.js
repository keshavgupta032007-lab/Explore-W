// Run ONLY against a local demonstration database with both servers running. Creates test records.
import test from 'node:test';import assert from 'node:assert/strict';import {randomUUID} from 'node:crypto';import {db} from '../config/db.js';import bcrypt from 'bcryptjs';
const base=process.env.TEST_API_URL||'http://localhost:5173/api';const origin=process.env.FRONTEND_URL||'http://localhost:5173';
async function req(path,method='GET',body={},cookie=''){const headers={Cookie:cookie};if(method!=='GET')Object.assign(headers,{'Content-Type':'application/json','X-Explore-W':'1',Origin:origin});const res=await fetch(base+path,{method,headers,...(method==='GET'?{}:{body:JSON.stringify(body)})});return {status:res.status,body:await res.json(),cookie:res.headers.get('set-cookie')?.split(';')[0]||''};}
test('local MySQL API integration',async()=>{try{
 assert.equal((await req('/health')).status,200);assert.equal((await req('/bookings')).status,401);
 const person={name:'Test Traveller',email:`test-${randomUUID()}@example.invalid`,phone:'9876543210',password:'DemoTest2026!'};
 const reg=await req('/auth/register','POST',person);assert.equal(reg.status,201);assert.equal((await req('/auth/register','POST',person)).status,409);
 const [[u]]=await db.execute('SELECT password_hash FROM users WHERE id=?',[reg.body.id]);assert.notEqual(u.password_hash,person.password);assert.equal(await bcrypt.compare(person.password,u.password_hash),true);
 const login=await req('/auth/login','POST',person);assert.equal(login.status,200);const c=login.cookie;assert.ok(c);assert.equal((await req('/auth/me','GET',{},c)).body.email,person.email);
 const counts={flights:14,hotels:10,trains:8,buses:8,cabs:8,packages:10};let flight;
 for(const [category,count] of Object.entries(counts)){const r=await req('/services/'+category,'GET',{},c);assert.equal(r.status,200);assert.equal(r.body.length,count);if(category==='flights')flight=r.body[0];}
 const date=new Date(Date.now()+30*86400000+Math.floor(Math.random()*180)*86400000).toISOString().slice(0,10);
 const path='/services/item/'+flight.id+'/availability?date='+date;const before=(await req(path,'GET',{},c)).body.remaining;
 const b={...person,date,guests:2,insurance:true,requests:'',serviceId:flight.id,total:1};const made=await req('/bookings','POST',b,c);assert.equal(made.status,201);assert.equal(made.body.total,flight.price*2+1998);assert.equal((await req(path,'GET',{},c)).body.remaining,before-2);
 assert.ok((await req('/bookings','GET',{},c)).body.some(x=>x.id===made.body.id));
 const other={...person,email:`test-${randomUUID()}@example.invalid`};assert.equal((await req('/auth/register','POST',other)).status,201);const c2=(await req('/auth/login','POST',other)).cookie;assert.equal((await req('/bookings','GET',{},c2)).body.length,0);assert.equal((await req('/bookings/'+made.body.id+'/cancel','PATCH',{},c2)).status,404);
 for(let i=0;i<2;i++)assert.equal((await req('/bookings/'+made.body.id+'/cancel','PATCH',{},c)).body.status,'Cancelled');assert.equal((await req(path,'GET',{},c)).body.remaining,before);
 // Force a duplicate primary key after inventory update; stored procedure must roll back.
 await assert.rejects(db.execute('CALL create_booking(?,?,?,?,?,?,?,?,?,?,?)',[made.body.id,randomUUID(),reg.body.id,flight.id,date,person.name,person.phone,person.email,2,'',false]));assert.equal((await req(path,'GET',{},c)).body.remaining,before);
 assert.equal((await req('/favorites','POST',{serviceId:'dubai-explorer'},c)).status,201);assert.ok((await req('/favorites','GET',{},c)).body.includes('dubai-explorer'));
 assert.equal((await req('/contact','POST',{name:person.name,email:person.email,message:'Integration test'},c)).status,201);assert.equal((await req('/newsletter','POST',{email:person.email},c)).status,201);
 assert.equal((await req('/profile','PUT',{...person,name:'Updated Traveller'},c)).body.name,'Updated Traveller');
 assert.equal((await req('/auth/logout','POST',{},c)).status,200);const c3=(await req('/auth/login','POST',person)).cookie;assert.ok((await req('/favorites','GET',{},c3)).body.includes('dubai-explorer'));
 const csrf=await fetch(base+'/auth/logout',{method:'POST',headers:{'Content-Type':'application/json',Cookie:c3},body:'{}'});assert.equal(csrf.status,403);
 }finally{await db.end();}});
