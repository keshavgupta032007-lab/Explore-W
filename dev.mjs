import { build, createServer } from 'vite';
let watcher, server, stopping=false;
async function shutdown(code=0) {
  if(stopping)return;
  stopping=true;
  await watcher?.close(); await server?.close(); process.exit(code);
}
process.on('SIGINT',()=>shutdown());process.on('SIGTERM',()=>shutdown());
try {
  // First build is awaited before starting the server; the watcher handles subsequent edits.
  console.log('Building React bundle...');
  await build({configFile:'vite.config.js'});
  watcher=await build({configFile:'vite.config.js',build:{watch:{}}});
  await new Promise((resolve,reject)=>watcher.on('event',e=>{if(e.code==='END')resolve();if(e.code==='ERROR')reject(e.error);}));
  server=await createServer({configFile:'vite.dev.config.js'});await server.listen();server.printUrls();
  console.log('Press Ctrl+C to stop.');
} catch(e) { console.error(e.message);await shutdown(1); }
