import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
dotenv.config({path:fileURLToPath(new URL('../.env',import.meta.url))});
export const db=mysql.createPool({host:process.env.DB_HOST||'127.0.0.1',port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER||'explore_w_app',password:process.env.DB_PASSWORD,database:process.env.DB_NAME||'explore_w_db',waitForConnections:true,connectionLimit:10,dateStrings:true,decimalNumbers:true});
export async function rows(sql,params=[]){const [result]=await db.execute(sql,params);return result;}
