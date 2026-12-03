/* Módulos específicos 7-12 */
window.COURSE_MODULES = window.COURSE_MODULES || [];

window.COURSE_MODULES.push(
  {
    id: 'hidrologia',
    code: 'HID',
    title: 'Hidrologia Básica',
    area: 'Específico',
    priority: 'Alta',
    hours: 6,
    about: 'Ciclo hidrológico, bacia hidrográfica, área de drenagem, pluviometria, fluviometria e curva-chave.',
    tip: 'Diferencie divisor topográfico de freático, e pluviometria (chuva) de fluviometria (vazão/nível). Entenda a curva-chave: cota → vazão.',
    resumo: [
      {
        h: 'Ciclo hidrológico',
        p: 'A água circula entre atmosfera, superfície e subsolo por evaporação, transpiração, condensação, precipitação, infiltração, escoamento superficial e subterrâneo. Na escala do planeta o ciclo é fechado; na escala da bacia é aberto (entradas e saídas).',
        list: [
          'Balanço hídrico simplificado: P = Q + ET + ΔS (precipitação = escoamento + evapotranspiração + variação de armazenamento).',
          'Evapotranspiração = evaporação + transpiração.',
          'Interceptação: parte da chuva fica retida na vegetação e evapora.',
          'Infiltração e percolação recarregam o aquífero; escoamento de base alimenta o rio na estiagem.'
        ],
        key: 'Em bacia hidrográfica, a equação do balanço hídrico é a chave para questões de disponibilidade.'
      },
      {
        h: 'Bacia hidrográfica',
        list: [
          'Área de captação natural que converge os escoamentos para um único ponto de saída: o <b>exutório</b>.',
          '<b>Divisor topográfico</b>: definido pelo relevo. <b>Divisor freático/subterrâneo</b>: definido pela geologia e pelo lençol.',
          'A área de drenagem é a área delimitada pelos divisores; pode ser medida em mapa, carta topográfica ou SIG.',
          'Morfometria: área, perímetro, comprimento do rio principal, densidade de drenagem, coeficiente de compacidade, fator de forma.',
          'Cursos d’água: perenes (água todo o ano), intermitentes (secam na estiagem) e efêmeros (só após chuva).'
        ]
      },
      {
        h: 'Pluviometria',
        list: [
          'Mede a chuva com pluviômetros (leitura manual) e pluviógrafos (registro contínuo).',
          'Unidades: mm (1 mm = 1 L/m²).',
          'Precipitação média na bacia: média aritmética, método de Thiessen (polígonos) e isoietas (interpolação de curvas de igual chuva).',
          'Thiessen pondera pela área de influência de cada posto; isoietas consideram o relevo.',
          'Séries históricas permitem calcular chuva média, intensidade, período de retorno e curvas IDF.'
        ],
        note: 'Chuva de projeto não é a maior chuva já registrada: é a chuva associada a um período de retorno escolhido.'
      },
      {
        h: 'Fluviometria',
        list: [
          'Mede nível (cota) e vazão dos rios. Réguas linimétricas medem cota; molinetes e ADCP medem velocidade; a vazão é Q = A × v.',
          '<b>Curva-chave</b>: relação cota-vazão construída com medições de campo; permite estimar vazão continuamente a partir da cota.',
          'Hidrograma: gráfico de vazão ao longo do tempo; mostra tempo de concentração, pico e recessão.',
          'Tempo de concentração: tempo para a água da parte mais distante da bacia chegar ao exutório.',
          'Coeficiente de escoamento (runoff): fração da chuva que vira escoamento superficial; depende de solo, cobertura, declividade e urbanização.'
        ]
      }
    ],
    slides: [
      { t: 'Ciclo hidrológico', b: ['Evaporação e transpiração', 'Condensação e precipitação', 'Infiltração e percolação', 'Escoamento superficial e subterrâneo'] },
      { t: 'Balanço hídrico', b: ['P = Q + ET + ΔS', 'Bacia é sistema aberto', 'Escoamento de base na estiagem', 'Interceptação e armazenamento'] },
      { t: 'Bacia hidrográfica', b: ['Exutório: ponto de saída', 'Divisor topográfico x freático', 'Área de drenagem', 'Perenes, intermitentes e efêmeros'] },
      { t: 'Pluviometria', b: ['Pluviômetro e pluviógrafo', 'mm = L/m²', 'Média aritmética, Thiessen e isoietas', 'Período de retorno e IDF'] },
      { t: 'Fluviometria', b: ['Cota e vazão', 'Q = A × v', 'Curva-chave', 'Hidrograma e tempo de concentração'] }
    ],
    videos: [
      { t: 'Curso de hidrologia básica (ANA)', id: 'IuY4po-Oaa8', ch: 'ANA - Agência Nacional de Águas', why: 'Aula oficial sobre ciclo hidrológico, medições e curva-chave.' },
      { t: 'Bacias hidrográficas e morfometria', id: 'NF88PFtrN0M', ch: 'Bora Aprender: Meio Ambiente', why: 'Definições, divisores, hierarquia fluvial e cálculo de densidade de drenagem.' },
      { t: 'O que são bacias hidrográficas', id: 'OtUuK6nELGg', ch: 'Agência das Bacias PCJ', why: 'Visão introdutória e aplicada de bacia como unidade de gestão.' }
    ],
    quiz: [
      {
        q: 'O ponto de saída de uma bacia hidrográfica, onde se convergem os escoamentos, é denominado:',
        o: ['divisor topográfico', 'exutório', 'talvegue', 'aquífero', 'interflúvio'],
        a: 1,
        e: 'O exutório é a seção de referência onde toda a água drenada pela bacia converge. O divisor delimita a bacia; o talvegue é a linha de maior profundidade do leito.'
      },
      {
        q: 'A diferença entre divisor topográfico e divisor freático está em que o freático é definido:',
        o: ['pela linha de cumeada do relevo', 'pela estrutura geológica e pelo lençol subterrâneo', 'pela vazão do rio principal', 'pela precipitação média', 'pelo uso do solo'],
        a: 1,
        e: 'O divisor topográfico é condicionado pelo relevo; o freático (ou subterrâneo) é determinado pela geologia e pelo nível do lençol, podendo não coincidir com o topográfico.'
      },
      {
        q: 'O método de Thiessen é utilizado para:',
        o: ['medir a vazão de um rio', 'estimar a precipitação média em uma bacia ponderando postos por área de influência', 'calcular o tempo de concentração', 'determinar a curva-chave', 'medir a infiltração no solo'],
        a: 1,
        e: 'Thiessen usa polígonos de influência para ponderar a chuva de cada posto pela área que ele representa na bacia.'
      },
      {
        q: 'A curva-chave de uma estação fluviométrica relaciona:',
        o: ['chuva e vazão', 'cota e vazão', 'temperatura e evaporação', 'área e precipitação', 'vazão e tempo de retorno'],
        a: 1,
        e: 'A curva-chave é a relação entre nível (cota) e vazão, construída a partir de medições, permitindo estimar a vazão pela leitura de régua.'
      },
      {
        q: 'No balanço hídrico de uma bacia, a equação simplificada é:',
        o: ['P = Q − ET + ΔS', 'P = Q + ET + ΔS', 'Q = P + ET − ΔS', 'ET = P + Q + ΔS', 'ΔS = P + Q + ET'],
        a: 1,
        e: 'A precipitação (P) é distribuída em escoamento (Q), evapotranspiração (ET) e variação de armazenamento (ΔS): P = Q + ET + ΔS.'
      }
    ]
  },

  {
    id: 'clima',
    code: 'CLI',
    title: 'Mudanças Climáticas',
    area: 'Específico',
    priority: 'Alta',
    hours: 7,
    about: 'Efeito estufa, gases, mitigação, adaptação, Acordo de Paris, PNMC, PEMC, transição energética e mercado de carbono.',
    tip: 'Diferencie mitigação (reduzir emissões/aumentar sumidouros) de adaptação (reduzir vulnerabilidade). Saiba as metas do Acordo de Paris.',
    resumo: [
      {
        h: 'Efeito estufa e gases',
        p: 'O efeito estufa é natural: gases atmosféricos retêm parte da radiação infravermelha e mantêm a temperatura média da Terra. A intensificação antrópica ocorre pelo aumento da concentração desses gases.',
        list: [
          'Principais GEE: <b>CO₂</b> (combustão, desmatamento), <b>CH₄</b> (pecuária, aterros, arroz), <b>N₂O</b> (fertilizantes, combustão), <b>SF₆</b>, <b>HFCs</b> e <b>PFCs</b>.',
          'Cada gás tem potencial de aquecimento global (GWP) relativo ao CO₂; o CO₂ equivalente (CO₂e) padroniza inventários.',
          'Setores: energia, transporte, indústria, agropecuária, uso da terra e resíduos.',
          'O IPCC avalia a ciência e aponta responsabilidade humana inequívoca no aquecimento observado.'
        ]
      },
      {
        h: 'Mitigação, adaptação e vulnerabilidade',
        list: [
          '<b>Mitigação</b>: reduzir emissões e aumentar sumidouros (florestas, CCS, energias renováveis, eficiência).',
          '<b>Adaptação</b>: reduzir vulnerabilidade e aumentar resiliência (drenagem urbana, agricultura adaptada, alerta de desastres, infraestrutura).',
          '<b>Vulnerabilidade</b> = exposição + sensibilidade − capacidade adaptativa.',
          'Transição energética para baixo carbono: solar, eólica, biomassa, hidrelétrica, hidrogênio verde, eficiência e electrificação.',
          'Instrumentos econômicos: mercado regulado de carbono, créditos, taxação e pagamento por serviços ambientais.'
        ],
        key: 'Mitigação ataca a causa (emissões). Adaptação ataca a consequência (impactos).'
      },
      {
        h: 'Acordo de Paris e governança',
        list: [
          'Adotado em 2015 (COP21), no âmbito da UNFCCC; objetivo de limitar o aquecimento bem abaixo de 2 °C e buscar 1,5 °C em relação ao período pré-industrial.',
          'Cada país apresenta NDC (Contribuição Nacionalmente Determinada), com metas e atualizações periódicas.',
          'Princípio das responsabilidades comuns, porém diferenciadas, e capacidades respectivas.',
          'Mecanismos de transparência, financiamento climático, adaptação e perdas e danos.',
          'No Brasil: <b>PNMC (Lei 12.187/2009)</b>, <b>PEMC-SP (Lei 13.798/2009)</b> e <b>SBCE (Lei 15.042/2024)</b> — Sistema Brasileiro de Comércio de Emissões.'
        ],
        note: 'O Brasil tem metas de redução e compromissos setoriais; a PNMC instituiu a Política Nacional sobre Mudança do Clima e previu instrumentos econômicos.'
      },
      {
        h: 'Políticas e instrumentos',
        list: [
          'PNMC: princípios, diretrizes, objetivos e instrumentos; inventários e planos setoriais.',
          'PEMC-SP: política estadual com metas, programas e articulação com municípios; regulamentação estadual.',
          'Plano Clima, planos setoriais de mitigação e adaptação, inventários nacionais e estaduais.',
          'Mercado de carbono: limite de emissões (cap), permissões negociáveis, MRV (monitoramento, relato e verificação).',
          'Pagamento por Serviços Ambientais (Lei 14.119/2021) e recuperação de vegetação nativa contribuem para mitigação.'
        ]
      }
    ],
    slides: [
      { t: 'Efeito estufa', b: ['Fenômeno natural', 'Intensificação antrópica', 'CO₂, CH₄, N₂O, SF₆, HFC/PFC', 'CO₂ equivalente'] },
      { t: 'Mitigação x adaptação', b: ['Mitigação: reduzir emissões', 'Adaptação: reduzir vulnerabilidade', 'Vulnerabilidade = exposição + sensibilidade − capacidade', 'Resiliência'] },
      { t: 'Acordo de Paris', b: ['COP21, 2015', 'Abaixo de 2 °C e busca de 1,5 °C', 'NDCs e transparência', 'Responsabilidades diferenciadas'] },
      { t: 'Brasil e São Paulo', b: ['PNMC: Lei 12.187/2009', 'PEMC: Lei 13.798/2009', 'SBCE: Lei 15.042/2024', 'Inventários e planos setoriais'] },
      { t: 'Transição energética', b: ['Renováveis e eficiência', 'Electrificação', 'Hidrogênio verde', 'Mercado de carbono e PSA'] }
    ],
    videos: [
      { t: 'Mudanças climáticas: efeito estufa e Acordo de Paris', search: 'mudanças climáticas efeito estufa Acordo de Paris aula concurso ambiental', ch: 'Busca curada no YouTube', why: 'Base científica e política internacional.' },
      { t: 'Política Nacional sobre Mudança do Clima', search: 'Lei 12.187/2009 Política Nacional sobre Mudança do Clima aula', ch: 'Busca curada no YouTube', why: 'Lei seca e instrumentos da PNMC.' },
      { t: 'Mercado de carbono e transição energética', search: 'mercado de carbono Lei 15.042/2024 transição energética aula', ch: 'Busca curada no YouTube', why: 'Atualização normativa e instrumentos econômicos.' }
    ],
    quiz: [
      {
        q: 'A diferença entre mitigação e adaptação é que a mitigação:',
        o: ['reduz a vulnerabilidade aos impactos já existentes', 'reduz emissões e aumenta sumidouros de gases de efeito estufa', 'aumenta a exposição aos riscos climáticos', 'substitui a política de recursos hídricos', 'é exclusiva de países desenvolvidos'],
        a: 1,
        e: 'Mitigação atua nas causas (emissões/sumidouros); adaptação atua nos impactos e na vulnerabilidade.'
      },
      {
        q: 'O Acordo de Paris, no âmbito da UNFCCC, tem como objetivo central:',
        o: ['eliminar todo o uso de combustíveis fósseis até 2030', 'limitar o aquecimento bem abaixo de 2 °C e buscar 1,5 °C', 'criar um imposto global sobre o carbono', 'proibir o desmatamento apenas na Amazônia', 'substituir as NDCs por metas únicas'],
        a: 1,
        e: 'O Acordo busca manter o aumento da temperatura bem abaixo de 2 °C em relação ao pré-industrial, com esforços para 1,5 °C, por meio de NDCs.'
      },
      {
        q: 'A Política Nacional sobre Mudança do Clima é instituída pela:',
        o: ['Lei 9.433/1997', 'Lei 12.187/2009', 'Lei 12.305/2010', 'Lei 13.798/2009', 'Lei 15.042/2024'],
        a: 1,
        e: 'A PNMC é a Lei 12.187/2009. A Lei 13.798/2009 é a Política Estadual de Mudanças Climáticas de São Paulo; a 15.042/2024 cria o SBCE.'
      },
      {
        q: 'O gás de efeito estufa com maior potencial de aquecimento global por unidade de massa, entre os listados, é:',
        o: ['CO₂', 'CH₄', 'N₂O', 'SF₆', 'O₂'],
        a: 3,
        e: 'O SF₆ tem GWP altíssimo (milhares de vezes o CO₂). O O₂ não é gás de efeito estufa. A ordem de GWP: CO₂ < CH₄ < N₂O < SF₆.'
      },
      {
        q: 'A Lei 15.042/2024 institui no Brasil:',
        o: ['o Sistema Brasileiro de Comércio de Emissões', 'a Política Nacional de Resíduos Sólidos', 'o Cadastro Ambiental Rural', 'a Política Nacional de Recursos Hídricos', 'o licenciamento por adesão e compromisso'],
        a: 0,
        e: 'A Lei 15.042/2024 cria o SBCE, mercado regulado de carbono brasileiro, com regras de MRV e permissões de emissão.'
      },
      {
        q: 'A transição energética para baixo carbono inclui, entre outras medidas:',
        o: ['aumento do uso de carvão mineral', 'eficiência energética e ampliação de fontes renováveis', 'redução da participação de energia solar', 'eliminação da biomassa', 'aumento do desmatamento'],
        a: 1,
        e: 'A transição combina eficiência, renováveis (solar, eólica, biomassa), electrificação e modernização da infraestrutura.'
      }
    ]
  },

  {
    id: 'prevencao',
    code: 'PRE',
    title: 'Prevenção da Poluição e Uso Racional de Recursos',
    area: 'Específico',
    priority: 'Média',
    hours: 6,
    about: 'Produção mais limpa, ecoeficiência, substâncias químicas, eficiência energética e fontes renováveis.',
    tip: 'Prevenção atua na fonte antes de gerar o resíduo. Não confunda com controle no fim de tubo (tratamento).',
    resumo: [
      {
        h: 'Prevenção e produção mais limpa',
        list: [
          '<b>Prevenção da poluição</b>: evitar ou reduzir a geração na fonte, por mudança de processo, insumos, tecnologia e gestão.',
          '<b>Produção mais limpa (P+L)</b>: aplicação contínua de estratégia preventiva a processos, produtos e serviços para aumentar eficiência e reduzir riscos.',
          'Hierarquia: evitar → reduzir → reutilizar → reciclar → recuperar → tratar → dispor.',
          'Ferramentas: análise de fluxo de materiais, ecoeficiência, ACV (avaliação de ciclo de vida), benchmarking, indicadores.',
          'Controle “fim de tubo” trata o que já foi gerado; P+L evita gerar.'
        ],
        key: 'P+L é preventiva e integrada ao processo. Fim de tubo é corretivo.'
      },
      {
        h: 'Uso racional e ecoeficiência',
        list: [
          'Ecoeficiência: produzir mais valor com menos recursos e menos impactos.',
          'Uso racional de água: reúso, redução de perdas, medição, captação de chuva, fechamento de circuitos.',
          'Uso racional de materiais: design durável, reparabilidade, modularidade, substituição de insumos perigosos.',
          'Eficiência energética: iluminação, motores, recuperação de calor, cogeração, automação, gestão de energia.',
          'Fontes renováveis: solar, eólica, biomassa, hidráulica, geotérmica, hidrogênio verde.'
        ]
      },
      {
        h: 'Substâncias químicas e segurança',
        list: [
          'Perigos: inflamabilidade, corrosividade, reatividade, toxicidade, patogenicidade, radioatividade.',
          'FISPQ/FDS: ficha de informações de segurança de produtos químicos; rótulos com pictogramas GHS.',
          'Armazenamento: compatibilidade, ventilação, contenção secundária, sinalização e treinamento.',
          'Transporte: classificação de risco, documentação, EPI/EPC e plano de emergência.',
          'Substituição de substâncias perigosas é medida preventiva prioritária.'
        ],
        note: 'A FISPQ não é “bula”: reúne identidade, perigos, primeiros socorros, combate a incêndio, manuseio, armazenamento e descarte.'
      }
    ],
    slides: [
      { t: 'Prevenção x controle', b: ['Prevenção: na fonte', 'Controle: fim de tubo', 'P+L: preventiva e contínua', 'Hierarquia de resíduos'] },
      { t: 'Ecoeficiência', b: ['Mais valor, menos recursos', 'Indicadores e ACV', 'Uso racional de água e materiais', 'Design durável e reparável'] },
      { t: 'Eficiência energética', b: ['Motores e iluminação', 'Recuperação de calor', 'Cogeração', 'Gestão e automação'] },
      { t: 'Energias renováveis', b: ['Solar e eólica', 'Biomassa e hidráulica', 'Geotérmica', 'Hidrogênio verde'] },
      { t: 'Segurança química', b: ['FISPQ e GHS', 'Compatibilidade de armazenamento', 'Contenção secundária', 'Treinamento e emergência'] }
    ],
    videos: [
      { t: 'Produção mais limpa e prevenção da poluição', search: 'produção mais limpa prevenção da poluição ecoeficiência aula', ch: 'Busca curada no YouTube', why: 'Conceitos e exemplos de aplicação industrial.' },
      { t: 'Eficiência energética e fontes renováveis', search: 'eficiência energética fontes renováveis matriz energética aula concurso', ch: 'Busca curada no YouTube', why: 'Panorama da matriz e medidas de eficiência.' },
      { t: 'Segurança química e FISPQ', search: 'FISPQ GHS segurança química armazenamento produtos perigosos aula', ch: 'Busca curada no YouTube', why: 'Perigos, rotulagem e boas práticas de manuseio.' }
    ],
    quiz: [
      {
        q: 'A produção mais limpa se diferencia do controle de poluição “fim de tubo” porque:',
        o: ['trata o efluente após a geração', 'atua preventivamente na fonte, evitando a geração', 'substitui o licenciamento ambiental', 'é aplicável apenas a resíduos sólidos', 'aumenta a geração de resíduos'],
        a: 1,
        e: 'P+L é preventiva: muda processo, insumos e gestão para evitar a geração. O controle fim de tubo trata a emissão já gerada.'
      },
      {
        q: 'A ecoeficiência busca:',
        o: ['aumentar o consumo de recursos por unidade produzida', 'produzir mais valor com menos recursos e menos impactos', 'eliminar toda a reciclagem', 'priorizar a disposição final', 'substituir indicadores por metas qualitativas'],
        a: 1,
        e: 'Ecoeficiência relaciona valor econômico com menor uso de recursos e menor impacto ambiental.'
      },
      {
        q: 'A FISPQ (Ficha de Informações de Segurança de Produtos Químicos) tem como finalidade:',
        o: ['substituir o rótulo do produto', 'reunir informações sobre perigos, manuseio, armazenamento e emergência', 'definir o preço do produto', 'autorizar o transporte internacional', 'classificar resíduos sólidos'],
        a: 1,
        e: 'A FISPQ fornece informações de segurança ao longo do ciclo de vida do produto químico, incluindo primeiros socorros, combate a incêndio e descarte.'
      },
      {
        q: 'Entre as medidas de uso racional da água na indústria, destaca-se:',
        o: ['aumento de perdas na rede', 'reúso e fechamento de circuitos', 'descarte de água tratada', 'eliminação da medição', 'maior captação sem outorga'],
        a: 1,
        e: 'Reúso, fechamento de circuitos, medição e redução de perdas são medidas clássicas de uso racional.'
      },
      {
        q: 'A substituição de um solvente tóxico por outro de menor periculosidade é exemplo de:',
        o: ['medida corretiva de fim de tubo', 'prevenção da poluição na fonte', 'disposição final adequada', 'compensação ambiental', 'remediação de solo'],
        a: 1,
        e: 'Substituir insumos perigosos evita o risco antes de ele ser gerado: medida preventiva na fonte.'
      }
    ]
  },

  {
    id: 'riscos',
    code: 'RIS',
    title: 'Análise e Gerenciamento de Riscos Tecnológicos',
    area: 'Específico',
    priority: 'Alta',
    hours: 8,
    about: 'Perigo x risco, técnicas de identificação, efeitos físicos, frequência, risco individual e social, PGR, PAE e P4.261.',
    tip: 'Risco = probabilidade × consequência. Domine as técnicas (HAZOP, APR, What-if, FMEA, árvore de falhas) e o conteúdo do PGR/PAE.',
    resumo: [
      {
        h: 'Conceitos fundamentais',
        list: [
          '<b>Perigo</b>: propriedade ou condição intrínseca capaz de causar dano. <b>Risco</b>: combinação de probabilidade/frequência e severidade/consequência.',
          'Risco = f(probabilidade, consequência). Reduzir risco = reduzir frequência e/ou consequência.',
          'Acidente de origem tecnológica: evento indesejado em instalação/atividade com produtos perigosos.',
          'Riscos podem ser individuais (uma pessoa) ou sociais (coletividade); curvas F-N relacionam frequência e número de vítimas.'
        ],
        key: 'Perigo existe mesmo sem risco (ex.: tanque de gasolina vazio). Risco depende de exposição e cenário.'
      },
      {
        h: 'Técnicas de identificação e análise',
        list: [
          '<b>APR</b>: análise preliminar de riscos; identifica perigos e medidas em fase inicial.',
          '<b>What-if</b>: perguntas “e se...?” para explorar desvios.',
          '<b>HAZOP</b>: análise sistemática de desvios de processo por palavras-guia (mais, menos, nenhum, inverso).',
          '<b>FMEA</b>: análise de modos de falha e efeitos; foco em equipamentos/componentes.',
          '<b>Árvore de falhas</b>: parte do evento indesejado e busca combinações de causas (lógica booleana).',
          '<b>Árvore de eventos</b>: parte do evento inicial e sequencia cenários.',
          'Estimativa de efeitos: incêndio (jato, poça, bola de fogo), explosão (sobrepressão), dispersão de nuvem tóxica/inflamável.'
        ]
      },
      {
        h: 'Frequência, vulnerabilidade e risco',
        list: [
          'Frequência pode ser estimada por dados históricos, árvores de falhas, bases de dados e julgamento de especialistas.',
          'Vulnerabilidade considera exposição, proteção, concentração, tempo de exposição e características da população.',
          'Risco individual: probabilidade de morte de um indivíduo exposto. Risco social: relação entre frequência e número de pessoas afetadas.',
          'Medidas de redução: inerentes (substituir, minimizar inventário), passivas (diques, barreiras), ativas (detecção, sprinklers) e organizacionais (procedimentos, treinamento).'
        ]
      },
      {
        h: 'P4.261 e instrumentos de gestão',
        list: [
          '<b>Norma Técnica CETESB P4.261</b>: Risco de Acidente de Origem Tecnológica — método para decisão e termos de referência; orienta a análise e o gerenciamento de riscos no licenciamento paulista.',
          '<b>PGR</b> (Programa de Gerenciamento de Risco): identifica perigos, avalia riscos e define medidas de controle.',
          '<b>PAE</b> (Plano de Ação de Emergência): organiza resposta, recursos, comunicação e evacuação.',
          '<b>P2R2</b>: Plano Nacional de Prevenção, Preparação e Resposta Rápida a Emergências Ambientais com Produtos Químicos Perigosos.',
          'Gerenciamento de riscos é cíclico: identificar → avaliar → controlar → monitorar → revisar.'
        ],
        note: 'Na P4.261, a análise deve considerar cenários, frequência e consequência, com distâncias de segurança e medidas de redução.'
      }
    ],
    slides: [
      { t: 'Perigo x risco', b: ['Perigo: fonte de dano', 'Risco: probabilidade × consequência', 'Risco individual e social', 'Curvas F-N'] },
      { t: 'Técnicas', b: ['APR e What-if', 'HAZOP: desvios de processo', 'FMEA: modos de falha', 'Árvore de falhas e de eventos'] },
      { t: 'Efeitos físicos', b: ['Incêndio de jato e poça', 'Explosão e sobrepressão', 'Dispersão tóxica', 'Vulnerabilidade e exposição'] },
      { t: 'Gestão', b: ['PGR: identificar e controlar', 'PAE: resposta a emergência', 'P2R2: produtos perigosos', 'Ciclo de melhoria contínua'] },
      { t: 'P4.261 CETESB', b: ['Risco de acidente tecnológico', 'Método para decisão', 'Termos de referência', 'Distâncias de segurança'] }
    ],
    videos: [
      { t: 'Gerenciamento de riscos de acidentes tecnológicos', search: 'gerenciamento de riscos acidentes tecnológicos PGR PAE aula engenharia ambiental', ch: 'Busca curada no YouTube', why: 'Base conceitual de perigo, risco, PGR e PAE.' },
      { t: 'HAZOP, APR e análise de riscos', search: 'HAZOP APR análise preliminar de riscos FMEA aula', ch: 'Busca curada no YouTube', why: 'Técnicas de identificação de perigos e aplicação prática.' },
      { t: 'Norma CETESB P4.261', search: 'CETESB P4.261 risco acidente origem tecnológica', ch: 'Busca curada no YouTube', why: 'Aplicação da norma paulista no licenciamento.' }
    ],
    quiz: [
      {
        q: 'A relação correta entre perigo e risco é:',
        o: ['são sinônimos', 'perigo é a fonte de dano; risco combina probabilidade e consequência', 'risco é a fonte de dano; perigo é a consequência', 'perigo só existe em indústrias químicas', 'risco é sempre zero quando há perigo'],
        a: 1,
        e: 'Perigo é a propriedade/condição capaz de causar dano. Risco é a combinação de frequência/probabilidade com severidade/consequência.'
      },
      {
        q: 'A técnica que analisa desvios de processo usando palavras-guia como “mais”, “menos”, “nenhum” e “inverso” é:',
        o: ['APR', 'HAZOP', 'FMEA', 'árvore de eventos', 'What-if'],
        a: 1,
        e: 'HAZOP (Hazard and Operability Study) usa palavras-guia para identificar desvios e suas consequências em processos.'
      },
      {
        q: 'O Programa de Gerenciamento de Risco (PGR) tem como objetivo:',
        o: ['substituir o licenciamento ambiental', 'identificar perigos, avaliar riscos e definir medidas de controle', 'elaborar o EIA/RIMA', 'classificar resíduos sólidos', 'definir padrões de qualidade do ar'],
        a: 1,
        e: 'O PGR é o instrumento de gestão que identifica perigos, avalia riscos e estabelece medidas de prevenção, controle e monitoramento.'
      },
      {
        q: 'O Plano de Ação de Emergência (PAE) deve conter, entre outros elementos:',
        o: ['apenas o organograma da empresa', 'cenários de emergência, recursos, comunicação e procedimentos de resposta', 'somente a licença ambiental', 'o balanço financeiro da empresa', 'a classificação NBR 10004'],
        a: 1,
        e: 'O PAE organiza a resposta: cenários, detecção, alerta, comunicação, recursos, evacuação, atendimento e retorno às operações.'
      },
      {
        q: 'A Norma Técnica CETESB P4.261 trata de:',
        o: ['qualidade do ar', 'resíduos sólidos', 'risco de acidente de origem tecnológica', 'recursos hídricos', 'áreas contaminadas'],
        a: 2,
        e: 'A P4.261 é a norma da CETESB sobre risco de acidente de origem tecnológico, com método para decisão e termos de referência.'
      },
      {
        q: 'O risco social, em análise de riscos, está relacionado a:',
        o: ['probabilidade de morte de um indivíduo específico', 'relação entre frequência e número de pessoas afetadas', 'apenas danos materiais', 'risco financeiro da empresa', 'probabilidade de falha de um equipamento'],
        a: 1,
        e: 'Risco social considera o número de pessoas afetadas e a frequência do evento, frequentemente representado em curvas F-N. O risco individual é a probabilidade de morte de uma pessoa exposta.'
      }
    ]
  },

  {
    id: 'solos',
    code: 'SOL',
    title: 'Contaminação de Solos e Águas Subterrâneas',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 10,
    about: 'Qualidade do solo, CONAMA 420/2009, gerenciamento de áreas contaminadas, investigação, avaliação de risco e remediação.',
    tip: 'Memorize as classes 1 a 4 da CONAMA 420 e as etapas do GAC: identificação, diagnóstico e intervenção. Saiba AS, AI, ACI, AMR e AR.',
    resumo: [
      {
        h: 'Base legal e valores orientadores',
        list: [
          '<b>CONAMA 420/2009</b>: critérios e valores orientadores de qualidade do solo e diretrizes para gerenciamento de áreas contaminadas.',
          '<b>CONAMA 396/2008</b>: qualidade das águas subterrâneas.',
          'No Estado de São Paulo: <b>Lei 13.577/2009</b> e <b>Decreto 59.263/2013</b>; normas e decisões de diretoria da CETESB.',
          'Valores: <b>VRQ</b> (referência de qualidade), <b>VP</b> (prevenção) e <b>VI</b> (investigação).',
          'Classes do solo (CONAMA 420): <b>Classe 1</b> ≤ VRQ; <b>Classe 2</b> > VRQ e ≤ VP; <b>Classe 3</b> > VP e ≤ VI; <b>Classe 4</b> > VI.'
        ],
        key: 'A ordem crescente é VRQ < VP < VI. Classe 4 é a mais crítica (acima do valor de investigação).'
      },
      {
        h: 'Etapas do gerenciamento (GAC)',
        list: [
          '<b>Identificação</b>: avaliação preliminar e investigação confirmatória; declaração de área suspeita (AS) e área contaminada sob investigação (AI).',
          '<b>Diagnóstico</b>: investigação detalhada e avaliação de risco; declaração de área contaminada sob intervenção (ACI).',
          '<b>Intervenção</b>: plano de intervenção, remediação e monitoramento; área em processo de monitoramento para reabilitação (AMR) e área reabilitada para o uso declarado (AR).',
          'A avaliação preliminar produz o modelo conceitual da área (fontes, caminhos e receptores).',
          'A investigação confirmatória compara concentrações com valores de investigação; a detalhada delimita a pluma.'
        ]
      },
      {
        h: 'Avaliação de risco e remediação',
        list: [
          'Avaliação de risco: identifica perigos, vias de exposição (inalação, ingestão, contato dérmico), receptores e cenários de uso do solo.',
          'Técnicas de remediação: remoção de solo, bombeamento e tratamento (pump and treat), extração de vapores (SVE), biorremediação, oxidação química, lavagem de solo, barreiras reativas, contenção/encapsulamento, atenuação natural monitorada.',
          'A escolha depende do contaminante, do meio (solo, água, fase livre), da geologia e do uso futuro.',
          'Monitoramento comprova a eficácia e sustenta o encerramento.',
          'Comunicação de risco e informação ao proprietário, cartório e prefeitura são exigências do GAC.'
        ],
        note: 'Fase livre é produto imiscível separado da água; deve ser controlada antes ou junto da avaliação de risco, conforme o órgão ambiental.'
      },
      {
        h: 'Investigação e amostragem',
        list: [
          'Sondagens, poços de monitoramento, piezômetros e coleta em múltiplas profundidades.',
          'Amostragem representativa, cadeia de custódia, controle de qualidade e laboratórios acreditados.',
          'Interpretação de plumas (direção do fluxo subterrâneo, gradiente hidráulico, condutividade hidráulica).',
          'Modelos de fluxo e transporte (ex.: MODFLOW) apoiam a gestão.'
        ]
      }
    ],
    slides: [
      { t: 'CONAMA 420', b: ['VRQ, VP e VI', 'Classe 1: ≤ VRQ', 'Classe 2: > VRQ e ≤ VP', 'Classe 3: > VP e ≤ VI', 'Classe 4: > VI'] },
      { t: 'GAC: visão geral', b: ['Identificação', 'Diagnóstico', 'Intervenção', 'Monitoramento e reabilitação'] },
      { t: 'Etapas e siglas', b: ['AS: suspeita', 'AI: sob investigação', 'ACI: sob intervenção', 'AMR: monitoramento para reabilitação', 'AR: reabilitada'] },
      { t: 'Avaliação de risco', b: ['Fonte, caminho e receptor', 'Vias de exposição', 'Cenário de uso do solo', 'Risco tolerável'] },
      { t: 'Remediação', b: ['SVE e pump and treat', 'Biorremediação', 'Oxidação química', 'Barreiras e contenção', 'Atenuação natural monitorada'] },
      { t: 'São Paulo', b: ['Lei 13.577/2009', 'Decreto 59.263/2013', 'CETESB e cadastro de áreas', 'Comunicação de risco'] }
    ],
    videos: [
      { t: 'Gerenciamento de áreas contaminadas', id: 'dRuAB0ngITo', ch: 'ENEGE Geologia', why: 'Percorre identificação, diagnóstico, avaliação de risco e reabilitação.' },
      { t: 'História e prática de áreas contaminadas', id: 'IMsAA8Kjvd4', ch: 'ECD Training', why: 'Visão de quem participou da construção das normas da CETESB.' },
      { t: 'Sondagem e amostragem de solo', id: '5MVMZDVVjo4', ch: 'ECD Training', why: 'Detalhes técnicos de investigação e amostragem.' },
      { t: 'CONAMA 420 e valores orientadores', search: 'CONAMA 420/2009 áreas contaminadas valores orientadores VRQ VP VI aula', ch: 'Busca curada no YouTube', why: 'Revisão das classes e do gerenciamento.' }
    ],
    quiz: [
      {
        q: 'Na CONAMA 420/2009, um solo com concentração de substância acima do valor de investigação (VI) é classificado como:',
        o: ['Classe 1', 'Classe 2', 'Classe 3', 'Classe 4', 'Classe Especial'],
        a: 3,
        e: 'Classe 4: concentração acima do VI. Classe 1 ≤ VRQ; Classe 2 > VRQ e ≤ VP; Classe 3 > VP e ≤ VI.'
      },
      {
        q: 'A etapa do GAC que tem por objetivo confirmar ou não a existência de contaminação é a:',
        o: ['avaliação preliminar', 'investigação confirmatória', 'investigação detalhada', 'avaliação de risco', 'remediação'],
        a: 1,
        e: 'A investigação confirmatória coleta amostras e compara com valores de investigação para confirmar a contaminação. A preliminar levanta indícios; a detalhada delimita a pluma.'
      },
      {
        q: 'A sigla ACI, no gerenciamento de áreas contaminadas, corresponde a:',
        o: ['Área com Indícios', 'Área Contaminada sob Investigação', 'Área Contaminada sob Intervenção', 'Área em Monitoramento', 'Área Reabilitada'],
        a: 2,
        e: 'ACI = Área Contaminada sob Intervenção, declarada quando há fase livre ou risco à saúde humana comprovado após investigação detalhada e avaliação de risco.'
      },
      {
        q: 'O modelo conceitual de uma área contaminada deve descrever:',
        o: ['apenas o valor da multa aplicada', 'fontes de contaminação, caminhos de exposição e receptores', 'somente a profundidade do lençol', 'a marca do laboratório', 'o cronograma de obras civis'],
        a: 1,
        e: 'O modelo conceitual integra fontes, mecanismos de transporte, caminhos de exposição e receptores, orientando a investigação e a avaliação de risco.'
      },
      {
        q: 'A técnica de remediação que injeta ar no solo para volatilizar e remover contaminantes voláteis é:',
        o: ['pump and treat', 'extração de vapores do solo (SVE)', 'biorremediação', 'encapsulamento', 'barreira reativa'],
        a: 1,
        e: 'SVE (soil vapor extraction) remove vapores por gradiente de pressão. Pump and treat trata água; biorremediação usa microrganismos.'
      },
      {
        q: 'No Estado de São Paulo, o gerenciamento de áreas contaminadas é disciplinado principalmente pela:',
        o: ['Lei 9.433/1997', 'Lei 12.305/2010', 'Lei 13.577/2009 e Decreto 59.263/2013', 'Lei 6.938/1981 apenas', 'Lei 9.605/1998 apenas'],
        a: 2,
        e: 'A Lei estadual 13.577/2009 e o Decreto 59.263/2013 estabelecem diretrizes e procedimentos para áreas contaminadas em São Paulo, complementados por normas da CETESB.'
      }
    ]
  },

  {
    id: 'processos-quimicos',
    code: 'PQI',
    title: 'Noções de Processos Químicos Industriais',
    area: 'Específico',
    priority: 'Média',
    hours: 7,
    about: 'Operações unitárias, balanço de massa e energia, combustão, processos industriais e leitura de fluxogramas.',
    tip: 'Em combustão, identifique combustível, comburente, produtos e excesso de ar. Em balanço de massa, a massa que entra é igual à que sai (regime permanente).',
    resumo: [
      {
        h: 'Operações e processos unitários',
        list: [
          '<b>Operações unitárias</b>: transferência de massa, calor, separação física (destilação, absorção, extração, filtração, secagem).',
          '<b>Processos unitários</b>: reações químicas (oxidação, redução, polimerização, craqueamento).',
          'Fluxogramas de processo (PFD) mostram correntes, equipamentos e condições; fluxogramas de engenharia (P&ID) incluem instrumentação e controle.',
          'Indústrias: química, petroquímica, metalúrgica, mecânica, alimentos e bebidas.'
        ]
      },
      {
        h: 'Balanço de massa e energia',
        list: [
          'Regime permanente: Σ massa entra = Σ massa sai; para cada componente, entrada + geração = saída + consumo + acúmulo.',
          'Balanço de energia: energia entra = energia sai + acúmulo (primeira lei da termodinâmica).',
          'Base de cálculo: escolha uma base (1 h, 1 kg, 1 mol) e mantenha unidades coerentes.',
          'Correntes de reciclo, purga e bypass alteram o balanço global e a eficiência.'
        ],
        key: 'Em regime permanente não há acúmulo. Se há acúmulo, o sistema é transiente.'
      },
      {
        h: 'Combustão',
        list: [
          'Combustão completa de hidrocarboneto: CₓHᵧ + (x + y/4) O₂ → x CO₂ + (y/2) H₂O.',
          '<b>Excesso de ar</b> garante combustão completa, mas reduz eficiência térmica e pode aumentar NOx.',
          'Deficiência de ar gera CO, fuligem e hidrocarbonetos não queimados.',
          'Poder calorífico superior (PCS) e inferior (PCI) diferenciam a consideração da água formada.',
          'Controle de emissões: queimadores, relação ar/combustível, temperatura, tempo de residência e turbulência (os “4 T”).'
        ]
      },
      {
        h: 'Sistemas de tratamento e prevenção',
        list: [
          'Efluentes gasosos: ciclones, filtros, precipitadores, lavadores, adsorção, SCR/SNCR.',
          'Efluentes líquidos: equalização, neutralização, coagulação/floculação, decantação, biológico, lodo.',
          'Prevenção: substituição de insumos, recuperação de solventes, integração energética, minimização de perdas.',
          'Segurança de processo: inventário, compatibilidade, controle de fontes de ignição, detecção e emergência.'
        ]
      }
    ],
    slides: [
      { t: 'Operações x processos', b: ['Operação unitária: física', 'Processo unitário: reação', 'PFD e P&ID', 'Indústrias química, metalúrgica, alimentos'] },
      { t: 'Balanço de massa', b: ['Regime permanente: entra = sai', 'Componente: entrada + geração = saída + consumo', 'Base de cálculo', 'Reciclo e purga'] },
      { t: 'Balanço de energia', b: ['Primeira lei da termodinâmica', 'Energia entra = sai + acúmulo', 'Calor sensível e latente', 'Eficiência térmica'] },
      { t: 'Combustão', b: ['Combustível + comburente → produtos', 'Excesso de ar', 'CO e fuligem com deficiência', '4 T: temperatura, tempo, turbulência, mistura'] },
      { t: 'Tratamento', b: ['Gases: ciclone, filtro, scrubber', 'Líquidos: equalização, biológico', 'Prevenção na fonte', 'Segurança de processo'] }
    ],
    videos: [
      { t: 'Operações unitárias e processos industriais', search: 'operações unitárias processos químicos industriais aula engenharia', ch: 'Busca curada no YouTube', why: 'Base para leitura de fluxogramas e balanços.' },
      { t: 'Balanço de massa e energia', search: 'balanço de massa energia regime permanente exercícios aula', ch: 'Busca curada no YouTube', why: 'Resolução de exercícios e montagem de equações.' },
      { t: 'Combustão e excesso de ar', search: 'combustão excesso de ar estequiometria aula engenharia ambiental', ch: 'Busca curada no YouTube', why: 'Cálculos de combustão e formação de poluentes.' }
    ],
    quiz: [
      {
        q: 'Em regime permanente, o balanço global de massa em um processo industrial estabelece que:',
        o: ['a massa que entra é maior que a que sai', 'a massa que entra é igual à que sai', 'não há reação química', 'a energia é sempre zero', 'o volume é sempre constante'],
        a: 1,
        e: 'Em regime permanente não há acúmulo: a massa total que entra é igual à que sai. Reações podem ocorrer, mas a massa total se conserva.'
      },
      {
        q: 'A combustão completa de um hidrocarboneto com excesso de ar tende a produzir:',
        o: ['CO e fuligem', 'CO₂ e H₂O, além de O₂ residual', 'apenas H₂', 'NO₂ sem CO₂', 'CH₄ e O₃'],
        a: 1,
        e: 'Com excesso de ar, há oxigênio suficiente para oxidar todo o carbono e hidrogênio, gerando CO₂, H₂O e O₂ residual.'
      },
      {
        q: 'A deficiência de ar na combustão favorece a formação de:',
        o: ['CO₂ e H₂O em excesso', 'monóxido de carbono (CO) e fuligem', 'ozônio estratosférico', 'nitrogênio molecular', 'vapor de água apenas'],
        a: 1,
        e: 'Com ar insuficiente, a oxidação é incompleta, gerando CO, hidrocarbonetos não queimados e material particulado (fuligem).'
      },
      {
        q: 'Destilação, absorção e extração são exemplos de:',
        o: ['processos unitários com reação química', 'operações unitárias de separação/transferência de massa', 'etapas de combustão', 'tratamentos biológicos', 'operações de disposição final'],
        a: 1,
        e: 'São operações unitárias físicas de separação/transferência de massa, sem reação química predominante.'
      },
      {
        q: 'Um fluxograma P&ID se diferencia do PFD por incluir:',
        o: ['apenas o balanço de massa', 'instrumentação, controle e detalhes de engenharia', 'somente dados financeiros', 'a classificação de resíduos', 'o licenciamento ambiental'],
        a: 1,
        e: 'O P&ID (Piping and Instrumentation Diagram) detalha instrumentos, controle, tubulações e acessórios; o PFD foca no processo e nas correntes.'
      }
    ]
  }
);
