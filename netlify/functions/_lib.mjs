import {getStore} from '@netlify/blobs';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import {parse,serialize} from 'cookie';

const SECRET='icant-zeroenv-session-2026-change-by-admin';
const ACTIVATION='x8x7x7x5x';
const DEFAULT={settings:{storeName:'ICANT',tagline:'CANT? MAKE IT CAN.',heroTitle:'ICANT',heroSubtitle:'CANT? MAKE IT CAN.',heroButton:'SHOP NOW',heroImage:'',logoText:'ICANT',freeShippingText:'FRETE GRÁTIS ACIMA DE R$ 299,99',shippingText:'ATÉ 30 DIAS PARA ENVIO',exchangeText:'TROCAS DISPONÍVEIS',whatsapp:'5531972354299',instagram:'icant.store_ofc',primary:'#000000',surface:'#ffffff',accent:'#111111',text:'#111111',showPopup:false,popupText:'',supportText:'Fale com a ICANT',about:'Streetwear direto, urbano e sem excesso.'},products:[],categories:['Camisetas','Moletons','Calças','Bonés','Tênis','Acessórios'],orders:[]};
const store=()=>getStore('icant-store');
export async function getData(){const s=store();const d=await s.get('data',{type:'json'});if(d)return d;await s.setJSON('data',DEFAULT);return DEFAULT}
export async function setData(d){await store().setJSON('data',d);return d}
export async function getAuth(){return await store().get('auth',{type:'json'})}
export async function setAuth(a){await store().setJSON('auth',a)}
export function tokenFrom(event){const c=parse(event.headers.cookie||'');return c.icant_session}
export function requireAdmin(event){try{return jwt.verify(tokenFrom(event),SECRET)}catch{return null}}
export function makeCookie(payload){const t=jwt.sign(payload,SECRET,{expiresIn:'8h'});return serialize('icant_session',t,{httpOnly:true,secure:true,sameSite:'strict',path:'/',maxAge:60*60*8})}
export {bcrypt,ACTIVATION};
