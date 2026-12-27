export const site = {
  url: 'https://carolinecortes.github.io',
  name: 'Caroline Cortes de Souza',
  shortName: 'Caroline Cortes',
  email: 'carolinecortes.souza@gmail.com',
  phone: '+55 32 99907-4319',
  whatsapp: 'https://wa.me/5532999074319',
  /** Número de inscrição na OAB, ex.: 'OAB/MG 000.000'. Se preenchido, aparece no cabeçalho do contato e no rodapé. */
  oab: 'OAB/MG 184.015',
  photo: '/carol1.jpeg',
  meta: {
    title: 'Caroline Cortes de Souza | Direito Público, Penal e Família',
    description:
      'Bacharel em Direito (UFJF), pós-graduada em Direito Penal e Processual Penal e em Direito Público, com mais de 12 anos de vivência no Sistema de Justiça: TJMG, Ministério Público, Defensoria Pública e advocacia privada.',
    keywords:
      'Caroline Cortes de Souza, Direito Penal, Processo Penal, Direito Público, Direito de Família, Sucessões, pareceres, minutas, TJMG, Ministério Público, Minas Gerais'
  }
};

/**
 * Google Analytics. Use apenas UMA das formas:
 *  - ga4: ID de medição do GA4 (G-XXXXXXXXXX), instalado direto via gtag.js (padrão).
 *  - gtm: ID do contêiner do Tag Manager (GTM-XXXXXXX). Se preenchido, substitui o ga4 para
 *    evitar contagem em duplicidade; nesse caso a tag do GA4 precisa existir dentro do contêiner.
 * Só é carregado no site publicado (npm run build), nunca no npm run dev.
 */
export const analytics = {
  ga4: 'G-G1XD9X7S28',
  gtm: '' // contêiner disponível: GTM-WRCS73T5
};

export const nav = [
  { href: '#perfil', label: 'Perfil' },
  { href: '#atuacao', label: 'Atuação' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#formacao', label: 'Formação' },
  { href: '#contato', label: 'Contato' }
];

export const hero = {
  eyebrow: 'Direito Público · Penal e Processual Penal · Família e Sucessões',
  lead: 'Rigor técnico, redação clara e atenção a cada prazo.',
  text:
    'Bacharel em Direito pela UFJF, pós-graduada em Direito Penal e Processual Penal e em Direito Público, com mais de 12 anos de vivência prática no Sistema de Justiça: 1ª e 2ª instâncias do TJMG, Ministério Público, Defensoria Pública e advocacia privada.',
  ringText: 'DIREITO PÚBLICO · DIREITO PENAL · FAMÍLIA E SUCESSÕES · DIREITO EMPRESARIAL · ',
  stats: [
    { value: '12+', label: 'anos de vivência no Sistema de Justiça' },
    { value: '11', label: 'unidades jurídicas, de gabinetes a promotorias' },
    { value: '2', label: 'instâncias do TJMG: 1ª e 2ª' },
    { value: '2', label: 'pós-graduações em Direito' },
    { value: '1', label: 'pós-graduação em Engenharia e Sustentabilidade Pública' }
  ]
};

export const profile = {
  kicker: 'Perfil',
  title: 'Uma formação construída dentro do Sistema de Justiça',
  paragraphs: [
    'Em mais de 12 anos, atuei em 11 unidades jurídicas: unidades jurisdicionais de 1ª instância, câmaras do Tribunal de Justiça de Minas Gerais, promotorias do Ministério Público, Defensoria Pública e escritório de advocacia. O trabalho ao lado de magistrados, promotores e advogados consolidou um perfil analítico, organizado e orientado a resultados.',
    'Minha atuação combina pesquisa jurisprudencial e doutrinária, análise processual aprofundada e elaboração de minutas: decisões, sentenças, votos, pareceres ministeriais, alegações finais, apelações e contrarrazões. A isso se somam a gestão de acervo e de prazos processuais, o acompanhamento de audiências, o atendimento ao público e a conciliação no CEJUS.',
    'A base técnica em Eletrotécnica (CEFET-MG) e a especialização em Engenharia e Sustentabilidade Pública Municipal (UFJF) ampliam a leitura de normas técnicas, políticas públicas e gestão de riscos no setor público. Tenho interesse por inovação, por métodos adequados de solução de conflitos e por aprendizado contínuo.'
  ],
  pillars: [
    {
      title: 'Rigor técnico',
      text: 'Fundamentação em consonância com a legislação, a jurisprudência e a doutrina aplicáveis a cada caso.'
    },
    {
      title: 'Redação clara e objetiva',
      text: 'Decisões, votos, pareceres e peças escritos para serem compreendidos e utilizados.'
    },
    {
      title: 'Prazos e detalhes',
      text: 'Gestão de prazos e de movimentações processuais, com atenção ao que costuma passar despercebido.'
    },
    {
      title: 'Trabalho em equipe',
      text: 'Bom relacionamento interpessoal, raciocínio rápido e adaptação a diferentes unidades e rotinas.'
    }
  ]
};

export const practice = {
  kicker: 'Atuação',
  title: 'Múltiplas áreas do Direito, um mesmo padrão de trabalho',
  intro:
    'A diversidade das unidades por onde passei trouxe contato com demandas de naturezas distintas, da esfera Criminal ao Direito de Família, do Direito Público ao Empresarial.',
  areas: [
    {
      title: 'Direito Penal e Processual Penal',
      text: 'Análise de processos criminais e elaboração de alegações finais, apelações, contrarrazões, pareceres ministeriais, despachos, decisões e sentenças. Pós-graduação em Direito Penal e Processo Penal Aplicados (EBRADI).',
      where: '3ª e 4ª Varas Criminais de Juiz de Fora · 4ª Câmara Criminal do TJMG · 3ª Promotoria Criminal de Cataguases'
    },
    {
      title: 'Direito de Família, Sucessões e Infância e Juventude',
      text: 'Análise de recursos e pesquisa de precedentes em grau recursal, autocomposição de conflitos familiares e inventários. Formação complementar em Holding Familiar.',
      where: '8ª Câmara Cível Especializada do TJMG · 4ª Vara de Família e Vara de Sucessões de Juiz de Fora'
    },
    {
      title: 'Direito Público',
      text: 'Interpretação normativa, políticas públicas, gestão de riscos e inovação no setor público. Pós-graduação em Direito Público Aplicado (EBRADI) e especialização em Engenharia e Sustentabilidade Pública Municipal (UFJF).',
      where: 'Ministério Público de Minas Gerais · Defensoria Pública do Estado de Minas Gerais'
    },
    {
      title: 'Direito Empresarial e Registros Públicos',
      text: 'Demandas de relações societárias e atos registrais. Formação em Recuperação de Empresas e Falência, Contratos Agrários e Reforma do Código Civil.',
      where: 'Vara de Sucessões, Empresarial e Registros Públicos de Juiz de Fora'
    },
    {
      title: 'Direito Civil e Contratos',
      text: 'Atuação em unidade de competência ampla, com demandas de diversas áreas, e análise de documentos para contratos e confecção de peças em escritório de advocacia.',
      where: 'Vara Única da Comarca de Rio Preto · Delgado, Sagioro & Decnop Advogados Associados'
    },
    {
      title: 'Mediação, Conciliação e Desjudicialização',
      text: 'Conciliação no núcleo do CEJUS e formação em métodos adequados de solução de conflitos, incluindo o II Seminário Internacional de Mediação (40 h) e o curso Desjudicialização e o Futuro da Advocacia.',
      where: '4ª Vara de Família de Juiz de Fora (CEJUS)'
    }
  ],
  skillsTitle: 'Competências transversais',
  skills: [
    'Pesquisa jurisprudencial e doutrinária',
    'Pareceres e minutas',
    'Análise processual',
    'Gestão de prazos e movimentações',
    'Precedentes qualificados',
    'Audiências',
    'Conciliação e mediação',
    'Interpretação normativa',
    'Atendimento ao público'
  ]
};

export type Kind = 'primeira' | 'segunda' | 'mp' | 'defensoria' | 'advocacia';

export const kinds: Record<Kind, string> = {
  primeira: '1ª instância',
  segunda: '2ª instância',
  mp: 'Ministério Público',
  defensoria: 'Defensoria Pública',
  advocacia: 'Advocacia'
};

export const timeline = {
  kicker: 'Trajetória',
  title: 'Por todas as portas do Sistema de Justiça',
  intro:
    'Da Defensoria Pública e da advocacia às varas, às promotorias e às câmaras do Tribunal de Justiça: uma trajetória construída em ordem cronológica, com cada etapa somando uma perspectiva diferente sobre o mesmo processo.',
  filterLabel: 'Filtrar por instituição',
  all: 'Todas',
  entries: [
    {
      kind: 'defensoria' as Kind,
      period: '03/2013 — 07/2013',
      unit: 'Defensoria Pública do Estado de Minas Gerais',
      place: 'Juiz de Fora, MG',
      role: 'Voluntária',
      points: [
        'Atendimento ao público.',
        'Elaboração de peças processuais: alegações finais, impugnação, negativa geral, iniciais e petições em geral.'
      ]
    },
    {
      kind: 'advocacia' as Kind,
      period: '10/2013 — 01/2015',
      unit: 'Delgado, Sagioro & Decnop Advogados Associados',
      place: 'Juiz de Fora, MG',
      role: 'Estagiária de Graduação em Direito',
      points: [
        'Cadastro e acompanhamento de processos, com controle de movimentações e prazos processuais.',
        'Interpretação de normas, pesquisas, confecção de peças, análise de documentos para contratos e assessoria em audiências.'
      ]
    },
    {
      kind: 'primeira' as Kind,
      period: '09/2015 — 07/2016',
      unit: '4ª Vara Criminal',
      place: 'Juiz de Fora, MG · TJMG',
      role: 'Estagiária de Graduação em Direito',
      points: [
        'Atendimento ao público, pesquisa jurisprudencial e acompanhamento de audiências.',
        'Auxílio em despachos, decisões e sentenças criminais; análise de processos e de votos da Turma Recursal do JESP.'
      ]
    },
    {
      kind: 'primeira' as Kind,
      period: '08/2016 — 09/2017',
      unit: '4ª Vara de Família',
      place: 'Juiz de Fora, MG · TJMG',
      role: 'Estagiária de Graduação em Direito',
      points: [
        'Conciliadora no núcleo do CEJUS, na autocomposição de conflitos familiares.',
        'Auxílio em despachos, decisões e sentenças de Família e em votos da Turma Recursal do JESP; acompanhamento de audiências.'
      ]
    },
    {
      kind: 'mp' as Kind,
      period: '10/2019 — 03/2020',
      unit: '2ª Promotoria de Justiça',
      place: 'Juiz de Fora, MG · MPMG',
      role: 'Auxiliar de Promotoria',
      points: [
        'Análise aprofundada de processos judiciais, com estruturação de minutas e estudos para pareceres ministeriais.',
        'Pesquisa e sistematização de doutrina e jurisprudência; instrução, tramitação e movimentação de processos e procedimentos.'
      ]
    },
    {
      kind: 'primeira' as Kind,
      period: '11/2020 — 07/2021',
      unit: '3ª Vara Criminal',
      place: 'Juiz de Fora, MG · TJMG',
      role: 'Estagiária de Pós-Graduação',
      points: [
        'Pesquisa jurisprudencial, auxílio em despachos, decisões e sentenças criminais e análise de processos criminais.'
      ]
    },
    {
      kind: 'primeira' as Kind,
      period: '09/2021 — 01/2022',
      unit: 'Vara de Sucessões, Empresarial e Registros Públicos',
      place: 'Juiz de Fora, MG · TJMG',
      role: 'Estagiária de Pós-Graduação',
      points: [
        'Organização e movimentação de processos; pesquisas jurisprudenciais e doutrinárias para minutas de despachos, decisões interlocutórias e sentenças.',
        'Demandas de Sucessões, Direito Empresarial e Registros Públicos: inventários, relações societárias e atos registrais.'
      ]
    },
    {
      kind: 'primeira' as Kind,
      period: '02/2022 — 04/2022',
      unit: 'Vara Única da Comarca de Rio Preto',
      place: 'Rio Preto, MG · TJMG',
      role: 'Assessor de Juiz de Direito',
      points: [
        'Assessoria ao desenvolvimento dos fundamentos das ações e subsídio à elaboração de sentenças, decisões e despachos, em unidade de competência ampla.',
        'Atividades administrativas da unidade.'
      ]
    },
    {
      kind: 'segunda' as Kind,
      period: '04/2022 — 03/2023',
      unit: '8ª Câmara Cível Especializada',
      place: 'Belo Horizonte, MG · TJMG',
      role: 'Assessor de Juiz, Núcleo 4.0 — 2ª Instância',
      points: [
        'Subsídio à elaboração de votos, despachos, decisões e pareceres, em consonância com a jurisprudência, a legislação e a doutrina.',
        'Direito de Família, Sucessões e Infância e Juventude (ECA) em grau recursal, com análise de recursos e pesquisa de precedentes.'
      ]
    },
    {
      kind: 'segunda' as Kind,
      period: '05/2023 — 11/2023',
      unit: '4ª Câmara Criminal',
      place: 'Belo Horizonte, MG · TJMG',
      role: 'Assistente de Apoio à Gestão — 2ª Instância',
      points: [
        'Apoio às atividades administrativas dos gestores e organização do fluxo de trabalho de uma Câmara Criminal de 2º grau.',
        'Minuta, análise, resumo e revisão de textos; controle de correspondências e documentos; gestão de agenda.'
      ]
    },
    {
      kind: 'mp' as Kind,
      period: '08/2025 — 11/2025',
      unit: '3ª Promotoria Criminal da Comarca de Cataguases',
      place: 'Cataguases, MG · MPMG',
      role: 'Estagiária de Pós-Graduação',
      points: [
        'Pesquisa jurisprudencial e subsídio a alegações finais, apelações, contrarrazões e pareceres ministeriais em ações penais.',
        'Análise de processos criminais e fundamentação técnico-jurídica; Capacitação Inicial em Direito (CEAF/MPMG, 60 h, 2025).'
      ]
    }
  ],
  previousTitle: 'Experiências anteriores',
  previous: [
    'ENAPA — Encontros Nacionais dos Grupos de Apoio à Adoção, Jundiaí, SP (30/05 a 01/06/2013): trabalho voluntário.',
    'SCAI Automação Ltda., Belo Horizonte, MG (07/2010 a 01/2011): estágio em Eletrotécnica, formação técnica que sustenta o perfil interdisciplinar.'
  ]
};

export const education = {
  kicker: 'Formação',
  title: 'Atualização contínua, da base técnica à especialização',
  degreesTitle: 'Formação acadêmica',
  degrees: [
    {
      period: '2025 — 2026',
      title: 'Especialização em Engenharia, Sustentabilidade Pública Municipal: Diretrizes Normativas e Aplicabilidade',
      place: 'UFJF'
    },
    {
      period: '11/2020 — 09/2022',
      title: 'Pós-Graduação em Direito Público Aplicado',
      place: 'Escola Brasileira de Direito (EBRADI/SP) · Patrona: Nathalia Masson'
    },
    {
      period: '10/2018 — 10/2020',
      title: 'Pós-Graduação em Direito Penal e Processo Penal Aplicados',
      place: 'Escola Brasileira de Direito (EBRADI/SP) · Patrono: Guilherme de Souza Nucci'
    },
    {
      period: '09/2013 — 12/2017',
      title: 'Graduação em Direito',
      place: 'Universidade Federal de Juiz de Fora (UFJF), Juiz de Fora, MG'
    },
    {
      period: '02/2007 — 12/2009',
      title: 'Ensino Médio Técnico em Eletrotécnica',
      place: 'CEFET-MG, Unidade Leopoldina, Leopoldina, MG'
    }
  ],
  coursesTitle: 'Cursos e capacitações',
  courses: [
    { name: 'Recuperação de Empresas e Falência', meta: 'Marcelo Sacramone · EBRADI/2025 · 64 h' },
    { name: 'Capacitação Inicial — Direito', meta: 'CEAF/MPMG/2025 · 60 h' },
    { name: 'Contratos Agrários', meta: 'Francisco de Godoy Bueno · EBRADI/2025 · 12 h' },
    { name: 'A Reforma do Código Civil e seus Impactos nos Negócios', meta: 'Congresso · EBRADI/2025 · 8 h' },
    { name: 'Gestão de Riscos no Setor Público e Inovação no Setor Público', meta: 'Min. Augusto Nardes · EBRADI/2025 · 2 h cada' },
    { name: 'Direitos Humanos e Mudanças Climáticas', meta: 'Evento · OAB Nacional/2025 · 2h30' },
    { name: '“Holding” Familiar', meta: 'Diogo Rossetti Cleto · EBRADI/2024 · 6 h' },
    { name: 'Desjudicialização e o Futuro da Advocacia', meta: 'Renata Cortez · OAB-ESA/2024 · 2 h' },
    { name: 'Desvendando Precedentes', meta: 'Temas repetitivos, CIJMG, Nugep e precedentes qualificados · EJEF/TJMG/2022 · 3 módulos' },
    { name: 'Ações em face das Operadoras de Plano de Saúde', meta: 'Daniel Macedo · CERS/2019 · 10 h' }
  ],
  eventsTitle: 'Congressos e seminários',
  events: [
    { name: 'II Seminário Internacional de Mediação', meta: 'Belo Horizonte (UFMG, IMA, TJMG, TRT3) · 2016 · 40 h' },
    { name: 'I Congresso de Direito Processual', meta: 'UFJF · 2017 · 2 h' },
    { name: 'I Seminário Mineiro de Inovação do Direito do Trabalho e Previdenciário', meta: 'UFJF · 2015 · 20 h' },
    { name: '18 palestras, minicursos, oficinas e mesas-redondas', meta: 'OAB Juiz de Fora e Faculdades Integradas Vianna Júnior · 2012–2013 · Criminologia Crítica, Direito da Criança e do Adolescente, Imputação Objetiva, Ativismo Judicial, Conciliação e Mediação, entre outros' }
  ],
  languagesTitle: 'Idiomas e informática',
  languages: [
    { name: 'Inglês', level: 'Básico: lê bem; compreende, fala e escreve pouco' },
    { name: 'Francês', level: 'Básico' },
    { name: 'Espanhol', level: 'Básico' }
  ],
  tools:
    'Microsoft Word, Excel e PowerPoint; internet e pesquisa em bases jurídicas; SISCOM. Conhecimentos técnicos básicos: AutoCAD, MultiSim, Siemens LOGO! Soft, linguagens Ladder e Assembly, MATLAB e Rádio Mobile.'
};

export const contact = {
  kicker: 'Contato',
  title: 'Vamos conversar',
  text: 'Para contato profissional, escreva ou envie uma mensagem.',
  mailSubject: 'Contato profissional',
  note: 'Promovendo soluções jurídicas seguras e eficazes.'
};
