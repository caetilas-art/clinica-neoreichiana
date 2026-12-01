/**
 * Limite simples de requisições por IP, guardado em memória.
 * Protege a rota da IA contra abuso (custo de API). Em hospedagem serverless cada instância
 * tem a própria memória, então o limite é aproximado; para algo rígido, use o firewall da hospedagem.
 */
type Janela = { limite: number; ms: number };

const JANELAS: Janela[] = [
  { limite: 5, ms: 60_000 }, // 5 por minuto
  { limite: 30, ms: 24 * 60 * 60_000 }, // 30 por dia
];
const MAIOR_JANELA = Math.max(...JANELAS.map((j) => j.ms));
const MAX_IPS = 5_000;

const acessos = new Map<string, number[]>();

export function ipDaRequisicao(req: Request): string {
  const encaminhado = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return encaminhado || req.headers.get("x-real-ip") || "desconhecido";
}

/** Registra a chamada e devolve quantos segundos faltam para liberar (0 = liberado). */
export function verificarLimite(ip: string, agora = Date.now()): number {
  const lista = (acessos.get(ip) ?? []).filter((t) => agora - t < MAIOR_JANELA);

  for (const { limite, ms } of JANELAS) {
    const naJanela = lista.filter((t) => agora - t < ms);
    if (naJanela.length >= limite) {
      acessos.set(ip, lista);
      return Math.ceil((naJanela[0] + ms - agora) / 1000);
    }
  }

  lista.push(agora);
  acessos.delete(ip);
  acessos.set(ip, lista);
  if (acessos.size > MAX_IPS) acessos.delete(acessos.keys().next().value!);
  return 0;
}
