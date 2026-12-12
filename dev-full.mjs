import { spawn } from 'node:child_process';
const children = [
  spawn(process.execPath,['backend/server.js'],{stdio:'inherit'}),
  spawn(process.execPath,['dev.mjs'],{stdio:'inherit'}),
];
let stopping=false;
function stop(code=0){
  if(stopping)return;
  stopping=true;
  for(const child of children)if(child.exitCode===null && child.signalCode===null)child.kill('SIGTERM');
  process.exitCode=code;
}
for(const child of children){child.on('exit',(code,signal)=>stop(code??(signal?1:0)));child.on('error',()=>stop(1));}
process.on('SIGINT',()=>stop());process.on('SIGTERM',()=>stop());
