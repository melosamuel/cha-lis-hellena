# Chá de bebê da Lis Hellena

- Instalar: `npm install` (Node 22+)
- Rodar: `npm run dev` e abrir http://localhost:3000
- Testes e tipos: `npm test`, `npm run lint`
- Produção: `npm run build && npm start`

## Onde editar
- Evento (nome, data, horário, mapa): `lib/event.ts`
- Fraldas: `public/data/diapers.csv` (`name,image_url,size`). Um tamanho novo é uma linha nova, ex.: `Fralda XG,/images/catalog/diapers/diaper-xg.svg,XG` (crie também a imagem).
- Presentes: `public/data/presents.csv` (`name,description,image_url`). Salve em UTF-8 e use aspas em textos com vírgula.
- Imagens: troque os arquivos em `public/images/`. `npm run art` regera os desenhos originais e sobrescreve arquivos com o mesmo nome.

## WhatsApp
Defina `NEXT_PUBLIC_WHATSAPP_NUMBER` em `.env.local` (modelo em `.env.local.example`): 55 + DDD + número, só dígitos.
Na hospedagem (ex.: Vercel), cadastre a mesma variável. O valor entra no build, então faça um novo build ao mudar.
Nada é salvo pelo site: a pessoa precisa tocar em Enviar no WhatsApp.
