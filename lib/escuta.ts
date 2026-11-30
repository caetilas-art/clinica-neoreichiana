import { equipe } from "@/data/equipe";

export type RespostaEscuta = {
  tema: string;
  leituraMomento: string;
  /** regiões e sinais do corpo para observar (destaque complementar do card de leitura) */
  sinaisCorpo: string[];
  /** frase curta de acolhimento para levar consigo */
  afirmacao: string;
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
  sinaisCorpo: string[];
  afirmacao: string;
  pratica: { titulo: string; passos: string[] };
  profissionalId: string;
  motivo: string;
};

/* ------------------------------------------------------------------ */
/* Frases rápidas do Espaço de Escuta: uma para cada profissional      */
/* ------------------------------------------------------------------ */

export const FRASES_RAPIDAS: { profissionalId: string; texto: string }[] = [
  { profissionalId: "claudia", texto: "Quero compreender padrões da minha história em terapia individual ou grupo permanente" },
  { profissionalId: "drielle", texto: "Busco apoio para fases de transição, adolescência ou desenvolvimento humano" },
  { profissionalId: "isabel", texto: "Estou vivendo a maternidade, gestação, puerpério ou fase madura" },
  { profissionalId: "lilian", texto: "Enfrento dificuldades nos relacionamentos, casal, família ou comunicação" },
  { profissionalId: "margareth", texto: "Quero liberar tensões através do movimento corporal e expressão" },
  { profissionalId: "myrian", texto: "Sinto memórias emocionais presas no corpo ou questões sistêmicas/familiares" },
  { profissionalId: "orlins", texto: "Lido com ansiedade, procrastinação, bloqueios ou autossabotagem" },
  { profissionalId: "vera", texto: "Busco integrar corpo, emoção e consciência para viver com mais presença" },
];

/* ------------------------------------------------------------------ */
/* Motor semântico local: funciona sem nenhuma chave de API            */
/* ------------------------------------------------------------------ */

const TEMAS: Tema[] = [
  {
    id: "padroes",
    rotulo: "Padrões da sua história",
    profissionalId: "claudia",
    palavras: [
      "padrao", "padroes", "minha historia", "historia de vida", "infancia", "repito", "repetindo", "sempre acontece",
      "mesmo erro", "ciclo", "ciclos", "terapia individual", "grupo permanente", "grupos permanentes", "corpo vivo",
      "emocoes livres", "regulacao emocional", "autoconhecimento", "me conhecer", "compreender", "entender quem sou",
      "supervisao", "estudo de caso", "psicologo", "terapeuta",
    ],
    leitura:
      "Quando percebemos que certas situações se repetem — nos vínculos, no trabalho, na forma de reagir —, é sinal de que existe uma história pedindo para ser compreendida. Na visão neoreichiana, essas repetições também moram no corpo: na respiração contida, na postura que se fecha, na tensão que aparece sempre no mesmo lugar. Olhar para isso com cuidado não é remexer no passado à toa; é abrir espaço para escolher diferente no presente, com mais consciência e liberdade.",
    sinaisCorpo: ["Respiração contida", "Tensão que se repete no mesmo lugar", "Postura que se fecha"],
    afirmacao: "A minha história me trouxe até aqui, mas não precisa decidir os meus próximos passos.",
    pratica: {
      titulo: "Linha do tempo no corpo (5 minutos)",
      passos: [
        "Sente-se com os pés no chão e faça três respirações lentas, soltando o ar pela boca.",
        "Lembre de uma situação que costuma se repetir na sua vida. Apenas lembre, sem julgar.",
        "Perceba onde o corpo reage: garganta, peito, estômago, ombros? Coloque a mão nesse lugar.",
        "Respire para essa região e diga, em silêncio: “eu estou aqui agora, e posso olhar para isso”.",
        "Anote em uma frase o que percebeu. Esse é um ótimo ponto de partida para levar à terapia.",
      ],
    },
    motivo:
      "Cláudia tem mais de 25 anos de experiência em Psicoterapia Corporal Neo-Reichiana e é criadora de três grupos permanentes da clínica. Ela é especialista em integrar corpo, emoções e história de vida para compreender os padrões que se repetem.",
  },
  {
    id: "transicao",
    rotulo: "Fases de transição e adolescência",
    profissionalId: "drielle",
    palavras: [
      "adolescente", "adolescencia", "meu filho", "minha filha", "escola", "colegio", "ensino medio", "vestibular", "enem",
      "faculdade", "bullying", "jovem", "juventude", "identidade", "quem eu sou", "nao me encaixo", "pertencer",
      "pertencimento", "autoestima", "transicao", "mudanca de fase", "nova fase", "mudanca de cidade", "carreira",
      "profissao", "escolha profissional", "desenvolvimento humano", "amadurecer", "crescer", "travessia", "travessias",
    ],
    leitura:
      "Fases de transição sacodem o chão: o corpo muda, as referências mudam, e a pergunta “quem eu sou agora?” aparece com força. Isso vale para a adolescência, para a entrada na vida adulta e para qualquer virada importante. Sentir-se inseguro, deslocado ou muito sensível não é fraqueza — é parte de um processo de construção de identidade e de lugar no mundo. Com um espaço seguro, essa travessia pode ser vivida com mais confiança e menos solidão.",
    sinaisCorpo: ["Inquietação no corpo", "Ombros que se encolhem", "Sensação de não ter chão"],
    afirmacao: "Estar em travessia não é estar perdido: é estar em construção.",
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
    motivo:
      "Drielle é pedagoga e psicoterapeuta corporal e trabalha com identidade, vínculos e pertencimento. Ela acompanha adolescentes e adultos e conduz o Projeto Travessias, com grupos pensados para essa fase da vida.",
  },
  {
    id: "maternidade",
    rotulo: "Maternidade e fase madura",
    profissionalId: "isabel",
    peso: 1.3,
    palavras: [
      "gestacao", "gestante", "gravida", "gravidez", "puerperio", "pos-parto", "pos parto", "parto", "bebe", "amamentar",
      "amamentacao", "aleitamento", "maternidade", "virei mae", "recem-nascido", "recem nascido", "maternar",
      "engravidar", "tentante", "fase madura", "maturidade", "menopausa", "climaterio", "envelhecer", "envelhecimento",
      "idoso", "idosa", "terceira idade", "aposentadoria", "aposentei", "aposentada", "aposentado", "netos", "ninho vazio",
    ],
    leitura:
      "Gestar, parir, amamentar — ou atravessar a maturidade, a menopausa e o envelhecer — são passagens que mexem com tudo: com o corpo, com a identidade, com a rotina e com a história que você carrega. É comum sentir amor e cansaço juntos, alegria e medo, plenitude e solidão. Nada disso é falha. O seu corpo está vivendo uma transformação profunda e merece ser escutado com a mesma delicadeza que você costuma oferecer aos outros.",
    sinaisCorpo: ["Cansaço no corpo todo", "Peito sensível", "Necessidade de colo"],
    afirmacao: "Eu também mereço o cuidado que ofereço a quem amo.",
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
    motivo:
      "Isabel faz acolhimento especializado para mulheres na gestação, no puerpério e no aleitamento materno, e também atende adultos e idosos. Ela trabalha com Biossíntese e Bioenergética e tem um olhar sensível para as grandes passagens da vida.",
  },
  {
    id: "relacoes",
    rotulo: "Relacionamentos, casal e família",
    profissionalId: "lilian",
    peso: 1.1,
    palavras: [
      "casal", "casamento", "marido", "esposa", "namorado", "namorada", "parceiro", "parceira", "conjuge",
      "relacionamento", "relacionamentos", "relacao", "relacoes", "brigas", "briga", "brigamos", "discussao",
      "discutimos", "separacao", "divorcio", "traicao", "ciume", "familia", "familiar", "pai", "mae", "filhos", "sogra",
      "irmao", "irma", "comunicacao", "nao nos entendemos", "vinculo", "vinculos",
    ],
    leitura:
      "Quando um vínculo importante está ferido, o corpo sente junto: o estômago aperta antes de uma conversa difícil, a voz some ou sai alta demais, o peito fica pesado. Os conflitos raramente são só sobre o assunto da briga — eles costumam tocar em histórias antigas de cada um e em necessidades que ainda não encontraram palavras. Buscar ajuda não é sinal de fracasso da relação; é um gesto de cuidado com ela e com você.",
    sinaisCorpo: ["Estômago apertado", "Mandíbula travada", "Voz que some ou acelera"],
    afirmacao: "Posso cuidar do vínculo sem me abandonar.",
    pratica: {
      titulo: "Pausa de reconexão antes de conversar",
      passos: [
        "Antes de uma conversa delicada, pare em pé e sinta os dois pés inteiros no chão.",
        "Faça 3 respirações lentas, soltando o ar mais devagar do que puxou.",
        "Pergunte-se: “o que eu estou sentindo agora?” e “do que eu estou precisando?”, sem julgar a resposta.",
        "Na conversa, comece falando de você: “eu me sinto… quando… e gostaria de…”.",
        "Se o corpo esquentar (mandíbula travada, voz acelerada), combine uma pausa de 20 minutos e volte depois.",
      ],
    },
    motivo:
      "Lilian atende casais e famílias integrando a Análise Reichiana e o pensamento sistêmico. Ela olha para os vínculos, para a comunicação e para as dinâmicas que se repetem, e não só para os sintomas.",
  },
  {
    id: "movimento",
    rotulo: "Tensões, movimento e expressão",
    profissionalId: "margareth",
    palavras: [
      "movimento", "movimentar", "mexer o corpo", "danca", "dancar", "expressao", "expressar", "me expressar",
      "liberar tensoes", "liberar tensao", "tensoes", "tensao", "corpo travado", "corpo rigido", "rigidez", "dor nas costas",
      "ombros", "pescoco", "mandibula", "corpo duro", "consciencia corporal", "grupo de movimento", "vivencia",
      "sentir o corpo", "desconectado do corpo", "desconectada do corpo", "estresse", "estressado", "estressada",
    ],
    leitura:
      "Às vezes a gente vive “da cabeça para cima”: pensa muito, sente pouco o próprio corpo, e as tensões vão se acumulando nos ombros, no pescoço, na mandíbula, nas costas. Na Bioenergética, essas tensões são energia que ficou presa. O movimento e a expressão são caminhos muito potentes para devolver fluidez ao corpo, soltar o que pesa e reencontrar prazer em habitar a si mesmo.",
    sinaisCorpo: ["Ombros e pescoço tensos", "Mandíbula travada", "Costas rígidas"],
    afirmacao: "Meu corpo tem permissão para se mover, soltar e ocupar espaço.",
    pratica: {
      titulo: "Despertar pelo movimento",
      passos: [
        "Coloque uma música calma e fique em pé, com os joelhos levemente soltos.",
        "Comece movendo só os dedos das mãos; depois punhos, cotovelos e ombros, como uma onda.",
        "Deixe a onda descer pela coluna, quadril e joelhos, sem coreografia, só o que o corpo pedir.",
        "Por 3 minutos, permita que o movimento seja do seu jeito: lento, amplo, pequeno ou vigoroso.",
        "Pare, respire e observe que tensão se soltou e que emoção apareceu. Se quiser, anote em uma frase.",
      ],
    },
    motivo:
      "Margarethe é psicóloga com especialização em Análise Bioenergética e TCC, e facilita o Grupo de Movimento da clínica (vivência e expressão corporal). Ela ajuda a liberar tensões pelo corpo e também oferece ferramentas práticas para o dia a dia.",
  },
  {
    id: "memorias",
    rotulo: "Memórias no corpo e questões familiares",
    profissionalId: "myrian",
    peso: 1.15,
    palavras: [
      "memoria", "memorias", "lembranca", "lembrancas", "presas no corpo", "preso no corpo", "guardado no corpo",
      "trauma", "traumas", "traumatico", "abuso", "luto", "perda", "perdi", "morte", "faleceu", "falecimento",
      "sistemica", "sistemicas", "sistemico", "constelacao", "constelacoes", "geracoes", "heranca", "ancestrais",
      "antepassados", "questoes familiares", "historia familiar", "segredo de familia", "somatico", "somatica",
      "memoria somatica", "corpo guarda",
    ],
    leitura:
      "O corpo guarda o que vivemos — inclusive aquilo que ainda não conseguimos colocar em palavras. Lutos, perdas, sustos, histórias familiares que atravessam gerações: tudo isso pode ficar registrado como peso no peito, nó na garganta, cansaço que não passa. Na psicoterapia corporal, essas memórias são acolhidas com respeito e no seu ritmo, para que possam finalmente encontrar movimento, expressão e lugar na sua história.",
    sinaisCorpo: ["Nó na garganta", "Peso no peito", "Emoção que vem sem explicação"],
    afirmacao: "O que o meu corpo guarda pode ser acolhido com calma, no meu tempo.",
    pratica: {
      titulo: "Acolher o que o corpo guarda",
      passos: [
        "Sente-se em um lugar tranquilo e apoie as costas. Sinta o peso do corpo sendo sustentado.",
        "Coloque uma mão na região que parece mais pesada (peito, garganta ou barriga).",
        "Respire devagar para baixo da sua mão, sem forçar, por 6 respirações.",
        "Diga em silêncio: “eu vejo você, e não tenho pressa”. Deixe vir o que vier, sem buscar respostas.",
        "Para terminar, empurre suavemente os pés contra o chão e abra os olhos, voltando ao presente.",
      ],
    },
    motivo:
      "Myrian é psicoterapeuta corporal com formação em Sistema de Memória Somática, Biossíntese, Biossistêmica e Constelação Sistêmica Familiar. Ela é uma referência para acolher as memórias emocionais guardadas no corpo e as questões familiares que atravessam gerações.",
  },
  {
    id: "ansiedade-bloqueios",
    rotulo: "Ansiedade, bloqueios e autossabotagem",
    profissionalId: "orlins",
    palavras: [
      "ansiedade", "ansioso", "ansiosa", "angustia", "peito apertado", "aperto no peito", "nervoso", "nervosa", "panico",
      "crise", "falta de ar", "coracao acelerado", "taquicardia", "preocupacao", "preocupado", "preocupada", "medo",
      "inquieto", "inquieta", "pensamentos acelerados", "nao paro de pensar", "procrastinacao", "procrastinar",
      "procrastino", "adiar", "adio", "deixo pra depois", "autossabotagem", "me saboto", "sabotar", "bloqueio",
      "bloqueios", "bloqueado", "bloqueada", "travado", "travada", "nao consigo comecar", "foco", "concentrar",
      "motivacao", "desmotivado", "desmotivada", "paralisado", "paralisada", "estagnado", "estagnada",
    ],
    leitura:
      "Ansiedade, procrastinação e autossabotagem costumam andar juntas. O peito aperta, a respiração fica curta e alta, e o corpo entra em alerta como se precisasse se defender o tempo todo. Adiar, nesse contexto, raramente é preguiça: muitas vezes é o corpo tentando se proteger do medo de errar, de ser avaliado ou de decepcionar. Quando você compreende a raiz desse movimento, ganha a chance de escolher diferente, com mais clareza e menos cobrança.",
    sinaisCorpo: ["Peito apertado", "Respiração curta e alta", "Agitação ou paralisia"],
    afirmacao: "Um passo pequeno, feito com presença, já é movimento.",
    pratica: {
      titulo: "Soltar o alerta e dar o primeiro passo",
      passos: [
        "Sente-se com os pés apoiados no chão e sinta o contato do quadril com a cadeira.",
        "Mão no centro do peito: inspire pelo nariz em 4 tempos, segure 2 e solte pela boca em 6 tempos. Repita 5 vezes.",
        "Abra levemente a boca e mova a mandíbula de um lado para o outro, bem devagar, por 30 segundos.",
        "Escolha a menor ação possível da tarefa que você está adiando (abrir o arquivo, escrever uma frase).",
        "Programe 5 minutos e faça só isso. Ao terminar, reconheça em voz alta: “eu comecei”.",
      ],
    },
    motivo:
      "Orlins trabalha com Terapia Breve Integrativa, com foco em ansiedade, procrastinação, autossabotagem e bloqueios emocionais. Ele ajuda a entender a raiz dos padrões que se repetem, unindo profundidade e objetividade.",
  },
  {
    id: "presenca",
    rotulo: "Presença, vitalidade e integração",
    profissionalId: "vera",
    palavras: [
      "presenca", "presente", "viver o presente", "integrar", "integracao", "corpo emocao e consciencia", "consciencia",
      "equilibrio", "vitalidade", "energia vital", "enraizamento", "enraizar", "bem-estar", "bem estar", "cansado",
      "cansada", "cansaco", "exausto", "exausta", "exaustao", "esgotado", "esgotada", "esgotamento", "burnout",
      "sem energia", "sobrecarregado", "sobrecarregada", "sobrecarga", "sem forcas", "desanimo", "desanimado",
      "desanimada", "no automatico", "piloto automatico", "vazio", "apatia", "sem vontade", "insonia",
    ],
    leitura:
      "Quando a gente carrega muito por muito tempo, o corpo começa a funcionar no automático: o cansaço não passa com o sono, a vontade diminui, e fica difícil estar inteiro no que se vive. Esse é um sinal de que a energia vital está sendo gasta mais do que reabastecida. Integrar corpo, emoção e consciência é justamente reaprender a habitar o presente, com raízes firmes e mais vitalidade para viver.",
    sinaisCorpo: ["Cansaço que não passa", "Sensação de piloto automático", "Pernas sem firmeza"],
    afirmacao: "Posso desacelerar e voltar para mim, um passo de cada vez.",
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
    motivo:
      "Vera é Terapeuta Corporal Neo-Reichiana e Analista em Bioenergética, com formação em Biossíntese e Biossistêmica. Ela trabalha com enraizamento e com o despertar da energia vital, integrando corpo, emoção e consciência.",
  },
  {
    id: "duvida",
    rotulo: "Dúvidas sobre a Psicoterapia Corporal",
    profissionalId: "claudia",
    peso: 0.9,
    palavras: [
      "como funciona", "o que e", "o que significa", "psicoterapia corporal", "neoreichiana", "neo-reichiana", "reich",
      "reichiana", "bioenergetica", "biossintese", "biossistemica", "duvida", "quanto tempo", "sessao",
      "primeira consulta", "online", "presencial", "valor", "preco", "convenio", "diferenca", "tirar a roupa", "toque",
    ],
    leitura:
      "A Psicoterapia Corporal Neoreichiana parte de uma ideia simples e profunda: corpo e mente não estão separados. Além da conversa, o terapeuta observa e trabalha com a respiração, a postura, as tensões musculares e a forma como você se movimenta, porque é ali que a nossa história emocional também está registrada. As sessões podem incluir respiração, enraizamento, movimento e consciência corporal, sempre no seu ritmo e com o seu consentimento. Você permanece vestido(a), e o toque, quando usado, é sempre combinado antes. Atendemos presencialmente em Franca/SP e online.",
    sinaisCorpo: ["Respiração", "Postura", "Tensões e movimentos"],
    afirmacao: "Ter curiosidade sobre si já é um primeiro passo de cuidado.",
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
    motivo:
      "Cláudia tem mais de 25 anos de experiência em Psicoterapia Corporal Neo-Reichiana e é supervisora clínica da equipe. Ela pode te apresentar a abordagem com profundidade e ajudar a entender qual caminho faz mais sentido para você.",
  },
];

const TEMA_PADRAO: Tema = {
  id: "geral",
  rotulo: "Acolhimento",
  profissionalId: "claudia",
  palavras: [],
  leitura:
    "Obrigado por confiar o que você está vivendo a este espaço. Às vezes é difícil dar nome ao que sentimos, e está tudo bem. Só o fato de parar para olhar para si já é um movimento de cuidado. O corpo costuma falar antes das palavras: um cansaço, um aperto, uma inquietação. A psicoterapia corporal ajuda justamente a escutar esses sinais com calma e a transformar o que pesa em mais presença e liberdade.",
  sinaisCorpo: ["Respiração", "Ombros", "Sensação no peito"],
  afirmacao: "Não preciso ter todas as respostas para começar a cuidar de mim.",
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
  motivo:
    "Cláudia é psicóloga clínica e psicoterapeuta corporal com mais de 25 anos de experiência e um olhar amplo sobre corpo, emoções e história de vida. É uma ótima pessoa para uma primeira conversa e para te ajudar a encontrar o melhor caminho.",
};

const normalizar = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ");

const escapar = (t: string) => t.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");

const PALAVRAS_VAZIAS = new Set([
  "de", "da", "do", "das", "dos", "e", "em", "a", "o", "as", "os", "para", "com", "na", "no", "nas", "nos", "um", "uma",
  "por", "ou", "que", "ao", "sua", "seu", "mais", "vida", "clinica", "atendimento", "individual", "adultos",
]);

/** termos reais das especialidades/atuação de cada profissional (cruzamento com data/equipe.ts) */
const TERMOS_EQUIPE = Object.fromEntries(
  equipe.map((p) => [
    p.id,
    [
      ...new Set(
        normalizar([...p.especialidades, p.foco, ...p.atuacao].join(" "))
          .split(" ")
          .filter((w) => w.length > 4 && !PALAVRAS_VAZIAS.has(w)),
      ),
    ],
  ]),
);

function contarTermo(texto: string, termo: string) {
  const re = new RegExp(`(^|\\s)${escapar(termo)}`, "g");
  return texto.match(re)?.length ?? 0;
}

/** idade mencionada no relato ("tenho 15 anos", "minha filha de 16 anos", "67 anos") */
function idadeMencionada(texto: string): number | null {
  const m = texto.match(/(\d{1,2})\s*anos/);
  return m ? Number(m[1]) : null;
}

const SINAIS_RISCO = [
  "suicidio", "suicidar", "me matar", "quero morrer", "tirar minha vida", "acabar com tudo", "nao quero mais viver",
  "me machucar", "automutilacao", "me cortar", "sumir pra sempre",
];

const AVISO_RISCO =
  "Antes de tudo: o que você escreveu é muito importante e você não precisa passar por isso sozinho(a). Se você está pensando em se machucar ou em tirar a própria vida, procure ajuda agora: ligue 188 (CVV, gratuito, 24h) ou 192 (SAMU), ou vá ao pronto-socorro mais próximo. Você merece cuidado imediato. ";

export function analisarLocal(relato: string): RespostaEscuta {
  const texto = ` ${normalizar(relato)} `;
  const risco = SINAIS_RISCO.some((s) => texto.includes(` ${s}`));

  // 1. frases rápidas: cada uma aponta diretamente para um profissional
  const pontos: Record<string, number> = {};
  for (const f of FRASES_RAPIDAS) {
    if (texto.includes(normalizar(f.texto).trim())) pontos[f.profissionalId] = (pontos[f.profissionalId] ?? 0) + 6;
  }

  // 2. vocabulário de cada tema (expressões valem mais do que palavras soltas)
  const pontosTema: Record<string, number> = {};
  for (const tema of TEMAS) {
    let p = 0;
    for (const palavra of tema.palavras) {
      const termo = normalizar(palavra).trim();
      if (termo) p += contarTermo(texto, termo) * (termo.includes(" ") ? 2 : 1);
    }
    pontosTema[tema.id] = p * (tema.peso ?? 1);
  }

  // 3. cruzamento com as especialidades reais da equipe
  for (const [id, termos] of Object.entries(TERMOS_EQUIPE)) {
    const p = termos.reduce((soma, t) => soma + (contarTermo(texto, t) > 0 ? 0.5 : 0), 0);
    pontos[id] = (pontos[id] ?? 0) + p;
  }

  // 4. contexto de idade
  const idade = idadeMencionada(texto);
  if (idade !== null && idade >= 11 && idade <= 19) pontos.drielle = (pontos.drielle ?? 0) + 3;
  if (idade !== null && idade >= 60) pontos.isabel = (pontos.isabel ?? 0) + 3;

  // escolhe o tema com mais pontos, somando o peso do profissional
  let melhor: { tema: Tema; total: number } = { tema: TEMA_PADRAO, total: 0 };
  for (const tema of TEMAS) {
    const temVocabulario = pontosTema[tema.id] > 0 || (pontos[tema.profissionalId] ?? 0) >= 6;
    const total = pontosTema[tema.id] + (pontos[tema.profissionalId] ?? 0);
    if (temVocabulario && total > melhor.total) melhor = { tema, total };
  }
  // só idade, sem outro sinal
  if (melhor.total === 0 && idade !== null) {
    if (idade >= 11 && idade <= 19) melhor.tema = TEMAS.find((t) => t.id === "transicao")!;
    if (idade >= 60) melhor.tema = TEMAS.find((t) => t.id === "maternidade")!;
  }

  const tema = risco ? { ...TEMA_PADRAO, rotulo: "Cuidado urgente" } : melhor.tema;
  return {
    tema: tema.rotulo,
    leituraMomento: risco ? AVISO_RISCO + tema.leitura : tema.leitura,
    sinaisCorpo: tema.sinaisCorpo,
    afirmacao: tema.afirmacao,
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
  required: ["tema", "leituraMomento", "sinaisCorpo", "afirmacao", "praticaHoje", "profissionalId", "motivoIndicacao"],
  properties: {
    tema: { type: "string", description: "Rótulo curto do tema central (até 6 palavras)." },
    leituraMomento: { type: "string" },
    sinaisCorpo: { type: "array", items: { type: "string" } },
    afirmacao: { type: "string" },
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
        `- id "${p.id}": ${p.nome} (${p.titulo}). FOCO PRINCIPAL: ${p.foco}. Públicos: ${p.publicos.join(", ")}. Especialidades: ${p.especialidades.join(", ")}. Atuação: ${p.atuacao.join("; ")}.`,
    )
    .join("\n");

  return `Você é a voz acolhedora do "Espaço de Escuta" do site da Clínica Neoreichiana (Franca/SP e online), uma clínica de Psicoterapia Corporal Neoreichiana que integra corpo, emoção e consciência.

Uma pessoa escreveu como está se sentindo ou fez uma dúvida. Responda em português do Brasil, com calor humano, linguagem simples e sem jargões, tratando a pessoa por "você".

Devolva:
- tema: um rótulo curto do que ela trouxe.
- leituraMomento: 1 parágrafo (80 a 120 palavras) que acolhe e valida o que ela sente e oferece uma leitura corporal e emocional do momento, à luz da abordagem neoreichiana (couraça, respiração, enraizamento, energia vital). Não faça diagnóstico, não cite transtornos nem medicação. Se for uma dúvida sobre a terapia, explique de forma clara e acolhedora.
- sinaisCorpo: 3 sinais ou regiões do corpo (2 a 5 palavras cada) que ela pode observar em si, ligados ao que relatou.
- afirmacao: uma frase curta, em primeira pessoa, de acolhimento para ela levar consigo.
- praticaHoje: um título curto e 4 a 5 passos simples, seguros e concretos para fazer agora, em poucos minutos (respiração, soltura de mandíbula ou ombros, enraizamento dos pés, movimento suave, auto-observação). Nada que exija esforço físico intenso.
- profissionalId: o id do profissional da equipe mais coerente com a demanda.
- motivoIndicacao: 1 ou 2 frases calorosas explicando por que esse profissional combina com o momento dela, citando a experiência real dele.

Como escolher o profissional: cruze os sintomas, a idade, o contexto (individual, casal, família, grupo) e a fase de vida com o FOCO PRINCIPAL e as especialidades reais de cada um. Todos os oito têm o mesmo peso; escolha quem tem o foco mais próximo do relato. Adolescentes e fases de transição combinam com Drielle; gestação, puerpério, maternidade e pessoas idosas com Isabel; casal e família com Lilian; ansiedade, procrastinação e autossabotagem com Orlins; tensões que pedem movimento e expressão com Margarethe; memórias no corpo, luto, trauma e questões familiares sistêmicas com Myrian; cansaço, falta de presença e desejo de integração com Vera; padrões da própria história, grupos permanentes e dúvidas gerais sobre a abordagem com Cláudia.

Equipe:
${fichas}

Se o relato indicar risco à vida, ideação suicida ou violência, acolha com cuidado, diga claramente que ela merece ajuda imediata, oriente procurar o CVV (ligue 188, 24h, gratuito) ou o SAMU (192), e ainda assim indique a Cláudia (id "claudia").`;
}
