// Run against the local coursework database only. Creates and removes disposable records.
import assert from 'node:assert/strict';
import config from '../server/config/config.js';
const base=`http://localhost:${config.port}`;
let count=0, admin='', user='', userId='';const cleanup=[];
async function req(path,status,method='GET',body,token){
 const r=await fetch(base+path,{method,headers:{...(body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:`Bearer ${token}`}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const data=await r.json();assert.equal(r.status,status,`${method} ${path}: ${JSON.stringify(data)}`);console.log(`PASS ${r.status} ${method} ${path}`);count++;return data;
}
try {
 await req('/api/health',200);
 const login=await req('/auth/signin',200,'POST',{email:config.adminEmail,password:config.adminPassword});admin=login.token;assert.equal(login.user.role,'admin');
 const email=`a3-test-${Date.now()}@example.test`,password='TestPass123!';
 const registered=await req('/api/users',201,'POST',{name:'API Test User',email,password,role:'admin'});userId=registered._id;assert.equal(registered.role,'user');
 await req('/auth/signin',401,'POST',{email,password:'incorrect'});
 const normal=await req('/auth/signin',200,'POST',{email,password});user=normal.token;assert.equal(normal.user.role,'user');
 await req('/auth/me',200,'GET',undefined,user);
 for(const [kind,body,change] of [
 ['projects',{title:'API test project',description:'Temporary test'},{title:'Updated project'}],
 ['qualifications',{title:'API test qualification',school:'Test college'},{title:'Updated qualification'}],
 ['contacts',{firstname:'Test',lastname:'Contact',email,phone:'555-0100',message:'Temporary message'},{message:'Updated test message'}]]){
  const path=`/api/${kind}`;
  await req(path,401,'POST',body);await req(path,403,'POST',body,user);
  const made=await req(path,200,'POST',body,admin);const item=`${path}/${made._id}`;cleanup.push(item);
  const read=await req(item,200,'GET',undefined,user);assert.equal(read._id,made._id);
  const list=await req(path,200,'GET',undefined,user);assert.ok(list.some(x=>x._id===made._id));
  await req(item,403,'PUT',change,user);await req(item,403,'DELETE',undefined,user);
  const updated=await req(item,200,'PUT',change,admin);for(const k in change)assert.equal(updated[k],change[k]);
  await req(item,200,'DELETE',undefined,admin);cleanup.pop();await req(item,404,'GET',undefined,user);
 }
 await req('/api/users',403,'GET',undefined,user);
 await req('/auth/signout',200,'GET',undefined,user);await req('/auth/me',401,'GET',undefined,user);
 console.log(`All ${count} HTTP checks passed.`);
} finally {
 for(const path of cleanup)try{await req(path,200,'DELETE',undefined,admin);}catch(e){console.error('Cleanup:',e.message);}
 if(userId&&admin)try{await req(`/api/users/${userId}`,200,'DELETE',undefined,admin);}catch(e){console.error('Cleanup:',e.message);}
 if(admin)try{await req('/auth/signout',200,'GET',undefined,admin);}catch(e){console.error('Signout:',e.message);}
}
