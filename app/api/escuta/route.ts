import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { getProfissional } from "@/data/equipe";
import { ipDaRequisicao, verificarLimite } from "@/lib/limite";
import { analisarLocal, instrucoesSistema, SCHEMA_RESPOSTA, type RespostaEscuta } from "@/lib/escuta";

export const runtime = "nodejs";

const LIMITE_CARACTERES = 2000;

type RespostaIA = Omit<RespostaEscuta, "fonte">;

function validar(dados: unknown): RespostaIA | null {
  const d = dados as RespostaIA;
  if (
    !d ||
    typeof d.leituraMomento !== "string" ||
    typeof d.motivoIndicacao !== "string" ||
    !d.praticaHoje ||
    !Array.isArray(d.praticaHoje.passos) ||
    d.praticaHoje.passos.length === 0 ||
    !getProfissional(d.profissionalId)
  ) {
    return null;
  }
  return {
    ...d,
    tema: d.tema || "Acolhimento",
    sinaisCorpo: Array.isArray(d.sinaisCorpo) ? d.sinaisCorpo.slice(0, 4) : [],
    afirmacao: typeof d.afirmacao === "string" ? d.afirmacao : "",
  };
}

async function comClaude(relato: string): Promise<RespostaIA | null> {
  const client = new Anthropic({ timeout: 45_000, maxRetries: 1 });
  const resposta = await client.beta.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: {
      effort: "low",
      format: { type: "json_schema", schema: SCHEMA_RESPOSTA as unknown as Record<string, unknown> },
    },
    system: instrucoesSistema(),
    messages: [{ role: "user", content: relato }],
  });

  if (resposta.stop_reason === "refusal" || resposta.stop_reason === "max_tokens") return null;
  const texto = resposta.content.find((b) => b.type === "text");
  if (!texto || texto.type !== "text") return null;
  return validar(JSON.parse(texto.text));
}

async function comGemini(relato: string): Promise<RespostaIA | null> {
  const chave = process.env.GEMINI_API_KEY!;
  const r = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": chave },
      signal: AbortSignal.timeout(45_000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: instrucoesSistema() }] },
        contents: [{ role: "user", parts: [{ text: relato }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
      }),
    },
  );
  if (!r.ok) return null;
  const json = await r.json();
  const texto: string | undefined = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  return texto ? validar(JSON.parse(texto)) : null;
}

export async function POST(req: Request) {
  const espera = verificarLimite(ipDaRequisicao(req));
  if (espera > 0) {
    return NextResponse.json(
      { erro: "Você enviou muitas mensagens seguidas. Respire um pouco e tente de novo em instantes." },
      { status: 429, headers: { "Retry-After": String(espera) } },
    );
  }

  let relato = "";
  try {
    const body = await req.json();
    relato = String(body?.relato ?? "").trim().slice(0, LIMITE_CARACTERES);
  } catch {
    return NextResponse.json({ erro: "Requisição inválida." }, { status: 400 });
  }

  if (relato.length < 3) {
    return NextResponse.json({ erro: "Conte um pouquinho mais sobre o que você está sentindo." }, { status: 400 });
  }

  let resultado: RespostaEscuta | null = null;

  try {
    if (process.env.ANTHROPIC_API_KEY) {
      const ia = await comClaude(relato);
      if (ia) resultado = { ...ia, fonte: "ia" };
    } else if (process.env.GEMINI_API_KEY) {
      const ia = await comGemini(relato);
      if (ia) resultado = { ...ia, fonte: "ia" };
    }
  } catch (erro) {
    console.error("[escuta] falha na IA, usando motor local:", erro instanceof Error ? erro.message : erro);
  }

  // Fallback inteligente: motor semântico local (sempre disponível)
  if (!resultado) resultado = analisarLocal(relato);

  return NextResponse.json(resultado);
}
