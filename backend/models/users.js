import {rows} from '../config/db.js';
export async function user(id){const [u]=await rows('SELECT id,name,email,phone FROM users WHERE id=?',[id]);return u;}
export async function byEmail(email){const [u]=await rows('SELECT id,password_hash FROM users WHERE email=?',[email]);return u;}
export async function insertUser(p,hash){return rows('INSERT INTO users(name,email,phone,password_hash) VALUES(?,?,?,?)',[p.name,p.email,p.phone,hash]);}
export async function updateUser(id,p){await rows('UPDATE users SET name=?,email=?,phone=? WHERE id=?',[p.name,p.email,p.phone,id]);return user(id);}
