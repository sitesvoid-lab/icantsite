import {getData,setData,requireAdmin} from './_lib.mjs';
export default async(event)=>{
 if(!requireAdmin(event))return {statusCode:401,body:JSON.stringify({error:'Não autorizado.'})};
 const data=await getData();
 if(event.httpMethod==='GET')return {statusCode:200,body:JSON.stringify({orders:data.orders||[]})};
 const b=JSON.parse(event.body||'{}');
 if(b.action==='settings')data.settings={...data.settings,...b.settings};
 else if(b.action==='saveProduct'){const p={...b.product,updatedAt:new Date().toISOString()};const i=data.products.findIndex(x=>x.id===p.id);if(i>=0)data.products[i]=p;else data.products.unshift(p)}
 else if(b.action==='deleteProduct')data.products=data.products.filter(x=>x.id!==b.id);
 else return {statusCode:400,body:JSON.stringify({error:'Ação inválida.'})};
 await setData(data);return {statusCode:200,body:JSON.stringify({ok:true})};
}
