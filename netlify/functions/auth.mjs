import {getAuth,setAuth,bcrypt,ACTIVATION,makeCookie,requireAdmin} from './_lib.mjs';
export default async(event)=>{
 if(event.httpMethod==='GET')return {statusCode:200,body:JSON.stringify({authenticated:!!requireAdmin(event)})};
 const body=JSON.parse(event.body||'{}'); const auth=await getAuth();
 if(body.action==='activate'){
  if(auth)return {statusCode:409,body:JSON.stringify({error:'Administrador já ativado.'})};
  if(body.code!==ACTIVATION)return {statusCode:401,body:JSON.stringify({error:'Código inválido.'})};
  if(!body.email||!body.password||body.password.length<8)return {statusCode:400,body:JSON.stringify({error:'Use e-mail válido e senha com pelo menos 8 caracteres.'})};
  const saved={email:body.email.toLowerCase(),hash:await bcrypt.hash(body.password,12),createdAt:new Date().toISOString()};await setAuth(saved);
  return {statusCode:200,headers:{'Set-Cookie':makeCookie({email:saved.email,role:'owner'})},body:JSON.stringify({ok:true})};
 }
 if(!auth||auth.email!==String(body.email||'').toLowerCase()||!(await bcrypt.compare(body.password||'',auth.hash)))return {statusCode:401,body:JSON.stringify({error:'E-mail ou senha incorretos.'})};
 return {statusCode:200,headers:{'Set-Cookie':makeCookie({email:auth.email,role:'owner'})},body:JSON.stringify({ok:true})};
}
