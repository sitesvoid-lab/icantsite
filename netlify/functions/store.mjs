import {getData} from './_lib.mjs';
export default async()=>({statusCode:200,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(await getData())});
