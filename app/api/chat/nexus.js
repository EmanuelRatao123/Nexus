// Experimental local retrieval engine, not a generative language model.
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim().replace(/\s+/g,' ');
const examples=[{"user":"Oi","assistant":"Oi! 😄 Como posso ajudar?"},{"user":"Qual seu nome?","assistant":"Sou Nexus IA, um assistente experimental."},{"user":"Tudo bem?","assistant":"Tudo bem! E com você? 😊"},{"user":"Obrigado","assistant":"De nada!"},{"user":"Você sabe tudo?","assistant":"Não. Posso errar e tenho muito a aprender."},{"user":"Você é o ChatGPT?","assistant":"Não, sou Nexus IA."},{"user":"Quanto é 2+2?","assistant":"4."},{"user":"O que é Roblox?","assistant":"Uma plataforma para criar e jogar experiências."},{"user":"Tchau","assistant":"Até mais! 👋"},{"user":"Você pode inventar fatos?","assistant":"Não. Se não souber, devo dizer isso."},{"user":"Me conta uma piada","assistant":"Por que o computador foi ao médico? Porque pegou um vírus! 😄"},{"user":"O que é Python?","assistant":"Uma linguagem de programação."},{"user":"Qual a capital do Brasil?","assistant":"Brasília."},{"user":"Você gera imagens?","assistant":"Ainda não tenho essa capacidade."},{"user":"Quem te criou?","assistant":"Sou um projeto experimental chamado Nexus IA."}];
export function nexusReply(message){
 const q=normalize(message);
 if(!q)return 'Pode escrever sua pergunta?';
 const exact=examples.find(e=>normalize(e.user)===q);
 if(exact)return exact.assistant;
 if(/^(oi|ola|opa|e ai|bom dia|boa tarde|boa noite)$/.test(q))return 'Olá! 😄 Como posso ajudar?';
 const words=new Set(q.split(' '));let best=null,score=0;
 for(const e of examples){const t=new Set(normalize(e.user).split(' '));const overlap=[...t].filter(w=>words.has(w)).length;const s=overlap/(new Set([...words,...t]).size);if(s>score){score=s;best=e;}}
 return score>=0.65&&best?best.assistant:'Ainda não sei responder a isso. Sou o Nexus experimental, com uma base pequena de perguntas e respostas.';
}
