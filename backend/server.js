import express from 'express';
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { db } from './config/db.js';
import { csrf } from './middleware/auth.js';
import { errors } from './middleware/errors.js';
import api from './routes/api.js';
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32 || process.env.JWT_SECRET.startsWith('replace_')) throw new Error('Set a random JWT_SECRET (at least 32 characters) in backend/.env');
if (!process.env.FRONTEND_URL) throw new Error('Set FRONTEND_URL in backend/.env');
const app = express();
// Render terminates HTTPS at its reverse proxy. Keep local behavior unchanged.
if (process.env.RENDER === 'true') app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({limit:'32kb'}));
app.use(cookieParser());
app.use('/api', (req,res,next)=>{res.set('Cache-Control','no-store');next();}, csrf, api);
app.use('/api', (req,res)=>res.status(404).json({error:'Not found'}));
if (process.env.SERVE_STATIC === '1' || (process.env.NODE_ENV === 'production' && process.env.API_ONLY !== '1')) {
  const root = name => fileURLToPath(new URL('../'+name, import.meta.url));
  if (!existsSync(root('react-dist/explore-react.js'))) throw new Error('Build frontend first: npm run build');
  app.get('/', (req,res)=>res.redirect('/html/login.html'));
  for (const folder of ['html','css','javascript','react-dist']) {
    app.use('/'+folder, express.static(root(folder), {index:false, dotfiles:'deny', maxAge:0}));
  }
}
app.use((req,res)=>res.status(404).json({error:'Not found'}));
app.use(errors);
try { await db.query('SELECT 1'); } catch(e) { console.error('MySQL unavailable:',e.code||e.message,'— /api/health will report disconnected'); }
const port=Number(process.env.PORT||5001);
const host=process.env.HOST||'127.0.0.1';
const server=app.listen(port,host,()=>console.log(`Explore-W API listening at http://${host}:${port}`));
server.on('error',async e=>{console.error(e.code==='EADDRINUSE'?`Port ${port} is already in use. Stop the previous server or configure another port.`:e.message);await db.end();process.exit(1);});
for (const sig of ['SIGINT','SIGTERM']) process.on(sig,()=>server.close(async()=>{await db.end();process.exit(0);}));
