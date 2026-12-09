// Verificação de licença (chave de administrador com prazo de validade).
// A chave é assinada com ECDSA P-256; aqui só existe a chave PÚBLICA.
const crypto=require("crypto"),fs=require("fs"),path=require("path"),os=require("os");
const PUB={"kty":"EC","x":"6qmzC35S_ggE9bY5J0Sdcq5dxmWxVSjN9AHuvHADQGg","y":"BV3ANjAJymMo64MHoy1NkS0SbL3N_7Zz-iShKe9eQJE","crv":"P-256"};
const b64u=s=>Buffer.from(s.replace(/-/g,"+").replace(/_/g,"/"),"base64");
function idMaquina(){
  let g="";
  try{if(process.platform==="win32")g=require("child_process").execFileSync("reg",["query","HKLM\\SOFTWARE\\Microsoft\\Cryptography","/v","MachineGuid"],{encoding:"utf8",windowsHide:true}).split(/\s+/).pop()}catch(e){}
  if(!g)g=os.hostname()+"|"+os.platform();
  const h=crypto.createHash("sha256").update("CP1|"+g).digest("hex").slice(0,10).toUpperCase();
  return h.slice(0,5)+"-"+h.slice(5);
}
function verificar(chave){
  const p=String(chave||"").replace(/\s+/g,"").split(".");
  if(p.length!==3||p[0]!=="CP1")throw new Error("Chave inválida.");
  const ok=crypto.verify("sha256",Buffer.from(p[1]),{key:crypto.createPublicKey({key:PUB,format:"jwk"}),dsaEncoding:"ieee-p1363"},b64u(p[2]));
  if(!ok)throw new Error("Chave inválida ou adulterada.");
  return JSON.parse(b64u(p[1]).toString("utf8"));
}
const fim=x=>new Date(x+"T23:59:59").getTime();
function criar(dir){
  const f=path.join(dir,"licenca.json");
  const ler=()=>{try{return JSON.parse(fs.readFileSync(f,"utf8"))}catch(e){return {}}};
  const gravar=o=>{try{fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(f,JSON.stringify(o))}catch(e){}};
  function estado(){
    const id=idMaquina(),s=ler(),now=Date.now();
    if(!s.chave)return {ok:false,motivo:"sem_chave",id};
    let p;try{p=verificar(s.chave)}catch(e){return {ok:false,motivo:"invalida",id}}
    if(s.ultimo&&now<s.ultimo-864e5)return {ok:false,motivo:"relogio",id,titular:p.t};
    if(p.i&&now<new Date(p.i+"T00:00:00").getTime()-864e5)return {ok:false,motivo:"relogio",id,titular:p.t};
    s.ultimo=Math.max(s.ultimo||0,now);gravar(s);
    if(p.m&&p.m!==id)return {ok:false,motivo:"maquina",id,titular:p.t};
    const dias=Math.ceil((fim(p.x)-now)/864e5);
    if(now>fim(p.x))return {ok:false,motivo:"expirada",id,titular:p.t,expira:p.x,dias:0};
    return {ok:true,id,titular:p.t,escola:p.e||"",expira:p.x,dias};
  }
  function activar(chave){
    const p=verificar(chave);
    const s=ler();s.chave=String(chave).replace(/\s+/g,"");gravar(s);
    return estado();
  }
  return {estado,activar,idMaquina};
}
module.exports={criar,verificar,idMaquina};
