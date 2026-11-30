import type { LucideIcon } from "lucide-react";
import { Flower2, Footprints, HeartHandshake, PersonStanding, User, Users, Waves, Wind } from "lucide-react";

/**
 * Vídeos demonstrativos livres de direitos (licença Pexels: uso gratuito, sem atribuição obrigatória).
 * O player tenta primeiro um arquivo local em /public/videos/<arquivoLocal> (recomendado: baixe o vídeo
 * do Pexels e salve com esse nome para carregar mais rápido) e, se não existir, usa o link do Pexels.
 * Se nenhum carregar, mostra uma animação de respiração no lugar.
 */
export type VideoLivre = { pexelsId: number; arquivoLocal: string; descricao: string };

const VIDEOS = {
  respiracao: { pexelsId: 6290473, arquivoLocal: "respiracao.mp4", descricao: "Homem respirando profundamente em meditação" },
  jardim: { pexelsId: 11331784, arquivoLocal: "respiracao-jardim.mp4", descricao: "Exercício de respiração ao ar livre, em um jardim" },
  meditacao: { pexelsId: 8233934, arquivoLocal: "meditacao.mp4", descricao: "Mulher meditando ao pôr do sol" },
  musica: { pexelsId: 6870446, arquivoLocal: "meditacao-musica.mp4", descricao: "Mulher em prática de respiração com música" },
  presenca: { pexelsId: 28051198, arquivoLocal: "presenca.mp4", descricao: "Pessoa sentada em meditação silenciosa" },
} satisfies Record<string, VideoLivre>;

export const urlPexels = (id: number) => `https://www.pexels.com/download/video/${id}/`;

export type Tecnica = {
  id: string;
  nome: string;
  video: VideoLivre;
  comoPraticar: string[];
  transforma: string;
};

export type AbordagemInfo = {
  id: string;
  nome: string;
  icone: LucideIcon;
  resumo: string;
  texto: string;
  tecnicas: Tecnica[];
};

export const ABORDAGENS: AbordagemInfo[] = [
  {
    id: "bioenergetica",
    nome: "Análise Bioenergética",
    icone: Footprints,
    resumo: "Energia, respiração e enraizamento.",
    texto:
      "Criada por Alexander Lowen a partir do trabalho de Reich, a Bioenergética olha para a forma como a energia circula no corpo. Por meio da respiração, do enraizamento (a conexão dos pés com o chão) e de exercícios expressivos, ajuda a soltar tensões crônicas e a recuperar vitalidade, prazer e presença.",
    tecnicas: [
      {
        id: "respiracao-consciente",
        nome: "Respiração consciente",
        video: VIDEOS.respiracao,
        comoPraticar: [
          "Sente-se ou deite-se com conforto e solte a mandíbula.",
          "Coloque uma mão na barriga e outra no peito.",
          "Inspire pelo nariz em 4 tempos, deixando a barriga crescer antes do peito.",
          "Solte o ar pela boca em 6 tempos, como um suspiro longo.",
          "Repita por 3 a 5 minutos, sem forçar o ritmo.",
        ],
        transforma:
          "A respiração profunda acalma o sistema nervoso, diminui a sensação de aperto no peito e devolve energia ao corpo. Emocionalmente, abre espaço para sentir com menos medo e mais presença. Na terapia corporal em Franca/SP ou online, aprendemos a perceber onde a respiração “trava” e o que essa trava protege.",
      },
      {
        id: "enraizamento",
        nome: "Enraizamento",
        video: VIDEOS.jardim,
        comoPraticar: [
          "Fique em pé, descalço(a) se possível, pés na largura do quadril.",
          "Dobre levemente os joelhos e sinta o peso descer para os pés.",
          "Empurre o chão suavemente, como se criasse raízes.",
          "Respire pela barriga e deixe os ombros caírem a cada expiração.",
          "Permaneça 2 minutos e observe as pernas vibrarem ou aquecerem.",
        ],
        transforma:
          "O enraizamento traz estabilidade física e emocional: as pernas ganham firmeza, a ansiedade perde força e surge a sensação de “ter chão”. É uma das bases da Análise Bioenergética, ajudando a sustentar emoções intensas sem se desorganizar.",
      },
      {
        id: "exercicios-expressivos",
        nome: "Exercícios expressivos",
        video: VIDEOS.musica,
        comoPraticar: [
          "Em um lugar reservado, fique em pé e solte os braços.",
          "Sacuda as mãos, os ombros e as pernas por 1 minuto, liberando a energia parada.",
          "Se sentir vontade, solte um som com a expiração (um “aaah” longo).",
          "Deixe o movimento ficar mais amplo ou mais suave, conforme o corpo pedir.",
          "Pare, respire e observe que emoção apareceu, sem julgar.",
        ],
        transforma:
          "Movimento e voz liberam a tensão acumulada nos músculos e dão saída a emoções contidas, como raiva, tristeza ou alegria guardada. O resultado é mais leveza, vitalidade e uma sensação de expressão mais livre no dia a dia.",
      },
    ],
  },
  {
    id: "biossintese",
    nome: "Biossíntese",
    icone: Waves,
    resumo: "Integração entre sentir, pensar e agir.",
    texto:
      "Desenvolvida por David Boadella, a Biossíntese busca integrar três fluxos da vida: o movimento, a emoção e o pensamento. Trabalha com centramento, enraizamento e contato, de forma sensível e gradual. É um caminho muito acolhedor para quem precisa de segurança para se abrir.",
    tecnicas: [
      {
        id: "centramento",
        nome: "Centramento",
        video: VIDEOS.meditacao,
        comoPraticar: [
          "Sente-se com a coluna apoiada e os pés no chão.",
          "Leve as duas mãos ao centro do corpo, logo abaixo do umbigo.",
          "Respire para baixo das mãos, devagar, por 6 respirações.",
          "A cada expiração, imagine o corpo se organizando a partir desse centro.",
          "Termine percebendo como estão os pensamentos e as emoções agora.",
        ],
        transforma:
          "O centramento acalma a mente acelerada e organiza as emoções a partir do corpo. Traz a sensação de “voltar para casa”, de estar inteiro(a), e ajuda a tomar decisões com mais clareza e menos impulsividade.",
      },
      {
        id: "contato-vinculo",
        nome: "Contato e vínculo",
        video: VIDEOS.presenca,
        comoPraticar: [
          "Sente-se confortavelmente e coloque uma mão sobre o próprio braço ou peito.",
          "Perceba a temperatura, o peso e a textura do seu toque.",
          "Respire e deixe o toque ser gentil, como quem cuida de alguém querido.",
          "Observe se o corpo relaxa ou se surge alguma resistência.",
          "Agradeça a si mesmo(a) por esse momento de presença.",
        ],
        transforma:
          "O contato gentil ativa sensações de segurança e pertencimento. Emocionalmente, fortalece a autoestima e a capacidade de criar vínculos mais saudáveis, primeiro consigo, depois com os outros.",
      },
      {
        id: "ritmo-respeitoso",
        nome: "Ritmo respeitoso",
        video: VIDEOS.respiracao,
        comoPraticar: [
          "Escolha uma atividade simples: caminhar, alongar ou respirar.",
          "Faça-a na metade da velocidade habitual.",
          "A cada pausa, pergunte ao corpo: “está bom assim?”.",
          "Ajuste o ritmo conforme a resposta, sem pressa de chegar a lugar algum.",
          "Repita ao longo do dia por 1 minuto.",
        ],
        transforma:
          "Respeitar o próprio ritmo reduz a sobrecarga e a autocobrança. O corpo sai do modo de alerta e a pessoa reaprende a escutar seus limites, base para um processo terapêutico seguro e profundo.",
      },
    ],
  },
  {
    id: "reichiana",
    nome: "Análise Reichiana",
    icone: Wind,
    resumo: "A couraça e a história no corpo.",
    texto:
      "Wilhelm Reich percebeu que as nossas defesas emocionais se instalam no corpo como uma “couraça” muscular. A Análise Reichiana trabalha essas tensões (nos olhos, na mandíbula, no peito, no diafragma) para que a energia e as emoções voltem a fluir com mais liberdade.",
    tecnicas: [
      {
        id: "leitura-corporal",
        nome: "Leitura corporal",
        video: VIDEOS.presenca,
        comoPraticar: [
          "Fique em frente a um espelho, em uma postura natural.",
          "Observe sem julgar: ombros, queixo, peito, barriga e joelhos.",
          "Perceba o que está contraído, elevado ou “segurando”.",
          "Respire para essas regiões e veja se algo se solta.",
          "Anote o que percebeu: é um mapa precioso para a terapia.",
        ],
        transforma:
          "Ler o próprio corpo é começar a entender a própria história. A pessoa passa a reconhecer onde guarda tensão e quais emoções estão por trás, o que traz autoconsciência e abre caminho para mudanças reais.",
      },
      {
        id: "dissolucao-couracas",
        nome: "Dissolução de couraças",
        video: VIDEOS.jardim,
        comoPraticar: [
          "Comece pelos olhos: abra-os bem e depois feche suavemente, 5 vezes.",
          "Solte a mandíbula, movendo-a de um lado para o outro.",
          "Gire os ombros para trás, devagar, 5 vezes.",
          "Respire fundo, expandindo o peito, e solte com um suspiro.",
          "Termine balançando suavemente o quadril e as pernas.",
        ],
        transforma:
          "Ao soltar os segmentos da couraça (olhos, boca, pescoço, peito, diafragma, abdômen e pelve), a energia volta a circular. O corpo fica mais leve e a pessoa sente as emoções com mais clareza e menos medo.",
      },
      {
        id: "expressao-emocional",
        nome: "Expressão emocional",
        video: VIDEOS.musica,
        comoPraticar: [
          "Escolha um lugar seguro e reservado.",
          "Pense em algo que você gostaria de ter dito e não disse.",
          "Respire fundo e diga em voz alta, ou escreva à mão, sem censura.",
          "Se vier vontade de chorar, rir ou bocejar, permita.",
          "Finalize com três respirações lentas e uma mão no peito.",
        ],
        transforma:
          "Dar voz ao que estava guardado alivia o peso emocional, reduz a tensão no peito e na garganta e devolve espontaneidade. Na clínica, esse processo é conduzido com segurança, no ritmo de cada pessoa.",
      },
    ],
  },
  {
    id: "biossistemica",
    nome: "Biossistêmica",
    icone: Flower2,
    resumo: "O corpo em relação e em sistema.",
    texto:
      "Desenvolvida por Maurizio Stupiggia, a Biossistêmica compreende a pessoa em relação: com o próprio corpo, com o outro e com o ambiente. Integra a psicoterapia corporal ao olhar sistêmico e relacional, com atenção especial às memórias e ao trauma.",
    tecnicas: [
      {
        id: "olhar-relacional",
        nome: "Olhar relacional",
        video: VIDEOS.meditacao,
        comoPraticar: [
          "Pense em uma relação importante da sua vida.",
          "Perceba como o corpo reage só de lembrar dessa pessoa.",
          "Note se há abertura, contração, calor ou frio.",
          "Respire e imagine uma distância confortável entre vocês.",
          "Observe como o corpo responde a essa nova distância.",
        ],
        transforma:
          "Perceber o corpo nas relações ajuda a reconhecer limites, necessidades e padrões de vínculo. Isso favorece relações mais saudáveis, com mais presença e menos desgaste emocional.",
      },
      {
        id: "memoria-corporal",
        nome: "Memória corporal",
        video: VIDEOS.presenca,
        comoPraticar: [
          "Sente-se em um lugar tranquilo e feche os olhos, se for seguro.",
          "Traga uma lembrança agradável e perceba onde ela aparece no corpo.",
          "Fique alguns instantes com essa sensação, respirando devagar.",
          "Se surgir algo difícil, volte a atenção aos pés no chão.",
          "Abra os olhos e perceba o ambiente ao redor.",
        ],
        transforma:
          "O corpo guarda memórias que nem sempre lembramos com palavras. Acolhê-las com cuidado ajuda a ressignificar experiências e a liberar reações automáticas, trazendo mais tranquilidade e segurança interna.",
      },
      {
        id: "regulacao",
        nome: "Regulação",
        video: VIDEOS.respiracao,
        comoPraticar: [
          "Quando sentir agitação, pare e nomeie três coisas que você vê.",
          "Pressione levemente as palmas das mãos uma contra a outra por 10 segundos.",
          "Solte e respire, alongando a expiração.",
          "Balance suavemente o corpo para os lados, como uma onda.",
          "Repita até sentir o corpo mais calmo.",
        ],
        transforma:
          "A regulação ajuda o sistema nervoso a sair do estado de alerta e voltar à calma. Com a prática, a pessoa ganha mais estabilidade emocional e capacidade de lidar com situações difíceis sem se sentir invadida por elas.",
      },
    ],
  },
];

export type Modalidade = {
  id: string;
  icone: LucideIcon;
  titulo: string;
  publico: string;
  texto: string;
  comoFunciona: string[];
  paraQuem: string;
  duvidas: { p: string; r: string }[];
  mensagemWhatsApp: string;
};

export const MODALIDADES: Modalidade[] = [
  {
    id: "individual",
    icone: User,
    titulo: "Terapia Individual",
    publico: "Adultos, Adolescentes e Idosos",
    texto: "Um espaço só seu para compreender a si mesmo, suas emoções e sua história, presencial ou online.",
    comoFunciona: [
      "Sessões em geral semanais, com dia, horário e duração combinados diretamente com o(a) profissional.",
      "Além da conversa, podem entrar respiração, enraizamento, movimento e consciência corporal, sempre com o seu consentimento.",
      "Presencial no consultório em Franca/SP ou online, por videochamada, para todo o Brasil e o exterior.",
    ],
    paraQuem:
      "Para quem vive ansiedade, cansaço, tristeza, bloqueios, fases de transição ou simplesmente deseja se conhecer melhor. Atendemos adultos, adolescentes e idosos.",
    duvidas: [
      { p: "Preciso fazer exercícios físicos?", r: "Não. As propostas corporais são simples, suaves e sempre adaptadas a você. Você permanece vestido(a)." },
      { p: "A terapia online funciona?", r: "Sim. A escuta do corpo também acontece pela tela, com orientações de respiração, postura e percepção." },
    ],
    mensagemWhatsApp: "Olá! Vim pelo site da Clínica Neoreichiana e gostaria de agendar uma sessão de Terapia Individual.",
  },
  {
    id: "casal-familia",
    icone: HeartHandshake,
    titulo: "Terapia de Casal e Familiar",
    publico: "Casais e Famílias",
    texto: "Fortalecimento de vínculos, comunicação e compreensão das dinâmicas que se repetem nas relações.",
    comoFunciona: [
      "Encontros com o casal ou com os membros da família, em frequência combinada com a terapeuta.",
      "Trabalho com comunicação, escuta mútua e as dinâmicas que se repetem, com olhar sistêmico e corporal.",
      "Atendimento presencial em Franca/SP ou online.",
    ],
    paraQuem:
      "Para casais em crise ou que querem fortalecer a relação, famílias passando por mudanças, conflitos entre pais e filhos ou dificuldades de comunicação.",
    duvidas: [
      { p: "E se só um quiser vir?", r: "Tudo bem começar assim. A primeira conversa ajuda a entender o melhor formato." },
      { p: "A terapia vai decidir se devemos ficar juntos?", r: "Não. O objetivo é ampliar a compreensão e a comunicação para que vocês façam escolhas mais conscientes." },
    ],
    mensagemWhatsApp: "Olá! Vim pelo site da Clínica Neoreichiana e gostaria de saber mais sobre a Terapia de Casal e Familiar.",
  },
  {
    id: "grupos-terapeuticos",
    icone: Users,
    titulo: "Grupos Terapêuticos",
    publico: "Adultos e Adolescentes",
    texto: "Experiências compartilhadas de desenvolvimento, como Corpo Vivo, Regulação Emocional e Projeto Travessias.",
    comoFunciona: [
      "Encontros regulares em grupo, conduzidos por psicoterapeutas corporais da clínica.",
      "Grupos permanentes como Corpo Vivo, Emoções Livres e Regulação Emocional, e o Projeto Travessias, para adolescentes.",
      "Vivências corporais, partilhas e reflexão em um ambiente seguro e sigiloso, em Franca/SP.",
    ],
    paraQuem:
      "Para quem deseja aprofundar o autoconhecimento junto de outras pessoas, desenvolver a regulação emocional ou viver uma travessia (como a adolescência) com apoio.",
    duvidas: [
      { p: "Preciso falar da minha vida para o grupo?", r: "Só o que você quiser. O grupo respeita o tempo e os limites de cada participante." },
      { p: "Posso fazer grupo e terapia individual?", r: "Pode, e muitas vezes as duas experiências se complementam." },
    ],
    mensagemWhatsApp: "Olá! Vim pelo site da Clínica Neoreichiana e gostaria de saber sobre os Grupos Terapêuticos.",
  },
  {
    id: "grupos-movimento",
    icone: PersonStanding,
    titulo: "Grupos de Movimento",
    publico: "Vivência e Expressão Corporal",
    texto: "Encontros para despertar o corpo pelo movimento, liberar emoções guardadas e se expressar com liberdade.",
    comoFunciona: [
      "Encontros em grupo com propostas de movimento, respiração, música e expressão corporal.",
      "Não é aula de dança nem ginástica: o foco é sentir, soltar tensões e se expressar do seu jeito.",
      "Facilitados por Margarethe G. Palacio e Myrian Franco, no espaço da clínica em Franca/SP.",
    ],
    paraQuem:
      "Para quem sente o corpo travado, vive “da cabeça para cima”, quer liberar tensões e emoções ou deseja reencontrar prazer em se movimentar. Não é preciso experiência prévia.",
    duvidas: [
      { p: "Preciso saber dançar?", r: "Não. Cada pessoa se move do próprio jeito, sem coreografia nem avaliação." },
      { p: "Que roupa devo usar?", r: "Roupas confortáveis, que permitam se mover com liberdade." },
    ],
    mensagemWhatsApp: "Olá! Vim pelo site da Clínica Neoreichiana e gostaria de participar de um Grupo de Movimento.",
  },
];
