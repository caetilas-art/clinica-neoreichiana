export type Publico = "adultos" | "adolescentes" | "casais-familia" | "grupos";

export type Profissional = {
  id: string;
  nome: string;
  primeiroNome: string;
  titulo: string;
  foto: string;
  resumo: string;
  citacao: string;
  formacao: string[];
  atuacao: string[];
  especialidades: string[];
  /** demanda principal usada na triagem do Espaço de Escuta */
  foco: string;
  publicos: Publico[];
  modalidade: string;
};

export const equipe: Profissional[] = [
  {
    id: "claudia",
    nome: "Cláudia Soares Gomes",
    primeiroNome: "Cláudia",
    titulo: "Psicóloga Clínica e Psicoterapeuta Corporal",
    foto: "/images/claudia.jpg",
    resumo:
      "Há mais de 25 anos acompanha pessoas em seus processos de transformação emocional. Especialista em integrar corpo, emoções e história de vida para promover saúde emocional.",
    citacao:
      "Acredito no ser humano em movimento. Quando o corpo se expressa, a consciência desperta e a vida ganha mais sentido, conexão e liberdade.",
    formacao: [
      "Psicoterapia Corporal Neo-Reichiana (Análise Bioenergética)",
      "Biossíntese",
      "Biossistêmica – Maurizio Stupiggia",
      "Constelações Familiares",
    ],
    atuacao: [
      "Atendimento individual de adolescentes e adultos",
      "Criadora de 3 grupos permanentes: Corpo Vivo, Emoções Livres; Regulação Emocional; Estudo de Caso",
      "Supervisora clínica para psicólogos e terapeutas",
      "Projeto de Vida – Escola Vivenda (adolescentes do Ensino Médio)",
    ],
    especialidades: ["Padrões da história de vida", "Grupos permanentes", "Regulação emocional", "Supervisão clínica"],
    foco: "Compreender padrões da própria história em terapia individual ou nos grupos permanentes",
    publicos: ["adultos", "adolescentes", "grupos"],
    modalidade: "Presencial e Online",
  },
  {
    id: "drielle",
    nome: "Drielle Miquelin",
    primeiroNome: "Drielle",
    titulo: "Pedagoga e Psicoterapeuta Corporal Neo-Reichiana",
    foto: "/images/drielle.jpg",
    resumo:
      "Tem um interesse profundo por aquilo que nos torna quem somos: a forma como construímos nossa identidade, nossos vínculos e a confiança para ocupar um lugar no mundo.",
    citacao: "Quando o corpo encontra segurança, novas formas de existir tornam-se possíveis.",
    formacao: ["Pedagogia", "Psicoterapia Corporal Neo-Reichiana"],
    atuacao: [
      "Psicoterapia individual para adolescentes e adultos",
      "Grupos terapêuticos: experiências compartilhadas de desenvolvimento",
      "Projeto Travessias – grupos para adolescentes",
      "Desenvolvimento humano: identidade, vínculos e pertencimento",
    ],
    especialidades: ["Adolescência", "Fases de transição", "Desenvolvimento humano", "Projeto Travessias"],
    foco: "Fases de transição, adolescência, identidade e desenvolvimento humano",
    publicos: ["adultos", "adolescentes", "grupos"],
    modalidade: "Presencial e Online",
  },
  {
    id: "isabel",
    nome: "Isabel Gregorutti",
    primeiroNome: "Isabel",
    titulo: "Psicoterapeuta Corporal · Biossíntese e Bioenergética",
    foto: "/images/isabel.jpg",
    resumo:
      "Olhar integral e holístico, focado em acolher a pessoa na sua totalidade — integrando mente, corpo e emoções de forma sensível e profunda.",
    citacao:
      "Meu objetivo é criar um espaço seguro para que você possa liberar bloqueios, processar suas vivências e resgatar sua força interna.",
    formacao: ["Biossíntese", "Análise Bioenergética"],
    atuacao: [
      "Atendimentos individuais e em grupo, presenciais e online, para adultos e idosos",
      "Acolhimento especializado para mulheres: gestação, puerpério e aleitamento materno",
      "Liberação de bloqueios e fortalecimento da força interna",
    ],
    especialidades: ["Gestação e puerpério", "Maternidade", "Fase madura e idosos", "Liberação de bloqueios"],
    foco: "Maternidade, gestação, puerpério, aleitamento e a fase madura da vida",
    publicos: ["adultos", "grupos"],
    modalidade: "Presencial e Online",
  },
  {
    id: "lilian",
    nome: "Lilian Vilhena",
    primeiroNome: "Lilian",
    titulo: "Psicóloga Clínica e Analista Reichiana (IBAR)",
    foto: "/images/lilian.jpg",
    resumo:
      "Atende adultos, casais e famílias com um olhar que integra a Análise Reichiana e o pensamento sistêmico — compreendendo não só os sintomas, mas os vínculos e a forma como corpo, emoções e história se conectam.",
    citacao:
      "Cada pessoa carrega uma história única. Meu trabalho é oferecer um espaço de escuta, acolhimento e transformação.",
    formacao: ["Psicologia Clínica", "Análise Reichiana – Instituto Brasileiro de Análise Reichiana (IBAR)", "Pensamento sistêmico"],
    atuacao: [
      "Psicoterapia individual de adultos",
      "Terapia de casais: fortalecimento de vínculos e comunicação",
      "Terapia familiar: compreensão das dinâmicas e relações",
      "Foco em autoconhecimento, regulação emocional e relações mais saudáveis",
    ],
    especialidades: ["Terapia de casal", "Terapia familiar", "Relacionamentos", "Comunicação"],
    foco: "Relacionamentos, casal, família e comunicação",
    publicos: ["adultos", "casais-familia"],
    modalidade: "Presencial e Online",
  },
  {
    id: "margareth",
    nome: "Margarethe G. Palacio",
    primeiroNome: "Margarethe",
    titulo: "Psicóloga · Análise Bioenergética e TCC",
    foto: "/images/margareth.jpg",
    resumo:
      "Psicóloga clínica com especialização em Análise Bioenergética e Terapia Cognitiva (TCC). Entende que a saúde emocional também habita o corpo: cada respiração, olhar, gesto e silêncio revela conteúdos profundos.",
    citacao:
      "Meu propósito é oferecer um espaço seguro para acolher as pessoas como elas são e ajudá-las a descobrir aquilo que podem vir a ser.",
    formacao: ["Psicologia Clínica", "Análise Bioenergética", "Terapia Cognitivo-Comportamental (TCC)"],
    atuacao: [
      "Atendimento individual para adultos (presencial e online)",
      "Facilitadora do Grupo de Movimento: vivência e expressão corporal",
    ],
    especialidades: ["Movimento corporal", "Expressão", "Liberação de tensões", "Bioenergética e TCC"],
    foco: "Liberar tensões através do movimento corporal e da expressão",
    publicos: ["adultos", "grupos"],
    modalidade: "Presencial e Online",
  },
  {
    id: "myrian",
    nome: "Myrian Franco",
    primeiroNome: "Myrian",
    titulo: "Psicóloga e Psicoterapeuta Corporal Neo-Reichiana",
    foto: "/images/myrian.jpg",
    resumo:
      "Na psicoterapia corporal, o diferencial é a integração entre mente, corpo, movimento e expressão — corporificando a história emocional.",
    citacao: "Na psicoterapia corporal o diferencial é a integração entre mente, corpo, movimento e expressão.",
    formacao: [
      "Psicoterapia Corporal Neo-Reichiana",
      "CBT e Local Trainer em Bioenergética",
      "Biossíntese e Biossistêmica",
      "Sistema de Memória Somática",
      "Constelação Sistêmica Familiar",
      "Assistente do Instituto Lumen",
    ],
    atuacao: [
      "Atendimento individual de adolescentes e adultos (presencial e online)",
      "Grupo terapêutico e Grupo de Movimento: vivência e expressão corporal",
      "Facilitadora de grupo de estudos e supervisora clínica",
      "Constelação Sistêmica Familiar",
    ],
    especialidades: ["Memórias emocionais no corpo", "Memória somática", "Constelação familiar", "Questões sistêmicas"],
    foco: "Memórias emocionais guardadas no corpo e questões sistêmicas ou familiares",
    publicos: ["adultos", "adolescentes", "grupos"],
    modalidade: "Presencial e Online",
  },
  {
    id: "orlins",
    nome: "Orlins Júnior",
    primeiroNome: "Orlins",
    titulo: "Terapeuta · Terapia Breve Integrativa",
    foto: "/images/orlins.jpg",
    resumo:
      "Acompanha adultos em processos de mudança emocional, ajudando a compreender a raiz de padrões que se repetem, aliviar sobrecargas internas e construir mais presença, clareza e autonomia.",
    citacao:
      "Acredito que toda mudança profunda começa quando a pessoa se sente acolhida para olhar sua história com mais consciência.",
    formacao: [
      "Terapia Breve Integrativa",
      "Hipnose Ericksoniana, Focalização e PNL",
      "Regressão de memórias e TVP",
      "Abordagem sistêmica",
    ],
    atuacao: [
      "Terapia breve com foco em ansiedade, procrastinação, autossabotagem, bloqueios emocionais e questões relacionais",
      "Acompanhamento terapêutico para sustentar mudanças",
      "Regulação emocional e compreensão de padrões repetitivos",
    ],
    especialidades: ["Ansiedade", "Procrastinação", "Autossabotagem", "Terapia breve"],
    foco: "Ansiedade, procrastinação, bloqueios e autossabotagem",
    publicos: ["adultos"],
    modalidade: "Presencial e Online",
  },
  {
    id: "vera",
    nome: "Vera Reis",
    primeiroNome: "Vera",
    titulo: "Psicoterapeuta Corporal Neo-Reichiana",
    foto: "/images/vera.jpg",
    resumo:
      "Terapeuta Corporal Neo-Reichiana e Analista em Bioenergética. Integra corpo, emoções e consciência para promover equilíbrio, vitalidade e bem-estar.",
    citacao: "Cuidar do corpo é cultivar presença, equilíbrio e uma vida mais conectada com quem você é.",
    formacao: ["Terapia Corporal Neo-Reichiana", "Análise Bioenergética", "Biossíntese e Biossistêmica"],
    atuacao: [
      "Atendimento individual de adultos (presencial e online)",
      "Despertar da energia vital",
      "Enraizamento, acolhimento e expansão do sentir",
    ],
    especialidades: ["Presença", "Corpo, emoção e consciência", "Energia vital", "Enraizamento"],
    foco: "Integrar corpo, emoção e consciência para viver com mais presença e vitalidade",
    publicos: ["adultos"],
    modalidade: "Presencial e Online",
  },
];

export const getProfissional = (id: string) => equipe.find((p) => p.id === id);
