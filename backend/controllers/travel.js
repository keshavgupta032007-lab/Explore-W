import {rows} from '../config/db.js';
import {services,findService} from '../models/services.js';
import {bookingInput,text,email,HttpError} from '../services/validation.js';
import {createBooking,cancelBooking,listBookings} from '../services/bookings.js';
export async function catalog(req,res){res.json(await services(req.params.category));}
export async function item(req,res){res.json(await findService(req.params.id));}
export async function book(req,res){res.status(201).json(await createBooking(req.userId,bookingInput(req.body)));}
export async function trips(req,res){res.json(await listBookings(req.userId));}
export async function cancel(req,res){res.json(await cancelBooking(req.userId,text(req.params.id,'booking ID',36,36)));}
export async function favorites(req,res){const data=await rows('SELECT service_id FROM favorites WHERE user_id=? ORDER BY created_at',[req.userId]);res.json(data.map(x=>x.service_id));}
export async function addFavorite(req,res){const id=text(req.body.serviceId,'service ID',80);await findService(id);await rows('INSERT INTO favorites(user_id,service_id) VALUES(?,?) ON DUPLICATE KEY UPDATE service_id=VALUES(service_id)',[req.userId,id]);res.status(201).json({ok:true});}
export async function removeFavorite(req,res){await rows('DELETE FROM favorites WHERE user_id=? AND service_id=?',[req.userId,req.params.id]);res.json({ok:true});}
export async function contact(req,res){await rows('INSERT INTO contact_messages(user_id,name,email,message) VALUES(?,?,?,?)',[req.userId,text(req.body.name,'name',100),email(req.body.email),text(req.body.message,'message',5000)]);res.status(201).json({ok:true});}
export async function newsletter(req,res){await rows('INSERT INTO newsletter_subscribers(email) VALUES(?) ON DUPLICATE KEY UPDATE email=VALUES(email)',[email(req.body.email)]);res.status(201).json({ok:true});}
export async function health(req,res){try{await rows('SELECT 1 AS ok');res.json({status:'ok',database:'connected'});}catch{res.status(503).json({status:'unavailable',database:'disconnected'});}}

export async function availability(req,res){const id=text(req.params.id,'service ID',80);const date=text(req.query.date,'travel date',10,10);const parsed=new Date(date+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(+parsed)||parsed.toISOString().slice(0,10)!==date)throw new HttpError(400,'Invalid date');await findService(id);const [a]=await rows('SELECT capacity,remaining FROM availability WHERE service_id=? AND travel_date=?',[id,date]);res.json({date,capacity:a?.capacity??20,remaining:a?.remaining??20,demo:true});}
