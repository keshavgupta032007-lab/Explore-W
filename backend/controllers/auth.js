import bcrypt from 'bcryptjs';
import {person,email,password,HttpError} from '../services/validation.js';
import {user,byEmail,insertUser,updateUser} from '../models/users.js';
import {startSession,endSession} from '../middleware/auth.js';
export async function register(req,res){const p=person(req.body);const hash=await bcrypt.hash(password(req.body.password),12);const r=await insertUser(p,hash);res.status(201).json(await user(r.insertId));}
export async function login(req,res){const e=email(req.body.email),pw=password(req.body.password);const u=await byEmail(e);if(!u||!await bcrypt.compare(pw,u.password_hash))throw new HttpError(401,'Email or password is incorrect');startSession(res,u.id,req.body.remember===true);res.json(await user(u.id));}
export async function logout(req,res){endSession(res);res.json({ok:true});}
export async function me(req,res){const u=await user(req.userId);if(!u)throw new HttpError(401,'Please sign in');res.json(u);}
export async function profile(req,res){res.json(await updateUser(req.userId,person(req.body)));}
