# Chá de bebê da Lis Hellena

- Instalar: `npm install` (Node 22+)
- Rodar: `npm run dev` e abrir http://localhost:3000
- Testes e tipos: `npm test`, `npm run lint`
- Produção: `npm run build && npm start`

## Onde editar
- Data, horário e local (botão e mapa embutido): `.env`. Gere um novo build depois.
- Nome do bebê: `lib/event.ts`
- Fraldas: `public/data/diapers.csv` (`name,image_url,size`). Um tamanho novo é uma linha nova, ex.: `Fralda XG,/images/catalog/diapers/diaper-xg.svg,XG` (crie também a imagem).
- Presentes: `public/data/presents.csv` (`name,description,image_url`). Salve em UTF-8 e use aspas em textos com vírgula.
- Imagens: troque os arquivos em `public/images/`. `npm run art` regera os desenhos originais e sobrescreve arquivos com o mesmo nome.

## WhatsApp
Defina `NEXT_PUBLIC_WHATSAPP_NUMBER` em `.env.local` (modelo em `.env.local.example`): 55 + DDD + número, só dígitos.
Na hospedagem (ex.: Vercel), cadastre a mesma variável. O valor entra no build, então faça um novo build ao mudar.
Nada é salvo pelo site: a pessoa precisa tocar em Enviar no WhatsApp.

## Parâmetros de URL
- `?level=1`: exige 1 fralda. `?level=2`: exige 1 fralda e 1 presente. `?level=3`: mesma exigência, sem data, horário e mapa.
- `?special=true`: data, horário e mapa incorporado no topo (ignorado no level 3).
- Combine com `&`, ex.: `/?level=2&special=true`. Sem parâmetros, tudo é opcional.
- Não é controle de acesso: quem apagar o parâmetro vê a versão padrão.
