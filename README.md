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

O relato não é armazenado.

## Onde editar

- Equipe (nomes, bios, filtros, indicação): `data/equipe.ts`
- WhatsApp, Instagram, endereço e menu: `lib/site.ts`
- Respostas do motor local: `lib/escuta.ts`
- Imagens tratadas: `public/images/`
