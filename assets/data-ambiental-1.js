/* Módulos específicos 1-6 */
window.COURSE_MODULES = window.COURSE_MODULES || [];

window.COURSE_MODULES.push(
  {
    id: 'licenciamento',
    code: 'LIC',
    title: 'Licenciamento Ambiental',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 10,
    about: 'Conceito, etapas, licenças, competências, estudos, órgãos intervenientes e o novo marco geral do licenciamento.',
    tip: 'Diferencie licenciamento (procedimento) de licença (ato administrativo). Domine LP, LI e LO e a repartição de competências da LC 140/2011.',
    resumo: [
      {
        h: 'Conceito e natureza jurídica',
        p: '<b>Licenciamento ambiental</b> é o procedimento administrativo pelo qual o órgão competente licencia a localização, instalação, ampliação e operação de empreendimentos que utilizem recursos ambientais ou sejam efetiva ou potencialmente poluidores. A <b>licença</b> é o ato administrativo resultante, com condicionantes e medidas de controle.',
        list: [
          'Base constitucional: art. 225, §1º, IV, CF — exigência de estudo prévio de impacto ambiental para atividade com significativa degradação.',
          'Base legal: Lei 6.938/1981, art. 10; Resolução CONAMA 237/1997; LC 140/2011.',
          'Natureza: a licença ambiental não é ato definitivo; pode ser suspensa, revogada, alterada ou renovada.',
          'O licenciamento não substitui outras autorizações (outorga, supressão vegetal, fauna, ANM etc.).'
        ],
        key: 'Licenciamento = procedimento. Licença = ato administrativo. Não confunda os dois nas alternativas.'
      },
      {
        h: 'Licenças e etapas',
        list: [
          '<b>LP (Licença Prévia)</b>: fase de planejamento; atesta viabilidade ambiental e fixa condicionantes. Não autoriza obra.',
          '<b>LI (Licença de Instalação)</b>: autoriza a construção/instalação conforme projetos aprovados e condicionantes da LP.',
          '<b>LO (Licença de Operação)</b>: autoriza o funcionamento após verificação do cumprimento das licenças anteriores.',
          'Podem existir licenças específicas e simplificadas: <b>LAC</b> (adesão e compromisso), <b>LAS</b> (simplificada), licenciamento corretivo e regularização.',
          'Prazos de validade variam conforme a norma e o porte; a renovação deve ser requerida com antecedência.'
        ]
      },
      {
        h: 'Competências: LC 140/2011',
        list: [
          '<b>União</b>: empreendimentos em área de interesse nacional, em domínio da União, em UC federal, em faixa de fronteira, em plataforma continental, entre outras hipóteses do art. 7º.',
          '<b>Estados</b>: competência residual e empreendimentos de impacto regional/estadual; no Estado de São Paulo, a CETESB é o órgão executivo.',
          '<b>Municípios</b>: impacto local, conforme critérios do Conselho Estadual de Meio Ambiente; não podem licenciar atividade de competência estadual/federal.',
          'A LC 140 criou instrumentos de cooperação: convênios, consórcios, delegação e atuação supletiva/subsidiária.'
        ],
        note: 'A competência para licenciar é definida pela localização/abrangência do empreendimento, não pela simples vontade do empreendedor.'
      },
      {
        h: 'Estudos ambientais e órgãos intervenientes',
        list: [
          'Estudos possíveis: <b>EIA/RIMA</b> (significativo impacto), <b>RAS</b> (relatório ambiental simplificado), <b>PCA</b> (plano de controle ambiental), <b>RCA</b> (relatório de controle ambiental), <b>EAS</b> e outros definidos pelo órgão.',
          'Órgãos intervenientes: FUNAI, IPHAN, ICMBio, Fundação Palmares, órgãos de saúde, defesa civil, autoridades portuárias, conforme o caso.',
          'O órgão ambiental pode exigir complementações, realizar vistoria e ouvir a sociedade.',
          'A <b>Lei 15.190/2025 (Lei Geral do Licenciamento Ambiental)</b> reorganiza o regime geral e deve ser estudada na redação vigente, em conjunto com as normas estaduais e resoluções CONAMA aplicáveis.'
        ],
        key: 'A participação de órgãos intervenientes não transfere a competência do licenciamento: quem licencia continua sendo o órgão ambiental competente.'
      },
      {
        h: 'Licenciamento no Estado de São Paulo',
        list: [
          '<b>Lei estadual 997/1976</b>: controle da poluição; <b>Decreto 8.468/1976</b>: prevenção e controle da poluição.',
          '<b>Lei 9.509/1997</b>: Política Estadual do Meio Ambiente.',
          '<b>Decreto 47.400/2002</b>: licenciamento ambiental no Estado; <b>Decreto 69.120/2024</b>: atualiza procedimentos e modalidades.',
          'CETESB: companhia de economia mista responsável pela execução do controle ambiental, licenciamento, fiscalização e monitoramento.',
          'Taxas: TFCA/TCP e taxas estaduais de licenciamento e fiscalização.'
        ],
        note: 'A CETESB não é autarquia: é sociedade de economia mista estadual, com personalidade jurídica de direito privado e atribuições de poder de polícia.'
      }
    ],
    slides: [
      { t: 'Licenciamento x licença', b: ['Licenciamento: procedimento administrativo', 'Licença: ato administrativo resultante', 'Não é definitiva: pode ser suspensa ou revogada', 'Não substitui outorga, autorização de fauna ou supressão'] },
      { t: 'Modalidades trifásicas', b: ['LP: viabilidade ambiental', 'LI: construção e instalação', 'LO: operação', 'LAC/LAS: procedimentos simplificados conforme o porte/impacto'] },
      { t: 'LC 140/2011', b: ['União: interesse nacional e hipóteses do art. 7º', 'Estados: residual e impacto regional', 'Municípios: impacto local', 'Cooperação: convênios, consórcios e delegação'] },
      { t: 'Estudos ambientais', b: ['EIA/RIMA para significativo impacto', 'RAS, PCA, RCA e EAS conforme o caso', 'Termo de referência define o escopo', 'Órgãos intervenientes não substituem o licenciador'] },
      { t: 'São Paulo', b: ['Lei 997/1976 e Decreto 8.468/1976', 'Decreto 47.400/2002 e 69.120/2024', 'CETESB executa licenciamento e fiscalização', 'Lei 15.190/2025: novo marco geral federal'] },
      { t: 'Pegadinhas', b: ['LP não autoriza obra', 'LO não é definitiva', 'Município não licencia impacto regional', 'Condicionante não é sugestão: descumprir gera sanção'] }
    ],
    videos: [
      { t: 'Licenciamento ambiental do zero', id: 'qnBkpzB5GAE', ch: 'Valor Ambiental', why: 'Explica o processo, as etapas e quais atividades precisam de licença.' },
      { t: 'Resolução CONAMA 237/1997 explicada', id: 'bzf2E_7Mg-o', ch: 'Heron Dilelio', why: 'Aula direta sobre definições, competências e licenças da 237.' },
      { t: 'Aulão de licenciamento ambiental', id: 'Hx6nHGP3cdA', ch: 'Valor Ambiental', why: 'Revisão ampla, útil para consolidar o fluxo do procedimento.' },
      { t: 'Licenciamento ambiental para concursos', id: 'o_T-DGHrCM8', ch: 'Estratégia Concursos', why: 'Abordagem de banca, com destaque para CONAMA 237 e LC 140.' },
      { t: 'Lei Geral do Licenciamento (playlist)', id: '', search: 'Lei Geral do Licenciamento Ambiental 15.190/2025 aula', ch: 'Busca curada no YouTube', why: 'Atualização do novo marco legal, ainda em produção pelos canais.' }
    ],
    quiz: [
      {
        q: 'A Licença Prévia (LP) tem por objetivo:',
        o: ['autorizar a construção do empreendimento', 'atestar a viabilidade ambiental e estabelecer condicionantes', 'autorizar a operação plena', 'substituir o EIA/RIMA', 'dispensar o licenciamento das demais fases'],
        a: 1,
        e: 'A LP é concedida na fase de planejamento, atesta a viabilidade ambiental e fixa condicionantes. A obra é autorizada pela LI e a operação pela LO.'
      },
      {
        q: 'Segundo a LC 140/2011, o licenciamento de empreendimento com impacto local, conforme critérios do conselho estadual, compete:',
        o: ['sempre à União', 'sempre ao Estado', 'ao município, observados os critérios estaduais', 'ao IBAMA, em caráter exclusivo', 'à CETESB, em qualquer caso'],
        a: 2,
        e: 'A LC 140 atribui aos municípios o licenciamento de atividades de impacto local, segundo critérios definidos pelo Conselho Estadual de Meio Ambiente.'
      },
      {
        q: 'Sobre a licença ambiental, é correto afirmar que:',
        o: ['é ato definitivo, não podendo ser revogada', 'dispensa outras autorizações ambientais', 'pode ser suspensa ou revogada e deve observar condicionantes', 'só pode ser emitida pelo IBAMA', 'tem prazo de validade indeterminado em todos os casos'],
        a: 2,
        e: 'A licença é ato administrativo com condicionantes e não é definitiva. Pode ser suspensa, revogada, alterada ou renovada. Não dispensa outorga, autorização de fauna, supressão vegetal etc.'
      },
      {
        q: 'A competência para o licenciamento ambiental de empreendimento localizado em unidade de conservação federal é, em regra:',
        o: ['do município', 'do Estado', 'da União, por meio do órgão ambiental federal', 'do consórcio intermunicipal', 'da CETESB, por delegação automática'],
        a: 2,
        e: 'Empreendimentos em UC federal e nas demais hipóteses do art. 7º da LC 140/2011 são licenciados pela União (IBAMA), sem prejuízo das autorizações do órgão gestor da UC.'
      },
      {
        q: 'O EIA/RIMA é exigível, em regra, para:',
        o: ['qualquer atividade de baixo impacto', 'atividades com significativo impacto ambiental', 'todo empreendimento que solicite alvará municipal', 'apenas atividades agrícolas', 'todas as atividades sujeitas à LAC'],
        a: 1,
        e: 'O art. 225, §1º, IV, da CF e a Resolução CONAMA 01/1986 exigem EIA/RIMA para atividades com significativo impacto ambiental, conforme rol e características.'
      },
      {
        q: 'A CETESB, no Estado de São Paulo, é:',
        o: ['autarquia federal', 'sociedade de economia mista estadual com atribuições de controle ambiental', 'órgão do Poder Judiciário', 'fundação privada sem poder de polícia', 'secretaria municipal de meio ambiente'],
        a: 1,
        e: 'A CETESB é sociedade de economia mista do Estado de São Paulo, com atribuições de licenciamento, fiscalização, monitoramento e controle ambiental.'
      }
    ]
  },

  {
    id: 'aia',
    code: 'AIA',
    title: 'Avaliação de Impacto Ambiental',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 8,
    about: 'Métodos de AIA, EIA/RIMA, audiência pública, compensação ambiental, impactos e medidas mitigadoras.',
    tip: 'Saiba diferenciar EIA de RIMA, os métodos (Ad hoc, listas, matrizes, redes) e o rito da audiência pública da CONAMA 09/1987.',
    resumo: [
      {
        h: 'Conceitos e base legal',
        p: '<b>Impacto ambiental</b> é qualquer alteração das propriedades físicas, químicas e biológicas do meio ambiente causada por atividade humana que afete direta ou indiretamente a saúde, a segurança, o bem-estar, as atividades socioeconômicas, a biota e a qualidade dos recursos ambientais (CONAMA 01/1986, art. 1º).',
        list: [
          'A AIA é instrumento da PNMA e serve de base ao licenciamento.',
          'O <b>EIA</b> é o estudo técnico; o <b>RIMA</b> é o relatório de comunicação, em linguagem acessível, com conclusões do EIA.',
          'O RIMA deve refletir o EIA e ser acessível ao público, inclusive com mapas, gráficos e tabelas.',
          'A Resolução CONAMA 01/1986 lista atividades que dependem de EIA/RIMA (rodovias, ferrovias, portos, aeroportos, linhas de transmissão, barragens, mineração, aterros, distritos industriais etc.).'
        ]
      },
      {
        h: 'Conteúdo mínimo do EIA',
        list: [
          'Diagnóstico ambiental dos meios físico, biótico e socioeconômico.',
          'Análise dos impactos ambientais e das alternativas tecnológicas e locacionais.',
          'Definição dos limites da área de influência direta e indireta.',
          'Medidas mitigadoras, compensatórias e potencializadoras.',
          'Programa de monitoramento e acompanhamento.',
          'Elaboração do RIMA com conclusões e recomendações.'
        ],
        key: 'O EIA precisa considerar alternativas de localização e tecnologia, não apenas a alternativa escolhida pelo empreendedor.'
      },
      {
        h: 'Métodos de AIA',
        list: [
          '<b>Ad hoc</b>: reunião de especialistas; rápido, subjetivo e pouco rastreável.',
          '<b>Listas de controle (checklists)</b>: relação de fatores e impactos; simples e padronizável.',
          '<b>Matrizes</b>: cruzam ações do projeto com componentes ambientais (matriz de Leopold).',
          '<b>Redes de interação</b>: mostram relações causa-efeito entre impactos.',
          '<b>Superposição de mapas</b>: adequada para análises territoriais.',
          '<b>Modelos de simulação</b>: estimam dispersão, qualidade da água e do ar.'
        ]
      },
      {
        h: 'Audiência pública e compensação',
        list: [
          '<b>CONAMA 09/1987</b>: a audiência pública pode ser convocada pelo órgão ambiental, pelo Ministério Público ou por entidade civil, com publicidade prévia.',
          'Quando exigida, a audiência deve ocorrer antes da decisão sobre a licença; o RIMA deve estar disponível.',
          'A ausência de audiência quando exigida pode invalidar o licenciamento.',
          '<b>Compensação ambiental</b>: no âmbito do SNUC (Lei 9.985/2000, art. 36), empreendimentos de significativo impacto devem apoiar a implantação e manutenção de unidades de conservação; no Estado de São Paulo, Decreto 60.070/2014 e Resolução SEMIL 02/2024.',
          'A compensação não substitui medidas mitigadoras nem a reparação de danos.'
        ],
        note: 'Pegadinha: a compensação ambiental do SNUC não é “pagar multa”; é obrigação legal vinculada ao licenciamento de significativo impacto.'
      },
      {
        h: 'Impactos e medidas',
        list: [
          'Classificação: positivos/negativos, diretos/indiretos, temporários/permanentes, reversíveis/irreversíveis, cumulativos.',
          'Hierarquia de mitigação: evitar → minimizar → restaurar → compensar.',
          'Medidas mitigadoras reduzem o impacto; compensatórias repõem perda residual; potencializadoras ampliam efeitos positivos.',
          'Programas usuais: monitoramento de água, ar, ruído, solo, fauna, flora, trânsito, saúde, comunicação social e reassentamento.'
        ]
      }
    ],
    slides: [
      { t: 'EIA x RIMA', b: ['EIA: estudo técnico completo', 'RIMA: relatório acessível com conclusões', 'RIMA deve refletir o EIA', 'Ambos são públicos'] },
      { t: 'Conteúdo do EIA', b: ['Diagnóstico físico, biótico e socioeconômico', 'Área de influência direta e indireta', 'Alternativas tecnológicas e locacionais', 'Medidas e monitoramento'] },
      { t: 'Métodos', b: ['Ad hoc: especialistas', 'Checklist: padronização', 'Matriz de Leopold: ações x componentes', 'Redes e simulação: causalidade e dispersão'] },
      { t: 'Audiência pública', b: ['CONAMA 09/1987', 'Convocação pelo órgão, MP ou entidade civil', 'Antes da decisão da licença', 'RIMA disponível e publicidade prévia'] },
      { t: 'Compensação ambiental', b: ['SNUC, art. 36', 'Significativo impacto', 'Apoio a unidades de conservação', 'Não substitui mitigação nem reparação'] },
      { t: 'Hierarquia da mitigação', b: ['Evitar', 'Minimizar', 'Restaurar', 'Compensar o residual'] }
    ],
    videos: [
      { t: 'CONAMA 001/86: EIA e RIMA', id: 'YADP8__D-j8', ch: 'Ecologia e Fiscalização Ambiental (EcoFis)', why: 'Explica o que é EIA/RIMA, quando é exigido e o conteúdo mínimo.' },
      { t: 'Licenciamento e estudos ambientais', id: 'P_J_e7dsKN8', ch: 'Bora Aprender: Meio Ambiente', why: 'Introdução aos estudos exigidos no licenciamento e à área de influência.' },
      { t: 'Licenciamento do simples ao complexo', id: 'QMsjRhlHhWI', ch: 'Professor Wagner Ambiental', why: 'Mostra na prática quando o estudo é simplificado ou completo.' }
    ],
    quiz: [
      {
        q: 'A principal diferença entre EIA e RIMA é que:',
        o: ['o EIA é público e o RIMA é sigiloso', 'o EIA é o estudo técnico e o RIMA é o relatório que comunica suas conclusões', 'o RIMA substitui o EIA no licenciamento', 'o EIA só existe para atividades de baixo impacto', 'o RIMA é elaborado antes do EIA'],
        a: 1,
        e: 'O EIA é o estudo técnico detalhado; o RIMA é o relatório de impacto ambiental, em linguagem acessível, que reflete as conclusões do EIA.'
      },
      {
        q: 'O método de AIA que consiste em reunir especialistas para identificar impactos com base em experiência, sem estrutura formal rígida, é:',
        o: ['matriz de Leopold', 'Ad hoc', 'redes de interação', 'superposição de mapas', 'modelo de simulação'],
        a: 1,
        e: 'O método Ad hoc é baseado no conhecimento empírico de especialistas reunidos para discutir o projeto; é rápido, mas subjetivo.'
      },
      {
        q: 'Sobre a audiência pública no licenciamento ambiental, é correto afirmar que:',
        o: ['é sempre dispensável', 'só pode ser convocada pelo empreendedor', 'pode ser convocada pelo órgão ambiental, pelo MP ou por entidade civil, antes da decisão', 'substitui o EIA/RIMA', 'ocorre depois da emissão da licença de operação'],
        a: 2,
        e: 'A CONAMA 09/1987 prevê convocação pelo órgão licenciador, pelo Ministério Público ou por entidade civil, com publicidade e antes da decisão sobre a licença.'
      },
      {
        q: 'A compensação ambiental prevista no art. 36 da Lei 9.985/2000 (SNUC) aplica-se a empreendimentos:',
        o: ['de baixo impacto, sempre', 'de significativo impacto ambiental', 'apenas de mineração', 'que não precisam de licenciamento', 'somente públicos'],
        a: 1,
        e: 'A compensação do SNUC incide sobre empreendimentos de significativo impacto, como forma de apoiar a implantação e manutenção de unidades de conservação.'
      },
      {
        q: 'Na hierarquia de mitigação, a ordem correta é:',
        o: ['compensar, minimizar, evitar, restaurar', 'evitar, minimizar, restaurar, compensar', 'minimizar, compensar, evitar, restaurar', 'restaurar, compensar, evitar, minimizar', 'evitar, compensar, restaurar, minimizar'],
        a: 1,
        e: 'Primeiro se evita o impacto; depois se minimiza; em seguida se restaura o que foi afetado; por fim se compensa o residual.'
      },
      {
        q: 'A matriz de Leopold é um método de AIA que:',
        o: ['substitui o diagnóstico ambiental', 'cruza ações do empreendimento com componentes ambientais para identificar impactos', 'define o valor da compensação ambiental', 'convoca a audiência pública', 'calcula a taxa de licenciamento'],
        a: 1,
        e: 'A matriz de Leopold relaciona ações do projeto (linhas) com fatores ambientais (colunas), permitindo identificar e qualificar impactos.'
      }
    ]
  },

  {
    id: 'ecologia',
    code: 'ECO',
    title: 'Ecologia Geral',
    area: 'Específico',
    priority: 'Alta',
    hours: 7,
    about: 'Ecossistemas, fluxo de energia, ciclos biogeoquímicos, dinâmica de populações e biomas brasileiros.',
    tip: 'Domine os ciclos do carbono, nitrogênio e fósforo, a regra dos 10% e as diferenças entre crescimento exponencial e logístico.',
    resumo: [
      {
        h: 'Ecossistemas e fluxo de energia',
        p: 'Ecossistema é o conjunto formado pelo biótopo (ambiente físico) e pela biocenose (comunidade de seres vivos) e suas interações. A energia entra principalmente pela fotossíntese e dissipa-se como calor ao longo das cadeias.',
        list: [
          'Produtores → consumidores primários → secundários → decompositores.',
          'A cada nível trófico, cerca de <b>90% da energia é perdida</b> (respiração, calor, excreções); a transferência é de aproximadamente 10%.',
          'Pirâmides ecológicas: energia (sempre decrescente), biomassa e números (podem ser invertidas).',
          'Produtividade primária líquida = produção bruta − respiração.'
        ]
      },
      {
        h: 'Ciclos biogeoquímicos',
        list: [
          '<b>Carbono</b>: fotossíntese, respiração, decomposição, combustão e dissolução nos oceanos; estoques em combustíveis fósseis e florestas.',
          '<b>Nitrogênio</b>: fixação biológica (bactérias e leguminosas), amonificação, nitrificação e desnitrificação. O N atmosférico (N₂) é pouco reativo.',
          '<b>Fósforo</b>: ciclo sedimentar, sem fase gasosa; principal limitante em águas doces; ligado a eutrofização.',
          '<b>Água</b>: evaporação, transpiração, condensação, precipitação, infiltração e escoamento.',
          'A atividade humana acelera ciclos: fertilizantes, queima de combustíveis, desmatamento e efluentes.'
        ],
        key: 'Nitrificação: amônia → nitrito → nitrato. Desnitrificação: nitrato → N₂. Não inverta as etapas.'
      },
      {
        h: 'Populações e comunidades',
        list: [
          'Crescimento <b>exponencial</b>: recursos ilimitados, curva em J. Crescimento <b>logístico</b>: recursos limitados, curva em S e capacidade de suporte (K).',
          'Fatores dependentes da densidade (competição, predação, doença) e independentes (clima, desastre).',
          'Relações ecológicas: mutualismo (+/+), comensalismo (+/0), parasitismo (+/−), predação (+/−), competição (−/−), amensalismo (−/0).',
          'Sucessão ecológica: primária (sem solo) e secundária (com solo); aumenta complexidade e biomassa até o clímax.',
          'Biodiversidade: riqueza (número de espécies) e equitabilidade (distribuição).'
        ]
      },
      {
        h: 'Biomas e ecossistemas brasileiros',
        list: [
          '<b>Amazônia</b>: floresta tropical úmida, maior biodiversidade, forte evapotranspiração.',
          '<b>Mata Atlântica</b>: hotspot, alta fragmentação, proteção legal específica (Lei 11.428/2006).',
          '<b>Cerrado</b>: savana, fitofisionomias (campo limpo, sujo, cerrado stricto sensu, cerradão), berço de águas.',
          '<b>Caatinga</b>: semiárido, adaptações à seca.',
          '<b>Pampa</b>: campos sulinos. <b>Pantanal</b>: planície alagável.',
          'Ecossistemas aquáticos: zonas litorânea, limnética e profunda; plâncton, nécton, bentos; rios, lagos, estuários e manguezais.'
        ],
        note: 'Em prova, “bioma” não é sinônimo de “domínio morfoclimático”. O edital cobra biomas e fitofisionomias.'
      }
    ],
    slides: [
      { t: 'Ecossistema e energia', b: ['Biótopo + biocenose', 'Fluxo unidirecional de energia', '10% transferidos entre níveis', 'Decompositores fecham o ciclo de matéria'] },
      { t: 'Ciclos biogeoquímicos', b: ['Carbono: fotossíntese e respiração', 'Nitrogênio: fixação, nitrificação, desnitrificação', 'Fósforo: ciclo sedimentar', 'Água: evaporação, precipitação, escoamento'] },
      { t: 'Populações', b: ['Exponencial: curva J', 'Logístico: curva S e capacidade de suporte', 'Fatores denso-dependentes e independentes', 'Estratégias r e K'] },
      { t: 'Comunidades e sucessão', b: ['Relações ecológicas', 'Sucessão primária e secundária', 'Clímax e complexidade', 'Riqueza e equitabilidade'] },
      { t: 'Biomas do Brasil', b: ['Amazônia, Mata Atlântica, Cerrado', 'Caatinga, Pampa, Pantanal', 'Fitofisionomias do Cerrado', 'Ecossistemas aquáticos e manguezais'] }
    ],
    videos: [
      { t: 'Ecologia: ecossistemas, energia e ciclos', search: 'ecologia ecossistemas fluxo de energia ciclos biogeoquímicos aula concurso', ch: 'Busca curada no YouTube', why: 'Revisão completa da base de ecologia cobrada em concursos ambientais.' },
      { t: 'Dinâmica de populações e sucessão', search: 'dinâmica populacional crescimento exponencial logístico sucessão ecológica aula', ch: 'Busca curada no YouTube', why: 'Gráficos, capacidade de suporte e relações ecológicas.' },
      { t: 'Biomas brasileiros e fitofisionomias', search: 'biomas brasileiros fitofisionomias cerrado mata atlântica aula concurso', ch: 'Busca curada no YouTube', why: 'Identificação de biomas e vegetação, cobrada no edital.' }
    ],
    quiz: [
      {
        q: 'A transferência de energia entre níveis tróficos é, em média, de aproximadamente:',
        o: ['1%', '10%', '50%', '90%', '100%'],
        a: 1,
        e: 'Cerca de 10% da energia passa para o nível seguinte; o restante é perdido principalmente como calor pela respiração.'
      },
      {
        q: 'No ciclo do nitrogênio, a conversão de amônia em nitrato é realizada por bactérias:',
        o: ['desnitrificantes', 'fixadoras de nitrogênio', 'nitrificantes', 'decompositoras de celulose', 'sulfurosas'],
        a: 2,
        e: 'Bactérias nitrificantes oxidam amônia a nitrito e depois a nitrato. As desnitrificantes convertem nitrato em N₂; as fixadoras incorporam N₂.'
      },
      {
        q: 'Uma população que cresce inicialmente de forma acelerada e depois estabiliza ao atingir a capacidade de suporte apresenta curva:',
        o: ['exponencial em J', 'logística em S', 'linear', 'cíclica', 'decrescente'],
        a: 1,
        e: 'O crescimento logístico gera curva em S, estabilizando na capacidade de suporte (K) do ambiente.'
      },
      {
        q: 'A relação em que ambas as espécies se beneficiam é denominada:',
        o: ['comensalismo', 'parasitismo', 'mutualismo', 'amensalismo', 'competição'],
        a: 2,
        e: 'Mutualismo é (+/+). Comensalismo é (+/0); parasitismo e predação são (+/−); competição é (−/−).'
      },
      {
        q: 'O bioma brasileiro caracterizado por savana com fitofisionomias que vão de campo limpo a cerradão é:',
        o: ['Caatinga', 'Pampa', 'Cerrado', 'Pantanal', 'Mata Atlântica'],
        a: 2,
        e: 'O Cerrado apresenta gradiente de fitofisionomias: campo limpo, campo sujo, cerrado stricto sensu, cerradão e formações florestais.'
      },
      {
        q: 'A eutrofização de corpos d’água está mais diretamente associada ao excesso de:',
        o: ['oxigênio dissolvido', 'nitrogênio e fósforo', 'sólidos inertes', 'metais pesados', 'cloreto de sódio'],
        a: 1,
        e: 'Nutrientes (N e P) estimulam o crescimento de algas; a decomposição posterior consome oxigênio e pode causar hipoxia e mortandade.'
      }
    ]
  },

  {
    id: 'residuos',
    code: 'RES',
    title: 'Resíduos Sólidos',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 9,
    about: 'Classificação NBR 10004, PNRS, PERS, tecnologias de tratamento, reciclagem, economia circular e logística reversa.',
    tip: 'Memorize a ordem de prioridade da PNRS: não geração, redução, reutilização, reciclagem, tratamento e disposição final. Depois, as classes NBR 10004.',
    resumo: [
      {
        h: 'Classificação de resíduos (NBR 10004/2004)',
        list: [
          '<b>Classe I — perigosos</b>: apresentam periculosidade (inflamabilidade, corrosividade, reatividade, toxicidade, patogenicidade) ou estão na lista de resíduos perigosos.',
          '<b>Classe II A — não inertes</b>: não têm periculosidade, mas podem ter biodegradabilidade, combustibilidade ou solubilidade em água.',
          '<b>Classe II B — inertes</b>: não apresentam constituintes solubilizados em concentrações superiores aos padrões, quando submetidos ao ensaio de solubilização.',
          'A classificação orienta o manejo, o transporte, o tratamento e a destinação final.'
        ],
        key: 'Classe I = perigoso. Classe II A = não inerte. Classe II B = inerte. A NBR 10004 não classifica “lixo comum” como classe I.'
      },
      {
        h: 'Política Nacional de Resíduos Sólidos (Lei 12.305/2010)',
        list: [
          'Ordem de prioridade: <b>não geração → redução → reutilização → reciclagem → tratamento → disposição final ambientalmente adequada dos rejeitos</b>.',
          'Princípios: responsabilidade compartilhada pelo ciclo de vida, prevenção, precaução, poluidor-pagador, desenvolvimento sustentável, inclusão social de catadores.',
          'Instrumentos: planos de resíduos sólidos, inventário, sistema declaratório, coleta seletiva, logística reversa, acordos setoriais, termos de compromisso.',
          'Regulamento: Decreto 10.936/2022. No Estado de São Paulo: Lei 12.300/2006 (PERS) e regulamentação.',
          'A PNRS diferencia <b>resíduo</b> (tem valor e pode ser reaproveitado) de <b>rejeito</b> (não há tecnologia economicamente viável de reaproveitamento).'
        ]
      },
      {
        h: 'Logística reversa e responsabilidade compartilhada',
        list: [
          'Sistemas obrigatórios (art. 33): agrotóxicos e embalagens, pilhas e baterias, pneus, óleos lubrificantes e embalagens, lâmpadas fluorescentes, eletroeletrônicos e seus componentes.',
          'Fabricantes, importadores, distribuidores e comerciantes devem estruturar sistemas; consumidores devem devolver nos pontos de coleta.',
          'Instrumentos: acordos setoriais, regulamentos e termos de compromisso.',
          'No Estado de São Paulo: Resolução SMA 45/2015 e Decisão de Diretoria CETESB 051/2024/P (logística reversa como condicionante de licença).'
        ],
        note: 'Logística reversa não é o mesmo que coleta seletiva: é o retorno de resíduos específicos ao setor empresarial para reaproveitamento ou destinação adequada.'
      },
      {
        h: 'Tecnologias de tratamento e destinação',
        list: [
          '<b>Aterro sanitário</b>: impermeabilização, drenagem de chorume e gases, monitoramento. <b>Aterro controlado</b>: cobertura sem impermeabilização adequada. <b>Lixão</b>: disposição inadequada, proibida.',
          '<b>Compostagem</b>: decomposição aeróbia da fração orgânica; gera composto e reduz volume.',
          '<b>Reciclagem</b>: transformação dos resíduos em novos produtos; depende de segregação na fonte.',
          '<b>Incineração</b>: redução de volume e destruição térmica; exige controle de emissões e tratamento de cinzas.',
          '<b>Coproscessamento</b>: uso de resíduos como combustível/matéria-prima em fornos industriais, com controle ambiental.',
          '<b>Biodigestão</b>: produção de biogás e digestato em ambiente anaeróbio.',
          '<b>Economia circular</b>: manter materiais em uso pelo maior tempo, reduzindo extração e descarte.'
        ]
      }
    ],
    slides: [
      { t: 'NBR 10004', b: ['Classe I: perigosos', 'Classe II A: não inertes', 'Classe II B: inertes', 'Classificação define manejo e destinação'] },
      { t: 'Ordem de prioridade', b: ['Não geração', 'Redução', 'Reutilização', 'Reciclagem', 'Tratamento', 'Disposição final de rejeitos'] },
      { t: 'PNRS', b: ['Responsabilidade compartilhada', 'Planos de resíduos', 'Coleta seletiva', 'Inclusão de catadores'] },
      { t: 'Logística reversa', b: ['Agrotóxicos, pilhas, pneus', 'Óleos, lâmpadas, eletrônicos', 'Acordos setoriais e termos', 'DD CETESB 051/2024/P em SP'] },
      { t: 'Tratamento e destinação', b: ['Aterro sanitário x controlado x lixão', 'Compostagem e reciclagem', 'Incineração e coprocessamento', 'Biodigestão e economia circular'] },
      { t: 'Pegadinhas', b: ['Resíduo ≠ rejeito', 'Coleta seletiva ≠ logística reversa', 'Aterro controlado não é sanitário', 'Ordem de prioridade não é livre escolha'] }
    ],
    videos: [
      { t: 'Resíduos sólidos: conceitos e PNRS', id: 'MiuIckYJfQY', ch: 'Programa Água Brasil', why: 'Explica resíduo, rejeito, coleta seletiva, logística reversa e responsabilidade compartilhada.' },
      { t: 'Logística reversa na PNRS', id: 'LUs7HK2a6J4', ch: 'Estratégia OAB / Prof. André Rocha', why: 'Detalha o art. 33 e os produtos sujeitos à logística reversa.' },
      { t: 'Plano de gerenciamento de resíduos', id: 'eoezbE_-Puo', ch: 'Valor Ambiental', why: 'Passo a passo do PGRS, útil para licenciamento e fiscalização.' },
      { t: 'Resíduos sólidos e controle externo', id: 'uENOHV_YCMM', ch: 'TCU', why: 'Panorama de implementação da PNRS e desafios de gestão.' }
    ],
    quiz: [
      {
        q: 'Um resíduo que apresenta característica de corrosividade é classificado, pela NBR 10004/2004, como:',
        o: ['Classe I — perigoso', 'Classe II A — não inerte', 'Classe II B — inerte', 'rejeito comum', 'resíduo orgânico'],
        a: 0,
        e: 'Corrosividade é uma das características de periculosidade (Classe I). As classes II A e II B são, respectivamente, não inertes e inertes.'
      },
      {
        q: 'A ordem de prioridade na gestão de resíduos sólidos prevista na PNRS é:',
        o: ['reciclagem, reutilização, redução, não geração, tratamento, disposição final', 'não geração, redução, reutilização, reciclagem, tratamento, disposição final', 'disposição final, tratamento, reciclagem, reutilização, redução, não geração', 'redução, reciclagem, não geração, reutilização, disposição final, tratamento', 'tratamento, não geração, redução, reciclagem, reutilização, disposição final'],
        a: 1,
        e: 'Art. 9º da Lei 12.305/2010: não geração, redução, reutilização, reciclagem, tratamento dos resíduos sólidos e disposição final ambientalmente adequada dos rejeitos.'
      },
      {
        q: 'A logística reversa, na PNRS, caracteriza-se por:',
        o: ['destinar todo resíduo urbano ao aterro', 'retornar resíduos específicos ao setor empresarial para reaproveitamento ou destinação adequada', 'substituir a coleta seletiva municipal', 'eliminar a responsabilidade do consumidor', 'ser obrigatória apenas para resíduos orgânicos'],
        a: 1,
        e: 'É o conjunto de ações para viabilizar a restituição de resíduos ao setor empresarial, para reaproveitamento em ciclos produtivos ou outra destinação ambientalmente adequada.'
      },
      {
        q: 'Sobre aterro sanitário, é correto afirmar que:',
        o: ['dispensa impermeabilização de base', 'deve ter drenagem de chorume e gases e monitoramento ambiental', 'é sinônimo de lixão controlado', 'não pode receber resíduos domiciliares', 'não exige licenciamento ambiental'],
        a: 1,
        e: 'O aterro sanitário exige impermeabilização, drenagem e tratamento de chorume, drenagem de biogás, cobertura e monitoramento. É licenciado e não se confunde com lixão.'
      },
      {
        q: 'O processo de decomposição aeróbia da fração orgânica dos resíduos, gerando composto utilizável, é:',
        o: ['incineração', 'pirólise', 'compostagem', 'coproscessamento', 'biodigestão anaeróbia'],
        a: 2,
        e: 'A compostagem é aeróbia e gera composto. A biodigestão é anaeróbia e gera biogás; incineração e pirólise são processos térmicos.'
      },
      {
        q: 'A diferença entre resíduo e rejeito, na PNRS, é que o rejeito:',
        o: ['tem sempre valor comercial', 'não apresenta tecnologia economicamente viável de reaproveitamento', 'é sempre perigoso', 'pode ser disposto em lixão', 'é sinônimo de resíduo orgânico'],
        a: 1,
        e: 'Rejeito é o resíduo que, após esgotadas as possibilidades de tratamento e recuperação, não apresenta outra possibilidade além da disposição final ambientalmente adequada.'
      }
    ]
  },

  {
    id: 'recursos-hidricos',
    code: 'RH',
    title: 'Recursos Hídricos e Efluentes Líquidos',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 10,
    about: 'Qualidade da água, poluição hídrica, PNRH/PERH, tratamento de água e esgoto, CONAMA 357/430 e normas de tanques sépticos.',
    tip: 'Domine as classes da CONAMA 357/2005 e as condições da 430/2011. Em tratamento, saiba a sequência ETA e os níveis de ETE.',
    resumo: [
      {
        h: 'Política de recursos hídricos',
        list: [
          '<b>Lei 9.433/1997 (PNRH)</b>: água como bem de domínio público, recurso natural limitado e dotado de valor econômico; usos múltiplos; bacia hidrográfica como unidade de gestão.',
          'Instrumentos: <b>planos de recursos hídricos</b>, <b>enquadramento dos corpos d’água</b>, <b>outorga</b>, <b>cobrança pelo uso</b> e <b>sistema de informações</b>.',
          'Órgãos: Conselho Nacional, ANA, conselhos estaduais, comitês de bacia e agências de água.',
          '<b>Lei estadual 7.663/1991 (PERH)</b>: Sistema Estadual de Recursos Hídricos, comitês e agências no Estado de São Paulo.',
          'Águas subterrâneas: Lei estadual 6.134/1988 e regulamentação; outorga e proteção de aquíferos.'
        ]
      },
      {
        h: 'Qualidade da água e poluição',
        list: [
          '<b>CONAMA 357/2005</b>: classifica águas doces (Especial, 1, 2, 3, 4), salobras (1, 2, 3) e salinas (1, 2, 3), conforme usos preponderantes.',
          'Classe Especial: usos mais nobres (abastecimento com desinfecção, preservação, recreação de contato primário etc.). Quanto maior o número, menos exigente o uso.',
          'Parâmetros: OD, DBO, DQO, pH, turbidez, temperatura, nutrientes (N, P), coliformes, metais, toxicidade.',
          '<b>CONAMA 430/2011</b>: condições e padrões de lançamento de efluentes. Exemplos: pH entre 5 e 9; temperatura inferior a 40 °C; sólidos sedimentáveis até 1 mL/L; óleos e graxas até 20 mg/L; DBO com remoção mínima de 60% e limite de 120 mg/L.',
          '<b>CONAMA 274/2000</b>: balneabilidade. <b>CONAMA 396/2008</b>: qualidade das águas subterrâneas.',
          'Poluição pontual (efluente industrial/doméstico) x difusa (agrotóxicos, drenagem urbana, fertilizantes).'
        ],
        key: 'CONAMA 357 classifica o corpo receptor; CONAMA 430 estabelece o padrão de lançamento. As duas devem ser lidas juntas.'
      },
      {
        h: 'Tratamento de água (ETA)',
        list: [
          'Etapas convencionais: <b>captação → coagulação → floculação → decantação → filtração → desinfecção → fluoretação → reservação/distribuição</b>.',
          'Coagulação: adição de coagulante (ex.: sulfato de alumínio) para desestabilizar partículas.',
          'Floculação: agitação lenta para formar flocos maiores.',
          'Decantação: sedimentação dos flocos. Filtração: retenção de partículas finas. Desinfecção: cloro, ozônio, UV.',
          'Tratamentos avançados: carvão ativado, membranas (micro/ultra/nano/osmose reversa), oxidação avançada, troca iônica.',
          'Portaria GM/MS de potabilidade define padrões microbiológicos, químicos e radioativos.'
        ]
      },
      {
        h: 'Tratamento de esgoto (ETE)',
        list: [
          '<b>Preliminar</b>: gradeamento, desarenação, remoção de gordura.',
          '<b>Primário</b>: decantação, remove sólidos suspensos e parte da matéria orgânica.',
          '<b>Secundário</b>: processos biológicos (lodo ativado, lagoas, UASB, filtros biológicos) removem DBO e nutrientes.',
          '<b>Terciário</b>: remoção de nutrientes, patógenos, metais; polimento para reúso.',
          'Subprodutos: lodo (adensamento, digestão, desidratação e destinação) e biogás.',
          'NBR 7229/1993 e NBR 13969/1997: projeto, construção e operação de tanques sépticos e unidades complementares.'
        ],
        note: 'Reator UASB é anaeróbio e produz biogás; lodo ativado é aeróbio. Lagoas podem ser anaeróbias, facultativas ou aeróbias.'
      }
    ],
    slides: [
      { t: 'PNRH', b: ['Lei 9.433/1997', 'Bacia como unidade de gestão', 'Instrumentos: planos, enquadramento, outorga, cobrança, informações', 'Usos múltiplos e valor econômico'] },
      { t: 'CONAMA 357', b: ['Águas doces: Especial, 1, 2, 3, 4', 'Salobras e salinas: 1, 2, 3', 'Classes definem usos preponderantes', 'Parâmetros: OD, DBO, pH, nutrientes, toxicidade'] },
      { t: 'CONAMA 430', b: ['Padrões de lançamento', 'pH 5–9', 'Temperatura < 40 °C', 'DBO: remoção mínima 60% e limite 120 mg/L'] },
      { t: 'ETA', b: ['Coagulação', 'Floculação', 'Decantação e filtração', 'Desinfecção e fluoretação'] },
      { t: 'ETE', b: ['Preliminar: gradeamento e desarenação', 'Primário: decantação', 'Secundário: biológico', 'Terciário: polimento e reúso'] },
      { t: 'Tanques sépticos', b: ['NBR 7229/1993', 'NBR 13969/1997', 'Fossa + unidades complementares', 'Manutenção e limpeza periódica'] }
    ],
    videos: [
      { t: 'Tratamento de esgoto: visão geral', id: '0Uctgpkg_a4', ch: 'AleX vídeos', why: 'Mostra as fases líquida e sólida de uma ETE e as unidades do processo.' },
      { t: 'Como é feito o tratamento de esgoto', id: 'IAyu0JMb_1U', ch: 'Manual do Mundo', why: 'Aula de campo sobre lodo ativado, decantação, digestão e desinfecção.' },
      { t: 'Sistemas de abastecimento de água e ETA', id: 'Hw0sLqgNXWs', ch: 'Prof. Adacto Ottoni (UERJ)', why: 'Explica captação, tratamento convencional e distribuição de água.' },
      { t: 'Drenagem urbana', id: 'q-n2WQpbECk', ch: 'Prof. Adacto Ottoni (UERJ)', why: 'Complementa a parte de águas pluviais e manejo urbano.' }
    ],
    quiz: [
      {
        q: 'A sequência típica de uma estação de tratamento de água convencional é:',
        o: ['filtração → coagulação → decantação → floculação → desinfecção', 'coagulação → floculação → decantação → filtração → desinfecção', 'decantação → filtração → coagulação → floculação → desinfecção', 'floculação → coagulação → filtração → decantação → desinfecção', 'desinfecção → coagulação → floculação → filtração → decantação'],
        a: 1,
        e: 'A ETA convencional segue coagulação, floculação, decantação, filtração e desinfecção (com fluoretação e reservação na sequência).'
      },
      {
        q: 'Segundo a CONAMA 357/2005, as águas doces são classificadas em:',
        o: ['Especial, 1, 2 e 3', 'Especial, 1, 2, 3 e 4', '1, 2, 3 e 4', 'Especial, A, B e C', 'Doce, salobra e salina'],
        a: 1,
        e: 'Águas doces: Especial, 1, 2, 3 e 4. Salobras e salinas: 1, 2 e 3.'
      },
      {
        q: 'Sobre o lançamento de efluentes pela CONAMA 430/2011, é correto afirmar que:',
        o: ['permite pH entre 2 e 12', 'exige pH entre 5 e 9, entre outras condições', 'dispensa tratamento para DBO', 'permite temperatura de até 80 °C', 'aplica-se apenas a efluentes industriais'],
        a: 1,
        e: 'A 430 estabelece pH entre 5 e 9, temperatura inferior a 40 °C, limites de sólidos, óleos e graxas, DBO e outros parâmetros, para efluentes em geral.'
      },
      {
        q: 'A unidade de ETE que promove remoção de sólidos grosseiros e areia é a etapa:',
        o: ['preliminar', 'primária', 'secundária', 'terciária', 'de desinfecção'],
        a: 0,
        e: 'Gradeamento, desarenação e remoção de gordura compõem o tratamento preliminar.'
      },
      {
        q: 'A outorga de direito de uso de recursos hídricos é instrumento da PNRH que:',
        o: ['substitui o licenciamento ambiental', 'autoriza o uso da água, com condicionantes e prazos', 'cobra pelo uso da água', 'classifica os corpos d’água', 'define os planos de bacia'],
        a: 1,
        e: 'A outorga autoriza o uso (captação, lançamento, obras) e é um dos instrumentos da Lei 9.433/1997. A cobrança é outro instrumento; o enquadramento é outro.'
      },
      {
        q: 'As NBR 7229/1993 e NBR 13969/1997 tratam, respectivamente, de:',
        o: ['aterros e incineração', 'tanques sépticos e unidades complementares de tratamento', 'água potável e reúso industrial', 'lodo ativado e lagoas', 'drenagem urbana e esgoto'],
        a: 1,
        e: 'A NBR 7229 trata do projeto, construção e operação de tanques sépticos; a NBR 13969 trata das unidades complementares e disposição final dos efluentes.'
      }
    ]
  },

  {
    id: 'emissoes',
    code: 'ATM',
    title: 'Emissões Atmosféricas',
    area: 'Específico',
    priority: 'Alta',
    hours: 8,
    about: 'Poluentes, fontes, qualidade do ar, controle de emissões, CONAMA 382/436/491/506 e normas paulistas.',
    tip: 'Separe padrão de qualidade do ar (concentração no ambiente) de limite de emissão (na fonte). A 382 é para fontes novas; a 436, para antigas.',
    resumo: [
      {
        h: 'Conceitos e poluentes',
        list: [
          'A atmosfera é dividida em troposfera, estratosfera, mesosfera, termosfera e exosfera. Os fenômenos de poluição e clima ocorrem principalmente na troposfera.',
          '<b>Poluentes primários</b>: emitidos diretamente (MP, SO₂, NOx, CO, COV). <b>Secundários</b>: formados na atmosfera (ozônio troposférico, PAN, ácido sulfúrico).',
          'Material particulado: PTS, MP10 (≤10 µm) e MP2,5 (≤2,5 µm); quanto menor, maior o potencial de atingir alvéolos.',
          'Efeitos: problemas respiratórios, chuva ácida (SO₂/NOx), smog fotoquímico (NOx + COV + luz), redução de visibilidade, danos a materiais e ecossistemas.'
        ]
      },
      {
        h: 'Qualidade do ar x emissões',
        list: [
          '<b>Padrão de qualidade do ar</b>: concentração máxima no ar ambiente, associada a tempo de exposição, para proteger saúde e meio ambiente.',
          '<b>Limite máximo de emissão (LME)</b>: quantidade máxima que uma fonte pode lançar.',
          '<b>CONAMA 382/2006</b>: LME para fontes fixas novas (licença de instalação solicitada após 02/01/2007).',
          '<b>CONAMA 436/2011</b>: LME para fontes fixas antigas (instaladas ou com LI requerida antes de 02/01/2007).',
          '<b>CONAMA 491/2018</b>: padrões de qualidade do ar, com padrões intermediários e final; parte foi revista pela <b>CONAMA 506/2024</b>, que atualiza os padrões nacionais.',
          'No Estado de São Paulo: Decreto 59.113/2013 e atualizações; PREFE 2014 e guias de Melhor Tecnologia Prática Disponível (MTPD), Decisão de Diretoria 133/2017/C.'
        ],
        key: '382 = fontes novas. 436 = fontes antigas. 491/2018 e 506/2024 = padrões de qualidade do ar (não são limites de chaminé).'
      },
      {
        h: 'Fontes e controle',
        list: [
          'Fontes fixas: indústrias, caldeiras, fornos, incineradores, termelétricas. Fontes móveis: veículos. Fontes fugitivas: vazamentos, poeira, tanques.',
          'Equipamentos de controle: <b>ciclones</b> (particulado grosso), <b>filtros de mangas</b> (particulado fino), <b>precipitadores eletrostáticos</b> (particulado), <b>lavadores de gases/scrubbers</b> (gases e particulado), <b>adsorção com carvão ativado</b> (COV), <b>SCR/SNCR</b> (NOx).',
          'Medidas de prevenção: substituição de combustível, eficiência energética, processo mais limpo, manutenção, segregação de correntes.',
          'Monitoramento: amostragem descontínua ou contínua (CEMS), conforme exigência do órgão ambiental.'
        ],
        note: 'Ciclone não é indicado para particulado fino; para MP2,5, filtro de mangas ou precipitador eletrostático têm maior eficiência.'
      },
      {
        h: 'Dispersão e meteorologia',
        list: [
          'A dispersão depende de vento, estabilidade atmosférica, temperatura, umidade e relevo.',
          '<b>Inversão térmica</b>: ar quente sobre ar frio dificulta a dispersão e concentra poluentes próximos ao solo.',
          'Chaminés altas reduzem concentração no solo, mas não eliminam a emissão.',
          'Estudos de dispersão usam modelos gaussianos e dados meteorológicos.'
        ]
      }
    ],
    slides: [
      { t: 'Poluentes', b: ['Primários x secundários', 'MP, SO₂, NOx, CO, COV, O₃', 'MP10 e MP2,5', 'Ozônio troposférico é secundário'] },
      { t: 'Qualidade x emissão', b: ['Padrão de qualidade: ar ambiente', 'LME: na fonte', '382: fontes novas', '436: fontes antigas'] },
      { t: 'Normas de qualidade do ar', b: ['CONAMA 491/2018', 'CONAMA 506/2024', 'Decreto SP 59.113/2013', 'Padrões intermediários e final'] },
      { t: 'Controle', b: ['Ciclone: grosso', 'Filtro de mangas: fino', 'Precipitador eletrostático', 'Scrubber e SCR/SNCR'] },
      { t: 'Meteorologia', b: ['Vento e estabilidade', 'Inversão térmica', 'Chaminé alta dispersa, não elimina', 'Modelos gaussianos'] }
    ],
    videos: [
      { t: 'Engenharia ambiental: qualidade do ar e emissões', id: 'o_T-DGHrCM8', ch: 'Estratégia Concursos', why: 'Passa por CONAMA 491, 436, 382 e controle de poluição atmosférica.' },
      { t: 'Poluição atmosférica e controle de emissões', search: 'poluição atmosférica controle emissões fontes fixas ciclone filtro de mangas aula', ch: 'Busca curada no YouTube', why: 'Equipamentos de controle e conceitos de dispersão.' },
      { t: 'Padrões de qualidade do ar: 491 e 506', search: 'CONAMA 491/2018 CONAMA 506/2024 padrões qualidade do ar aula', ch: 'Busca curada no YouTube', why: 'Atualização normativa e diferenças entre padrões.' }
    ],
    quiz: [
      {
        q: 'A diferença entre padrão de qualidade do ar e limite máximo de emissão é que:',
        o: ['ambos medem a concentração na chaminé', 'o padrão de qualidade se refere ao ar ambiente e o limite de emissão à fonte', 'o limite de emissão se refere ao ar ambiente', 'o padrão de qualidade só existe para veículos', 'não há diferença legal'],
        a: 1,
        e: 'Padrão de qualidade do ar é a concentração no ambiente; limite máximo de emissão é a quantidade permitida na saída da fonte.'
      },
      {
        q: 'A Resolução CONAMA 382/2006 estabelece limites de emissão para:',
        o: ['fontes fixas novas, com LI solicitada após 02/01/2007', 'fontes fixas antigas, anteriores a 02/01/2007', 'apenas veículos automotores', 'padrões de qualidade do ar', 'águas subterrâneas'],
        a: 0,
        e: 'A 382 aplica-se a fontes fixas novas. A 436/2011 complementa para fontes antigas (instaladas ou com LI requerida antes de 02/01/2007).'
      },
      {
        q: 'O ozônio troposférico é classificado como poluente:',
        o: ['primário, emitido diretamente por veículos', 'secundário, formado por reações entre NOx e compostos orgânicos voláteis sob luz solar', 'inerte, sem efeitos à saúde', 'exclusivamente industrial', 'particulado'],
        a: 1,
        e: 'O O₃ troposférico é secundário, formado em reações fotoquímicas envolvendo NOx e COV. Na estratosfera, porém, é benéfico (camada de ozônio).'
      },
      {
        q: 'Para remoção de material particulado fino em uma chaminé industrial, o equipamento mais adequado entre os listados é:',
        o: ['ciclone de grande diâmetro', 'filtro de mangas', 'caixa de decantação', 'vala de infiltração', 'lagoa anaeróbia'],
        a: 1,
        e: 'Filtros de mangas retêm partículas finas com alta eficiência. Ciclones são mais eficientes para partículas grossas.'
      },
      {
        q: 'A inversão térmica favorece:',
        o: ['a dispersão rápida dos poluentes', 'a concentração de poluentes junto ao solo', 'a formação de chuvas ácidas apenas', 'a redução da temperatura global', 'a eliminação do ozônio troposférico'],
        a: 1,
        e: 'Na inversão térmica, o ar quente fica sobre o ar frio e funciona como tampa, dificultando a dispersão e concentrando poluentes próximos ao solo.'
      },
      {
        q: 'A Resolução CONAMA 506/2024 trata de:',
        o: ['padrões nacionais de qualidade do ar', 'limites de emissão de veículos', 'áreas contaminadas', 'recursos hídricos', 'resíduos sólidos'],
        a: 0,
        e: 'A 506/2024 atualiza os padrões nacionais de qualidade do ar, revendo parcialmente a CONAMA 491/2018.'
      }
    ]
  }
);
