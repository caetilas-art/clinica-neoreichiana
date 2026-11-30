import { equipe } from "@/data/equipe";

export type RespostaEscuta = {
  tema: string;
  leituraMomento: string;
  praticaHoje: { titulo: string; passos: string[] };
  profissionalId: string;
  motivoIndicacao: string;
  fonte: "ia" | "local";
};

type Tema = {
  id: string;
  rotulo: string;
  palavras: string[];
  peso?: number;
  leitura: string;
  pratica: { titulo: string; passos: string[] };
  profissionalId: string;
  motivo: string;
};

/* ------------------------------------------------------------------ */
/* Motor semântico local: funciona sem nenhuma chave de API            */
/* ------------------------------------------------------------------ */

const TEMAS: Tema[] = [
  {
    id: "maternidade",
    rotulo: "Maternidade, gestação e puerpério",
    peso: 1.6,
    palavras: [
      "gestacao", "gestante", "gravida", "gravidez", "puerperio", "pos-parto", "pos parto", "parto",
      "bebe", "amamentar", "amamentacao", "aleitamento", "maternidade", "mae de primeira", "virei mae",
      "filho recem", "recem-nascido", "recem nascido", "maternar", "engravidar", "tentante",
    ],
    leitura:
      "Gestar, parir e cuidar de um bebê mexem com tudo: com o corpo, com a identidade, com a rotina e com a história que você traz da sua própria mãe. É muito comum sentir amor e cansaço ao mesmo tempo, alegria e medo, plenitude e solidão. Nada disso faz de você menos mãe. O seu corpo está atravessando uma transformação enorme e merece ser escutado com a mesma delicadeza que você oferece ao seu filho.",
    pratica: {
      titulo: "Respiração do colo (3 minutos)",
      passos: [
        "Sente-se com as costas apoiadas e, se puder, coloque uma almofada sob os braços.",
        "Leve uma mão ao peito e outra à barriga. Apenas perceba o calor das suas mãos.",
        "Inspire pelo nariz contando até 4, deixando a barriga expandir na mão de baixo.",
        "Solte o ar pela boca contando até 6, como um suspiro longo, deixando os ombros caírem.",
        "Repita 6 vezes e termine dizendo para si mesma, em silêncio: “eu também preciso de colo”.",
      ],
    },
    profissionalId: "isabel",
    motivo:
      "Isabel oferece acolhimento especializado para mulheres na gestação, no puerpério e no aleitamento materno, com Biossíntese e Bioenergética — um cuidado que olha para o corpo que gera e para a mulher que está nascendo junto.",
  },
  {
    id: "casal-familia",
    rotulo: "Relacionamentos, casal e família",
    peso: 1.3,
    palavras: [
      "casal", "casamento", "marido", "esposa", "namorado", "namorada", "parceiro", "parceira", "conjuge",
      "relacionamento", "relacao", "relacoes", "brigas", "briga", "discussao", "separacao", "divorcio",
      "traicao", "ciume", "familia", "familiar", "pai", "mae", "filhos", "sogra", "irmao", "irma",
      "comunicacao", "vinculo", "vinculos", "nao nos entendemos",
    ],
    leitura:
      "Quando um vínculo importante está ferido, o corpo sente junto: o estômago aperta antes de uma conversa difícil, a voz some ou sai alta demais, o peito fica pesado. Os conflitos raramente são só sobre o assunto da briga — eles costumam tocar em histórias antigas de cada um, em necessidades que ainda não encontraram palavras. Buscar ajuda não é sinal de fracasso da relação; é um gesto de cuidado com ela e com você.",
    pratica: {
      titulo: "Pausa de reconexão antes de conversar",
      passos: [
        "Antes de uma conversa delicada, pare em pé e sinta os dois pés inteiros no chão.",
        "Faça 3 respirações lentas, soltando o ar mais devagar do que puxou.",
        "Pergunte-se: “o que eu estou sentindo agora?” e “do que eu estou precisando?” — sem julgar a resposta.",
        "Na conversa, comece falando de você: “eu me sinto… quando… e gostaria de…”.",
        "Se o corpo esquentar (mandíbula travada, voz acelerada), combine uma pausa de 20 minutos e volte depois.",
      ],
    },
    profissionalId: "lilian",
    motivo:
      "Lilian atende casais e famílias integrando a Análise Reichiana e o pensamento sistêmico: ela olha para os vínculos, para a comunicação e para as dinâmicas que se repetem — e não só para os sintomas.",
  },
  {
    id: "adolescente",
    rotulo: "Adolescência e identidade",
    peso: 1.4,
    palavras: [
      "adolescente", "adolescencia", "meu filho", "minha filha", "escola", "colegio", "ensino medio",
      "vestibular", "enem", "bullying", "jovem", "juventude", "identidade", "quem eu sou",
      "nao me encaixo", "turma", "amigos", "pertencer", "pertencimento", "autoestima", "15 anos", "16 anos", "17 anos", "14 anos", "13 anos",
    ],
    leitura:
      "A adolescência é uma travessia: o corpo muda rápido, as emoções ficam intensas e a pergunta “quem eu sou?” aparece com força. Sentir-se deslocado, inseguro ou muito sensível não é exagero — é parte de um processo de construção de identidade e de lugar no mundo. Quando existe um espaço seguro para sentir e experimentar, essa travessia pode ser vivida com mais confiança e menos solidão.",
    pratica: {
      titulo: "Âncora dos 5 sentidos",
      passos: [
        "Onde você estiver, apoie bem os pés no chão e solte os ombros.",
        "Nomeie em pensamento 5 coisas que você vê.",
        "Agora 4 coisas que você pode tocar (a roupa, a cadeira, a mesa…).",
        "3 sons que você escuta, 2 cheiros que percebe e 1 sabor na boca.",
        "Termine com uma respiração funda e perceba: seu corpo está aqui, agora, e está seguro.",
      ],
    },
    profissionalId: "drielle",
    motivo:
      "Drielle acompanha adolescentes e jovens adultos com foco em identidade, vínculos e pertencimento, e conduz o Projeto Travessias — grupos pensados especialmente para essa fase da vida.",
  },
  {
    id: "bloqueios",
    rotulo: "Procrastinação, bloqueios e autossabotagem",
    peso: 1.2,
    palavras: [
      "procrastinacao", "procrastinar", "procrastino", "adiar", "adio", "deixo pra depois", "autossabotagem",
      "me saboto", "sabotar", "bloqueio", "bloqueado", "bloqueada", "travado", "travada", "trava",
      "nao consigo comecar", "padrao", "padroes", "repetindo", "sempre a mesma coisa", "foco", "concentrar",
      "disciplina", "motivacao", "desmotivado", "desmotivada", "estagnado", "estagnada", "paralisado", "paralisada",
    ],
    leitura:
      "Procrastinar raramente é preguiça. Muitas vezes é o corpo tentando se proteger de algo que parece grande demais: o medo de errar, de ser avaliado, de decepcionar, ou um cansaço acumulado que não teve espaço. A autossabotagem costuma ser um padrão antigo que um dia fez sentido. Quando você compreende a raiz desse movimento, ganha a chance de escolher diferente — com mais clareza e menos cobrança.",
    pratica: {
      titulo: "Destravar em 5 minutos",
      passos: [
        "Sente-se e balance suavemente as mãos e os pés por 30 segundos, soltando a energia parada.",
        "Respire fundo 3 vezes e pergunte ao corpo: “do que eu estou me protegendo agora?”.",
        "Escolha a menor ação possível da tarefa (abrir o arquivo, escrever uma frase, separar o material).",
        "Programe 5 minutos no relógio e faça só isso, com permissão para parar depois.",
        "Ao terminar, reconheça o passo dado em voz alta: “eu comecei”. O corpo aprende pela experiência.",
      ],
    },
    profissionalId: "orlins",
    motivo:
      "Orlins trabalha com Terapia Breve Integrativa, com foco específico em procrastinação, autossabotagem, bloqueios emocionais e padrões que se repetem — unindo profundidade e objetividade.",
  },
  {
    id: "cansaco",
    rotulo: "Cansaço, esgotamento e sobrecarga",
    peso: 1.1,
    palavras: [
      "cansado", "cansada", "cansaco", "exausto", "exausta", "exaustao", "esgotado", "esgotada", "esgotamento",
      "burnout", "sem energia", "sobrecarregado", "sobrecarregada", "sobrecarga", "sem forcas", "desanimo",
      "desanimado", "desanimada", "nao aguento", "trabalho demais", "dormir", "insonia", "sono", "pesado",
      "peso", "apatico", "apatica", "vazio", "tristeza", "triste", "sem vontade",
    ],
    leitura:
      "Quando a gente carrega muito por muito tempo, o corpo começa a pedir pausa do jeito que consegue: cansaço que não passa com o sono, falta de vontade, peso nos ombros, sensação de estar no automático. Isso não é fraqueza — é um sinal de que a sua energia vital está sendo gasta mais do que reabastecida. Reconhecer esse limite já é um primeiro movimento de cuidado.",
    pratica: {
      titulo: "Enraizamento para recarregar",
      passos: [
        "Fique em pé, pés afastados na largura do quadril, joelhos levemente flexionados.",
        "Empurre suavemente o chão com os pés, como se tivesse raízes, e sinta o peso do corpo descer.",
        "Inspire levando o ar até a barriga; ao soltar, deixe escapar um som baixo, como um “aaah”.",
        "Deixe os ombros caírem e a cabeça pender um pouco à frente por 3 respirações.",
        "Volte devagar à posição inicial e perceba: o que mudou nas pernas, no peito, no rosto?",
      ],
    },
    profissionalId: "vera",
    motivo:
      "Vera é Terapeuta Corporal Neo-Reichiana e Analista em Bioenergética. Seu trabalho com enraizamento e despertar da energia vital é um caminho cuidadoso para quem está esgotado e precisa reencontrar vitalidade.",
  },
  {
    id: "ansiedade",
    rotulo: "Ansiedade e tensão no corpo",
    peso: 1.0,
    palavras: [
      "ansiedade", "ansioso", "ansiosa", "angustia", "angustiado", "angustiada", "peito apertado", "aperto",
      "tensao", "tenso", "tensa", "nervoso", "nervosa", "panico", "crise", "falta de ar", "coracao acelerado",
      "taquicardia", "preocupacao", "preocupado", "preocupada", "medo", "inquieto", "inquieta", "agitado",
      "agitada", "mandibula", "travar os dentes", "ombros", "pescoco", "estresse", "estressado", "estressada",
      "pensamentos acelerados", "nao paro de pensar", "controle",
    ],
    leitura:
      "O que você descreve é o seu corpo em estado de alerta. O peito aperta, a respiração fica curta e alta, os ombros sobem e a mandíbula trava — é como se uma parte de você estivesse se preparando para se defender o tempo todo. Na visão neoreichiana, essa tensão é uma couraça: uma proteção que um dia foi necessária, mas que hoje pode estar custando caro. A boa notícia é que o corpo também sabe o caminho de volta para a segurança.",
    pratica: {
      titulo: "Soltar a couraça do peito e da mandíbula",
      passos: [
        "Sente-se com os pés apoiados no chão. Sinta o contato do quadril com a cadeira.",
        "Abra levemente a boca e mova a mandíbula de um lado para o outro, bem devagar, por 30 segundos.",
        "Coloque a mão no centro do peito. Inspire pelo nariz em 4 tempos, segure 2, e solte pela boca em 6 tempos.",
        "A cada expiração, deixe os ombros descerem um pouco mais, como se derretessem.",
        "Repita por 2 minutos. Depois, apenas observe: a respiração ficou mais baixa? O peito ganhou espaço?",
      ],
    },
    profissionalId: "margareth",
    motivo:
      "Margarethe é psicóloga com especialização em Análise Bioenergética e Terapia Cognitiva (TCC). Ela une o trabalho com a respiração e a tensão corporal a ferramentas práticas para lidar com pensamentos ansiosos.",
  },
  {
    id: "movimento",
    rotulo: "Corpo, movimento e expressão",
    peso: 1.0,
    palavras: [
      "movimento", "danca", "dancar", "expressao", "expressar", "corpo travado", "corpo rigido", "rigidez",
      "desconectado", "desconectada", "desconexao", "sentir o corpo", "consciencia corporal", "grupo de movimento",
      "vivencia", "somatico", "somatica", "memoria corporal", "trauma", "constelacao", "constelacoes",
    ],
    leitura:
      "Às vezes a gente sente que vive “da cabeça para cima”: pensa muito, mas sente pouco o próprio corpo. Ou percebe que algumas emoções ficaram guardadas, sem caminho para sair. O corpo guarda a nossa história — e o movimento é uma das formas mais bonitas de devolver vida, expressão e fluidez àquilo que ficou parado.",
    pratica: {
      titulo: "Despertar pelo movimento",
      passos: [
        "Coloque uma música calma e fique em pé, com os olhos semicerrados.",
        "Comece movendo só os dedos das mãos; depois os punhos, cotovelos e ombros, como uma onda.",
        "Deixe a onda descer pela coluna, quadril e joelhos — sem coreografia, só o que o corpo pedir.",
        "Por 3 minutos, permita que o movimento seja do seu jeito: lento, amplo, pequeno ou vigoroso.",
        "Pare, respire e observe que emoção ou imagem apareceu. Se quiser, anote em uma frase.",
      ],
    },
    profissionalId: "myrian",
    motivo:
      "Myrian integra mente, corpo, movimento e expressão. Ela é facilitadora do Grupo de Movimento e tem formação em Sistema de Memória Somática, Bioenergética, Biossíntese e Constelação Familiar.",
  },
  {
    id: "duvida",
    rotulo: "Dúvidas sobre a Psicoterapia Corporal",
    peso: 0.9,
    palavras: [
      "como funciona", "o que e", "o que significa", "psicoterapia corporal", "neoreichiana", "neo-reichiana",
      "reich", "reichiana", "bioenergetica", "biossintese", "biossistemica", "duvida", "quanto tempo", "sessao",
      "primeira consulta", "online", "presencial", "valor", "preco", "convenio", "diferenca", "precisa tirar a roupa",
      "toque", "como e", "funciona",
    ],
    leitura:
      "A Psicoterapia Corporal Neoreichiana parte de uma ideia simples e profunda: corpo e mente não estão separados. Além da conversa, o terapeuta observa e trabalha com a respiração, a postura, as tensões musculares e a forma como você se movimenta — porque é ali que a nossa história emocional também está registrada. As sessões podem incluir exercícios de respiração, enraizamento, movimento e consciência corporal, sempre respeitando o seu ritmo e com o seu consentimento. Você permanece vestido(a), e o toque, quando usado, é sempre combinado antes. Atendemos presencialmente em Franca/SP e online.",
    pratica: {
      titulo: "Sua primeira experiência corporal",
      passos: [
        "Sente-se confortavelmente e feche os olhos, se for seguro para você.",
        "Faça um “escaneamento”: perceba os pés, as pernas, a barriga, o peito, os ombros e o rosto.",
        "Note onde há mais tensão e onde há mais conforto, sem tentar mudar nada.",
        "Leve a respiração até a região mais tensa e imagine o ar abrindo espaço ali, por 5 respirações.",
        "Abra os olhos e perceba: só de prestar atenção, algo mudou. Isso já é terapia corporal.",
      ],
    },
    profissionalId: "claudia",
    motivo:
      "Cláudia tem mais de 25 anos de experiência em Psicoterapia Corporal Neo-Reichiana, é supervisora clínica da equipe e pode te apresentar a abordagem com profundidade, ajudando a entender qual caminho faz mais sentido para você.",
  },
];

const TEMA_PADRAO: Tema = {
  id: "geral",
  rotulo: "Acolhimento",
  palavras: [],
  leitura:
    "Obrigado por confiar o que você está vivendo a este espaço. Às vezes é difícil dar nome ao que sentimos — e está tudo bem. Só o fato de parar para olhar para si já é um movimento de cuidado. O corpo costuma falar antes das palavras: um cansaço, um aperto, uma inquietação. A psicoterapia corporal ajuda justamente a escutar esses sinais com calma e a transformar o que pesa em mais presença e liberdade.",
  pratica: {
    titulo: "Três respirações de presença",
    passos: [
      "Apoie os pés no chão e sinta o peso do seu corpo sendo sustentado.",
      "Inspire pelo nariz devagar, percebendo o ar entrar.",
      "Solte pela boca, um pouco mais devagar do que puxou, deixando os ombros descerem.",
      "Repita três vezes e pergunte-se com gentileza: “o que eu estou precisando hoje?”.",
      "Acolha a resposta que vier, mesmo que seja pequena. Ela é um bom ponto de partida.",
    ],
  },
  profissionalId: "claudia",
  motivo:
    "Cláudia é psicóloga clínica e psicoterapeuta corporal com mais de 25 anos de experiência e um olhar amplo sobre corpo, emoções e história de vida — uma ótima pessoa para uma primeira conversa e para te ajudar a encontrar o melhor caminho.",
};

const normalizar = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ");

const SINAIS_RISCO = [
  "suicidio", "suicidar", "me matar", "quero morrer", "tirar minha vida", "acabar com tudo", "nao quero mais viver",
  "me machucar", "automutilacao", "me cortar", "sumir pra sempre",
];

const AVISO_RISCO =
  "Antes de tudo: o que você escreveu é muito importante e você não precisa passar por isso sozinho(a). Se você está pensando em se machucar ou em tirar a própria vida, procure ajuda agora — ligue 188 (CVV, gratuito, 24h) ou 192 (SAMU), ou vá ao pronto-socorro mais próximo. Você merece cuidado imediato. ";

export function analisarLocal(relato: string): RespostaEscuta {
  const texto = ` ${normalizar(relato)} `;
  const risco = SINAIS_RISCO.some((s) => texto.includes(` ${s}`));
  let melhor: { tema: Tema; pontos: number } = { tema: TEMA_PADRAO, pontos: 0 };

  for (const tema of TEMAS) {
    let pontos = 0;
    for (const p of tema.palavras) {
      const termo = normalizar(p).trim();
      if (!termo) continue;
      // palavra inteira ou expressão
      const re = new RegExp(`(^|\\s)${termo.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}`, "g");
      const ocorrencias = texto.match(re)?.length ?? 0;
      pontos += ocorrencias * (termo.includes(" ") ? 2 : 1);
    }
    pontos *= tema.peso ?? 1;
    if (pontos > melhor.pontos) melhor = { tema, pontos };
  }

  const tema = risco ? { ...TEMA_PADRAO, rotulo: "Cuidado urgente" } : melhor.tema;
  return {
    tema: tema.rotulo,
    leituraMomento: risco ? AVISO_RISCO + tema.leitura : tema.leitura,
    praticaHoje: tema.pratica,
    profissionalId: tema.profissionalId,
    motivoIndicacao: tema.motivo,
    fonte: "local",
  };
}

/* ------------------------------------------------------------------ */
/* Instruções e schema para a IA                                       */
/* ------------------------------------------------------------------ */

export const SCHEMA_RESPOSTA = {
  type: "object",
  additionalProperties: false,
  required: ["tema", "leituraMomento", "praticaHoje", "profissionalId", "motivoIndicacao"],
  properties: {
    tema: { type: "string", description: "Rótulo curto do tema central (até 6 palavras)." },
    leituraMomento: { type: "string" },
    praticaHoje: {
      type: "object",
      additionalProperties: false,
      required: ["titulo", "passos"],
      properties: {
        titulo: { type: "string" },
        passos: { type: "array", items: { type: "string" } },
      },
    },
    profissionalId: { type: "string", enum: equipe.map((p) => p.id) },
    motivoIndicacao: { type: "string" },
  },
} as const;

export function instrucoesSistema() {
  const fichas = equipe
    .map(
      (p) =>
        `- id "${p.id}": ${p.nome} — ${p.titulo}. Públicos: ${p.publicos.join(", ")}. Especialidades: ${p.especialidades.join(", ")}. Atuação: ${p.atuacao.join("; ")}.`,
    )
    .join("\n");

  return `Você é a voz acolhedora do "Espaço de Escuta" do site da Clínica Neoreichiana (Franca/SP e online), uma clínica de Psicoterapia Corporal Neoreichiana que integra corpo, emoção e consciência.

Uma pessoa escreveu como está se sentindo ou fez uma dúvida. Responda em português do Brasil, com calor humano, linguagem simples e sem jargões, tratando a pessoa por "você".

Devolva:
- tema: um rótulo curto do que ela trouxe.
- leituraMomento: 1 parágrafo (80 a 130 palavras) que acolhe e valida o que ela sente e oferece uma leitura corporal e emocional do momento, à luz da abordagem neoreichiana (couraça, respiração, enraizamento, energia vital). Não faça diagnóstico, não cite transtornos nem medicação. Se for uma dúvida sobre a terapia, explique de forma clara e acolhedora.
- praticaHoje: um título curto e de 4 a 5 passos simples, seguros e concretos para fazer agora, em poucos minutos (respiração, soltura de mandíbula ou ombros, enraizamento dos pés, movimento suave, auto-observação). Nada que exija esforço físico intenso.
- profissionalId: o id do profissional da equipe que melhor combina com a demanda.
- motivoIndicacao: 1 ou 2 frases explicando, de forma calorosa, por que esse profissional combina com o momento dela, citando a experiência real dele.

Equipe:
${fichas}

Se o relato indicar risco à vida, ideação suicida ou violência, acolha com cuidado, diga claramente que ela merece ajuda imediata, oriente procurar o CVV (ligue 188, 24h, gratuito) ou o SAMU (192), e ainda assim indique a Cláudia (id "claudia").`;
}
