/* Técnico Administrativo — módulos específicos finais */
window.COURSE_MODULES_TECNICO_SPEC = window.COURSE_MODULES_TECNICO_SPEC || [];

window.COURSE_MODULES_TECNICO_SPEC.push(
  {
    id: 'comportamento-organizacional',
    code: 'CO',
    title: 'Comportamento Organizacional',
    area: 'Específico',
    priority: 'Média',
    hours: 6,
    about: 'Cultura e clima, diversidade, atitudes, emoções, personalidade, percepção e tomada de decisão.',
    tip: 'Cultura é o conjunto de valores e pressupostos duradouros; clima é a percepção momentânea do ambiente. Não confunda.',
    resumo: [
      {
        h: 'Cultura e clima organizacional',
        list: [
          '<b>Cultura</b>: conjunto de valores, crenças, normas e pressupostos compartilhados, relativamente estável.',
          '<b>Clima</b>: percepção coletiva sobre o ambiente de trabalho em determinado momento; mais mutável.',
          'Elementos da cultura: valores, rituais, cerimônias, símbolos, histórias e heróis.',
          'Cultura forte alinha comportamentos; pode dificultar mudanças quando resistente.'
        ]
      },
      {
        h: 'Diversidade, atitudes e emoções',
        list: [
          'Diversidade: diferenças de gênero, raça, idade, deficiência, orientação, origem e experiência.',
          'Atitudes têm componentes cognitivo (crença), afetivo (sentimento) e comportamental (ação).',
          'Satisfação no trabalho relaciona-se a condições, reconhecimento, relações e expectativas.',
          'Emoções influenciam julgamentos e decisões; inteligência emocional ajuda a regular respostas.',
          'Personalidade: traços relativamente estáveis (modelo Big Five: abertura, conscienciosidade, extroversão, amabilidade e neuroticismo).'
        ]
      },
      {
        h: 'Percepção e decisão',
        list: [
          'Percepção é a interpretação da realidade; sofre influência de experiências, expectativas e vieses.',
          'Vieses comuns: confirmação, ancoragem, disponibilidade, halo e excesso de confiança.',
          'Decisão racional x racionalidade limitada (Simon): informação e capacidade cognitiva são limitadas.',
          'Decisões programadas (rotineiras) e não programadas (novas e complexas).'
        ],
        note: 'Em prova, “clima” costuma aparecer ligado a pesquisa e percepção; “cultura” a valores e pressupostos.'
      }
    ],
    slides: [
      { t: 'Cultura x clima', b: ['Cultura: valores e pressupostos', 'Clima: percepção momentânea', 'Cultura é mais estável', 'Clima é pesquisável e mutável'] },
      { t: 'Elementos da cultura', b: ['Valores', 'Rituais e cerimônias', 'Símbolos e histórias', 'Heróis organizacionais'] },
      { t: 'Diversidade', b: ['Gênero, raça e idade', 'Pessoa com deficiência', 'Inclusão e equidade', 'Vieses inconscientes'] },
      { t: 'Atitudes e emoções', b: ['Cognitivo, afetivo, comportamental', 'Satisfação no trabalho', 'Inteligência emocional', 'Big Five'] },
      { t: 'Percepção e decisão', b: ['Vieses cognitivos', 'Racionalidade limitada', 'Decisão programada', 'Decisão não programada'] }
    ],
    videos: [
      { t: 'Comportamento organizacional', search: 'comportamento organizacional cultura clima motivação percepção aula concurso', ch: 'Busca curada no YouTube', why: 'Panorama dos temas centrais de CO.' },
      { t: 'Cultura e clima organizacional', search: 'cultura organizacional clima organizacional diferença aula', ch: 'Busca curada no YouTube', why: 'Diferencia os dois conceitos, cobrados em prova.' },
      { t: 'Tomada de decisão e vieses', search: 'tomada de decisão vieses cognitivos racionalidade limitada aula', ch: 'Busca curada no YouTube', why: 'Decisão, heurísticas e vieses.' }
    ],
    quiz: [
      {
        q: 'A diferença entre cultura e clima organizacional é que a cultura:',
        o: ['é momentânea e o clima é duradouro', 'é o conjunto de valores e pressupostos duradouros, enquanto o clima é a percepção momentânea', 'é medida apenas por pesquisa salarial', 'não influencia o comportamento', 'é sinônimo de estrutura organizacional'],
        a: 1,
        e: 'Cultura é mais estável (valores, crenças, pressupostos); clima é a percepção atual do ambiente e pode mudar com ações gerenciais.'
      },
      {
        q: 'Os componentes clássicos das atitudes são:',
        o: ['cognitivo, afetivo e comportamental', 'planejamento, execução e controle', 'força, fraqueza e oportunidade', 'formal, informal e misto', 'individual, grupal e organizacional'],
        a: 0,
        e: 'Atitudes envolvem crenças (cognitivo), sentimentos (afetivo) e tendência de ação (comportamental).'
      },
      {
        q: 'O viés em que a pessoa busca informações que confirmem suas crenças e ignora as contrárias é:',
        o: ['ancoragem', 'halo', 'confirmação', 'disponibilidade', 'excesso de confiança'],
        a: 2,
        e: 'Viés de confirmação: seleção e interpretação de informações para confirmar hipóteses já existentes.'
      },
      {
        q: 'Segundo o modelo Big Five, os cinco grandes fatores de personalidade são:',
        o: ['liderança, motivação, comunicação, decisão e controle', 'abertura, conscienciosidade, extroversão, amabilidade e neuroticismo', 'cognição, afeto, comportamento, percepção e atitude', 'poder, afiliação, realização, segurança e novidade', 'cultura, clima, diversidade, ética e desempenho'],
        a: 1,
        e: 'Big Five: abertura à experiência, conscienciosidade, extroversão, amabilidade e neuroticismo (estabilidade emocional).'
      },
      {
        q: 'A decisão tomada em situações rotineiras, com regras preestabelecidas, é classificada como:',
        o: ['não programada', 'programada', 'estratégica', 'coletiva', 'intuitiva'],
        a: 1,
        e: 'Decisões programadas são repetitivas e resolvidas por regras e procedimentos. As não programadas são novas e complexas.'
      }
    ]
  },

  {
    id: 'materiais-logistica',
    code: 'AML',
    title: 'Administração de Materiais e Logística',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 9,
    about: 'Estoques, curva ABC, PEPS/UEPS, ponto de pedido, almoxarifado, compras, fornecedores e transportes.',
    tip: 'Domine curva ABC, PEPS/UEPS/média e ponto de pedido. São os pontos mais objetivos e mais cobrados.',
    resumo: [
      {
        h: 'Gestão de estoques',
        list: [
          'Funções do estoque: regular demanda e oferta, proteger contra incertezas e permitir economia de escala.',
          'Custos: de armazenagem, de pedido, de falta e de capital imobilizado.',
          'Estoque mínimo (segurança): protege contra variações de demanda e prazo de entrega.',
          '<b>Ponto de pedido</b> = consumo médio × lead time + estoque de segurança.',
          'Estoque máximo, estoque médio e giro de estoque.'
        ],
        key: 'PP = (consumo médio × tempo de reposição) + estoque de segurança.'
      },
      {
        h: 'Curva ABC e métodos de avaliação',
        list: [
          '<b>Curva ABC</b>: classifica itens por valor/importância. Classe A: poucos itens, maior valor; B: intermediários; C: muitos itens, menor valor.',
          'Princípio de Pareto: aproximadamente 80% do valor concentra-se em 20% dos itens (nem sempre exato).',
          '<b>PEPS</b> (FIFO): primeiro que entra, primeiro que sai.',
          '<b>UEPS</b> (LIFO): último que entra, primeiro que sai.',
          '<b>Custo médio ponderado</b>: média ponderada dos custos de aquisição.'
        ]
      },
      {
        h: 'Almoxarifado e inventário',
        list: [
          'Atividades: recebimento, conferência, armazenagem, localização, separação, expedição e controle.',
          'SKU: unidade de estoque identificada por código único.',
          'Endereçamento e localização facilitam separação e reduzem erros.',
          'Inventário periódico x rotativo; acuracidade de estoque.',
          'Acondicionamento, embalagem, unitização e movimentação.'
        ]
      },
      {
        h: 'Compras e logística',
        list: [
          'Processo de compra: requisição, cotação, análise, negociação, pedido, acompanhamento e recebimento.',
          'Seleção de fornecedores: qualidade, prazo, preço, capacidade, confiabilidade e sustentabilidade.',
          'Negociação: condições de pagamento, prazo, garantia, frete e nível de serviço.',
          'Transportes: modal rodoviário, ferroviário, aquaviário, aéreo e dutoviário; escolha por custo, prazo, carga e risco.',
          'Trade-offs: custo x nível de serviço x prazo x sustentabilidade.'
        ]
      }
    ],
    slides: [
      { t: 'Estoques', b: ['Regular oferta e demanda', 'Custos de armazenagem e pedido', 'Estoque de segurança', 'Giro e acuracidade'] },
      { t: 'Ponto de pedido', b: ['PP = consumo × lead time + segurança', 'Lead time é o tempo de reposição', 'Demanda e prazo podem variar', 'Revisão contínua ou periódica'] },
      { t: 'Curva ABC', b: ['A: alto valor, poucos itens', 'B: intermediário', 'C: baixo valor, muitos itens', 'Prioriza gestão e controle'] },
      { t: 'PEPS, UEPS e média', b: ['PEPS: primeiro que entra, primeiro que sai', 'UEPS: último que entra, primeiro que sai', 'Média ponderada', 'Afeta custo e resultado'] },
      { t: 'Almoxarifado', b: ['Recebimento e conferência', 'Endereçamento e SKU', 'Separação e expedição', 'Inventário e acuracidade'] },
      { t: 'Compras e transporte', b: ['Requisição e cotação', 'Seleção de fornecedores', 'Modais de transporte', 'Trade-offs de custo e serviço'] }
    ],
    videos: [
      { t: 'Curva ABC na gestão de estoques', id: 'WMeYTyHHONw', ch: 'Aprendendo Gestão', why: 'Explica a classificação ABC, o princípio de Pareto e um exemplo completo.' },
      { t: 'Curva ABC e gestão de estoque', id: 'QC9HYIt2XoM', ch: 'FM2S Educação e Consultoria', why: 'Aplicação prática da curva ABC e políticas de estoque.' },
      { t: 'PEPS, UEPS e custo médio', search: 'PEPS UEPS custo médio estoque aula exercícios', ch: 'Busca curada no YouTube', why: 'Métodos de avaliação de estoque com exemplos.' },
      { t: 'Logística e transportes', search: 'logística transportes modais trade-offs aula administração', ch: 'Busca curada no YouTube', why: 'Modais, custos e nível de serviço.' }
    ],
    quiz: [
      {
        q: 'Na curva ABC, os itens classificados como A são aqueles que:',
        o: ['representam muitos itens e baixo valor total', 'representam poucos itens e alto valor total', 'têm maior prazo de entrega', 'são sempre perecíveis', 'nunca precisam de controle'],
        a: 1,
        e: 'Classe A concentra poucos itens de maior valor/importância, exigindo controle mais rigoroso. Classe C tem muitos itens de menor valor.'
      },
      {
        q: 'O método de avaliação de estoque em que o primeiro item a entrar é o primeiro a sair é:',
        o: ['UEPS', 'PEPS', 'custo médio', 'custo específico', 'LIFO'],
        a: 1,
        e: 'PEPS (primeiro que entra, primeiro que sai) é o FIFO. UEPS (LIFO) é o último que entra, primeiro que sai.'
      },
      {
        q: 'Uma empresa tem consumo médio de 50 unidades por dia, lead time de 4 dias e estoque de segurança de 80 unidades. O ponto de pedido é:',
        o: ['120 unidades', '200 unidades', '280 unidades', '320 unidades', '400 unidades'],
        a: 2,
        e: 'PP = 50 × 4 + 80 = 200 + 80 = 280 unidades.'
      },
      {
        q: 'O estoque de segurança tem como finalidade:',
        o: ['aumentar o custo de armazenagem', 'proteger contra variações de demanda e atrasos no fornecimento', 'eliminar a necessidade de inventário', 'reduzir a qualidade do atendimento', 'substituir o ponto de pedido'],
        a: 1,
        e: 'O estoque de segurança é uma reserva para incertezas de demanda e prazo de entrega, evitando ruptura.'
      },
      {
        q: 'SKU, na gestão de materiais, significa:',
        o: ['sistema de qualidade unificada', 'unidade de manutenção de estoque identificada por código único', 'setor de compras e vendas', 'serviço de controle de usuários', 'software de gestão financeira'],
        a: 1,
        e: 'SKU (Stock Keeping Unit) é a unidade de estoque individualizada por características e código único.'
      },
      {
        q: 'O inventário rotativo caracteriza-se por:',
        o: ['contar todos os itens apenas uma vez por ano', 'contar itens de forma contínua e programada ao longo do período', 'ser realizado somente no encerramento do exercício', 'dispensar a acuracidade', 'ser feito apenas por auditores externos'],
        a: 1,
        e: 'O inventário rotativo distribui contagens ao longo do tempo, priorizando itens de maior valor ou risco, sem parar a operação.'
      },
      {
        q: 'Na seleção de fornecedores, além do preço, devem ser avaliados:',
        o: ['apenas a localização', 'qualidade, prazo, capacidade, confiabilidade e condições de serviço', 'somente o tamanho da empresa', 'apenas a forma de pagamento', 'exclusivamente o frete'],
        a: 1,
        e: 'A seleção considera qualidade, prazo, capacidade, confiabilidade, condições comerciais e, cada vez mais, critérios socioambientais.'
      },
      {
        q: 'O modal de transporte geralmente mais indicado para grandes volumes e longas distâncias, com menor custo por tonelada, é o:',
        o: ['aéreo', 'rodoviário', 'ferroviário', 'dutoviário', 'hidroviário'],
        a: 2,
        e: 'O ferroviário é eficiente para grandes volumes e longas distâncias, com custo unitário menor, embora tenha menor flexibilidade de rota.'
      }
    ]
  },

  {
    id: 'contratos-estatais',
    code: 'GFC',
    title: 'Gestão e Fiscalização de Contratos — Lei 13.303/2016',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 9,
    about: 'Licitações e contratos das estatais: arts. 28 a 90 da Lei 13.303/2016, modalidades, critérios, garantias, fiscalização e sanções.',
    tip: 'A FCC cobra muito a Lei das Estatais. Foque modalidades, critérios de julgamento, dispensa/inexigibilidade, fiscalização e sanções.',
    resumo: [
      {
        h: 'Abrangência e princípios',
        list: [
          'A Lei 13.303/2016 disciplina licitações e contratos de empresas públicas, sociedades de economia mista e subsidiárias.',
          'Princípios: legalidade, impessoalidade, moralidade, publicidade, eficiência, economicidade, competitividade, transparência, vinculação ao instrumento convocatório e julgamento objetivo.',
          'A licitação busca a proposta mais vantajosa e a justa remuneração, observado o interesse público.',
          'O regulamento interno da estatal complementa a lei, sem contrariá-la.'
        ]
      },
      {
        h: 'Modalidades e critérios',
        list: [
          'Modalidades: <b>concorrência</b>, <b>pregão</b>, <b>concurso</b> e <b>leilão</b>.',
          'Pregão: bens e serviços comuns. Concorrência: obras e serviços de engenharia e demais casos.',
          'Critérios de julgamento: menor preço, melhor técnica, técnica e preço, maior desconto, maior retorno econômico e melhor combinação de técnica e preço, conforme o objeto.',
          'Dispensa: hipóteses legais (valor, urgência, situação específica). Inexigibilidade: inviabilidade de competição (fornecedor exclusivo, serviços técnicos especializados).',
          'Fases: preparação, divulgação, apresentação de propostas, julgamento, habilitação, adjudicação e homologação.'
        ],
        key: 'Dispensa e inexigibilidade são contratação direta, mas têm naturezas distintas: na inexigibilidade não há competição possível.'
      },
      {
        h: 'Contratos e fiscalização',
        list: [
          'Cláusulas essenciais: objeto, preço, prazo, condições de pagamento, garantias, sanções, rescisão e fiscalização.',
          'Garantias podem ser exigidas conforme o edital, com limites legais, para assegurar a execução.',
          'Gestão e fiscalização: designação de gestor e fiscais, acompanhamento de prazos, qualidade, medições e ocorrências.',
          'Alterações contratuais: acréscimos/supressões nos limites legais, reajuste, repactuação e equilíbrio econômico-financeiro.',
          'Sanções: advertência, multa, impedimento de licitar e suspensão, conforme a lei e o contrato.',
          'Extinção: término, rescisão por descumprimento, interesse público ou acordo.'
        ]
      },
      {
        h: 'Boas práticas de fiscalização',
        list: [
          'Registrar ocorrências em relatório e comunicar formalmente a empresa.',
          'Conferir execução, quantidades, qualidade, prazos e documentação fiscal.',
          'Não confundir gestor (coordena o contrato) com fiscal (verifica a execução).',
          'Aplicar sanções com contraditório e ampla defesa.',
          'Manter processo de contratação e execução documentado e rastreável.'
        ]
      }
    ],
    slides: [
      { t: 'Lei 13.303/2016', b: ['Empresas públicas e SEM', 'Licitação e contratos', 'Arts. 28 a 90', 'Regulamento interno complementa'] },
      { t: 'Modalidades', b: ['Concorrência', 'Pregão', 'Concurso', 'Leilão'] },
      { t: 'Critérios de julgamento', b: ['Menor preço', 'Melhor técnica', 'Técnica e preço', 'Maior desconto', 'Maior retorno econômico', 'Melhor combinação'] },
      { t: 'Contratação direta', b: ['Dispensa: hipóteses legais', 'Inexigibilidade: competição inviável', 'Necessidade de motivação', 'Controle e transparência'] },
      { t: 'Contrato', b: ['Cláusulas essenciais', 'Garantias', 'Alterações e reajuste', 'Equilíbrio econômico-financeiro'] },
      { t: 'Fiscalização', b: ['Gestor e fiscais', 'Registro de ocorrências', 'Medições e qualidade', 'Sanções e extinção'] }
    ],
    videos: [
      { t: 'Lei 13.303/2016: procedimento de licitação', id: 'df_0zEB5L1I', ch: 'CPWS Concursos', why: 'Abrangência, modos de disputa e procedimento na Lei das Estatais.' },
      { t: 'Lei 13.303/2016: âmbito de aplicação', id: 'Ivy05IBLg9o', ch: 'TecConcursos', why: 'Regime jurídico das empresas estatais e relação com a Lei 14.133/2021.' },
      { t: 'Licitações para concursos de nível médio', id: 'CmghqRLURW4', ch: 'Estratégia Concursos / Prof. Herbert Almeida', why: 'Modalidades e critérios, com ressalvas para as estatais.' },
      { t: 'Gestão e fiscalização de contratos', search: 'gestão fiscalização contratos administrativos gestor fiscal aula concurso', ch: 'Busca curada no YouTube', why: 'Papéis, acompanhamento e sanções.' }
    ],
    quiz: [
      {
        q: 'A Lei 13.303/2016 aplica-se a:',
        o: ['apenas órgãos da administração direta', 'empresas públicas, sociedades de economia mista e subsidiárias', 'apenas autarquias federais', 'somente empresas privadas concessionárias', 'exclusivamente ao terceiro setor'],
        a: 1,
        e: 'A Lei das Estatais disciplina licitações e contratos de empresas públicas, sociedades de economia mista e suas subsidiárias.'
      },
      {
        q: 'São modalidades de licitação previstas na Lei 13.303/2016:',
        o: ['concorrência, pregão, concurso e leilão', 'concorrência, tomada de preços, convite e leilão', 'pregão, convite, concurso e dispensa', 'concorrência, pregão, diálogo competitivo e leilão', 'apenas pregão e concorrência'],
        a: 0,
        e: 'A lei prevê concorrência, pregão, concurso e leilão. Tomada de preços e convite são modalidades da Lei 8.666/1993, não da 13.303.'
      },
      {
        q: 'A contratação direta por inexigibilidade ocorre quando:',
        o: ['há urgência na contratação', 'há inviabilidade de competição', 'o valor é baixo', 'o objeto é comum', 'a empresa é estatal'],
        a: 1,
        e: 'Inexigibilidade decorre da inviabilidade de competição (ex.: fornecedor exclusivo, serviço técnico especializado). Urgência e valor são hipóteses de dispensa.'
      },
      {
        q: 'Entre os critérios de julgamento previstos na Lei 13.303/2016 está:',
        o: ['maior preço', 'melhor técnica ou técnica e preço', 'sorteio', 'indicação política', 'menor prazo de fundação'],
        a: 1,
        e: 'A lei admite menor preço, melhor técnica, técnica e preço, maior desconto, maior retorno econômico e melhor combinação, conforme o objeto.'
      },
      {
        q: 'A garantia contratual, quando exigida, tem por finalidade:',
        o: ['substituir a fiscalização', 'assegurar o cumprimento das obrigações contratuais', 'aumentar o preço final', 'dispensar o edital', 'eliminar a sanção'],
        a: 1,
        e: 'A garantia assegura a execução e o cumprimento das obrigações, dentro dos limites e condições previstos na lei e no edital.'
      },
      {
        q: 'O gestor do contrato e o fiscal do contrato têm, respectivamente, as atribuições de:',
        o: ['executar a obra e pagar', 'coordenar a gestão contratual e verificar a execução', 'licitar e julgar', 'aplicar multa e recorrer', 'assinar o contrato e auditar'],
        a: 1,
        e: 'O gestor coordena a gestão do contrato; o fiscal acompanha e verifica a execução, registrando ocorrências.'
      },
      {
        q: 'A alteração do contrato para restabelecer a relação entre os encargos e a remuneração, diante de fato imprevisível, decorre do princípio da:',
        o: ['supremacia do interesse público', 'equilíbrio econômico-financeiro', 'legalidade estrita', 'impessoalidade', 'publicidade'],
        a: 1,
        e: 'O equilíbrio econômico-financeiro assegura a manutenção das condições da proposta diante de fatos imprevisíveis ou previsíveis de consequências incalculáveis.'
      },
      {
        q: 'Entre as sanções previstas para o contratado que descumprir obrigações contratuais está:',
        o: ['demissão do empregado público', 'advertência, multa e impedimento de licitar', 'prisão administrativa', 'perda de nacionalidade', 'suspensão do CNPJ pela Receita'],
        a: 1,
        e: 'As sanções administrativas incluem advertência, multa e impedimento de licitar/suspensão, conforme a lei e o contrato, com contraditório e ampla defesa.'
      }
    ]
  },

  {
    id: 'etica-servico-publico',
    code: 'ETI',
    title: 'Ética no Serviço Público',
    area: 'Específico',
    priority: 'Média',
    hours: 5,
    about: 'Princípios éticos, moralidade administrativa, conflito de interesses, deveres, vedações e comissão de ética.',
    tip: 'A FCC cobra casos práticos: uso do cargo em benefício próprio, recebimento de vantagem, sigilo e impessoalidade.',
    resumo: [
      {
        h: 'Princípios e valores',
        list: [
          'Ética no serviço público envolve legalidade, impessoalidade, moralidade, publicidade, eficiência, honestidade, lealdade e responsabilidade.',
          'A moralidade administrativa é princípio constitucional e não se confunde com moralidade comum.',
          'O agente público deve buscar o interesse público, com transparência e prestação de contas.',
          'Impessoalidade veda favoritismo, perseguição e promoção pessoal.'
        ]
      },
      {
        h: 'Deveres e vedações',
        list: [
          'Deveres: desempenhar com zelo, cumprir ordens legais, guardar sigilo, tratar com urbanidade, apresentar-se ao trabalho e conservar o patrimônio público.',
          'Vedações: usar o cargo para benefício próprio ou de terceiros, receber vantagem indevida, revelar informação sigilosa, exercer atividade incompatível e prejudicar deliberadamente.',
          'Conflito de interesses: situação em que interesse particular pode influenciar decisão pública; deve ser declarado e evitado.',
          'Nepotismo e favorecimento são condutas incompatíveis com a impessoalidade.'
        ],
        key: 'Integridade não é só não receber propina: inclui declarar conflitos, recusar presentes indevidos e manter sigilo.'
      },
      {
        h: 'Comissão de ética e responsabilização',
        list: [
          'A comissão de ética orienta, previne e apura condutas éticas, podendo aplicar sanção de censura.',
          'A apuração deve garantir contraditório e ampla defesa.',
          'Atos de improbidade e ilícitos penais são apurados nos foros próprios, sem prejuízo da apuração ética.',
          'Transparência, canal de denúncias e proteção ao denunciante fortalecem a integridade.',
          'Códigos de ética internos orientam o comportamento esperado.'
        ]
      }
    ],
    slides: [
      { t: 'Princípios', b: ['Legalidade e impessoalidade', 'Moralidade administrativa', 'Publicidade e eficiência', 'Interesse público'] },
      { t: 'Deveres', b: ['Zelo e eficiência', 'Sigilo', 'Urbanidade', 'Conservar o patrimônio'] },
      { t: 'Vedações', b: ['Usar o cargo em benefício próprio', 'Receber vantagem indevida', 'Revelar sigilo', 'Prejudicar deliberadamente'] },
      { t: 'Conflito de interesses', b: ['Interesse privado x público', 'Declarar e evitar', 'Impedimento e suspeição', 'Nepotismo'] },
      { t: 'Comissão de ética', b: ['Orientação e prevenção', 'Apuração ética', 'Sanção de censura', 'Contraditório e ampla defesa'] }
    ],
    videos: [
      { t: 'Ética no serviço público', search: 'ética no serviço público princípios deveres vedações aula concurso', ch: 'Busca curada no YouTube', why: 'Base conceitual e casos práticos.' },
      { t: 'Conflito de interesses e integridade', search: 'conflito de interesses integridade pública comissão de ética aula', ch: 'Busca curada no YouTube', why: 'Prevenção, declaração e responsabilização.' },
      { t: 'Improbidade administrativa', search: 'improbidade administrativa Lei 8.429 ética pública aula concurso', ch: 'Busca curada no YouTube', why: 'Diferença entre ética, improbidade e crime.' }
    ],
    quiz: [
      {
        q: 'O princípio que veda favoritismos e perseguições no serviço público é:',
        o: ['eficiência', 'impessoalidade', 'publicidade', 'economicidade', 'hierarquia'],
        a: 1,
        e: 'Impessoalidade exige tratamento isonômico e atuação voltada ao interesse público, sem favorecimentos ou perseguições.'
      },
      {
        q: 'Configura conflito de interesses no serviço público:',
        o: ['exercer o cargo com zelo', 'situação em que interesse particular pode influenciar decisão pública', 'participar de treinamento', 'atender o público com urbanidade', 'guardar sigilo funcional'],
        a: 1,
        e: 'Conflito de interesses é a situação em que o interesse privado pode influenciar ou parecer influenciar a decisão pública; deve ser declarado e evitado.'
      },
      {
        q: 'Entre as vedações éticas do agente público está:',
        o: ['manter sigilo de dados pessoais', 'usar o cargo para obter vantagem indevida para si ou para terceiros', 'cumprir a lei', 'atender com urbanidade', 'conservar o patrimônio público'],
        a: 1,
        e: 'Usar o cargo em benefício próprio ou de terceiros é conduta vedada, podendo gerar sanções éticas, administrativas, civis e penais.'
      },
      {
        q: 'A comissão de ética, no âmbito de uma entidade, tem, entre outras, a atribuição de:',
        o: ['aplicar penas criminais', 'orientar, prevenir e apurar condutas éticas', 'substituir o Poder Judiciário', 'revogar leis', 'aplicar demissão sumária sem defesa'],
        a: 1,
        e: 'A comissão de ética atua preventiva e corretivamente no âmbito ético, com sanção de censura, assegurados contraditório e ampla defesa.'
      },
      {
        q: 'A moralidade administrativa, como princípio constitucional, exige do agente público:',
        o: ['apenas legalidade formal', 'atuação ética, honesta e voltada ao interesse público', 'sigilo de todos os atos', 'prioridade do interesse pessoal', 'ausência de prestação de contas'],
        a: 1,
        e: 'A moralidade administrativa impõe padrão ético de conduta, honestidade e compromisso com o interesse público, além da legalidade formal.'
      }
    ]
  }
);
