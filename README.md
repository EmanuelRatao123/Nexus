# Nexus — protótipo de chat
1. Crie um projeto Neon e execute schema.sql no SQL Editor.
2. Envie o conteúdo desta pasta para a raiz de um repositório GitHub.
3. Importe o repositório na Vercel (framework Next.js).
4. Configure DATABASE_URL com a connection string do Neon nas variáveis de ambiente da Vercel e faça Deploy.
Localmente: npm install, copie .env.example para .env.local e configure DATABASE_URL; npm run dev.

Este é um protótipo de chat público com quatro canais fixos, apelidos locais e atualização a cada três segundos. Não há autenticação, mensagens privadas, servidores personalizados, voz, vídeo, anexos, moderação ou proteção contra spam. Apelidos podem ser imitados. Não exponha publicamente sem autenticação e controles de abuso. Não foi executado build nem teste de integração com Neon/Vercel. Os limites dos planos gratuitos se aplicam.
