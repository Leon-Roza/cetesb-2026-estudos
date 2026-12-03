/* Registro dos cargos disponíveis no curso */
(function () {
  const byId = (id) => (window.COURSE_MODULES || []).find((m) => m.id === id);
  const basicosTecnico = [
    byId('portugues'),
    window.MODULE_MAT,
    byId('informatica'),
    byId('adm-publica')
  ].filter(Boolean);

  const modulosTecnico = basicosTecnico.concat(window.COURSE_MODULES_TECNICO_SPEC || []);

  window.COURSE_CARGOS = {
    analista: {
      id: 'analista',
      code: 'G',
      name: 'Analista Ambiental',
      specialty: 'Engenharia Ambiental e Sanitária',
      edital: 'Edital 01/2026',
      headline: 'Engenharia Ambiental e Sanitária, direto ao ponto.',
      intro:
        'Trilha completa com resumos, slides, videoaulas selecionadas e questões corrigidas. Cada assunto tem banco de questões com pontuação, revisão de erros e simulado cronometrado.',
      storageKey: 'cetesb2026_gas_v1',
      exam: {
        date: '2027-02-21',
        dateLabel: '21/02/2027',
        qLabel: '60 questões + redação',
        durationLabel: '4h30',
        minutes: 270,
        weights: 'Específicas com peso 2',
        description: '12 Português, 6 Raciocínio Lógico, 6 Informática, 6 Administração Pública e 30 específicas',
        redacao: true
      },
      modules: window.COURSE_MODULES || [],
      plan: window.STUDY_PLAN || [],
      links: window.EXAM_LINKS || [],
      sources: window.SOURCES || [],
      planIntro:
        'Cronograma enxuto para quem já tem base: teoria direcionada, lei seca, questões e simulados. Ajuste as datas se começar depois; o importante é manter a ordem de prioridade.',
      planHours: '10–14h',
      planQuestions: '600+',
      planNote:
        'Se estiver atrasado, não tente “zerar” o conteúdo: reduza a teoria e aumente questões comentadas. Licenciamento, legislação ambiental, resíduos, recursos hídricos e áreas contaminadas sustentam a maior parte da nota específica.',
      provasIntro:
        'A CETESB foi organizada pela VUNESP em 2009/2013 e pela FCC em 2024. A prova de 2024 é a mais próxima do formato atual; as de 2013 ajudam a treinar o núcleo técnico de Engenharia Ambiental e Sanitária.',
      extraList: [
        'Ler a lei seca dos diplomas listados no edital, especialmente Lei 6.938/1981, LC 140/2011, Lei 12.651/2012, Lei 12.305/2010, Lei 9.433/1997, Lei 9.605/1998 e Decreto 8.468/1976.',
        'Baixar as resoluções CONAMA citadas e grifar definições, prazos, classes e limites.',
        'Treinar redação dissertativa-argumentativa semanalmente, com correção por critérios (tema, estrutura, argumentação, coesão e norma padrão).',
        'Acompanhar o site da FCC para edital de convocação, cartão informativo e gabaritos.'
      ]
    },
    tecnico: {
      id: 'tecnico',
      code: 'S',
      name: 'Técnico Administrativo',
      specialty: 'Ensino Médio',
      edital: 'Edital 02/2026',
      headline: 'Técnico Administrativo, direto ao ponto.',
      intro:
        'Curso completo para a prova da manhã: resumos objetivos, slides, videoaulas e questões com pontuação. Inclui Direito Administrativo, Lei 13.303/2016, materiais, logística, gestão de pessoas e matemática.',
      storageKey: 'cetesb2026_tec_v1',
      exam: {
        date: '2027-02-21',
        dateLabel: '21/02/2027',
        qLabel: '60 questões',
        durationLabel: '3h',
        minutes: 180,
        weights: 'Específicas com peso 2',
        description: '10 Português, 10 Matemática e Raciocínio Lógico, 5 Informática, 5 Administração Pública e 30 específicas',
        redacao: false
      },
      modules: modulosTecnico,
      plan: window.STUDY_PLAN_TECNICO || [],
      links: window.EXAM_LINKS_TECNICO || [],
      sources: window.SOURCES_TECNICO || [],
      planIntro:
        'Plano de 12 semanas para o nível médio: base de Português e Matemática, Direito Administrativo, gestão, materiais/logística, Lei 13.303 e ética. Ajuste as datas se começar depois.',
      planHours: '8–12h',
      planQuestions: '500+',
      planNote:
        'Se estiver atrasado, priorize Direito Administrativo, Lei 13.303/2016, administração de materiais e matemática básica. São os blocos que mais sustentam a nota específica e as básicas.',
      provasIntro:
        'A FCC aplicou a prova de Técnico Administrativo em 2024, com 60 questões e forte peso em Direito Administrativo e Lei 13.303/2016. A prova da VUNESP de 2013 complementa o treino de administração e rotinas.',
      extraList: [
        'Ler os arts. 28 a 90 da Lei 13.303/2016 e os arts. 37 a 41 da Constituição Federal.',
        'Revisar Lei 8.429/1992 (improbidade), Código de Ética e noções de CLT.',
        'Treinar Matemática e Raciocínio Lógico toda semana: porcentagem, juros, regra de três e equações.',
        'Resolver a prova FCC 2024 e a prova VUNESP 2013 de Técnico Administrativo.',
        'Acompanhar o site da FCC para edital de convocação, cartão informativo e gabaritos.'
      ]
    }
  };
})();
