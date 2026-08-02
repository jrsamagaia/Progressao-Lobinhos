import { EixoInfo, BlocoProgresso, EixoId, MatilhaInfo, EtapaInfo } from '../types/lobinhos';

export const MATILHAS: MatilhaInfo[] = [
  { id: 'preta', nome: 'Matilha Preta', corHex: '#212121', bgHex: '#424242' },
  { id: 'cinza', nome: 'Matilha Cinza', corHex: '#616161', bgHex: '#757575' },
  { id: 'castanha', nome: 'Matilha Castanha', corHex: '#795548', bgHex: '#8d6e63' },
  { id: 'vermelha', nome: 'Matilha Vermelha', corHex: '#d32f2f', bgHex: '#ef5350' },
  { id: 'branca', nome: 'Matilha Branca', corHex: '#9e9e9e', bgHex: '#e0e0e0' },
  { id: 'amarela', nome: 'Matilha Amarela', corHex: '#f57f17', bgHex: '#fbc02d' },
];

export const ETAPAS: EtapaInfo[] = [
  {
    id: 'pata_tenra',
    nome: 'Lobo Pata Tenra',
    descricao: 'Etapa inicial do lobinho após realizar a Promessa. O lobinho se adapta à alcateia e conclui seus primeiros blocos.',
    requisitosMinimos: 'Realizar a Promessa do Lobinho (após Acolhida ou Caminho do Ramo Filhotes)',
    ordem: 1,
  },
  {
    id: 'saltador',
    nome: 'Lobo Saltador',
    descricao: 'Etapa em que o lobinho já conhece melhor a Jângal e participa com confiança.',
    requisitosMinimos: 'Concluir pelo menos 4 Blocos de Aprendizagem',
    ordem: 2,
  },
  {
    id: 'rastreador',
    nome: 'Lobo Rastreador',
    descricao: 'Etapa em que o lobinho explora novos desafios e ajuda ativamente a alcateia.',
    requisitosMinimos: 'Concluir pelo menos 8 Blocos de Aprendizagem (4 anteriores + 4 novos)',
    ordem: 3,
  },
  {
    id: 'cacador',
    nome: 'Lobo Caçador',
    descricao: 'Etapa avançada em que o lobinho demonstra grande maturidade e se prepara para o Ramo Escoteiro.',
    requisitosMinimos: 'Concluir pelo menos 13 Blocos de Aprendizagem (8 anteriores + 5 novos)',
    ordem: 4,
  },
  {
    id: 'cruzeiro_do_sul',
    nome: 'Reconhecimento de Cruzeiro do Sul',
    descricao: 'Graduação máxima do Ramo Lobinho! Celebra quem concluiu toda a Progressão Pessoal e viveu o ideal escoteiro.',
    requisitosMinimos: '18 Blocos de Aprendizagem concluídos (100% das Ações Fixas) + Caminho do Caçador + Autoavaliação + Aprovação na Roca de Conselho',
    ordem: 5,
  },
];

export const EIXOS: Record<EixoId, EixoInfo> = {
  habilidades_para_vida: {
    id: 'habilidades_para_vida',
    nome: 'Habilidades para a Vida',
    descricao: 'Desenvolvimento vocacional, autonomia, liderança, criatividade e inteligência emocional.',
    corHex: '#e91e63',
    corLightHex: '#fce4ec',
    corBorderHex: '#f48fb1',
    icone: 'Compass',
    blocosIds: ['aprendizagem_continua', 'autonomia_lideranca', 'criatividade_inovacao', 'inteligencia_emocional'],
  },
  meio_ambiente: {
    id: 'meio_ambiente',
    nome: 'Meio Ambiente',
    descricao: 'Cuidado com a natureza, sustentabilidade, biodiversidade e vida ao ar livre.',
    corHex: '#2e7d32',
    corLightHex: '#e8f5e9',
    corBorderHex: '#81c784',
    icone: 'Leaf',
    blocosIds: ['consumo_responsavel', 'mudancas_climaticas', 'preservacao_biodiversidade', 'vida_ao_ar_livre'],
  },
  paz_desenvolvimento: {
    id: 'paz_desenvolvimento',
    nome: 'Paz e Desenvolvimento',
    descricao: 'Vida em comunidade, democracia, herança cultural, promoção da paz e valores escoteiros.',
    corHex: '#1565c0',
    corLightHex: '#e3f2fd',
    corBorderHex: '#64b5f6',
    icone: 'Dove',
    blocosIds: ['comunidade', 'democracia', 'heranca_cultural', 'promocao_paz', 'valores'],
  },
  saude_bem_estar: {
    id: 'saude_bem_estar',
    nome: 'Saúde e Bem-Estar',
    descricao: 'Cuidado com o corpo, espiritualidade, hábitos saudáveis, saúde mental e vínculos.',
    corHex: '#d84315',
    corLightHex: '#fbe9e7',
    corBorderHex: '#ff8a65',
    icone: 'Heart',
    blocosIds: ['cuidado_corpo', 'espiritualidade', 'habitos_saudaveis', 'saude_mental', 'vinculos_saudaveis'],
  },
};

export const BLOCOS: Record<string, BlocoProgresso> = {
  // --- EIXO 1: HABILIDADES PARA A VIDA ---
  aprendizagem_continua: {
    id: 'aprendizagem_continua',
    eixoId: 'habilidades_para_vida',
    nome: 'Aprendizagem Contínua e Desenvolvimento Vocacional',
    objetivos: 'Gosto de conhecer muitos assuntos, aprender com diferentes pessoas e buscar informações em vários lugares para descobrir novas ideias e usar tudo isso nas atividades.',
    numeroPagina: '91',
    acoesFixas: [
      {
        id: 'hpv_ac_f1',
        texto: 'Conquistar uma especialidade sobre um tema de seu interesse e que seja um conhecimento novo.',
        tipo: 'fixa',
      },
      {
        id: 'hpv_ac_f2',
        texto: 'Visitar, com a alcateia, um aeródromo, conhecendo seu funcionamento.',
        tipo: 'fixa',
        icone: 'Plane',
      },
      {
        id: 'hpv_ac_f3',
        texto: 'Visitar, com a alcateia, um porto, marina ou iate clube, conhecendo seu funcionamento.',
        tipo: 'fixa',
        icone: 'Ship',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'hpv_ac_v1', texto: 'Escolher um novo idioma e aprender cinco frases úteis.', tipo: 'variavel' },
      { id: 'hpv_ac_v2', texto: 'Contar para a alcateia a história de um livro que tenha lido.', tipo: 'variavel' },
      { id: 'hpv_ac_v3', texto: 'Conhecer uma biblioteca e pedir a recomendação de um livro ao bibliotecário, sobre temas de seu interesse.', tipo: 'variavel' },
      { id: 'hpv_ac_v4', texto: 'Demonstrar para a alcateia um conhecimento ou habilidade que possui.', tipo: 'variavel' },
      { id: 'hpv_ac_v5', texto: 'Ouvir a história "O aguilhão do rei" e contar suas conclusões.', tipo: 'variavel' },
      { id: 'hpv_ac_v6', texto: 'Com a ajuda dos responsáveis, escrever uma carta para um Velho Lobo e enviá-la pelo correio ou por e-mail.', tipo: 'variavel' },
      { id: 'hpv_ac_v7', texto: 'Apresentar à alcateia uma profissão de seu interesse, explicando os requisitos necessários para exercê-la.', tipo: 'variavel' },
      { id: 'hpv_ac_v8', texto: 'Demonstrar para a alcateia uma habilidade que aprendeu com outra pessoa (familiares, amigos ou convidados).', tipo: 'variavel' },
      { id: 'hpv_ac_v9', texto: 'Montar um "diário de curiosidades" com cinco coisas novas aprendidas e contar para a alcateia.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: [
      'Aeronáutica', 'Arquitetura e Urbanismo', 'Astronomia', 'Biblioteconomia', 'Cartografia',
      'Comunicações', 'Confeitaria', 'Construção Civil', 'Criptografia', 'Culinária',
      'Design de Interiores', 'E-Sports', 'Etiqueta', 'Fiscalização de Pátio', 'GPS',
      'Informática', 'Jornalismo', 'Manicure', 'Manutenção Elétrica', 'Marcenaria',
      'Marinharia', 'Matemática', 'Mecânica de Automóveis', 'Planador', 'Prevenção de Incêndio',
      'Produção Gráfica', 'Programação', 'Química', 'Radioamadorismo', 'Radioescuta',
      'Redes de Computadores', 'Segurança no Trânsito', 'Simulação Aérea', 'Sinalização',
      'Vendas', 'Web Design'
    ],
    insigniaElegivel: { nome: 'Insígnia do Aprender', tipo: 'insignia' },
    itensEquivalenciaSubstitutos: ['Insígnia do Aprender'],
  },

  autonomia_lideranca: {
    id: 'autonomia_lideranca',
    eixoId: 'habilidades_para_vida',
    nome: 'Autonomia e Liderança',
    objetivos: 'Participo das atividades com responsabilidade, cumpro minhas tarefas e ajudo sempre que posso. Penso sobre o que vivo, faço escolhas com cuidado e aprendo a usar o dinheiro de maneira correta no meu dia a dia.',
    numeroPagina: '95',
    acoesFixas: [
      {
        id: 'hpv_al_f1',
        texto: 'Organizar os materiais individuais e arrumar sua mochila para um acampamento de alcateia.',
        tipo: 'fixa',
      },
      {
        id: 'hpv_al_f2',
        texto: 'Navegar em uma embarcação e usar corretamente o colete salva-vidas, seguindo as regras de segurança.',
        tipo: 'fixa',
        icone: 'Ship',
      },
    ],
    minAcoesVariaveis: 4,
    acoesVariaveis: [
      { id: 'hpv_al_v1', texto: 'Avaliar as atividades das quais participou, identificando pontos positivos e negativos e sugerindo melhorias.', tipo: 'variavel' },
      { id: 'hpv_al_v2', texto: 'Fazer uma compra e prestar contas do pagamento.', tipo: 'variavel' },
      { id: 'hpv_al_v3', texto: 'Conhecer os meios de transporte, farmácias, correios, hospitais, supermercados, pontos de ônibus/estações de trem/metrô, igrejas e parques próximos à sua casa.', tipo: 'variavel' },
      { id: 'hpv_al_v4', texto: 'Participar de uma atividade sobre o uso do dinheiro de forma responsável.', tipo: 'variavel' },
      { id: 'hpv_al_v5', texto: 'Identificar riscos domésticos (facas, fogo, eletricidade, gás, janelas etc.) e realizar uma ação para prevenir acidentes (cartaz, panfleto, entre outros).', tipo: 'variavel' },
      { id: 'hpv_al_v6', texto: 'Registrar em um quadro ou tabela simples como usou o dinheiro da mesada.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: ['Administração', 'Educação Financeira', 'Empreendedorismo', 'Oratória', 'Reparos Domésticos'],
    itensEquivalenciaSubstitutos: ['Administração', 'Educação Financeira', 'Empreendedorismo', 'Oratória', 'Reparos Domésticos'],
  },

  criatividade_inovacao: {
    id: 'criatividade_inovacao',
    eixoId: 'habilidades_para_vida',
    nome: 'Criatividade e Inovação',
    objetivos: 'Uso minha criatividade para encontrar diferentes soluções para os desafios do dia a dia e gosto de testar novas formas de resolver problemas.',
    numeroPagina: '98',
    acoesFixas: [
      {
        id: 'hpv_ci_f1',
        texto: 'Construir uma engenhoca simples (varal, suporte de panela).',
        tipo: 'fixa',
      },
      {
        id: 'hpv_ci_f2',
        texto: 'Construir três diferentes modelos de avião de papel, testando os princípios da aerodinâmica.',
        tipo: 'fixa',
        icone: 'Plane',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'hpv_ci_v1', texto: 'Em uma atividade de trabalhos manuais, utilizar a técnica de embrulho de presente e encapar um livro para sua melhor conservação.', tipo: 'variavel' },
      { id: 'hpv_ci_v2', texto: 'Costurar um distintivo em seu uniforme ou vestuário escoteiro.', tipo: 'variavel' },
      { id: 'hpv_ci_v3', texto: 'Criar e apresentar com sua matilha uma esquete em uma Flor Vermelha, utilizando diversos materiais para criar uma caracterização.', tipo: 'variavel' },
      { id: 'hpv_ci_v4', texto: 'Divulgar sua UEL na escola por meio de cartazes, depoimentos, vídeos e folders.', tipo: 'variavel' },
      { id: 'hpv_ci_v5', texto: 'Apresentar um trabalho artístico para sua alcateia, como: pintura, modelagem, colagem etc.', tipo: 'variavel' },
      { id: 'hpv_ci_v6', texto: 'Planejar, organizar e executar um pequeno projeto científico, artístico ou utilitário.', tipo: 'variavel' },
      { id: 'hpv_ci_v7', texto: 'Ensinar um jogo para outros lobinhos.', tipo: 'variavel' },
      { id: 'hpv_ci_v8', texto: 'Criar um código simples (cores, símbolos ou sons) para enviar uma mensagem para outro lobinho decifrar.', tipo: 'variavel' },
      { id: 'hpv_ci_v9', texto: 'Montar uma biruta simples e registrar a direção do vento em três dias diferentes.', tipo: 'variavel', icone: 'Plane' },
      { id: 'hpv_ci_v10', texto: 'Fazer e empinar uma pipa seguindo as regras de segurança.', tipo: 'variavel' },
      { id: 'hpv_ci_v11', texto: 'Fazer um trabalho artesanal marinheiro com cabos, usando nós característicos da marinharia.', tipo: 'variavel', icone: 'Ship' },
    ],
    especialidadesElegiveis: [
      'Arte Digital', 'Artes Visuais', 'Artesanato', 'Comédia', 'Costura e Estilismo',
      'Encadernação', 'Fotografia', 'Grafite', 'HQ', 'Maquete', 'Pintura', 'Plastimodelismo',
      'Propaganda e Marketing', 'Robótica', 'Videomaker'
    ],
    itensEquivalenciaSubstitutos: [
      'Arte Digital', 'Artes Visuais', 'Artesanato', 'Comédia', 'Costura e Estilismo',
      'Encadernação', 'Fotografia', 'Grafite', 'HQ', 'Maquete', 'Pintura', 'Plastimodelismo',
      'Propaganda e Marketing', 'Robótica', 'Videomaker'
    ],
  },

  inteligencia_emocional: {
    id: 'inteligencia_emocional',
    eixoId: 'habilidades_para_vida',
    nome: 'Inteligência Emocional',
    objetivos: 'Reconheço minhas emoções e aprendo a lidar com diferentes situações, sempre tentando tirar algo bom de cada experiência.',
    numeroPagina: '102',
    acoesFixas: [],
    minAcoesVariaveis: 3,
    acoesVariaveis: [
      { id: 'hpv_ie_v1', texto: 'Conversar com a família, responsáveis ou Velhos Lobos sobre pontos que gosta e não gosta em si mesmo e como melhorá-los.', tipo: 'variavel' },
      { id: 'hpv_ie_v2', texto: 'Contar a um Velho Lobo sobre um momento difícil recente e descrever o que ajudou a melhorar a situação.', tipo: 'variavel' },
      { id: 'hpv_ie_v3', texto: 'Cantar canções com a alcateia e participar de uma dança da Jângal.', tipo: 'variavel' },
      { id: 'hpv_ie_v4', texto: 'Identificar situações perigosas, sabendo como agir e a quem recorrer.', tipo: 'variavel' },
      { id: 'hpv_ie_v5', texto: 'Escolher um pequeno desafio que dá insegurança (ex.: falar em público) e tentar superá-lo; depois contar a um Velho Lobo o que mudou.', tipo: 'variavel' },
      { id: 'hpv_ie_v6', texto: 'Aprender e ensinar para a alcateia uma atividade de relaxamento.', tipo: 'variavel' },
    ],
    itensEquivalenciaSubstitutos: [],
  },

  // --- EIXO 2: MEIO AMBIENTE ---
  consumo_responsavel: {
    id: 'consumo_responsavel',
    eixoId: 'meio_ambiente',
    nome: 'Consumo Responsável',
    objetivos: 'Procuro usar apenas o que preciso, sem desperdiçar, e consumo com cuidado para ajudar a preservar a natureza e seus recursos.',
    numeroPagina: '105',
    acoesFixas: [
      {
        id: 'ma_cr_f1',
        texto: 'Participar de um piquenique, excursão ou acampamento com a alcateia, sem a utilização de plásticos descartáveis.',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'ma_cr_v1', texto: 'Separar e classificar materiais para coleta seletiva do lixo em casa.', tipo: 'variavel' },
      { id: 'ma_cr_v2', texto: 'Observar os rótulos e as embalagens dos produtos usados no dia a dia, entender sua origem e destino, e conversar com os Velhos Lobos sobre o tema.', tipo: 'variavel' },
      { id: 'ma_cr_v3', texto: 'Consertar roupas ou brinquedos com a ajuda de adultos.', tipo: 'variavel' },
      { id: 'ma_cr_v4', texto: 'Adotar diariamente práticas sustentáveis, como apagar luzes, separar o lixo e reduzir o uso de plástico, motivando o seu entorno a fazer o mesmo.', tipo: 'variavel' },
      { id: 'ma_cr_v5', texto: 'Escolher frutas e vegetais da estação e produzidos localmente e utilizá-los em um lanche coletivo da alcateia.', tipo: 'variavel' },
      { id: 'ma_cr_v6', texto: 'Nas refeições, colocar apenas a quantidade de comida que vai consumir e aproveitar as sobras quando possível.', tipo: 'variavel' },
      { id: 'ma_cr_v7', texto: 'Selecionar brinquedos e roupas em bom estado e doar para uma campanha, ação comunitária ou instituição de caridade.', tipo: 'variavel' },
      { id: 'ma_cr_v8', texto: 'Reutilizar cadernos com folhas sobrando e outros materiais escolares, como mochilas ou estojos em bom estado.', tipo: 'variavel' },
      { id: 'ma_cr_v9', texto: 'Cuidar dos materiais da sua alcateia.', tipo: 'variavel' },
      { id: 'ma_cr_v10', texto: 'Evitar desperdício de água, fechando a torneira ao escovar os dentes ou lavar a louça e reduzindo o tempo de banho, sem ficar com a água ligada sem necessidade.', tipo: 'variavel' },
      { id: 'ma_cr_v11', texto: 'Fazer um modelo de aeronave à sua escolha (avião, helicóptero, foguete, drone, balão etc.), reutilizando materiais e embalagens que seriam descartados.', tipo: 'variavel', icone: 'Plane' },
    ],
    especialidadesElegiveis: ['Agricultura', 'Aquicultura', 'Energia', 'Horticultura'],
    insigniaElegivel: { nome: 'Reduzir, Reciclar, Reutilizar', tipo: 'insignia' },
    itensEquivalenciaSubstitutos: ['Horticultura', 'Reduzir, Reciclar e Reutilizar', 'Reduzir, Reciclar, Reutilizar'],
  },

  mudancas_climaticas: {
    id: 'mudancas_climaticas',
    eixoId: 'meio_ambiente',
    nome: 'Mudanças Climáticas',
    objetivos: 'Cuido do planeta com atitudes que ajudam a diminuir os efeitos das mudanças climáticas no meu dia a dia.',
    numeroPagina: '109',
    acoesFixas: [],
    minAcoesVariaveis: 4,
    acoesVariaveis: [
      { id: 'ma_mc_v1', texto: 'Reconhecer na natureza os sinais de mudança do tempo.', tipo: 'variavel' },
      { id: 'ma_mc_v2', texto: 'Cultivar uma horta sozinho ou com a alcateia, promovendo o cuidado com a natureza.', tipo: 'variavel' },
      { id: 'ma_mc_v3', texto: 'Realizar uma experiência de condensação do vapor da água, relacionando-a com as nuvens e as chuvas.', tipo: 'variavel' },
      { id: 'ma_mc_v4', texto: 'Participar de uma caçada urbana para identificar práticas prejudiciais e sustentáveis para a natureza, e sugerir soluções.', tipo: 'variavel' },
      { id: 'ma_mc_v5', texto: 'Participar de um plantio de árvores em áreas urbanas e discutir com os Velhos Lobos sobre a importância da arborização.', tipo: 'variavel' },
      { id: 'ma_mc_v6', texto: 'Conversar com os Velhos Lobos sobre como as ações cotidianas afetam as mudanças climáticas.', tipo: 'variavel' },
      { id: 'ma_mc_v7', texto: 'Visitar um local que use energia renovável para entender seu impacto.', tipo: 'variavel' },
      { id: 'ma_mc_v8', texto: 'Ser bem avaliado pelos pais e responsáveis sobre o consumo consciente de água e energia elétrica em casa.', tipo: 'variavel' },
      { id: 'ma_mc_v9', texto: 'Em uma atividade ao ar livre, observar as nuvens no céu, reconhecendo diferentes aparências e altitudes.', tipo: 'variavel', icone: 'Plane' },
    ],
    especialidadesElegiveis: ['Agricultura', 'Energia', 'Jardinagem e Paisagismo', 'Meteorologia'],
    insigniaElegivel: { nome: 'Escoteiros pela Energia Solar', tipo: 'insignia' },
    itensEquivalenciaSubstitutos: ['Meteorologia', 'Escoteiros pela energia Solar', 'Escoteiros pela Energia Solar'],
  },

  preservacao_biodiversidade: {
    id: 'preservacao_biodiversidade',
    eixoId: 'meio_ambiente',
    nome: 'Preservação da Biodiversidade',
    objetivos: 'Observo e respeito todos os seres vivos, entendendo que cada um tem um papel importante na natureza.',
    numeroPagina: '112',
    acoesFixas: [
      {
        id: 'ma_pb_f1',
        texto: 'Explorar a fauna e a flora local em uma atividade com a alcateia, compreendendo a importância da preservação.',
        tipo: 'fixa',
      },
      {
        id: 'ma_pb_f2',
        texto: 'Identificar algumas aves da sua região e seus hábitos.',
        tipo: 'fixa',
        icone: 'Plane',
      },
      {
        id: 'ma_pb_f3',
        texto: 'Conhecer as características do bioma aquático local.',
        tipo: 'fixa',
        icone: 'Ship',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'ma_pb_v1', texto: 'Cuidar de uma planta ou de um animal de estimação em casa, demonstrando estes cuidados para a alcateia.', tipo: 'variavel' },
      { id: 'ma_pb_v2', texto: 'Em uma atividade ao ar livre com a alcateia, identificar as características da região onde mora, como relevo, clima, hidrografia, bioma, fauna e flora.', tipo: 'variavel' },
      { id: 'ma_pb_v3', texto: 'Criar um "diário da biodiversidade", registrando plantas, animais e insetos encontrados na vizinhança.', tipo: 'variavel' },
      { id: 'ma_pb_v4', texto: 'Participar, com a alcateia, da limpeza de praias, rios ou parques.', tipo: 'variavel' },
      { id: 'ma_pb_v5', texto: 'Visitar um zoológico, jardim botânico, abrigo de animais, horto florestal, viveiro de plantas ou propriedade rural de produção agrícola.', tipo: 'variavel' },
      { id: 'ma_pb_v6', texto: 'Plantar flores que atraem abelhas e borboletas, discutindo com os Velhos Lobos sobre o papel desses insetos na reprodução das plantas.', tipo: 'variavel' },
      { id: 'ma_pb_v7', texto: 'Ler ou ouvir histórias sobre animais em ameaça de extinção, florestas e a importância dos ecossistemas e explicar a um Velho Lobo.', tipo: 'variavel' },
      { id: 'ma_pb_v8', texto: 'Montar comedouros simples para atrair aves para o quintal/varanda ou para a sua unidade escoteira local (UEL).', tipo: 'variavel' },
      { id: 'ma_pb_v9', texto: 'Criar ecossistemas em miniatura, como terrários ou aquários, e observar a convivência entre os seres.', tipo: 'variavel' },
      { id: 'ma_pb_v10', texto: 'Pesquisar um animal nativo ameaçado da região, fazer um cartaz para a alcateia e sugerir como ajudar sua preservação.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: [
      'Animais Venenosos e Peçonhentos', 'Aquarismo', 'Biologia', 'Cuidados com Animais de Estimação',
      'Entomologia', 'Geologia', 'Meliponicultura', 'Microbiologia', 'Botânica', 'Oceanologia', 'Zoologia'
    ],
    insigniaElegivel: { nome: 'Campeões da Natureza', tipo: 'insignia' },
    itensEquivalenciaSubstitutos: ['Botânica', 'Oceanologia', 'Zoologia', 'Campeões da Natureza'],
  },

  vida_ao_ar_livre: {
    id: 'vida_ao_ar_livre',
    eixoId: 'meio_ambiente',
    nome: 'Vida ao Ar Livre',
    objetivos: 'Aproveito as atividades ao ar livre com cuidado e responsabilidade, sempre protegendo a natureza e deixando cada lugar melhor do que encontrei.',
    numeroPagina: '116',
    acoesFixas: [
      {
        id: 'ma_vl_f1',
        texto: 'Aplicar os seguintes nós: direito, escota alceado, aselha, de correr e volta do fiel, sabendo suas funções, durante um acampamento com a alcateia.',
        tipo: 'fixa',
      },
      {
        id: 'ma_vl_f2',
        texto: 'Montar, pernoitar, desmontar e acondicionar corretamente a barraca durante um acampamento.',
        tipo: 'fixa',
      },
      {
        id: 'ma_vl_f3',
        texto: 'Acender uma pequena fogueira para fazer uma bebida quente ou lanche, demonstrando as técnicas de segurança no uso de fósforos e acendedores em um acampamento com a alcateia.',
        tipo: 'fixa',
      },
      {
        id: 'ma_vl_f4',
        texto: 'Conhecer a Rosa dos Ventos e a constelação do Cruzeiro do Sul, usando-os para sua orientação.',
        tipo: 'fixa',
      },
      {
        id: 'ma_vl_f5',
        texto: 'Participar de pelo menos dois acampamentos ou acantonamentos com a alcateia.',
        tipo: 'fixa',
      },
      {
        id: 'ma_vl_f6',
        texto: 'Cozinhar um prato de comida mateira com a alcateia.',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 4,
    acoesVariaveis: [
      { id: 'ma_vl_v1', texto: 'Percorrer uma pista de obstáculos em uma atividade da alcateia.', tipo: 'variavel' },
      { id: 'ma_vl_v2', texto: 'Participar de caçadas ao ar livre com a alcateia, seguindo as regras de etiqueta e de segurança para trilhas.', tipo: 'variavel' },
      { id: 'ma_vl_v3', texto: 'Participar de jogos ao ar livre com a alcateia.', tipo: 'variavel' },
      { id: 'ma_vl_v4', texto: 'Em uma caminhada com a alcateia, observar a natureza, identificar diferentes sons e agradecer por sua existência.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: [
      'Corrida de Orientação', 'Culinária Mateira', 'Escalada', 'Espeleoturismo', 'Ferramentas de Corte',
      'Mountain Bike', 'Pesca', 'Rastreamento', 'Acampamento', 'Excursões', 'Montanhismo', 'Pioneiria', 'Sobrevivência'
    ],
    itensEquivalenciaSubstitutos: ['Acampamento', 'Excursões', 'Montanhismo', 'Pioneiria', 'Sobrevivência'],
  },

  // --- EIXO 3: PAZ E DESENVOLVIMENTO ---
  comunidade: {
    id: 'comunidade',
    eixoId: 'paz_desenvolvimento',
    nome: 'Comunidade',
    objetivos: 'Procuro fazer boas ações todos os dias, em casa, na escola e na comunidade, ajudando a tornar o mundo um lugar melhor.',
    numeroPagina: '120',
    acoesFixas: [
      {
        id: 'pd_com_f1',
        texto: 'Identificar, com sua alcateia, uma necessidade da unidade escoteira local e participar de uma ação coletiva de melhoria.',
        tipo: 'fixa',
      },
      {
        id: 'pd_com_f2',
        texto: 'Conhecer os hospitais próximos à sua casa e os contatos de emergência (Bombeiros, SAMU, Polícia).',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 3,
    acoesVariaveis: [
      { id: 'pd_com_v1', texto: 'Participar ativamente com sua alcateia ou grupo escoteiro de uma campanha de ajuda ao próximo.', tipo: 'variavel' },
      { id: 'pd_com_v2', texto: 'Visitar um lar de idosos, creche ou entidade assistencial, prestando apoio conforme necessidade.', tipo: 'variavel' },
      { id: 'pd_com_v3', texto: 'Identificar uma forma de praticar uma Boa Ação e realizá-la.', tipo: 'variavel' },
      { id: 'pd_com_v4', texto: 'Conhecer ações solidárias realizadas por instituições de sua comunidade.', tipo: 'variavel' },
      { id: 'pd_com_v5', texto: 'Preparar e entregar cartinhas, desenhos ou mensagens de carinho para pessoas em hospitais ou instituições.', tipo: 'variavel' },
      { id: 'pd_com_v6', texto: 'Participar de uma ação de apoio a animais, como arrecadação de ração para abrigos.', tipo: 'variavel' },
      { id: 'pd_com_v7', texto: 'Com a ajuda de sua família, separar brinquedos ou roupas em bom estado para doação e relatar para onde foram.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: ['Inclusão', 'Libras', 'Defesa Civil'],
    insigniaElegivel: { nome: 'Mensageiros da Paz / Insígnia da Boa Ação', tipo: 'insignia' },
    itensEquivalenciaSubstitutos: ['Defesa Civil', 'Mensageiros da Paz', 'Insígnia da Boa Ação', 'Boa Ação'],
  },

  democracia: {
    id: 'democracia',
    eixoId: 'paz_desenvolvimento',
    nome: 'Democracia',
    objetivos: 'Participo das decisões em grupo com respeito, ouvindo os outros e ajudando para que todos possam falar e escolher juntos.',
    numeroPagina: '123',
    acoesFixas: [
      {
        id: 'pd_dem_f1',
        texto: 'Participar ativamente de uma Roca de Conselho, expressando opiniões de forma respeitosa.',
        tipo: 'fixa',
      },
      {
        id: 'pd_dem_f2',
        texto: 'Conhecer a história "Caçadas de Kaa" e discutir com os companheiros a conduta dos personagens.',
        tipo: 'fixa',
      },
      {
        id: 'pd_dem_f3',
        texto: 'Participar da eleição de primo e segundo da matilha e combinar suas responsabilidades.',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 2,
    acoesVariaveis: [
      { id: 'pd_dem_v1', texto: 'Visitar a câmara dos vereadores ou prefeitura, discutindo com os Velhos Lobos o que aprendeu.', tipo: 'variavel' },
      { id: 'pd_dem_v2', texto: 'Participar de um fórum de grupo escoteiro.', tipo: 'variavel' },
      { id: 'pd_dem_v3', texto: 'Participar de um debate com a alcateia, sobre um tema de interesse dos lobinhos.', tipo: 'variavel' },
      { id: 'pd_dem_v4', texto: 'Participar de um jogo democrático com a alcateia.', tipo: 'variavel' },
      { id: 'pd_dem_v5', texto: 'Participar da criação de um "acordo de convivência" da alcateia (ou conhecê-lo) e assiná-lo.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: ['Geografia', 'Paz e Justiça', 'Prevenção de Fake News'],
    itensEquivalenciaSubstitutos: [],
  },

  heranca_cultural: {
    id: 'heranca_cultural',
    eixoId: 'paz_desenvolvimento',
    nome: 'Herança Cultural',
    objetivos: 'Gosto de conhecer e valorizar a cultura da minha comunidade e do meu país, explorando histórias, tradições e costumes em diferentes atividades.',
    numeroPagina: '125',
    acoesFixas: [
      {
        id: 'pd_hc_f1',
        texto: 'Realizar o hasteamento ou arriamento da Bandeira Nacional em cerimônia de abertura ou de encerramento de atividade.',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'pd_hc_v1', texto: 'Criar um álbum com fotos (ou desenhos), histórias e tradições familiares ou de onde vive.', tipo: 'variavel' },
      { id: 'pd_hc_v2', texto: 'Aprender e cantar o Hino Nacional Brasileiro com a alcateia e conhecer os elementos e o simbolismo da Bandeira Nacional, demonstrando respeito por estes símbolos.', tipo: 'variavel' },
      { id: 'pd_hc_v3', texto: 'Contar ou encenar, em uma Flor Vermelha, a história de uma pessoa que teve destaque na história do Brasil ou da sua cidade.', tipo: 'variavel' },
      { id: 'pd_hc_v4', texto: 'Participar de atividades sobre a cultura popular brasileira.', tipo: 'variavel' },
      { id: 'pd_hc_v5', texto: 'Visitar um museu histórico com a alcateia e contar o que mais chamou a atenção.', tipo: 'variavel' },
      { id: 'pd_hc_v6', texto: 'Preparar e degustar, com a sua alcateia, uma receita típica de sua cidade ou região.', tipo: 'variavel' },
      { id: 'pd_hc_v7', texto: 'Reproduzir jogos e brincadeiras típicas de diferentes épocas ou culturas, como amarelinha ou pião.', tipo: 'variavel' },
      { id: 'pd_hc_v8', texto: 'Conversar com avós ou membros mais velhos da comunidade sobre histórias do passado.', tipo: 'variavel' },
      { id: 'pd_hc_v9', texto: 'Participar de feiras, festas ou eventos que celebrem tradições locais.', tipo: 'variavel' },
      { id: 'pd_hc_v10', texto: 'Aprender alguma técnica de artesanato local e produzir um presente.', tipo: 'variavel' },
      { id: 'pd_hc_v11', texto: 'Apresentar uma canção, dança ou brincadeira folclórica do Brasil em uma Flor Vermelha.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: [
      'Anime', 'Arqueologia', 'Arte da Marinharia', 'Artes Cênicas', 'Capoeira', 'Civilizações da Antiguidade',
      'Cosplay', 'Culinária Típica', 'Danças Folclóricas', 'História Aeroespacial', 'História da Aviação',
      'História Brasileira', 'História da Arte', 'História do Escotismo', 'História Local', 'História Marítima',
      'Literatura', 'Mitologias', 'Museologia', 'Origami', 'Paleontologia', 'Poesia', 'Brasilidades', 'Genealogia',
      'Informações Turísticas', 'Tradições dos Povos Originários'
    ],
    itensEquivalenciaSubstitutos: ['Brasilidades', 'Genealogia', 'Informações Turísticas', 'Tradições dos Povos Originários'],
  },

  promocao_paz: {
    id: 'promocao_paz',
    eixoId: 'paz_desenvolvimento',
    nome: 'Promoção da Paz',
    objetivos: 'Participo de atividades que incentivam a paz e o respeito entre as pessoas, aprendendo a conviver bem com diferentes crenças e jeitos de pensar.',
    numeroPagina: '128',
    acoesFixas: [
      {
        id: 'pd_paz_f1',
        texto: 'Ouvir as histórias "Flor Vermelha" e "Os Irmãos de Mowgli", do Livro da Jângal.',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'pd_paz_v1', texto: 'Participar de jogos e atividades relacionados ao diálogo e à cultura de paz.', tipo: 'variavel' },
      { id: 'pd_paz_v2', texto: 'Visitar um templo de uma religião diferente da sua e, após a visita, expressar suas impressões por meio de um desenho ou depoimento.', tipo: 'variavel' },
      { id: 'pd_paz_v3', texto: 'Organizar e apresentar um jogo tradicional de outro país, promovendo troca cultural e cooperação.', tipo: 'variavel' },
      { id: 'pd_paz_v4', texto: 'Visitar outra UEL e refletir sobre o que é a Fraternidade Escoteira.', tipo: 'variavel' },
      { id: 'pd_paz_v5', texto: 'Participar de uma "feira cultural" com comidas, músicas, danças e vestimentas típicas de diferentes países, envolvendo a matilha e as famílias ou responsáveis.', tipo: 'variavel' },
      { id: 'pd_paz_v6', texto: 'Criar com sua alcateia um mural sobre as religiões do mundo, expressando artisticamente as principais características (símbolos, datas comemorativas etc).', tipo: 'variavel' },
      { id: 'pd_paz_v7', texto: 'Conhecer uma festa ou celebração de uma religião diferente da sua e apresentar para sua alcateia.', tipo: 'variavel' },
      { id: 'pd_paz_v8', texto: 'Apresentar com a alcateia, em uma Flor Vermelha, um esquete sobre a cultura de outro país.', tipo: 'variavel' },
      { id: 'pd_paz_v9', texto: 'Registrar no calendário as celebrações religiosas e as festividades das crenças ou religiões dos membros da alcateia.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: ['Geografia', 'História Mundial', 'Inclusão', 'Libras', 'Línguas', 'Paz e Justiça'],
    insigniaElegivel: { nome: 'Insígnia da Lusofonia / Cone Sul / Diálogos pela Paz', tipo: 'insignia' },
    itensEquivalenciaSubstitutos: ['Insígnia da Lusofonia', 'Insígnia do Cone Sul', 'Lusofonia', 'Cone Sul'],
  },

  valores: {
    id: 'valores',
    eixoId: 'paz_desenvolvimento',
    nome: 'Valores',
    objetivos: 'Procuro agir sempre de acordo com os valores da minha Promessa de Lobinho, sendo amigo, leal e prestativo com todos ao meu redor.',
    numeroPagina: '131',
    acoesFixas: [
      {
        id: 'pd_val_f1',
        texto: 'Ouvir a história "Tigre Tigre" e comparar a conduta de Mowgli com a sua Promessa de Lobinho.',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'pd_val_v1', texto: 'Contar a um Velho Lobo sobre três boas ações que praticou.', tipo: 'variavel' },
      { id: 'pd_val_v2', texto: 'Explicar o significado da Lei e da Promessa do Lobinho a um novo lobinho ou lobinha na alcateia.', tipo: 'variavel' },
      { id: 'pd_val_v3', texto: 'Ensinar aos novos membros da alcateia o aperto de mão e a Saudação do Lobinho.', tipo: 'variavel' },
      { id: 'pd_val_v4', texto: 'Participar com a alcateia de jogos distintos, respeitando as suas regras e agindo com cordialidade.', tipo: 'variavel' },
      { id: 'pd_val_v5', texto: 'Escrever ou desenhar uma história sobre uma situação em que agiu conforme os ensinamentos da Lei e da Promessa do Lobinho.', tipo: 'variavel' },
      { id: 'pd_val_v6', texto: 'Saber quem é Baloo e o motivo dele ensinar a viver de acordo com a Lei da Jângal.', tipo: 'variavel' },
      { id: 'pd_val_v7', texto: 'Discutir com um Velho Lobo as principais regras dos locais onde convive, compreendendo a importância do respeito.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: ['Fogo de Conselho', 'História do Escotismo', 'Escotismo Mundial'],
    itensEquivalenciaSubstitutos: ['Escotismo Mundial'],
  },

  // --- EIXO 4: SAÚDE E BEM-ESTAR ---
  cuidado_corpo: {
    id: 'cuidado_corpo',
    eixoId: 'saude_bem_estar',
    nome: 'Cuidado com o Corpo',
    objetivos: 'Conheço meu corpo, respeito as diferenças entre as pessoas e pratico atividades que me ajudam a ficar mais ágil, forte e flexível. Também aprendo técnicas simples de primeiros socorros para ajudar quando alguém precisa.',
    numeroPagina: '135',
    acoesFixas: [
      {
        id: 'sbe_cc_f1',
        texto: 'Saber realizar os primeiros socorros em cortes, queimaduras e outros pequenos ferimentos.',
        tipo: 'fixa',
      },
      {
        id: 'sbe_cc_f2',
        texto: 'Saber utilizar ataduras e tipóias.',
        tipo: 'fixa',
      },
      {
        id: 'sbe_cc_f3',
        texto: 'Saber usar um termômetro.',
        tipo: 'fixa',
      },
      {
        id: 'sbe_cc_f4',
        texto: 'Cuidar de sua segurança e dos demais nas atividades da alcateia, seguindo as orientações dos Velhos Lobos.',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 4,
    acoesVariaveis: [
      { id: 'sbe_cc_v1', texto: 'Em atividades da alcateia, mostrar que conhece os limites do próprio corpo e dos demais, respeitando a privacidade de cada um.', tipo: 'variavel' },
      { id: 'sbe_cc_v2', texto: 'Participar de atividades voltadas à prevenção das doenças mais comuns na infância (viroses, febre, gripe, dengue, catapora, caxumba, sarampo etc.), identificando seus sintomas e aprendendo formas de prevenção.', tipo: 'variavel' },
      { id: 'sbe_cc_v3', texto: 'Proteger-se do calor e do frio nas atividades da alcateia, utilizando boné, protetor solar, blusas para o frio, beber água e respeitar os limites do seu corpo.', tipo: 'variavel' },
      { id: 'sbe_cc_v4', texto: 'Realizar atividades físicas desafiadoras como passar por uma falsa baiana, subir em uma árvore, dar cambalhota ou fazer estrela.', tipo: 'variavel' },
      { id: 'sbe_cc_v5', texto: 'Durante o Jogo do Kim, acertar a maioria dos objetos usando visão, audição, tato, olfato ou paladar.', tipo: 'variavel' },
      { id: 'sbe_cc_v6', texto: 'Conhecer e saber utilizar os recursos da caixa de primeiros socorros da alcateia.', tipo: 'variavel' },
      { id: 'sbe_cc_v7', texto: 'Fazer um checklist de segurança para a próxima atividade ao ar livre (hidratação, protetor, boné, calçado).', tipo: 'variavel' },
      { id: 'sbe_cc_v8', texto: 'Simular como pedir ajuda: quem chamar, o que dizer, onde estamos e como manter a calma.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: [
      'Babá', 'Cuidados com Idosos', 'Maquiagem', 'Salvamento', 'Segurança', 'Segurança Náutica',
      'Vigilância Epidemiológica', 'Anatomia Humana', 'Prevenção em Saúde', 'Primeiros Socorros'
    ],
    itensEquivalenciaSubstitutos: ['Anatomia Humana', 'Prevenção em Saúde', 'Primeiros Socorros'],
  },

  espiritualidade: {
    id: 'espiritualidade',
    eixoId: 'saude_bem_estar',
    nome: 'Espiritualidade',
    objetivos: 'Descubro e respeito as diferentes crenças espirituais da minha comunidade, demonstrando a minha fé com respeito e bondade em casa e entre meus amigos.',
    numeroPagina: '138',
    acoesFixas: [],
    minAcoesVariaveis: 4,
    acoesVariaveis: [
      { id: 'sbe_esp_v1', texto: 'Realizar orações de agradecimento ou momento de reflexão nas atividades da alcateia.', tipo: 'variavel' },
      { id: 'sbe_esp_v2', texto: 'Representar artisticamente um símbolo de sua religião e explicá-lo à alcateia.', tipo: 'variavel' },
      { id: 'sbe_esp_v3', texto: 'Participar das celebrações e compromissos com sua crença ou religião regularmente.', tipo: 'variavel' },
      { id: 'sbe_esp_v4', texto: 'Durante um momento de reflexão, fazer a leitura de um texto de sua crença ou religião.', tipo: 'variavel' },
      { id: 'sbe_esp_v5', texto: 'Participar de uma atividade que expressa gratidão sobre coisas da vida e da natureza.', tipo: 'variavel' },
      { id: 'sbe_esp_v6', texto: 'Criar uma mandala com elementos da natureza, representando a união e harmonia, e explicar a importância de cada elemento.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: ['Yoga'],
    insigniaElegivel: { nome: 'Diálogo Inter-religioso', tipo: 'insignia' },
    itensEquivalenciaSubstitutos: ['Yoga'],
  },

  habitos_saudaveis: {
    id: 'habitos_saudaveis',
    eixoId: 'saude_bem_estar',
    nome: 'Hábitos Saudáveis',
    objetivos: 'Cuido de mim praticando atividades físicas, tendo uma alimentação saudável e mantendo minha higiene e a do lugar onde estou sempre em dia.',
    numeroPagina: '140',
    acoesFixas: [
      {
        id: 'sbe_hs_f1',
        texto: 'Auxiliar na preparação de uma refeição saudável em um acampamento ou acantonamento da alcateia e experimentá-la.',
        tipo: 'fixa',
      },
      {
        id: 'sbe_hs_f2',
        texto: 'Preparar um lanche saudável para uma caçada, contendo pelo menos três tipos de legumes e dois tipos de frutas.',
        tipo: 'fixa',
      },
      {
        id: 'sbe_hs_f3',
        texto: 'Participar de pelo menos uma caminhada ao ar livre com a alcateia (entre 2 e 3 km) registrando três observações sobre o local durante o percurso.',
        tipo: 'fixa',
      },
      {
        id: 'sbe_hs_f4',
        texto: 'Saber remar em bote ou canoa, demonstrando embarque e desembarque.',
        tipo: 'fixa',
        icone: 'Ship',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'sbe_hs_v1', texto: 'Utilizar o vestuário ou uniforme de lobinho adequadamente, demonstrando aplicação correta dos distintivos.', tipo: 'variavel' },
      { id: 'sbe_hs_v2', texto: 'Participar de atividades que demonstrem a importância de uma boa alimentação para a saúde, consumindo alimentos variados e cuidando da higiene.', tipo: 'variavel' },
      { id: 'sbe_hs_v3', texto: 'Escolher um esporte, aprender sobre ele e praticá-lo. Contar para a alcateia sobre o esporte que você pratica, suas características e regras.', tipo: 'variavel' },
      { id: 'sbe_hs_v4', texto: 'Cuidar da limpeza do corpo, manter uma boa rotina de sono, alimentação e brincadeiras e dedicar um tempo adequado aos estudos.', tipo: 'variavel' },
      { id: 'sbe_hs_v5', texto: 'Manter seu quarto e pertences em ordem.', tipo: 'variavel' },
      { id: 'sbe_hs_v6', texto: 'Fazer refeições saudáveis nos horários estabelecidos por sua família.', tipo: 'variavel' },
      { id: 'sbe_hs_v7', texto: 'Conhecer Bagheera e entender como ela ensina a viver de forma saudável.', tipo: 'variavel' },
      { id: 'sbe_hs_v8', texto: 'Preparar um espetinho com pelo menos quatro legumes diferentes e assá-lo em uma fogueira para seu consumo.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: [
      'Artes Marciais', 'Canoagem', 'Ciclismo', 'Corrida de Rua', 'Culinária Vegetariana', 'Cuidados Bucais',
      'Dança', 'Desportos Inclusivos', 'Esportes de Quadra', 'Futebol', 'Ginásticas', 'Hipismo', 'Mergulho',
      'Natação', 'Patinação', 'Plantas Medicinais', 'Remo', 'Skateboard', 'Slackline', 'Técnicas Verticais',
      'Tênis', 'Tênis de Mesa', 'Tiro com Arco', 'Triatlo', 'Vela', 'Yoga', 'Nutrição'
    ],
    itensEquivalenciaSubstitutos: ['Nutrição'],
  },

  saude_mental: {
    id: 'saude_mental',
    eixoId: 'saude_bem_estar',
    nome: 'Saúde Mental',
    objetivos: 'Adoto hábitos que me ajudam a ficar bem, tirando momentos para relaxar, me divertir e cuidar do meu bem-estar e do bem-estar das pessoas ao meu redor.',
    numeroPagina: '144',
    acoesFixas: [],
    minAcoesVariaveis: 4,
    acoesVariaveis: [
      { id: 'sbe_sm_v1', texto: 'Representar de maneira artística, com a sua alcateia, quais emoções está sentindo e que coisas te deixam feliz.', tipo: 'variavel' },
      { id: 'sbe_sm_v2', texto: 'Ajudar um amigo com alguma dificuldade e relatar a experiência a um Velho Lobo.', tipo: 'variavel' },
      { id: 'sbe_sm_v3', texto: 'Elogiar os lobinhos da alcateia e agradecer pela ajuda recebida.', tipo: 'variavel' },
      { id: 'sbe_sm_v4', texto: 'Saber a quem pedir ajuda quando sentir que algo está incomodando.', tipo: 'variavel' },
      { id: 'sbe_sm_v5', texto: 'Propor momentos divertidos e de relaxamento com a sua família, como ir ao parque, praticar esportes, ler um livro, montar um quebra-cabeça etc. e relatar para os Velhos Lobos como foi essa experiência.', tipo: 'variavel' },
      { id: 'sbe_sm_v6', texto: 'Identificar suas atividades favoritas e separar um tempo para praticá-las.', tipo: 'variavel' },
      { id: 'sbe_sm_v7', texto: 'Praticar uma atividade que te faça sentir feliz e relaxado, encaixando na sua rotina e vendo quanto tempo gasta em suas atividades diárias.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: [
      'Aeromodelismo', 'Canto', 'Coleções', 'Cubo Mágico', 'Dança', 'Expressão Musical', 'Ioiô',
      'Jogos de Cartas Colecionáveis', 'Jogos de Tabuleiro', 'Mágica e Ilusionismo', 'Maquiagem', 'Pipas',
      'Quebra-Cabeças', 'RPG', 'Xadrez', 'Prevenção aos Vícios'
    ],
    itensEquivalenciaSubstitutos: [],
  },

  vinculos_saudaveis: {
    id: 'vinculos_saudaveis',
    eixoId: 'saude_bem_estar',
    nome: 'Vínculos Saudáveis',
    objetivos: 'Faço novas amizades, fortaleço meus laços com os amigos e procuro me relacionar de um jeito saudável e positivo com todos.',
    numeroPagina: '147',
    acoesFixas: [
      {
        id: 'sbe_vs_f1',
        texto: 'Participar com entusiasmo das atividades da alcateia, brincando, conversando e respeitando os lobinhos e os Velhos Lobos.',
        tipo: 'fixa',
      },
      {
        id: 'sbe_vs_f2',
        texto: 'Cumprimentar membros do grupo com a Saudação do Lobinho e o aperto de mão.',
        tipo: 'fixa',
      },
    ],
    minAcoesVariaveis: 5,
    acoesVariaveis: [
      { id: 'sbe_vs_v1', texto: 'Conhecer a história "Como apareceu o medo".', tipo: 'variavel' },
      { id: 'sbe_vs_v2', texto: 'Com sua alcateia, ir ao cinema ou teatro, se divertir com outros lobinhos e os Velhos Lobos.', tipo: 'variavel' },
      { id: 'sbe_vs_v3', texto: 'Participar de uma atividade sobre bullying e formas para evitar essa prática.', tipo: 'variavel' },
      { id: 'sbe_vs_v4', texto: 'Convidar um amigo ou parente para conhecer e participar de uma atividade da alcateia.', tipo: 'variavel' },
      { id: 'sbe_vs_v5', texto: 'Participar de uma atividade da alcateia que conte com a presença das famílias.', tipo: 'variavel' },
      { id: 'sbe_vs_v6', texto: 'Participar de um jogo ou atividade de expressão de sentimentos.', tipo: 'variavel' },
      { id: 'sbe_vs_v7', texto: 'Acolher os novos lobinhos e ajudá-los a se integrar na alcateia.', tipo: 'variavel' },
      { id: 'sbe_vs_v8', texto: 'Conhecer as seções do seu grupo escoteiro e participar de uma atividade com outra seção.', tipo: 'variavel' },
      { id: 'sbe_vs_v9', texto: 'Participar de uma atividade entre diferentes Unidades Escoteiras ou atividade regional do Ramo Lobinho.', tipo: 'variavel' },
      { id: 'sbe_vs_v10', texto: 'Participar de uma atividade com outra alcateia.', tipo: 'variavel' },
      { id: 'sbe_vs_v11', texto: 'Manter contato com amigos da alcateia, além da atividade semanal.', tipo: 'variavel' },
    ],
    especialidadesElegiveis: ['Prevenção ao Bullying'],
    itensEquivalenciaSubstitutos: [],
  },
};

export const TODAS_INSIGNIAS = [
  'Insígnia do Aprender',
  'Reduzir, Reciclar, Reutilizar',
  'Escoteiros pela Energia Solar',
  'Campeões da Natureza',
  'Mensageiros da Paz',
  'Insígnia da Boa Ação',
  'Insígnia da Lusofonia',
  'Insígnia do Cone Sul',
  'Diálogos pela Paz',
  'Diálogo Inter-religioso',
  'Prevenção ao Bullying'
];
