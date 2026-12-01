# Clínica Neoreichiana · Site institucional

Site single-page da Clínica Neoreichiana (Franca/SP e online), feito com **Next.js (App Router)**, **Tailwind CSS v4** e **Lucide Icons**.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Espaço de Escuta (pré-consulta)

A rota `app/api/escuta/route.ts` recebe o relato do visitante e devolve a leitura do momento, uma prática guiada e o profissional indicado.

- **Sem configuração**: usa o motor semântico local (`lib/escuta.ts`), que já funciona 100%.
- **Com IA (opcional)**: copie `.env.example` para `.env.local` e preencha `ANTHROPIC_API_KEY` (Claude) ou `GEMINI_API_KEY`. Se a IA falhar, o motor local assume automaticamente.

O relato não é armazenado. A rota tem limite de uso por IP (5 por minuto e 30 por dia, em `lib/limite.ts`) para evitar abuso e custo de IA.

## Onde editar

- Equipe (nomes, bios, foco de cada profissional usado na triagem): `data/equipe.ts`
- Técnicas das abordagens (vídeos e textos) e modalidades de atendimento: `data/praticas.ts`
- WhatsApp, telefone fixo, horários, Instagram, endereço e menu: `lib/site.ts`
- Dados de SEO local (JSON-LD `MedicalClinic`): `components/SchemaLocal.tsx`
- Respostas do motor local: `lib/escuta.ts`
- Imagens tratadas: `public/images/`

## Vídeos das práticas

Cada técnica da seção "Abordagem" mostra um vídeo livre de direitos do Pexels (os IDs estão em `data/praticas.ts`).
O player tenta primeiro um arquivo local em `public/videos/<arquivoLocal>` e depois o link do Pexels; se nenhum
carregar, mostra uma animação de respiração guiada. Enquanto o vídeo carrega aparece o poster `public/images/poster-video.svg`. Para carregar mais rápido e não depender do Pexels, baixe os
vídeos em 720p (loop curto, 1 a 2 MB cada) e salve com os nomes de `arquivoLocal` (por exemplo `public/videos/respiracao.mp4`).
