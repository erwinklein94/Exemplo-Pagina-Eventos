export const repository = 'Exemplo-Pagina-Eventos';
export const origin = 'https://erwinklein94.github.io';
export const siteUrl = `${origin}/${repository}/`;

/** GitHub Pages mounts the static export in a repository subdirectory. */
export function assetPath(
  path: string,
  production = process.env.NODE_ENV === 'production',
): string {
  return `${production ? `/${repository}` : ''}${path}`;
}

export const agenda = [
  {
    period: 'morning',
    time: '09:00',
    type: 'BOAS-VINDAS',
    title: 'Café, conexões e primeiros encontros',
    description: 'Chegue com calma. O dia começa antes da primeira palestra.',
    location: 'Espaço de convivência',
  },
  {
    period: 'morning',
    time: '10:00',
    type: 'DESIGN · PALESTRA',
    title: 'O futuro não vem pronto',
    description:
      'Ana Moura sobre criatividade, repertório e a coragem de começar.',
    location: 'Palco Pulso',
  },
  {
    period: 'morning',
    time: '11:00',
    type: 'TECNOLOGIA · CONVERSA',
    title: 'Inteligência artificial, sensibilidade humana',
    description:
      'Caio Martins explora a colaboração entre pessoas e novas ferramentas.',
    location: 'Palco Pulso',
  },
  {
    period: 'morning',
    time: '12:00',
    type: 'PRÁTICA · OFICINA',
    title: 'Do rascunho ao primeiro protótipo',
    description: 'Uma oficina com Ana Moura para tirar uma ideia do papel.',
    location: 'Laboratório',
  },
  {
    period: 'afternoon',
    time: '14:00',
    type: 'CONEXÕES · PALESTRA',
    title: 'Comunidades que fazem acontecer',
    description:
      'Luiza Reis e o poder de criar espaços de troca e pertencimento.',
    location: 'Palco Pulso',
  },
  {
    period: 'afternoon',
    time: '15:00',
    type: 'PRÁTICA · OFICINA',
    title: 'Um novo jeito de experimentar',
    description:
      'Caio Martins conduz um laboratório de criação com ferramentas digitais.',
    location: 'Laboratório',
  },
  {
    period: 'afternoon',
    time: '16:30',
    type: 'DIÁLOGO · PAINEL',
    title: 'O que queremos construir daqui para frente?',
    description:
      'Ana, Caio e Luiza em uma conversa aberta a perguntas do público.',
    location: 'Palco Pulso',
  },
  {
    period: 'afternoon',
    time: '17:30',
    type: 'CONEXÕES · ENCERRAMENTO',
    title: 'O encontro continua',
    description:
      'Até as 19h: trocas, novas parcerias e um brinde às ideias que ficam.',
    location: 'Espaço de convivência',
  },
] as const;

export const speakers = [
  {
    name: 'Ana Moura',
    area: 'DESIGN & CRIATIVIDADE',
    role: 'Designer e diretora criativa',
    bio: 'Investiga como o design pode aproximar pessoas e transformar desafios complexos em ideias simples.',
  },
  {
    name: 'Caio Martins',
    area: 'TECNOLOGIA & EXPERIMENTAÇÃO',
    role: 'Creative technologist',
    bio: 'Explora a interseção entre inteligência artificial, cultura digital e novas formas de criar.',
  },
  {
    name: 'Luiza Reis',
    area: 'COMUNIDADE & CONEXÕES',
    role: 'Estrategista de comunidades',
    bio: 'Acredita que os projetos mais interessantes começam com uma boa conversa e vontade de colaborar.',
  },
] as const;

export const tickets = [
  {
    id: 'essencial',
    label: 'PARA ABRIR NOVAS PERSPECTIVAS',
    name: 'Pulso Essencial',
    description: 'Um dia de conteúdo, inspiração e encontros.',
    price: 149,
    featured: false,
    benefits: [
      'Todas as palestras e o painel',
      'Espaço de conexões e encerramento',
      'Café de boas-vindas',
      'Certificado digital ilustrativo',
    ],
  },
  {
    id: 'completo',
    label: 'PARA MERGULHAR NA EXPERIÊNCIA',
    name: 'Pulso Completo',
    description: 'Tudo do Essencial. E a chance de colocar a mão na massa.',
    price: 249,
    featured: true,
    benefits: [
      'Tudo do Pulso Essencial',
      'Acesso às duas oficinas práticas',
      'Materiais das oficinas',
      'Kit Pulso ilustrativo',
    ],
  },
] as const;

export const faqs = [
  {
    id: 'real-event',
    question: 'O PULSO 2026 é um evento real?',
    answer:
      'Não. Este é um site de demonstração de serviço de criação de páginas de eventos. Nome, data, programação, participantes, espaço e ingressos são fictícios. Não há evento, venda ou reserva real.',
  },
  {
    id: 'audience',
    question: 'Para quem foi pensada essa experiência?',
    answer:
      'O conceito foi criado para designers, profissionais de tecnologia, empreendedores e pessoas curiosas. Ele demonstra como apresentar e divulgar uma conferência de maneira clara, envolvente e acessível.',
  },
  {
    id: 'tickets',
    question: 'Como funciona a inscrição de exemplo?',
    answer:
      'Escolha um ingresso e clique em “Simular inscrição”. O formulário usa dados fictícios e mostra uma confirmação local. Não há pagamento, envio de e-mail, gravação em banco de dados ou emissão de ingresso válido.',
  },
  {
    id: 'workshops',
    question: 'Qual a diferença entre os ingressos?',
    answer:
      'Neste exemplo, o Essencial apresenta acesso às palestras e aos momentos de conexão. O Completo acrescenta duas oficinas e um kit ilustrativo. Os preços servem somente para demonstrar a apresentação comercial.',
  },
  {
    id: 'access',
    question: 'E a acessibilidade do espaço?',
    answer:
      'Em um evento real, esta área apresentaria informações confirmadas sobre acesso sem degraus, banheiros adaptados, intérpretes e apoio ao público. Como o local é fictício, nenhum desses serviços está sendo prometido aqui.',
  },
  {
    id: 'customize',
    question: 'Este modelo pode ser adaptado para outro evento?',
    answer:
      'Sim. A estrutura pode receber a identidade de congressos, workshops, feiras, lançamentos e encontros corporativos. Integrações reais de pagamento e inscrição exigem contratação e configuração próprias.',
  },
] as const;
