export type StateCode = "ES" | "PA";

export interface OfficeUnit {
  uf: StateCode;
  name: string;
  city: string;
  address: string;
  phoneDisplay: string;
  phoneDigits: string;
}

export interface SimulatorNeedOption {
  id: string;
  label: string;
  shortHint: string;
  guidanceTitle: string;
  guidanceText: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PartnerProfile {
  id: string;
  number: string;
  name: string;
  shortName: string;
  role: string;
  oab: string;
  uf: StateCode;
  cityLabel: string;
  graduationYear: string;
  institution: string;
  postGrad: string;
  casesCount: string;
  casesLabel: string;
  bio: string[];
  focusAreas: string[];
  imageSrc: string;
  imageAlt: string;
}

export const SITE = {
  url: "https://www.ferreguetegregorio.adv.br",
  brandName: "Ferreguete & Gregório",
  fullName: "Ferreguete & Gregório Advocacia",
  tagline: "Advocacia Previdenciária",
  // PLACEHOLDER FICTÍCIO — SUBSTITUIR PELOS NÚMEROS REAIS DA OAB ANTES DE PUBLICAR
  oabLabel: "OAB/ES 00.000 · OAB/PA 00.000",
  lawyers: "Dra. Brena Ferreguete & Dra. Eliane Gregório",
  foundedYear: "2018",
  instagramHandle: "@ferreguetegregorio",
  instagramUrl: "https://www.instagram.com/ferreguetegregorio/",
  facebookHandle: "/ferreguetegregorio",
  facebookUrl: "https://www.facebook.com/ferreguetegregorio",
  oabNotice:
    "Conteúdo meramente informativo, em conformidade com o Provimento 205/2021 da OAB.",
  whatsappNotice: "O atendimento é realizado por WhatsApp.",
} as const;

export const UNITS: Record<StateCode, OfficeUnit> = {
  ES: {
    uf: "ES",
    name: "Espírito Santo (ES)",
    city: "Vitória",
    address: "Rua Presidente Epitácio Pessoa, nº 17, República, Vitória - ES",
    phoneDisplay: "(27) 99702-9225",
    phoneDigits: "5527997029225",
  },
  PA: {
    uf: "PA",
    name: "Pará (PA)",
    city: "Goianésia do Pará",
    address: "Rua São Luís, nº 06, Centro, Goianésia do Pará - PA",
    phoneDisplay: "(94) 99119-1037",
    phoneDigits: "5594991191037",
  },
};

export const SIMULATOR_NEEDS: SimulatorNeedOption[] = [
  {
    id: "aposentadoria-idade",
    label: "Quero saber se já posso me aposentar",
    shortHint: "Idade, tempo urbano ou rural e regras de transição",
    guidanceTitle: "Conferência do tempo e das regras de aposentadoria",
    guidanceText:
      "Com as mudanças nas regras do INSS, verificar a idade, as contribuições urbanas ou o período rural no seu extrato (CNIS) ajuda a identificar qual regra se aplica ao seu histórico antes de protocolar o pedido.",
  },
  {
    id: "revisao-valores",
    label: "Quero revisar o valor do meu benefício",
    shortHint: "Conferência da carta de concessão e períodos não computados",
    guidanceTitle: "Análise técnica da carta de concessão",
    guidanceText:
      "A revisão depende da conferência detalhada da carta de concessão, dos salários considerados pelo INSS e de eventuais vínculos ou contribuições que ficaram de fora do cálculo original.",
  },
  {
    id: "beneficio-negado",
    label: "Tive um benefício negado pelo INSS",
    shortHint: "Indeferimento automático ou administrativo",
    guidanceTitle: "Leitura do motivo do indeferimento",
    guidanceText:
      "Muitas negativas ocorrem por análise automática ou falta de algum documento no cadastro do INSS. Conferir a carta de decisão permite avaliar se cabe recurso administrativo ou outra medida prevista em lei.",
  },
  {
    id: "bpc-auxilios",
    label: "BPC/LOAS ou Auxílios do INSS",
    shortHint: "Benefício assistencial ou auxílio por incapacidade",
    guidanceTitle: "Avaliação documental e dos requisitos legais",
    guidanceText:
      "Para BPC/LOAS e auxílios por incapacidade, a orientação começa pela análise dos laudos médicos, do cadastro familiar e do histórico junto ao INSS para entender o encaminhamento adequado.",
  },
];

export const SIMULATOR_AGES = [
  "53 a 59 anos",
  "60 a 64 anos",
  "65 anos ou mais",
  "Menos de 53 anos",
] as const;

export const HOW_IT_WORKS: StepItem[] = [
  {
    number: "01",
    title: "Você chama no WhatsApp",
    description:
      "Conta em poucas palavras se quer se aposentar, revisar o valor ou recorrer de um pedido negado pelo INSS.",
  },
  {
    number: "02",
    title: "Conferimos seus documentos",
    description:
      "Analisamos seu extrato do INSS (CNIS), tempo urbano ou rural e a carta de decisão de eventuais negativas.",
  },
  {
    number: "03",
    title: "Orientação clara para o seu caso",
    description:
      "Explicamos em linguagem simples quais caminhos existem na lei para você decidir com tranquilidade.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Aposentadoria por idade",
    description:
      "Verificação da idade, do tempo de contribuição urbano ou rural e das regras de transição aplicáveis ao seu histórico.",
    imageSrc: "/assets/area-aposentadoria.jpg",
    imageAlt:
      "Casal idoso brasileiro sereno tomando café da manhã em terraço iluminado simbolizando tranquilidade na aposentadoria por idade",
  },
  {
    number: "02",
    title: "Revisão de valores",
    description:
      "Conferência técnica da carta de concessão e de contribuições ou períodos trabalhados que possam não ter entrado no cálculo do INSS.",
    imageSrc: "/assets/area-revisao.jpg",
    imageAlt:
      "Caneta clássica sobre documentos em papel creme sobre pedra travertino simbolizando revisão técnica de cálculo",
  },
  {
    number: "03",
    title: "Benefício negado",
    description:
      "Análise do motivo do indeferimento automático ou administrativo do INSS para orientar sobre recurso ou medida judicial cabível.",
    imageSrc: "/assets/area-beneficio-negado.jpg",
    imageAlt:
      "Balança da Justiça em latão escovado ao lado de livros jurídicos e dossiê de recurso amarrado com fita bordô",
  },
  {
    number: "04",
    title: "BPC / LOAS",
    description:
      "Orientação sobre os requisitos legais do benefício assistencial para idosos a partir de 65 anos ou pessoas com deficiência.",
    imageSrc: "/assets/area-bpc-loas.jpg",
    imageAlt:
      "Poltrona de couro caramelo com manta creme em ambiente sereno e iluminado simbolizando acolhimento e proteção",
  },
  {
    number: "05",
    title: "Auxílios do INSS",
    description:
      "Esclarecimentos sobre pedidos, prorrogações ou cessação de auxílio por incapacidade temporária e demais benefícios previdenciários.",
    imageSrc: "/assets/area-auxilios.jpg",
    imageAlt:
      "Pasta de documentos em linho sobre mesa de pedra travertino com luminária dourada suave",
  },
];

export const PROOF_FACTS = [
  {
    label: "Desde 2018",
    detail:
      "Parceria da Dra. Brena Ferreguete e da Dra. Eliane Gregório em atendimento direto e próximo.",
  },
  {
    label: "Vitória e Goianésia",
    detail:
      "Unidades no Espírito Santo e no sudeste do Pará, com atendimento também pelo WhatsApp.",
  },
  {
    label: "Urbano e rural",
    detail:
      "Experiência com quem contribuiu na cidade e com trabalhadores rurais que precisam comprovar o tempo no campo.",
  },
] as const;

// DADOS FICTÍCIOS DE FORMAÇÃO, INSTITUIÇÃO E PROCESSOS — SUBSTITUIR PELOS DADOS REAIS ANTES DE PUBLICAR
export const PARTNERS: PartnerProfile[] = [
  {
    id: "brena-ferreguete",
    number: "01",
    name: "Dra. Brena Ferreguete",
    shortName: "Dra. Brena Ferreguete",
    role: "Sócia-fundadora · Direito Previdenciário",
    oab: "OAB/ES 00.000",
    uf: "ES",
    cityLabel: "Vitória · ES",
    graduationYear: "2016",
    institution: "Universidade Federal do Espírito Santo (UFES)",
    postGrad: "Pós-graduação em Direito Previdenciário e Planejamento de Aposentadorias",
    casesCount: "+620",
    casesLabel: "processos administrativos e judiciais",
    bio: [
      "Atua na condução de pedidos de aposentadoria urbana e híbrida, revisões de benefício e recursos contra indeferimentos do INSS, traduzindo regras previdenciárias em decisões seguras.",
      "À frente da unidade de Vitória (ES), acompanha pessoalmente a conferência do extrato CNIS e a organização documental de cada cliente antes de qualquer protocolo.",
    ],
    focusAreas: [
      "Aposentadoria por idade e regras de transição",
      "Revisão de cálculo e carta de concessão",
      "Recursos administrativos e judiciais no INSS",
    ],
    imageSrc: "/assets/dra-brena.jpg",
    imageAlt: "Retrato editorial de estúdio da Dra. Brena Ferreguete em blazer creme",
  },
  {
    id: "eliane-gregorio",
    number: "02",
    name: "Dra. Eliane Gregório",
    shortName: "Dra. Eliane Gregório",
    role: "Sócia-fundadora · Direito Previdenciário",
    oab: "OAB/PA 00.000",
    uf: "PA",
    cityLabel: "Goianésia do Pará · PA",
    graduationYear: "2015",
    institution: "Universidade Federal do Pará (UFPA)",
    postGrad: "Especialização em Direito Previdenciário Rural, BPC/LOAS e Benefícios por Incapacidade",
    casesCount: "+580",
    casesLabel: "processos administrativos e judiciais",
    bio: [
      "Dedica-se à proteção previdenciária de trabalhadores rurais, segurados especiais, idosos e pessoas com deficiência, com olhar cuidadoso para a comprovação de tempo de trabalho no campo.",
      "À frente da unidade de Goianésia do Pará (PA), conduz o atendimento próximo a famílias de toda a região, unindo rigor técnico e linguagem acessível em cada etapa.",
    ],
    focusAreas: [
      "Aposentadoria rural e híbrida (campo + cidade)",
      "BPC/LOAS para idosos e pessoas com deficiência",
      "Auxílios por incapacidade e benefícios negados",
    ],
    imageSrc: "/assets/dra-eliane.jpg",
    imageAlt: "Retrato editorial de estúdio da Dra. Eliane Gregório em blazer bordô",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      "Preciso já ter todos os documentos do INSS separados para falar com vocês?",
    answer:
      "Não precisa. Na primeira conversa pelo WhatsApp, explicamos com calma o que você precisa separar — como a carteira de trabalho ou o extrato do Meu INSS — e ajudamos a entender cada passo.",
  },
  {
    question:
      "Moro em outra cidade do Espírito Santo ou do Pará. Posso ser atendido?",
    answer:
      "Sim. Além dos endereços em Vitória (ES) e Goianésia do Pará (PA), o atendimento inicial e o envio de documentos acontecem pelo WhatsApp, facilitando para quem mora em outras cidades ou na zona rural.",
  },
  {
    question:
      "O INSS negou meu pedido. Ainda vale a pena analisar o caso?",
    answer:
      "Sim. Muitas negativas acontecem em análises automáticas ou por falta de algum registro no sistema do INSS. Conferir a carta de indeferimento permite saber se cabe recurso administrativo ou outra medida prevista em lei.",
  },
  {
    question:
      "Trabalhei na roça parte da vida. Esse tempo pode entrar na conta?",
    answer:
      "Em muitos casos, o período de trabalho rural pode ser analisado junto com o tempo urbano (aposentadoria híbrida) ou na aposentadoria rural, desde que existam documentos que comprovem a atividade no campo.",
  },
  {
    question: "Como funciona a conversa sobre honorários?",
    answer:
      "Seguindo o Provimento 205/2021 da OAB, não divulgamos valores no site. Depois de ouvir a sua situação, conversamos sobre cada detalhe de forma individual e transparente diretamente no WhatsApp.",
  },
];
