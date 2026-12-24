import {neon} from '@neondatabase/serverless';
export const dynamic='force-dynamic';
let ready;
async function database(){
 const sql=neon(process.env.DATABASE_URL || process.env.POSTGRES_URL);
 if(!ready) ready=(async()=>{await sql`CREATE TABLE IF NOT EXISTS messages (id BIGSERIAL PRIMARY KEY, channel TEXT NOT NULL CHECK(channel IN ('geral','games','memes','tecnologia')), author TEXT NOT NULL CHECK(char_length(author) BETWEEN 1 AND 32), body TEXT NOT NULL CHECK(char_length(body) BETWEEN 1 AND 1000), created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;await sql`CREATE INDEX IF NOT EXISTS messages_channel_id ON messages(channel,id DESC)`})().catch(e=>{ready=undefined;throw e});
 await ready;return sql;
}
const channels=['geral','games','memes','tecnologia'];
export async function GET(req){try{const channel=new URL(req.url).searchParams.get('channel');if(!channels.includes(channel))return Response.json({error:'Canal inválido'},{status:400});const sql=await database();const rows=await sql`SELECT * FROM (SELECT id, author, body, created_at FROM messages WHERE channel=${channel} ORDER BY id DESC LIMIT 100) AS recent ORDER BY id`;return Response.json(rows)}catch(e){console.error('Nexus database error',e.code||e.name);return Response.json({error:'Banco indisponível'},{status:503})}}
export async function POST(req){try{const {channel,author,body}=await req.json();if(!channels.includes(channel)||typeof author!=='string'||typeof body!=='string'||!author.trim()||author.length>32||!body.trim()||body.length>1000)return Response.json({error:'Mensagem inválida'},{status:400});const sql=await database();await sql`INSERT INTO messages(channel,author,body) VALUES (${channel},${author.trim()},${body.trim()})`;return Response.json({ok:true})}catch(e){console.error('Nexus database error',e.code||e.name);return Response.json({error:'Não foi possível enviar'},{status:503})}}