import jwt from 'jsonwebtoken';
import {HttpError} from '../services/validation.js';
export const cookieName='ew_session';
const secure=()=>process.env.NODE_ENV==='production';
const options=()=>({httpOnly:true,secure:secure(),sameSite:'lax',path:'/'});
export function startSession(res,id,remember){const duration=remember?7*24*60*60:8*60*60;const token=jwt.sign({},process.env.JWT_SECRET,{subject:String(id),expiresIn:duration,algorithm:'HS256'});res.cookie(cookieName,token,{...options(),...(remember?{maxAge:duration*1000}:{})});}
export function endSession(res){res.clearCookie(cookieName,options());}
export function requireAuth(req,res,next){try{const decoded=jwt.verify(req.cookies[cookieName],process.env.JWT_SECRET,{algorithms:['HS256']});req.userId=decoded.sub;next();}catch{next(new HttpError(401,'Please sign in'));}}
// Same-origin JSON requests plus a mandatory non-simple header. No cross-origin CORS is enabled.
export function csrf(req,res,next){if(['GET','HEAD','OPTIONS'].includes(req.method))return next();const origin=req.get('Origin');if(origin!==process.env.FRONTEND_URL||req.get('X-Explore-W')!=='1'||!req.is('application/json'))return next(new HttpError(403,'Untrusted request origin or missing CSRF header'));next();}
