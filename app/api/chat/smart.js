import {nexusReply} from './nexus';
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export async function smartReply(message){
 const q=norm(message);
 const math=q.match(/^(?:quanto (?:e|da) |calcule )?(-?\d+(?:[.,]\d+)?)\s*([+*/x×÷-])\s*(-?\d+(?:[.,]\d+)?)\s*[?=]?$/);
 if(math){const a=Number(math[1].replace(',','.')),b=Number(math[3].replace(',','.')),op=math[2];const n=op==='+'?a+b:op==='-'?a-b:['*','x','×'].includes(op)?a*b:a/b;return Number.isFinite(n)?String(n):'Não é possível calcular esse resultado.';}
 const local=nexusReply(message);
 if(!local.startsWith('Ainda não aprendi'))return local;
 if(/^(oi|ola|opa|e ai|fala|salve)([ !?.]+)?$/.test(q))return nexusReply('Oi');
 if(/^(obrigad[oa]|valeu|vlw)[ !?.]*$/.test(q))return nexusReply('Obrigado');
 if(/\b(voce|vc)\b.*\b(fei[oa]|horrivel)\b/.test(q))return nexusReply('Você é feio');
 const query=message.trim().replace(/^(?:pesquise(?: sobre)?|procure(?: sobre)?|me fale sobre|me explique|o que (?:é|são)|quem (?:é|foi)|qual (?:é|foi))\s+/i,'').replace(/[?!.]+$/,'').slice(0,180);
 if(!query)return 'Sobre qual assunto você quer saber?';
 try{
 const url=new URL('https://pt.wikipedia.org/w/api.php');
 for(const [k,v] of Object.entries({action:'query',generator:'search',gsrsearch:query,gsrlimit:'3',gsrnamespace:'0',prop:'extracts|info',exintro:'1',explaintext:'1',exsentences:'3',inprop:'url',format:'json',formatversion:'2'}))url.searchParams.set(k,v);
 const res=await fetch(url,{headers:{'User-Agent':'NexusChat/1.0 (https://nexus-sand-beta.vercel.app/)'},signal:AbortSignal.timeout(6500),cache:'no-store'});
 if(!res.ok)throw Error('search');
 const pages=(await res.json()).query?.pages||[];
 const stop=new Set('a o as os de da do das dos e em um uma que qual como para por com sobre me se'.split(' '));
 const terms=norm(query).match(/[a-z0-9]+/g)?.filter(w=>!stop.has(w)&&w.length>1)||[];
 const ranked=pages.filter(p=>p.extract&&p.fullurl).map(p=>{const title=norm(p.title),body=norm(p.extract);return {p,score:terms.reduce((s,w)=>s+(title.includes(w)?3:body.includes(w)?1:0),0)}}).sort((a,b)=>b.score-a.score);
 if(!ranked.length||ranked[0].score===0)return 'Não encontrei uma resposta confiável. Tente especificar o assunto.';
 const p=ranked[0].p;return ('Encontrei na Wikipédia: '+p.title+'\n'+p.extract.slice(0,650)+'\nFonte: '+p.fullurl).slice(0,1000);
 }catch{return 'Não consegui consultar a Wikipédia agora. Tente novamente mais tarde.';}
}
