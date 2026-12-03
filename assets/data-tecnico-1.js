/* Técnico Administrativo — básico específico e primeiros módulos específicos */
window.COURSE_MODULES_TECNICO_SPEC = window.COURSE_MODULES_TECNICO_SPEC || [];

window.MODULE_MAT = {
  id: 'matematica-rl',
  code: 'MAT',
  title: 'Matemática e Raciocínio Lógico',
  area: 'Básico',
  priority: 'Alta',
  hours: 8,
  about: 'Operações, porcentagem, juros, regra de três, equações, medidas, tabelas, sequências e lógica — 10 questões na prova.',
  tip: 'A prova cobra cálculo direto e interpretação de tabelas. Treine porcentagem, regra de três e equações de 1º grau até virar automático.',
  resumo: [
    {
      h: 'Aritmética, MMC e MDC',
      list: [
        'Operações com frações: soma/subtração com denominadores iguais; multiplicação direta; divisão por inverso.',
        '<b>MMC</b>: menor múltiplo comum, útil em problemas de encontro de eventos e denominadores. <b>MDC</b>: maior divisor comum, útil em divisão de grupos e cortes.',
        'Potenciação e radiciação: cuidado com sinal negativo e prioridade das operações (parênteses, potência, multiplicação/divisão, soma/subtração).',
        'Números decimais e porcentagem: 15% = 15/100 = 0,15.'
      ],
      key: 'MMC de 12, 18 e 30 = 180. MDC de 12, 18 e 30 = 6.'
    },
    {
      h: 'Porcentagem, juros e proporção',
      list: [
        'Aumento de x%: multiplicar por (1 + x/100). Desconto de x%: multiplicar por (1 − x/100).',
        'Juros simples: J = C · i · t; montante M = C + J. A taxa e o tempo devem estar na mesma unidade.',
        'Juros compostos: M = C · (1 + i)^t.',
        'Razão e proporção; regra de três simples (duas grandezas) e composta (três ou mais).',
        'Grandezas diretamente proporcionais aumentam juntas; inversamente proporcionais variam em sentido contrário.'
      ]
    },
    {
      h: 'Equações, medidas e gráficos',
      list: [
        'Equação de 1º grau: isolar a incógnita. De 2º grau: ax² + bx + c = 0; Δ = b² − 4ac; x = (−b ± √Δ)/2a.',
        'Sistema de 1º grau com duas incógnitas: substituição ou adição.',
        'Medidas: comprimento (m), área (m²), volume (m³), massa (kg), tempo (h/min/s), temperatura (°C), capacidade (L).',
        '1 m² = 10.000 cm²; 1 m³ = 1.000 L; 1 h = 60 min = 3.600 s.',
        'Tabelas e gráficos: leia título, legendas, unidades e escalas antes de calcular.'
      ],
      note: 'Pegadinha comum: a taxa de juros ao mês e o tempo em anos. Converta antes de aplicar a fórmula.'
    },
    {
      h: 'Raciocínio lógico',
      list: [
        'Estruturas lógicas e argumentação: proposições, conectivos, negação e equivalência.',
        'Diagramas lógicos: conjuntos, inclusão, interseção e exclusão.',
        'Sequências: diferenças, razões, alternância, quadrados e padrões com letras.',
        'Princípio da regressão/reversão: resolver de trás para frente, desfazendo operações.'
      ]
    }
  ],
  slides: [
    { t: 'MMC e MDC', b: ['MMC: múltiplos comuns', 'MDC: divisores comuns', 'MMC para encontros e denominadores', 'MDC para dividir em grupos iguais'], key: 'MMC(12,18,30)=180 · MDC(12,18,30)=6' },
    { t: 'Porcentagem', b: ['x% = x/100', 'Aumento: ×(1 + x/100)', 'Desconto: ×(1 − x/100)', 'Aumento e desconto sucessivos não se somam'] },
    { t: 'Juros', b: ['Simples: J = C·i·t', 'Montante: M = C + J', 'Compostos: M = C·(1+i)^t', 'Taxa e tempo na mesma unidade'] },
    { t: 'Regra de três', b: ['Diretamente proporcional', 'Inversamente proporcional', 'Simples: duas grandezas', 'Composta: três ou mais'] },
    { t: 'Equações e medidas', b: ['1º grau: isolar x', '2º grau: Bhaskara', 'Sistema: substituição/adição', '1 m³ = 1.000 L'] },
    { t: 'Lógica', b: ['Sequências e padrões', 'Diagramas de conjuntos', 'Negação de proposições', 'Regressão: desfazer operações'] }
  ],
  videos: [
    { t: 'Juros simples e compostos', id: 'lnh09dvl9fI', ch: 'Prep Concursos / Prof. Felippe Loureiro', why: 'Explica as fórmulas e a diferença entre juros simples e compostos.' },
    { t: 'Porcentagem: aumentos e descontos', id: 'rBrZntAZLqY', ch: 'Curso Enem Gratuito', why: 'Base de porcentagem, porcentagem de porcentagem e variações sucessivas.' },
    { t: 'Regra de três e proporção', search: 'regra de três simples composta proporção aula concurso', ch: 'Busca curada no YouTube', why: 'Resolução de problemas com grandezas proporcionais.' },
    { t: 'Raciocínio lógico: sequências e diagramas', search: 'raciocínio lógico sequências diagramas lógicos aula concurso', ch: 'Busca curada no YouTube', why: 'Padrões, conjuntos e argumentação.' }
  ],
  quiz: [
    {
      q: 'O MMC de 12, 18 e 30 é:',
      o: ['6', '36', '60', '180', '360'],
      a: 3,
      e: '12 = 2²·3; 18 = 2·3²; 30 = 2·3·5. MMC = 2²·3²·5 = 180. O MDC seria 6.'
    },
    {
      q: '15% de 240 é:',
      o: ['24', '30', '36', '40', '48'],
      a: 2,
      e: '15% = 15/100 = 0,15. 0,15 × 240 = 36.'
    },
    {
      q: 'Um capital de R$ 8.000,00 é aplicado a juros simples de 2% ao mês por 5 meses. O juro é:',
      o: ['R$ 400,00', 'R$ 600,00', 'R$ 800,00', 'R$ 1.000,00', 'R$ 1.600,00'],
      a: 2,
      e: 'J = C·i·t = 8.000 × 0,02 × 5 = R$ 800,00. Montante = R$ 8.800,00.'
    },
    {
      q: 'Se 4 funcionários concluem uma tarefa em 6 dias, 6 funcionários, no mesmo ritmo, concluirão em:',
      o: ['3 dias', '4 dias', '6 dias', '8 dias', '9 dias'],
      a: 1,
      e: 'Grandezas inversamente proporcionais: 4 × 6 = 6 × x → x = 24/6 = 4 dias.'
    },
    {
      q: 'Resolvendo a equação 3x − 7 = 20, o valor de x é:',
      o: ['7', '8', '9', '10', '11'],
      a: 2,
      e: '3x = 20 + 7 = 27; x = 27/3 = 9.'
    },
    {
      q: 'No sistema x + y = 10 e x − y = 4, os valores de x e y são:',
      o: ['x = 6, y = 4', 'x = 7, y = 3', 'x = 8, y = 2', 'x = 5, y = 5', 'x = 9, y = 1'],
      a: 1,
      e: 'Somando as equações: 2x = 14 → x = 7. Substituindo: 7 + y = 10 → y = 3.'
    },
    {
      q: 'Um terreno retangular tem 12 m de comprimento e 8 m de largura. Sua área é:',
      o: ['20 m²', '40 m²', '80 m²', '96 m²', '120 m²'],
      a: 3,
      e: 'Área do retângulo = comprimento × largura = 12 × 8 = 96 m².'
    },
    {
      q: '2 horas e 30 minutos correspondem a:',
      o: ['120 minutos', '130 minutos', '140 minutos', '150 minutos', '180 minutos'],
      a: 3,
      e: '2 h = 120 min; 120 + 30 = 150 min.'
    },
    {
      q: 'Na sequência 3, 6, 11, 18, 27, ..., o próximo termo é:',
      o: ['36', '37', '38', '39', '40'],
      a: 2,
      e: 'As diferenças são 3, 5, 7, 9; o próximo salto é 11: 27 + 11 = 38.'
    },
    {
      q: 'Um produto de R$ 250,00 recebe 20% de desconto. O valor final é:',
      o: ['R$ 180,00', 'R$ 200,00', 'R$ 210,00', 'R$ 220,00', 'R$ 230,00'],
      a: 1,
      e: '20% de 250 = 50. Valor final = 250 − 50 = R$ 200,00. Também 250 × 0,80 = 200.'
    }
  ]
};

window.COURSE_MODULES_TECNICO_SPEC.push(
  {
    id: 'direito-administrativo',
    code: 'DA',
    title: 'Noções de Direito Administrativo',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 10,
    about: 'Organização administrativa, ato administrativo, agentes públicos, princípios e poderes administrativos.',
    tip: 'Diferencie centralização/descentralização de concentração/desconcentração. Domine os cinco elementos do ato e os princípios expressos.',
    resumo: [
      {
        h: 'Organização administrativa',
        list: [
          '<b>Centralização</b>: Estado executa diretamente. <b>Descentralização</b>: transfere a execução a outra entidade (autarquia, fundação, empresa pública, SEM).',
          '<b>Concentração</b>: reúne competências em um órgão. <b>Desconcentração</b>: distribui competências dentro da mesma pessoa jurídica, sem criar entidade.',
          '<b>Administração direta</b>: órgãos dos entes federativos. <b>Indireta</b>: autarquias, fundações públicas, empresas públicas e sociedades de economia mista.',
          'Autarquias e fundações públicas: direito público, criadas por lei. Empresas públicas e SEM: direito privado, criadas por lei, com regime próprio.',
          'CETESB é sociedade de economia mista estadual.'
        ],
        key: 'Descentralização cria entidade; desconcentração cria órgão. Não confunda.'
      },
      {
        h: 'Ato administrativo',
        list: [
          'Elementos/requisitos: <b>competência</b>, <b>finalidade</b>, <b>forma</b>, <b>motivo</b> e <b>objeto</b>.',
          'Atributos: presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade.',
          'Espécies: ato normativo, ordinatório, negocial, enunciativo e punitivo.',
          'Extinção: revogação (conveniência/oportunidade), invalidação (ilegalidade), convalidação, cassação e caducidade.',
          'A revogação não retroage; a invalidação pode ter efeitos retroativos.'
        ]
      },
      {
        h: 'Agentes públicos e acumulação',
        list: [
          '<b>Cargo público</b>: vínculo estatutário. <b>Emprego público</b>: vínculo celetista. <b>Função pública</b>: atribuições sem cargo/emprego.',
          'Acumulação remunerada é vedada, salvo hipóteses constitucionais: dois cargos de professor; um de professor com outro técnico/científico; dois cargos privativos de saúde com profissão regulamentada.',
          'A acumulação exige compatibilidade de horários e observância do teto remuneratório.',
          'Na CETESB, empregados públicos são regidos pela CLT e normas internas.'
        ]
      },
      {
        h: 'Princípios e poderes',
        list: [
          'Expressos: legalidade, impessoalidade, moralidade, publicidade e eficiência.',
          'Implícitos: supremacia e indisponibilidade do interesse público, razoabilidade, proporcionalidade, motivação, ampla defesa e contraditório.',
          'Poderes administrativos: <b>hierárquico</b> (organiza e fiscaliza), <b>disciplinar</b> (pune), <b>regulamentar</b> (detalha a lei) e <b>de polícia</b> (condiciona direitos em favor do interesse público).',
          'Abuso de poder: excesso de poder (além da competência) ou desvio de finalidade.'
        ],
        note: 'Poder de polícia é a base para licenciamento, fiscalização e sanções ambientais.'
      }
    ],
    slides: [
      { t: 'Centralização x descentralização', b: ['Centralização: execução direta', 'Descentralização: transfere a entidade', 'Direta: órgãos', 'Indireta: autarquias, fundações, EP, SEM'] },
      { t: 'Concentração x desconcentração', b: ['Concentração: reúne competências', 'Desconcentração: distribui dentro do mesmo ente', 'Cria órgão, não entidade', 'Hierarquia e delegação'] },
      { t: 'Ato administrativo', b: ['Competência, finalidade, forma', 'Motivo e objeto', 'Presunção de legitimidade', 'Imperatividade e autoexecutoriedade'] },
      { t: 'Extinção do ato', b: ['Revogação: mérito', 'Invalidação: ilegalidade', 'Convalidação: corrigir vício sanável', 'Cassação e caducidade'] },
      { t: 'Agentes públicos', b: ['Cargo: estatutário', 'Emprego: celetista', 'Função: atribuições', 'Acumulação: hipóteses constitucionais'] },
      { t: 'Poderes', b: ['Hierárquico', 'Disciplinar', 'Regulamentar', 'De polícia'] }
    ],
    videos: [
      { t: 'Atos administrativos: requisitos e atributos', id: 'XD192wPUK6U', ch: 'Fórmula da Aprovação / Prof. Gabriela Xavier', why: 'Percorre competência, finalidade, forma, motivo, objeto e os atributos.' },
      { t: 'Administração indireta e estatais', id: 'Wi-Zy9IrdSs', ch: 'TecConcursos', why: 'Autarquias, fundações, empresas públicas e sociedades de economia mista.' },
      { t: 'Atos administrativos: resumo e classificação', id: 'L2lXiq54qno', ch: 'Me Julga / Cíntia Brunelli', why: 'Revisão de conceito, espécies e classificação.' },
      { t: 'Agentes públicos e acumulação', search: 'agentes públicos cargo emprego função acumulação de cargos aula concurso', ch: 'Busca curada no YouTube', why: 'Diferenças entre cargo, emprego e função e hipóteses de acumulação.' }
    ],
    quiz: [
      {
        q: 'A criação de uma autarquia pelo Estado caracteriza:',
        o: ['concentração administrativa', 'desconcentração administrativa', 'descentralização administrativa', 'delegação de serviço público', 'privatização'],
        a: 2,
        e: 'A autarquia integra a administração indireta: houve descentralização, com transferência de atividade a outra entidade.'
      },
      {
        q: 'A distribuição de competências dentro da mesma pessoa jurídica, criando órgãos subordinados, é:',
        o: ['descentralização', 'desconcentração', 'delegação', 'concessão', 'terceirização'],
        a: 1,
        e: 'Desconcentração é a distribuição interna de competências, mantendo a mesma pessoa jurídica. Não cria nova entidade.'
      },
      {
        q: 'São elementos/requisitos do ato administrativo:',
        o: ['competência, finalidade, forma, motivo e objeto', 'legalidade, moralidade, publicidade, eficiência e impessoalidade', 'presunção, imperatividade, autoexecutoriedade e tipicidade', 'sujeito, causa, efeito, validade e sanção', 'planejamento, organização, direção e controle'],
        a: 0,
        e: 'Os cinco elementos são competência, finalidade, forma, motivo e objeto. Os atributos são presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade.'
      },
      {
        q: 'A revogação de um ato administrativo ocorre por:',
        o: ['ilegalidade', 'conveniência e oportunidade', 'decisão judicial', 'caducidade de prazo', 'cassação de licença'],
        a: 1,
        e: 'A revogação é ato discricionário baseado em conveniência e oportunidade, praticado pela própria Administração. A invalidação decorre de ilegalidade.'
      },
      {
        q: 'Assinale uma hipótese constitucionalmente permitida de acumulação remunerada de cargos públicos.',
        o: ['Dois cargos de fiscal ambiental', 'Dois cargos de professor', 'Três cargos de técnico administrativo', 'Um cargo de professor e dois de técnico', 'Dois cargos de administrador'],
        a: 1,
        e: 'A CF permite, entre outras hipóteses, a acumulação de dois cargos de professor, desde que haja compatibilidade de horários.'
      },
      {
        q: 'O poder administrativo que permite à Administração condicionar e restringir o uso de bens e direitos em favor do interesse público é o:',
        o: ['hierárquico', 'disciplinar', 'regulamentar', 'de polícia', 'de revisão'],
        a: 3,
        e: 'O poder de polícia fundamenta licenciamentos, fiscalização e sanções, condicionando direitos individuais ao interesse público.'
      },
      {
        q: 'O abuso de poder que ocorre quando o agente atua fora dos limites de sua competência é:',
        o: ['desvio de finalidade', 'excesso de poder', 'omissão administrativa', 'convalidação', 'revogação'],
        a: 1,
        e: 'Excesso de poder é atuação além ou fora da competência. Desvio de finalidade é atuação com finalidade diversa da prevista na lei.'
      },
      {
        q: 'A CETESB, no âmbito da administração pública estadual, é:',
        o: ['autarquia', 'fundação pública', 'sociedade de economia mista', 'órgão da administração direta', 'empresa pública federal'],
        a: 2,
        e: 'A CETESB é sociedade de economia mista do Estado de São Paulo, integrante da administração indireta.'
      }
    ]
  },

  {
    id: 'administracao-geral',
    code: 'AG',
    title: 'Administração Geral e Gestão Estratégica',
    area: 'Específico',
    priority: 'Alta',
    hours: 7,
    about: 'Teorias da administração, funções administrativas, tipos de organização, planejamento estratégico e ferramentas de gestão.',
    tip: 'Associe cada teoria ao autor principal e não confunda eficiência, eficácia e efetividade. Revise os 5 P’s de Mintzberg e a análise SWOT.',
    resumo: [
      {
        h: 'Teorias da administração',
        list: [
          '<b>Administração científica (Taylor)</b>: ênfase na tarefa, tempos e movimentos, eficiência operacional.',
          '<b>Clássica (Fayol)</b>: ênfase na estrutura, funções administrativas (planejar, organizar, dirigir, coordenar, controlar) e princípios.',
          '<b>Burocrática (Weber)</b>: formalidade, hierarquia, impessoalidade, regras escritas e meritocracia.',
          '<b>Relações humanas (Mayo)</b>: ênfase nas pessoas, grupos informais, motivação e liderança.',
          '<b>Sistêmica</b>: organização como sistema aberto. <b>Contingencial</b>: não há modelo único; depende do ambiente.'
        ]
      },
      {
        h: 'Funções administrativas e organização',
        list: [
          'Funções: <b>planejar</b> (definir objetivos e meios), <b>organizar</b> (estrutura e recursos), <b>dirigir</b> (liderar e motivar) e <b>controlar</b> (medir e corrigir).',
          'Estruturas: linear (hierarquia), funcional (especialização), linha-staff (hierarquia + assessoria), matricial (dupla subordinação) e em rede.',
          'Departamentalização: por função, produto, cliente, território, processo ou projeto.',
          'Centralização x descentralização administrativa; amplitude de controle e cadeia de comando.'
        ],
        key: 'Eficiência = recursos; eficácia = objetivos; efetividade = impacto social.'
      },
      {
        h: 'Planejamento estratégico',
        list: [
          'Níveis: estratégico (longo prazo, alta direção), tático (médio prazo, áreas) e operacional (curto prazo, execução).',
          '<b>5 P’s da estratégia (Mintzberg)</b>: plano, pretexto (ploy), padrão, posição e perspectiva.',
          'Escolas de planejamento: prescritivas (design, planejamento, posicionamento) e descritivas (aprendizado, cultural, poder, ambiental etc.).',
          'Ferramentas: SWOT (forças, fraquezas, oportunidades, ameaças), matriz BCG, 5 forças de Porter, BSC (Balanced Scorecard) e indicadores.',
          'Missão, visão e valores orientam objetivos e metas.'
        ]
      },
      {
        h: 'Qualidade e gestão',
        list: [
          'Qualidade total: foco no cliente, melhoria contínua, envolvimento das pessoas e gestão por processos.',
          'PDCA: planejar, executar, verificar e agir.',
          'Indicadores: eficiência, eficácia, efetividade, economicidade e qualidade.',
          'Gestão de processos (BPM) busca padronização e melhoria; gestão de projetos é temporária e única.'
        ]
      }
    ],
    slides: [
      { t: 'Teorias', b: ['Taylor: tarefa', 'Fayol: estrutura', 'Weber: burocracia', 'Mayo: pessoas', 'Sistêmica e contingencial'] },
      { t: 'Funções administrativas', b: ['Planejar', 'Organizar', 'Dirigir', 'Controlar'] },
      { t: 'Estruturas', b: ['Linear: hierarquia', 'Funcional: especialização', 'Linha-staff: assessoria', 'Matricial: dupla subordinação', 'Rede: colaboração'] },
      { t: 'Planejamento', b: ['Estratégico, tático e operacional', 'Missão, visão e valores', '5 P’s de Mintzberg', 'Escolas de estratégia'] },
      { t: 'Ferramentas', b: ['SWOT', '5 forças de Porter', 'BSC', 'Matriz BCG', 'PDCA'] },
      { t: 'Desempenho', b: ['Eficiência: recursos', 'Eficácia: objetivos', 'Efetividade: impacto', 'Indicadores e metas'] }
    ],
    videos: [
      { t: 'Teorias da Administração', search: 'teorias da administração Taylor Fayol Weber Mayo aula concurso', ch: 'Busca curada no YouTube', why: 'Panorama das escolas e seus principais autores.' },
      { t: 'Funções administrativas e planejamento estratégico', search: 'funções administrativas planejamento estratégico tático operacional aula', ch: 'Busca curada no YouTube', why: 'Base para questões de planejamento e estrutura.' },
      { t: 'SWOT, BSC e 5 forças de Porter', search: 'SWOT BSC Balanced Scorecard 5 forças Porter aula administração', ch: 'Busca curada no YouTube', why: 'Ferramentas de gestão estratégica cobradas em prova.' }
    ],
    quiz: [
      {
        q: 'A ênfase na tarefa, no estudo de tempos e movimentos e na eficiência operacional é característica da:',
        o: ['escola clássica de Fayol', 'administração científica de Taylor', 'teoria burocrática de Weber', 'escola das relações humanas', 'teoria contingencial'],
        a: 1,
        e: 'Taylor é o principal nome da administração científica, com foco na racionalização do trabalho e na eficiência da tarefa.'
      },
      {
        q: 'As funções administrativas clássicas são:',
        o: ['planejar, organizar, dirigir e controlar', 'produzir, vender, comprar e estocar', 'recrutar, selecionar, treinar e avaliar', 'planejar, executar, verificar e agir', 'analisar, decidir, comunicar e negociar'],
        a: 0,
        e: 'Planejar, organizar, dirigir e controlar (PODC) são as funções administrativas clássicas. PDCA é ciclo de qualidade.'
      },
      {
        q: 'A estrutura em que cada subordinado recebe orientação de mais de um superior, típica de projetos, é a:',
        o: ['linear', 'funcional', 'linha-staff', 'matricial', 'burocrática'],
        a: 3,
        e: 'Na estrutura matricial há dupla subordinação: o colaborador responde à área funcional e ao gestor do projeto.'
      },
      {
        q: 'Os 5 P’s da estratégia, segundo Mintzberg, são:',
        o: ['produto, preço, praça, promoção e pessoas', 'plano, pretexto, padrão, posição e perspectiva', 'planejamento, programação, projeto, processo e produto', 'poder, pessoas, processos, produtos e parcerias', 'propósito, plano, prioridade, prazo e performance'],
        a: 1,
        e: 'Mintzberg propõe plano (plan), pretexto (ploy), padrão (pattern), posição (position) e perspectiva (perspective).'
      },
      {
        q: 'Na análise SWOT, as oportunidades e ameaças referem-se ao:',
        o: ['ambiente interno', 'ambiente externo', 'processo produtivo', 'clima organizacional', 'sistema de informação'],
        a: 1,
        e: 'Forças e fraquezas são internas; oportunidades e ameaças são externas.'
      },
      {
        q: 'A capacidade de atingir os objetivos organizacionais é chamada de:',
        o: ['eficiência', 'eficácia', 'efetividade', 'economicidade', 'produtividade'],
        a: 1,
        e: 'Eficácia é o alcance dos objetivos. Eficiência é o uso racional dos recursos; efetividade é o impacto gerado.'
      }
    ]
  },

  {
    id: 'gestao-pessoas',
    code: 'GP',
    title: 'Gestão de Pessoas',
    area: 'Específico',
    priority: 'Alta',
    hours: 7,
    about: 'Conceitos, fases, qualidade de vida, recrutamento e seleção, treinamento, cargos, salários e benefícios.',
    tip: 'Diferencie recrutamento (atrai candidatos) de seleção (escolhe). Memorize as etapas do treinamento e os tipos de benefícios.',
    resumo: [
      {
        h: 'Conceitos e fases',
        list: [
          'Gestão de pessoas é o conjunto de políticas e práticas para atrair, desenvolver, manter e motivar pessoas.',
          'Fases históricas: relação de trabalho, departamento pessoal, gestão de recursos humanos e gestão estratégica de pessoas.',
          'Sistemas de gestão de pessoas: provisão, aplicação, manutenção, desenvolvimento e monitoração.',
          'Qualidade de vida no trabalho (QVT): condições físicas, psicológicas, sociais e organizacionais que afetam o bem-estar.'
        ]
      },
      {
        h: 'Recrutamento e seleção',
        list: [
          '<b>Recrutamento interno</b>: motiva e aproveita talentos, mas pode gerar conflito e endogenia.',
          '<b>Recrutamento externo</b>: traz novas ideias, porém é mais custoso e demorado.',
          '<b>Seleção</b>: escolha do candidato mais adequado ao cargo, por entrevistas, testes, dinâmicas e análise curricular.',
          'Descrição de cargos define tarefas, responsabilidades e requisitos; análise de cargos define especificações.',
          'Integração/socialização apresenta a organização, cultura, normas e equipe ao novo empregado.'
        ],
        key: 'Recrutamento atrai; seleção escolhe; integração recebe.'
      },
      {
        h: 'Treinamento e desenvolvimento',
        list: [
          'Etapas: levantamento de necessidades, planejamento/programação, execução e avaliação.',
          'Treinamento foca competências atuais; desenvolvimento foca competências futuras e carreira.',
          'Métodos: presencial, EAD, coaching, mentoring, job rotation, estudos de caso.',
          'Avaliação: reação, aprendizagem, comportamento e resultados.'
        ]
      },
      {
        h: 'Cargos, salários e benefícios',
        list: [
          'Gestão de cargos: descrição, análise, avaliação e classificação.',
          'Política salarial: equilíbrio interno e externo, faixas salariais e mérito.',
          'Benefícios legais (férias, 13º, FGTS, vale-transporte) e espontâneos (plano de saúde, alimentação, previdência).',
          'Remuneração total = salário + benefícios + incentivos.',
          'Clima e cultura influenciam motivação, retenção e desempenho.'
        ]
      }
    ],
    slides: [
      { t: 'Conceitos e fases', b: ['Atrair, desenvolver e manter', 'Departamento pessoal → RH estratégico', 'Provisão, aplicação, manutenção, desenvolvimento', 'QVT e bem-estar'] },
      { t: 'Recrutamento', b: ['Interno: motivação e endogenia', 'Externo: novas ideias e custo', 'Misto', 'Fontes de recrutamento'] },
      { t: 'Seleção', b: ['Entrevista', 'Testes e dinâmicas', 'Análise curricular', 'Adequação ao cargo'] },
      { t: 'Treinamento', b: ['Levantamento de necessidades', 'Planejamento', 'Execução', 'Avaliação'] },
      { t: 'Cargos e salários', b: ['Descrição e análise', 'Avaliação de cargos', 'Faixas salariais', 'Equilíbrio interno e externo'] },
      { t: 'Benefícios', b: ['Legais', 'Espontâneos', 'Remuneração total', 'Motivação e retenção'] }
    ],
    videos: [
      { t: 'Gestão de pessoas para concursos', search: 'gestão de pessoas recrutamento seleção treinamento cargos salários aula concurso', ch: 'Busca curada no YouTube', why: 'Panorama dos subsistemas de RH.' },
      { t: 'Recrutamento e seleção', search: 'recrutamento interno externo seleção entrevista aula RH', ch: 'Busca curada no YouTube', why: 'Diferenças e técnicas de seleção.' },
      { t: 'Treinamento e desenvolvimento', search: 'treinamento desenvolvimento levantamento de necessidades avaliação aula RH', ch: 'Busca curada no YouTube', why: 'Etapas e avaliação de treinamento.' }
    ],
    quiz: [
      {
        q: 'O recrutamento interno apresenta como vantagem:',
        o: ['trazer novas ideias e experiências externas', 'motivar empregados e aproveitar talentos já conhecidos', 'aumentar a endogenia organizacional', 'ser sempre mais barato e rápido', 'eliminar a necessidade de seleção'],
        a: 1,
        e: 'O recrutamento interno motiva e aproveita o potencial da equipe, mas pode gerar endogenia e conflitos. Novas ideias são vantagem do externo.'
      },
      {
        q: 'A etapa que busca identificar lacunas de competências antes de planejar ações de capacitação é:',
        o: ['avaliação de desempenho', 'levantamento de necessidades de treinamento', 'recrutamento externo', 'análise de cargos', 'pesquisa de clima'],
        a: 1,
        e: 'O levantamento de necessidades identifica o que precisa ser desenvolvido, orientando o planejamento do treinamento.'
      },
      {
        q: 'Qualidade de vida no trabalho (QVT) está relacionada a:',
        o: ['apenas salário e benefícios', 'condições físicas, psicológicas e sociais que afetam o bem-estar no trabalho', 'somente produtividade e metas', 'exclusivamente segurança patrimonial', 'apenas horário de trabalho'],
        a: 1,
        e: 'QVT envolve fatores físicos, psicológicos, sociais e organizacionais que impactam satisfação e bem-estar.'
      },
      {
        q: 'A descrição de cargos tem como objetivo:',
        o: ['definir tarefas, responsabilidades e requisitos do cargo', 'calcular o lucro da empresa', 'definir a estratégia de marketing', 'avaliar a concorrência', 'elaborar o plano de contas'],
        a: 0,
        e: 'A descrição detalha o que o ocupante faz, como faz e quais requisitos são necessários.'
      },
      {
        q: 'São exemplos de benefícios legais:',
        o: ['plano de saúde e previdência privada', 'férias, 13º salário e FGTS', 'bônus por desempenho e stock options', 'vale-cultura e academia', 'seguro de vida e auxílio-educação'],
        a: 1,
        e: 'Férias, 13º, FGTS e vale-transporte são benefícios legais. Os demais são espontâneos ou incentivados.'
      },
      {
        q: 'A avaliação de treinamento no nível de “resultados” busca medir:',
        o: ['a satisfação dos participantes', 'o aprendizado de conteúdos', 'a mudança de comportamento no trabalho', 'o impacto nos indicadores organizacionais', 'o custo do treinamento'],
        a: 3,
        e: 'Os níveis clássicos são reação, aprendizagem, comportamento e resultados. Resultados medem impacto em produtividade, qualidade, custos etc.'
      }
    ]
  }
);
