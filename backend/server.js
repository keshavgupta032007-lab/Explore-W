import express from 'express';
import cookieParser from 'cookie-parser';
import {db} from './config/db.js';
import {csrf} from './middleware/auth.js';
import {errors} from './middleware/errors.js';
import api from './routes/api.js';
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32||process.env.JWT_SECRET.startsWith('replace_'))throw new Error('Set a random JWT_SECRET (at least 32 characters) in backend/.env');
if(!process.env.FRONTEND_URL)throw new Error('Set FRONTEND_URL in backend/.env');
const app=express();app.disable('x-powered-by');app.use(express.json({limit:'32kb'}));app.use(cookieParser());app.use('/api',(req,res,next)=>{res.set('Cache-Control','no-store');next();},csrf,api);app.use((req,res)=>res.status(404).json({error:'Not found'}));app.use(errors);
try{await db.query('SELECT 1');}catch(e){console.error('MySQL unavailable:',e.code||e.message,'— /api/health will report disconnected');}
const server=app.listen(Number(process.env.PORT||5001),'127.0.0.1',()=>console.log('Explore-W API listening on port '+(process.env.PORT||5001)));
for(const sig of ['SIGINT','SIGTERM'])process.on(sig,()=>server.close(async()=>{await db.end();process.exit(0);}));
