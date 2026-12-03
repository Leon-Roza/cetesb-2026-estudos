/* Módulos específicos 13-18 */
window.COURSE_MODULES = window.COURSE_MODULES || [];

window.COURSE_MODULES.push(
  {
    id: 'recuperacao',
    code: 'RAD',
    title: 'Recuperação de Áreas Degradadas',
    area: 'Específico',
    priority: 'Média',
    hours: 6,
    about: 'Diagnóstico, manejo e proteção do solo, revegetação, PRAD, bioengenharia e monitoramento.',
    tip: 'PRAD não é só plantar árvore: começa pelo diagnóstico, controle de erosão, preparo do solo e escolha de espécies nativas.',
    resumo: [
      {
        h: 'Conceitos e diagnóstico',
        list: [
          'Área degradada: perdeu capacidade de regeneração natural e de prestar serviços ecossistêmicos.',
          'Área perturbada: sofreu alteração, mas mantém resiliência. Área restaurada: retomou atributos e funções.',
          'Diagnóstico: solo, relevo, hidrologia, vegetação remanescente, fontes de propágulos, histórico de uso, agentes de degradação.',
          'PRAD (Plano de Recuperação de Área Degradada): objetivos, metas, técnicas, cronograma, monitoramento e responsáveis.'
        ]
      },
      {
        h: 'Manejo e proteção do solo',
        list: [
          'Controle de erosão: curvas de nível, terraços, canais de drenagem, bacias de contenção, cobertura morta, paliçadas.',
          'Bioengenharia: uso de vegetação e estruturas para estabilizar taludes e margens.',
          'Correção e fertilidade: análise de solo, calagem, adubação, matéria orgânica.',
          'Compactação: subsolagem e escarificação quando necessário.',
          'Proteção de nascentes e APPs: cercamento, isolamento, revegetação.'
        ]
      },
      {
        h: 'Revegetação e restauração ecológica',
        list: [
          'Espécies nativas regionais, diversidade funcional e grupos sucessionais (pioneiras, secundárias, climácicas).',
          'Técnicas: semeadura direta, mudas, nucleação, transposição de solo, poleiros, galharias, ilhas de diversidade.',
          'Restauração ativa x regeneração natural assistida.',
          'Conectividade e corredores ecológicos; prioridade para áreas de recarga e APPs.',
          'Monitoramento: sobrevivência, crescimento, cobertura, regeneração, erosão, qualidade da água.'
        ],
        key: 'A escolha de espécies deve considerar bioma, solo, clima, disponibilidade de propágulos e objetivo da restauração.'
      },
      {
        h: 'Instrumentos e normas',
        list: [
          'PRAD exigido em licenciamento, supressão vegetal, mineração, obras e autuações ambientais.',
          'Resolução SMA 32/2014 e Portaria CBRN 01/2015 (restauração ecológica no Estado de São Paulo).',
          'Código Florestal: recomposição de APP e Reserva Legal, PRA e CAR.',
          'Lei 14.119/2021: pagamento por serviços ambientais pode incentivar restauração.',
          'Monitoramento de longo prazo e manutenção são essenciais: plantio sem manutenção tende a falhar.'
        ]
      }
    ],
    slides: [
      { t: 'Conceitos', b: ['Degradada: sem regeneração', 'Perturbada: mantém resiliência', 'Restaurada: funções recuperadas', 'PRAD: plano com metas e monitoramento'] },
      { t: 'Diagnóstico', b: ['Solo, relevo e hidrologia', 'Vegetação e propágulos', 'Histórico de uso', 'Agentes de degradação'] },
      { t: 'Solo e erosão', b: ['Curvas de nível e terraços', 'Canais e bacias de contenção', 'Cobertura morta', 'Correção e fertilidade'] },
      { t: 'Revegetação', b: ['Espécies nativas', 'Pioneiras, secundárias e climácicas', 'Semeadura e mudas', 'Nucleação e transposição de solo'] },
      { t: 'Monitoramento', b: ['Sobrevivência e crescimento', 'Cobertura e regeneração', 'Erosão e água', 'Manutenção de longo prazo'] }
    ],
    videos: [
      { t: 'Recuperação de áreas degradadas e PRAD', search: 'recuperação de áreas degradadas PRAD restauração ecológica aula', ch: 'Busca curada no YouTube', why: 'Conceitos, diagnóstico e técnicas de recuperação.' },
      { t: 'Restauração ecológica no Estado de São Paulo', search: 'Resolução SMA 32/2014 restauração ecológica São Paulo aula', ch: 'Busca curada no YouTube', why: 'Aplicação da norma paulista e técnicas de restauração.' },
      { t: 'Bioengenharia e controle de erosão', search: 'bioengenharia controle de erosão taludes recuperação área degradada', ch: 'Busca curada no YouTube', why: 'Soluções para estabilização e proteção do solo.' }
    ],
    quiz: [
      {
        q: 'Um PRAD (Plano de Recuperação de Área Degradada) deve conter, no mínimo:',
        o: ['apenas o plantio de mudas', 'diagnóstico, objetivos, técnicas, cronograma e monitoramento', 'somente o orçamento da obra', 'a licença de operação', 'o EIA/RIMA completo'],
        a: 1,
        e: 'O PRAD é um plano técnico com diagnóstico, metas, técnicas, cronograma, responsáveis e monitoramento, não se limitando ao plantio.'
      },
      {
        q: 'A área que sofreu alteração, mas ainda mantém capacidade de regeneração natural, é mais bem classificada como:',
        o: ['degradada', 'perturbada', 'restaurada', 'contaminada', 'área de preservação permanente'],
        a: 1,
        e: 'A área perturbada mantém resiliência e pode se recuperar com manejo; a degradada perdeu essa capacidade e exige intervenção mais intensa.'
      },
      {
        q: 'Entre as técnicas de controle de erosão em uma área degradada, destaca-se:',
        o: ['compactação do solo', 'construção de curvas de nível e bacias de contenção', 'remoção de toda a cobertura vegetal', 'impermeabilização total da área', 'aumento da velocidade do escoamento'],
        a: 1,
        e: 'Curvas de nível, terraços, canais e bacias de contenção reduzem a velocidade do escoamento e a perda de solo.'
      },
      {
        q: 'A nucleação, como técnica de restauração, consiste em:',
        o: ['plantar apenas uma espécie exótica', 'criar núcleos de diversidade que irradiam propágulos e facilitam a regeneração', 'eliminar toda a fauna', 'impermeabilizar o solo', 'substituir a regeneração natural por monocultura'],
        a: 1,
        e: 'A nucleação cria pequenos núcleos (ilhas de diversidade, poleiros, transposição de solo) que aceleram a sucessão e a ocupação da área.'
      },
      {
        q: 'A escolha de espécies para revegetação deve considerar, prioritariamente:',
        o: ['apenas o valor ornamental', 'bioma, solo, clima e grupos sucessionais', 'somente espécies exóticas de rápido crescimento', 'a preferência do proprietário, sem critério técnico', 'a eliminação de espécies nativas'],
        a: 1,
        e: 'A revegetação eficaz usa espécies nativas regionais adequadas ao solo, clima e estágio sucessional, com diversidade funcional.'
      }
    ]
  },

  {
    id: 'planejamento-geo',
    code: 'PLA',
    title: 'Planejamento Ambiental e Geoprocessamento',
    area: 'Específico',
    priority: 'Média',
    hours: 7,
    about: 'Planejamento territorial, zoneamento, cartografia, sensoriamento remoto, SIG e interpretação de mapas.',
    tip: 'Diferencie escala grande (mais detalhe) de escala pequena (menos detalhe). Em SIG, saiba raster x vetor e NDVI.',
    resumo: [
      {
        h: 'Planejamento territorial e zoneamento',
        list: [
          'Planejamento ambiental articula uso do solo, vocação territorial, fragilidades e potencialidades.',
          'Instrumentos: plano diretor (Estatuto da Cidade, Lei 10.257/2001), zoneamento urbano, zoneamento ambiental, ZEE.',
          '<b>ZEE</b>: organiza o território em zonas com diretrizes de uso, considerando potencialidades, limitações e sustentabilidade.',
          'Zoneamento ambiental define áreas de proteção, conservação, recuperação e uso controlado.',
          'Gestão urbana: mobilidade, drenagem, saneamento, áreas verdes, habitação e regularização fundiária.'
        ]
      },
      {
        h: 'Cartografia',
        list: [
          '<b>Escala</b>: relação entre mapa e realidade. Escala 1:10.000 é mais detalhada que 1:100.000.',
          'Quanto maior o denominador, menor a escala e menor o detalhe.',
          'Elementos: título, legenda, escala, orientação (norte), coordenadas, fonte.',
          'Sistemas de coordenadas: latitude/longitude (geográficas) e UTM (projetadas). Datum: SIRGAS 2000 no Brasil.',
          'Curvas de nível representam altitude; equidistância é a diferença vertical entre curvas.'
        ],
        key: 'Escala 1:50.000 → 1 cm no mapa = 500 m no terreno. Sempre converta antes de comparar.'
      },
      {
        h: 'Sensoriamento remoto',
        list: [
          'Sensores passivos captam radiação refletida/emitida; ativos emitem e recebem sinal (radar, LiDAR).',
          'Resolução espacial (tamanho do pixel), espectral (bandas), radiométrica (níveis) e temporal (frequência).',
          'Composições coloridas e índices espectrais: <b>NDVI</b> = (NIR − vermelho) / (NIR + vermelho), para vegetação.',
          'Aplicações: desmatamento, uso do solo, queimadas, corpos d’água, expansão urbana, agricultura.',
          'Limitações: nuvens, sombras, resolução e calibração.'
        ]
      },
      {
        h: 'Geoprocessamento e SIG',
        list: [
          'SIG integra dados espaciais, atributos e análises (sobreposição, buffers, distâncias, declividade, hidrologia).',
          'Dados <b>vetoriais</b>: pontos, linhas e polígonos. Dados <b>raster</b>: grade de pixels (imagens, MDT).',
          'Operações: buffer, overlay, interseção, união, reclassificação, álgebra de mapas.',
          'MDT/MDS: modelos digitais de terreno/superfície; base para declividade e áreas de risco.',
          'Georreferenciamento e precisão posicional são essenciais para validade técnica.'
        ]
      }
    ],
    slides: [
      { t: 'Planejamento e zoneamento', b: ['Plano diretor e Estatuto da Cidade', 'Zoneamento urbano e ambiental', 'ZEE: potencialidades e limitações', 'Uso do solo e vocação territorial'] },
      { t: 'Cartografia', b: ['Escala grande = mais detalhe', '1:10.000 > 1:100.000', 'Latitude/longitude e UTM', 'Datum SIRGAS 2000'] },
      { t: 'Curvas de nível', b: ['Representam altitude', 'Equidistância vertical', 'Declividade e relevo', 'Bacias e divisores'] },
      { t: 'Sensoriamento remoto', b: ['Passivo x ativo', 'Resoluções espacial, espectral, radiométrica e temporal', 'NDVI', 'Nuvens e calibração'] },
      { t: 'SIG', b: ['Vetor x raster', 'Buffer e overlay', 'Álgebra de mapas', 'MDT e declividade'] }
    ],
    videos: [
      { t: 'Geoprocessamento e sensoriamento remoto', search: 'geoprocessamento sensoriamento remoto SIG raster vetor aula concurso ambiental', ch: 'Busca curada no YouTube', why: 'Base de SIG, sensores e aplicações ambientais.' },
      { t: 'Cartografia: escala, projeções e curvas de nível', search: 'cartografia escala projeções curvas de nível aula concurso', ch: 'Busca curada no YouTube', why: 'Leitura de mapas e cálculos de escala.' },
      { t: 'Zoneamento ambiental e ZEE', search: 'zoneamento ambiental zoneamento ecológico econômico ZEE aula', ch: 'Busca curada no YouTube', why: 'Instrumentos de planejamento territorial.' }
    ],
    quiz: [
      {
        q: 'Em cartografia, uma escala 1:25.000, em comparação com 1:100.000, apresenta:',
        o: ['menor detalhe', 'maior detalhe', 'o mesmo detalhe', 'escala menor', 'ausência de coordenadas'],
        a: 1,
        e: 'Quanto menor o denominador, maior a escala e maior o detalhe. 1:25.000 é mais detalhada que 1:100.000.'
      },
      {
        q: 'No sensoriamento remoto, o índice NDVI é utilizado para:',
        o: ['medir a profundidade do lençol', 'avaliar a presença e vigor da vegetação', 'calcular a vazão de um rio', 'medir a temperatura do solo', 'classificar resíduos'],
        a: 1,
        e: 'O NDVI usa reflectância no infravermelho próximo e no vermelho para indicar vegetação verde e seu vigor.'
      },
      {
        q: 'Em um SIG, dados vetoriais são representados por:',
        o: ['grade de pixels', 'pontos, linhas e polígonos', 'apenas tabelas numéricas', 'curvas de nível contínuas', 'imagens de satélite exclusivamente'],
        a: 1,
        e: 'Vetores usam pontos, linhas e polígonos com atributos. Raster usa grade de pixels (imagens, MDT).'
      },
      {
        q: 'O Zoneamento Ecológico-Econômico (ZEE) tem como objetivo:',
        o: ['proibir qualquer atividade econômica', 'organizar o território em zonas com diretrizes de uso sustentável', 'substituir o licenciamento ambiental', 'definir apenas áreas urbanas', 'calcular a pegada de carbono'],
        a: 1,
        e: 'O ZEE integra potencialidades e limitações ambientais, sociais e econômicas para orientar o uso do território.'
      },
      {
        q: 'A equidistância das curvas de nível representa:',
        o: ['a distância horizontal entre duas curvas', 'a diferença vertical entre curvas consecutivas', 'a escala do mapa', 'a resolução do sensor', 'a área da bacia'],
        a: 1,
        e: 'Equidistância é a diferença de altitude entre curvas de nível consecutivas; quanto menor, mais detalhado o relevo representado.'
      },
      {
        q: 'O Estatuto da Cidade (Lei 10.257/2001) tem entre seus instrumentos:',
        o: ['o plano diretor', 'a outorga de água', 'a logística reversa', 'o licenciamento de UC', 'o Cadastro Ambiental Rural'],
        a: 0,
        e: 'O plano diretor é instrumento básico da política de desenvolvimento urbano, previsto no Estatuto da Cidade.'
      }
    ]
  },

  {
    id: 'socioambiental',
    code: 'SOC',
    title: 'Gestão Socioambiental',
    area: 'Específico',
    priority: 'Média',
    hours: 6,
    about: 'Sociedade e meio ambiente, desenvolvimento sustentável, Carta da Terra, Agenda 2030, conflitos territoriais e povos tradicionais.',
    tip: 'Saiba os 17 ODS, o conceito de desenvolvimento sustentável e os direitos de povos indígenas e quilombolas no licenciamento.',
    resumo: [
      {
        h: 'Desenvolvimento sustentável',
        list: [
          'Conceito clássico (Relatório Brundtland, 1987): atender às necessidades do presente sem comprometer a capacidade das gerações futuras.',
          'Tripé: ambiental, social e econômico (triple bottom line).',
          'Princípios: equidade intergeracional e intrageracional, precaução, participação, responsabilidade comum mas diferenciada.',
          'Responsabilidade social empresarial e ESG: governança, direitos humanos, trabalho, meio ambiente e transparência.',
          'Licenciamento social: comunicação, participação, mitigação de impactos sobre comunidades e reassentamento.'
        ]
      },
      {
        h: 'Carta da Terra e Agenda 2030',
        list: [
          '<b>Carta da Terra</b>: documento ético com princípios de respeito à vida, integridade ecológica, justiça social e econômica, democracia, não violência e paz.',
          '<b>Agenda 2030</b>: 17 Objetivos de Desenvolvimento Sustentável (ODS) e 169 metas, adotados pela ONU em 2015.',
          'ODS incluem erradicação da pobreza, fome zero, saúde, educação, igualdade de gênero, água limpa, energia acessível, trabalho decente, indústria e inovação, redução das desigualdades, cidades sustentáveis, consumo responsável, clima, vida aquática, vida terrestre, paz, parcerias.',
          'Indicadores e relatórios nacionais monitoram o cumprimento.',
          'Princípio “não deixar ninguém para trás”.'
        ],
        key: 'São 17 ODS. Água limpa e saneamento é o ODS 6; ação contra a mudança global do clima é o ODS 13.'
      },
      {
        h: 'Sociedade, cultura e conflitos',
        list: [
          'Sociologia e antropologia ajudam a entender relações entre comunidades, território e ambiente.',
          'Conflitos territoriais: terra indígena, território quilombola, comunidades tradicionais, pescadores, ribeirinhos, extrativistas.',
          'Convenção 169 da OIT: consulta livre, prévia e informada; direito à participação e à terra.',
          'Constituição: direitos originários dos povos indígenas (art. 231) e proteção às comunidades quilombolas (art. 68 ADCT).',
          'Salvaguardas e compensações sociais devem considerar modos de vida e conhecimentos tradicionais.'
        ]
      },
      {
        h: 'Participação e comunicação',
        list: [
          'Participação social: audiências, consultas, conselhos, ouvidorias e conferências.',
          'Comunicação de risco: linguagem acessível, transparência e canais adequados.',
          'Educação ambiental: Lei 9.795/1999, transversal e permanente.',
          'Indicadores sociais: renda, saúde, educação, emprego, qualidade de vida, vulnerabilidade.',
          'Gestão de stakeholders: identificar, engajar e responder aos grupos afetados.'
        ]
      }
    ],
    slides: [
      { t: 'Desenvolvimento sustentável', b: ['Brundtland, 1987', 'Tripé ambiental, social e econômico', 'Equidade intergeracional', 'ESG e responsabilidade social'] },
      { t: 'Carta da Terra', b: ['Documento ético', 'Respeito à vida', 'Integridade ecológica', 'Justiça social e paz'] },
      { t: 'Agenda 2030', b: ['17 ODS e 169 metas', 'Adotada em 2015', 'ODS 6: água e saneamento', 'ODS 13: clima', 'Não deixar ninguém para trás'] },
      { t: 'Povos e territórios', b: ['Terra indígena e quilombo', 'Convenção 169 da OIT', 'Consulta livre, prévia e informada', 'Conhecimentos tradicionais'] },
      { t: 'Participação', b: ['Audiências e consultas', 'Conselhos e conferências', 'Educação ambiental', 'Comunicação de risco'] }
    ],
    videos: [
      { t: 'Desenvolvimento sustentável e Agenda 2030', search: 'desenvolvimento sustentável Agenda 2030 ODS aula concurso ambiental', ch: 'Busca curada no YouTube', why: 'Conceito, tripé e os 17 objetivos.' },
      { t: 'Carta da Terra', search: 'Carta da Terra princípios aula concurso meio ambiente', ch: 'Busca curada no YouTube', why: 'Princípios éticos cobrados em provas ambientais.' },
      { t: 'Povos indígenas, quilombolas e licenciamento', search: 'Convenção 169 OIT consulta prévia povos indígenas quilombolas licenciamento aula', ch: 'Busca curada no YouTube', why: 'Direitos territoriais e participação no licenciamento.' }
    ],
    quiz: [
      {
        q: 'O conceito de desenvolvimento sustentável, difundido pelo Relatório Brundtland, significa:',
        o: ['crescimento econômico sem limites', 'atender às necessidades atuais sem comprometer as gerações futuras', 'preservação total sem uso dos recursos', 'priorizar apenas o aspecto econômico', 'eliminar a participação social'],
        a: 1,
        e: 'O Relatório Brundtland (1987) define desenvolvimento sustentável como aquele que atende às necessidades do presente sem comprometer a capacidade das gerações futuras.'
      },
      {
        q: 'A Agenda 2030 da ONU é composta por:',
        o: ['10 objetivos do milênio', '17 Objetivos de Desenvolvimento Sustentável', '5 metas ambientais', '28 princípios da Carta da Terra', '12 objetivos de clima'],
        a: 1,
        e: 'A Agenda 2030 tem 17 ODS e 169 metas, adotados em 2015, com o lema “não deixar ninguém para trás”.'
      },
      {
        q: 'A Carta da Terra é:',
        o: ['um tratado comercial', 'um documento ético com princípios de respeito à vida, integridade ecológica e justiça', 'uma lei federal brasileira', 'um relatório do IPCC', 'um plano de resíduos'],
        a: 1,
        e: 'A Carta da Terra é uma declaração de princípios éticos para uma sociedade global justa, sustentável e pacífica.'
      },
      {
        q: 'A Convenção 169 da OIT trata, entre outros temas, de:',
        o: ['comércio internacional de resíduos', 'consulta livre, prévia e informada aos povos indígenas e tribais', 'padrões de emissão veicular', 'áreas contaminadas', 'licenciamento de barragens'],
        a: 1,
        e: 'A Convenção 169 assegura direitos de povos indígenas e tribais, incluindo consulta livre, prévia e informada em medidas que os afetem.'
      },
      {
        q: 'O tripé do desenvolvimento sustentável é composto por:',
        o: ['ambiental, social e econômico', 'político, jurídico e cultural', 'técnico, financeiro e operacional', 'local, regional e nacional', 'público, privado e terceiro setor'],
        a: 0,
        e: 'O tripé (triple bottom line) integra as dimensões ambiental, social e econômica.'
      }
    ]
  },

  {
    id: 'legislacao-federal',
    code: 'LEG1',
    title: 'Legislação Ambiental I — Federal',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 12,
    about: 'Constituição, PNMA, crimes ambientais, Código Florestal, SNUC, recursos hídricos, clima, barragens e PSA.',
    tip: 'Lei seca é decisiva. Priorize: 6.938/1981, 9.605/1998, 12.651/2012, 9.985/2000, 9.433/1997 e 12.187/2009.',
    resumo: [
      {
        h: 'Constituição Federal e PNMA',
        list: [
          '<b>Art. 225</b>: direito de todos ao meio ambiente ecologicamente equilibrado; dever do Poder Público e da coletividade.',
          '§1º, IV: exigir estudo prévio de impacto ambiental para obra ou atividade potencialmente causadora de significativa degradação.',
          '§2º: obrigação de reparar danos ambientais, independentemente de sanção penal.',
          '§4º: Floresta Amazônica, Mata Atlântica, Serra do Mar, Pantanal e Zona Costeira são patrimônio nacional.',
          '<b>Lei 6.938/1981</b>: PNMA, SISNAMA, instrumentos (licenciamento, AIA, zoneamento, TCFA etc.), responsabilidade objetiva do poluidor.',
          'Princípios da PNMA: prevenção, precaução, poluidor-pagador, usuário-pagador, informação, participação, desenvolvimento sustentável.'
        ],
        key: 'Responsabilidade civil ambiental é objetiva e solidária: dispensa culpa, exige dano e nexo causal.'
      },
      {
        h: 'Crimes ambientais e infrações',
        list: [
          '<b>Lei 9.605/1998</b>: crimes contra fauna, flora, poluição, ordenamento urbano, patrimônio cultural e administração ambiental.',
          'Pessoa jurídica pode responder penalmente em crimes ambientais, com penas de multa, prestação de serviços, interdição, suspensão de atividades e liquidação.',
          'Circunstâncias atenuantes: baixo grau de instrução, arrependimento, comunicação prévia do perigo, colaboração com a fiscalização.',
          'A responsabilidade penal é subjetiva (dolo/culpa); a civil é objetiva; a administrativa é apurada em processo próprio.',
          '<b>Decreto 6.514/2008</b>: infrações e sanções administrativas ambientais, processo, defesa, recursos, medidas cautelares.',
          'Sanções: advertência, multa, embargo, interdição, apreensão, destruição, suspensão de benefícios.'
        ]
      },
      {
        h: 'Código Florestal e SNUC',
        list: [
          '<b>Lei 12.651/2012</b>: APP, Reserva Legal, CAR, PRA, áreas consolidadas, compensação.',
          'APP de curso d’água: 30 m (<10 m de largura), 50 m (10–50 m), 100 m (50–200 m), 200 m (200–600 m), 500 m (>600 m).',
          'Nascente: raio de 50 m. Lagos e lagoas: conforme tamanho e localização. Encostas >45°; topo de morro; altitude >1.800 m; veredas; manguezais; restingas fixadoras de dunas.',
          'Reserva Legal: fora da Amazônia Legal, 20%; na Amazônia Legal, 80% em floresta, 35% em cerrado e 20% em campos gerais.',
          '<b>Lei 9.985/2000 (SNUC)</b>: UC de proteção integral (Estação Ecológica, Reserva Biológica, Parque, Monumento Natural, Refúgio de Vida Silvestre) e de uso sustentável (APA, ARIE, Floresta Nacional, Reserva Extrativista, Reserva de Fauna, Reserva de Desenvolvimento Sustentável, RPPN).',
          'Compensação ambiental do art. 36 do SNUC para significativo impacto.'
        ],
        key: 'APP protege áreas específicas; Reserva Legal é percentual do imóvel rural. APP pode ser computada na Reserva Legal em hipóteses legais.'
      },
      {
        h: 'Água, clima, barragens e PSA',
        list: [
          '<b>Lei 9.433/1997</b>: PNRH e instrumentos (planos, enquadramento, outorga, cobrança, informações).',
          '<b>Lei 12.187/2009</b>: PNMC; <b>Lei 15.042/2024</b>: SBCE (mercado de carbono).',
          '<b>Lei 12.334/2010</b>: Política Nacional de Segurança de Barragens; classificação por risco e dano potencial; PSB e PAE.',
          '<b>Lei 14.119/2021</b>: Política Nacional de Pagamento por Serviços Ambientais.',
          '<b>Lei 12.305/2010</b>: PNRS; <b>Decreto 10.936/2022</b>: regulamentação.',
          '<b>Lei 15.190/2025</b>: Lei Geral do Licenciamento Ambiental.'
        ]
      }
    ],
    slides: [
      { t: 'CF/1988 e PNMA', b: ['Art. 225: direito difuso', 'EIA para significativo impacto', 'Reparação independente de sanção penal', 'PNMA: SISNAMA e instrumentos', 'Responsabilidade objetiva'] },
      { t: 'Crimes ambientais', b: ['Lei 9.605/1998', 'Responsabilidade penal da PJ', 'Penas e circunstâncias', 'Decreto 6.514/2008', 'Sanções administrativas'] },
      { t: 'Código Florestal', b: ['APP: larguras por curso d’água', 'Nascente: raio de 50 m', 'Reserva Legal: 20% fora da Amazônia', '80% floresta, 35% cerrado, 20% campos', 'CAR e PRA'] },
      { t: 'SNUC', b: ['Proteção integral: 5 categorias', 'Uso sustentável: 7 categorias', 'Parque x Floresta Nacional', 'Compensação ambiental'] },
      { t: 'Água e clima', b: ['PNRH: 5 instrumentos', 'PNMC e SBCE', 'Segurança de barragens', 'PSA'] }
    ],
    videos: [
      { t: 'Lei 6.938/1981 — PNMA', id: 'qmC-KvUyxA8', ch: 'LexPlay', why: 'Análise dos pontos mais cobrados da Política Nacional do Meio Ambiente.' },
      { t: 'Legislação ambiental para concursos', id: 'OoIL5kRPWQU', ch: 'Estratégia Concursos / Prof. André Rocha', why: 'Panorama das principais leis ambientais e pegadinhas de prova.' },
      { t: 'Código Florestal — Lei 12.651/2012', id: 'CdeccIRm8MI', ch: 'Estratégia Carreira Jurídica', why: 'APP, Reserva Legal, CAR e PRA explicados para concursos.' },
      { t: 'Resumo do Código Florestal', id: '1c7H4UOM1GU', ch: 'YouTube', why: 'Revisão rápida com resumo dos principais institutos.' },
      { t: 'Reserva Legal: arts. 67 e 68', id: 'VJZb5SAYI0E', ch: 'Prof. Paulo Rafael', why: 'Cálculo e regras de regularização da Reserva Legal.' },
      { t: 'Lei Geral do Licenciamento (playlist)', id: '', search: 'Lei Geral do Licenciamento Ambiental 15.190/2025 playlist', ch: 'Busca curada no YouTube', why: 'Atualização do marco legal de 2025.' }
    ],
    quiz: [
      {
        q: 'A responsabilidade civil por dano ambiental, no ordenamento brasileiro, é:',
        o: ['subjetiva, exigindo comprovação de culpa', 'objetiva e solidária, dispensando comprovação de culpa', 'apenas administrativa', 'exclusiva da pessoa física', 'afastada quando há licença ambiental'],
        a: 1,
        e: 'A responsabilidade civil ambiental é objetiva (independe de culpa) e solidária, baseada no risco da atividade, conforme art. 14, §1º, da Lei 6.938/1981.'
      },
      {
        q: 'A APP de um curso d’água com largura entre 10 e 50 metros deve ter, no mínimo:',
        o: ['15 metros', '30 metros', '50 metros', '100 metros', '200 metros'],
        a: 2,
        e: 'Pelo art. 4º do Código Florestal: menos de 10 m → 30 m; 10 a 50 m → 50 m; 50 a 200 m → 100 m; 200 a 600 m → 200 m; acima de 600 m → 500 m.'
      },
      {
        q: 'Fora da Amazônia Legal, a Reserva Legal mínima de um imóvel rural é de:',
        o: ['10%', '20%', '35%', '50%', '80%'],
        a: 1,
        e: 'Fora da Amazônia Legal, a Reserva Legal é de 20%. Dentro da Amazônia Legal: 80% em floresta, 35% em cerrado e 20% em campos gerais.'
      },
      {
        q: 'São unidades de conservação de proteção integral:',
        o: ['APA, ARIE e RPPN', 'Estação Ecológica, Reserva Biológica e Parque Nacional', 'Floresta Nacional, Reserva Extrativista e RDS', 'Reserva de Fauna e APA', 'RPPN e Reserva Extrativista'],
        a: 1,
        e: 'Proteção integral: Estação Ecológica, Reserva Biológica, Parque Nacional, Monumento Natural e Refúgio de Vida Silvestre. As demais citadas são de uso sustentável.'
      },
      {
        q: 'A Lei 9.605/1998 prevê que a pessoa jurídica:',
        o: ['nunca responde penalmente', 'pode responder penalmente por crimes ambientais', 'só responde civilmente', 'só responde se houver dolo do sócio', 'é sempre isenta de multa'],
        a: 1,
        e: 'A Lei de Crimes Ambientais admite responsabilidade penal da pessoa jurídica, com penas próprias, sem prejuízo da responsabilidade dos indivíduos envolvidos.'
      },
      {
        q: 'A Política Nacional de Segurança de Barragens (Lei 12.334/2010) classifica as barragens, entre outros critérios, por:',
        o: ['cor da água e vazão', 'categoria de risco e dano potencial associado', 'número de funcionários', 'tipo de concreto apenas', 'valor econômico da produção'],
        a: 1,
        e: 'A PNSB classifica as barragens por categoria de risco e por dano potencial associado, definindo obrigações como PSB, inspeções e PAE.'
      },
      {
        q: 'A Lei 14.119/2021 institui:',
        o: ['o mercado de carbono', 'a Política Nacional de Pagamento por Serviços Ambientais', 'o Cadastro Ambiental Rural', 'a Política Nacional de Resíduos Sólidos', 'o licenciamento por adesão'],
        a: 1,
        e: 'A Lei 14.119/2021 cria a Política Nacional de Pagamento por Serviços Ambientais (PSA), com objetivos, diretrizes e instrumentos.'
      },
      {
        q: 'O art. 225, §4º, da Constituição Federal considera patrimônio nacional:',
        o: ['todas as florestas plantadas', 'a Floresta Amazônica, a Mata Atlântica, a Serra do Mar, o Pantanal e a Zona Costeira', 'apenas a Amazônia Legal', 'os aquíferos subterrâneos', 'as áreas urbanas'],
        a: 1,
        e: 'O §4º lista esses biomas e formações como patrimônio nacional, com uso sujeito a condições que assegurem preservação.'
      }
    ]
  },

  {
    id: 'legislacao-sp-conama',
    code: 'LEG2',
    title: 'Legislação Ambiental II — São Paulo e CONAMA',
    area: 'Específico',
    priority: 'Altíssima',
    hours: 12,
    about: 'Lei 997/1976, Decreto 8.468/1976, normas paulistas, resoluções CONAMA e decisões CETESB.',
    tip: 'No Estado de São Paulo, domine o Decreto 8.468/1976 e o Decreto 64.456/2019. Nas CONAMA, foque 357, 430, 420, 382/436 e 491/506.',
    resumo: [
      {
        h: 'Base paulista',
        list: [
          '<b>Lei 997/1976</b>: controle da poluição do meio ambiente no Estado de São Paulo; define poluição, infrações e sanções.',
          '<b>Decreto 8.468/1976</b>: regulamenta a prevenção e o controle da poluição; padrões de qualidade e emissão; competências.',
          '<b>Lei 9.509/1997</b>: Política Estadual do Meio Ambiente; SISEMA e instrumentos.',
          '<b>Decreto 47.400/2002</b>: licenciamento ambiental estadual; <b>Decreto 69.120/2024</b>: atualizações.',
          '<b>Decreto 64.456/2019</b>: apuração de infrações ambientais no Estado; auto de infração, defesa, recursos e sanções.',
          'CETESB: executa licenciamento, fiscalização e monitoramento; decisões de diretoria complementam as normas.'
        ]
      },
      {
        h: 'Resíduos, áreas contaminadas e clima em SP',
        list: [
          '<b>Lei 12.300/2006</b>: Política Estadual de Resíduos Sólidos; obrigações, planos, responsabilidade compartilhada e logística reversa.',
          '<b>Resolução SMA 45/2015</b>: logística reversa no licenciamento estadual. <b>Decisão de Diretoria CETESB 051/2024/P</b>: atualiza exigências.',
          '<b>Lei 13.577/2009</b> e <b>Decreto 59.263/2013</b>: áreas contaminadas; gerenciamento, responsabilidade e reabilitação.',
          '<b>Lei 13.798/2009</b>: Política Estadual de Mudanças Climáticas (PEMC).',
          '<b>Decreto 59.113/2013</b>: padrões de qualidade do ar no Estado de São Paulo, com atualizações.',
          '<b>Decreto 60.070/2014</b>: compensação ambiental no Estado; <b>Resolução SEMIL 02/2024</b>: procedimentos de compensação.'
        ]
      },
      {
        h: 'CONAMA: licenciamento e águas',
        list: [
          '<b>CONAMA 01/1986</b>: EIA/RIMA, impacto ambiental e lista de atividades.',
          '<b>CONAMA 237/1997</b>: procedimentos e critérios de licenciamento; LP, LI e LO; competências.',
          '<b>CONAMA 09/1987</b>: audiências públicas.',
          '<b>CONAMA 357/2005</b>: classificação das águas doces, salobras e salinas.',
          '<b>CONAMA 430/2011</b>: condições e padrões de lançamento de efluentes.',
          '<b>CONAMA 396/2008</b>: qualidade das águas subterrâneas. <b>CONAMA 274/2000</b>: balneabilidade.',
          '<b>CONAMA 503/2021</b>: fertirrigação de efluentes.'
        ]
      },
      {
        h: 'CONAMA: solo, ar, UC e vegetação',
        list: [
          '<b>CONAMA 420/2009</b>: qualidade do solo e áreas contaminadas (VRQ, VP, VI; classes 1 a 4).',
          '<b>CONAMA 382/2006</b>: LME para fontes fixas novas; <b>CONAMA 436/2011</b>: fontes antigas.',
          '<b>CONAMA 491/2018</b> e <b>CONAMA 506/2024</b>: padrões de qualidade do ar.',
          '<b>CONAMA 428/2010</b>: autorização para licenciamento em unidade de conservação.',
          '<b>CONAMA 01/1994</b>: Mata Atlântica; <b>Decreto 6.660/2008</b>: regulamenta a Lei 11.428/2006.',
          '<b>SMA 22/2010</b>: vegetação e fauna no licenciamento; <b>DD CETESB 167/2015/C</b>: laudos de fauna; <b>IN IBAMA 146/2007</b>: fauna no licenciamento.'
        ]
      }
    ],
    slides: [
      { t: 'São Paulo: base legal', b: ['Lei 997/1976', 'Decreto 8.468/1976', 'Lei 9.509/1997', 'Decreto 47.400/2002 e 69.120/2024', 'Decreto 64.456/2019'] },
      { t: 'SP: resíduos e áreas contaminadas', b: ['Lei 12.300/2006', 'SMA 45/2015 e DD 051/2024/P', 'Lei 13.577/2009', 'Decreto 59.263/2013'] },
      { t: 'SP: clima e ar', b: ['Lei 13.798/2009 (PEMC)', 'Decreto 59.113/2013', 'Compensação: Decreto 60.070/2014', 'Resolução SEMIL 02/2024'] },
      { t: 'CONAMA: licenciamento', b: ['01/1986: EIA/RIMA', '237/1997: LP, LI, LO', '09/1987: audiência pública', '428/2010: UC'] },
      { t: 'CONAMA: águas', b: ['357/2005: classes', '430/2011: lançamento', '396/2008: subterrânea', '274/2000: balneabilidade', '503/2021: fertirrigação'] },
      { t: 'CONAMA: solo e ar', b: ['420/2009: classes 1 a 4', '382/2006: fontes novas', '436/2011: fontes antigas', '491/2018 e 506/2024: qualidade do ar'] }
    ],
    videos: [
      { t: 'Decreto 8.468/1976 e controle da poluição em SP', search: 'Decreto 8.468/1976 Lei 997/1976 São Paulo controle poluição aula', ch: 'Busca curada no YouTube', why: 'Base estadual de licenciamento e fiscalização.' },
      { t: 'Decreto 64.456/2019: infrações ambientais em SP', search: 'Decreto 64.456/2019 apuração infrações ambientais São Paulo aula', ch: 'Busca curada no YouTube', why: 'Processo administrativo sancionador paulista.' },
      { t: 'CONAMA 357 e 430', search: 'CONAMA 357/2005 430/2011 classificação águas lançamento efluentes aula', ch: 'Busca curada no YouTube', why: 'Classes de água e padrões de lançamento.' },
      { t: 'Áreas contaminadas em São Paulo', search: 'Lei 13.577/2009 Decreto 59.263/2013 áreas contaminadas São Paulo aula', ch: 'Busca curada no YouTube', why: 'Gerenciamento estadual de áreas contaminadas.' },
      { t: 'Logística reversa em SP', search: 'Resolução SMA 45/2015 Decisão de Diretoria 051/2024 logística reversa CETESB', ch: 'Busca curada no YouTube', why: 'Exigências estaduais de logística reversa no licenciamento.' }
    ],
    quiz: [
      {
        q: 'No Estado de São Paulo, a Lei 997/1976 e o Decreto 8.468/1976 tratam, respectivamente, de:',
        o: ['resíduos sólidos e clima', 'controle da poluição e prevenção/controle da poluição', 'áreas contaminadas e recursos hídricos', 'licenciamento e fauna', 'florestas e unidades de conservação'],
        a: 1,
        e: 'A Lei 997/1976 dispõe sobre o controle da poluição; o Decreto 8.468/1976 a regulamenta, estabelecendo prevenção e controle da poluição.'
      },
      {
        q: 'A apuração de infrações ambientais no Estado de São Paulo é disciplinada pelo:',
        o: ['Decreto 64.456/2019', 'Decreto 6.514/2008', 'Decreto 59.263/2013', 'Decreto 47.400/2002', 'Decreto 60.070/2014'],
        a: 0,
        e: 'O Decreto estadual 64.456/2019 disciplina a apuração de infrações ambientais em São Paulo. O 6.514/2008 é federal; o 59.263/2013 trata de áreas contaminadas.'
      },
      {
        q: 'A Resolução CONAMA 420/2009 estabelece, para o solo, os valores:',
        o: ['VRQ, VP e VI', 'somente VRQ', 'apenas limites de emissão', 'classes A, B e C', 'padrões de potabilidade'],
        a: 0,
        e: 'A 420 define VRQ (referência de qualidade), VP (prevenção) e VI (investigação), além das classes 1 a 4 de qualidade do solo.'
      },
      {
        q: 'A Resolução CONAMA 428/2010 trata de:',
        o: ['autorização para licenciamento ambiental em unidade de conservação', 'padrões de qualidade do ar', 'lançamento de efluentes', 'áreas contaminadas', 'resíduos sólidos'],
        a: 0,
        e: 'A 428/2010 disciplina a autorização do órgão gestor da UC para licenciamento de empreendimentos que afetem a unidade e sua zona de amortecimento.'
      },
      {
        q: 'O Decreto estadual 59.263/2013, no Estado de São Paulo, regulamenta:',
        o: ['a Lei 13.577/2009, sobre áreas contaminadas', 'a Lei 12.300/2006, sobre resíduos', 'a Lei 9.433/1997, sobre água', 'a Lei 12.651/2012, sobre florestas', 'a Lei 9.605/1998, sobre crimes'],
        a: 0,
        e: 'O Decreto 59.263/2013 regulamenta a Lei estadual 13.577/2009, que dispõe sobre diretrizes e procedimentos para áreas contaminadas.'
      },
      {
        q: 'A Resolução CONAMA 382/2006 e a Resolução CONAMA 436/2011 tratam, respectivamente, de:',
        o: ['padrões de qualidade do ar e áreas contaminadas', 'limites de emissão para fontes fixas novas e antigas', 'águas subterrâneas e balneabilidade', 'resíduos e logística reversa', 'licenciamento e audiência pública'],
        a: 1,
        e: 'A 382 estabelece LME para fontes fixas novas (LI após 02/01/2007); a 436 complementa para fontes antigas (antes dessa data).'
      },
      {
        q: 'A Resolução SMA 45/2015, no Estado de São Paulo, está relacionada a:',
        o: ['logística reversa', 'padrões de qualidade do ar', 'compensação ambiental', 'fauna silvestre', 'áreas contaminadas'],
        a: 0,
        e: 'A SMA 45/2015 dispõe sobre logística reversa no licenciamento ambiental estadual, posteriormente atualizada pela DD CETESB 051/2024/P.'
      },
      {
        q: 'A Resolução CONAMA 09/1987 estabelece:',
        o: ['os limites de emissão de veículos', 'as regras para audiências públicas no licenciamento ambiental', 'a classificação das águas', 'os valores orientadores do solo', 'o cadastro de áreas contaminadas'],
        a: 1,
        e: 'A CONAMA 09/1987 disciplina a realização de audiências públicas no processo de licenciamento ambiental.'
      }
    ]
  },

  {
    id: 'discursiva',
    code: 'RED',
    title: 'Discursiva-Redação',
    area: 'Específico',
    priority: 'Alta',
    hours: 6,
    about: 'Texto dissertativo-argumentativo de 20 a 30 linhas, com recorte temático, interpretação crítica, progressão e norma padrão.',
    tip: 'A redação vale até 10 pontos, com nota mínima 5,00. Treine introdução com tese, dois parágrafos de argumentação e conclusão articulada.',
    resumo: [
      {
        h: 'O que a banca avalia',
        list: [
          '<b>Tema (7,00)</b>: recorte temático (2,00), interpretação crítica dos textos de apoio (2,00) e progressão textual (3,00).',
          '<b>Norma-padrão (3,00)</b>: propriedade vocabular (0,80), coesão textual (1,60) e morfossintaxe (0,60).',
          'A redação deve ter entre <b>20 e 30 linhas</b>. Menos de 8 linhas ou fuga ao tema/gênero pode zerar.',
          'É eliminatória: nota mínima 5,00. Texto copiado dos textos de apoio é penalizado.',
          'Não assine, não faça sinais de identificação e não escreva fora do espaço destinado.'
        ],
        key: 'O recorte temático é decisivo: responda exatamente ao que foi pedido, sem divagar sobre outro assunto.'
      },
      {
        h: 'Estrutura recomendada',
        list: [
          '<b>Introdução</b>: contextualiza o tema, apresenta a tese e sinaliza os argumentos (1 parágrafo).',
          '<b>Desenvolvimento</b>: 2 parágrafos, cada um com argumento, explicação, evidência e conexão com a tese.',
          '<b>Conclusão</b>: retoma a tese e fecha a argumentação, podendo propor encaminhamento articulado ao que foi discutido.',
          'Use conectivos variados: “por outro lado”, “além disso”, “dessa forma”, “portanto”, “nesse sentido”.',
          'Evite clichês, primeira pessoa excessiva, paráfrase dos textos e conclusões desconectadas.'
        ]
      },
      {
        h: 'Como usar os textos de apoio',
        list: [
          'Leia os textos e identifique a tese de cada um, os argumentos e os dados.',
          'Não copie frases: parafraseie e dialogue criticamente com as ideias.',
          'Use dados para sustentar, não para substituir a argumentação.',
          'Se o texto de apoio trouxer posição controversa, assuma um ponto de vista e defenda-o.',
          'Mantenha coerência: todos os parágrafos devem responder ao recorte.'
        ]
      },
      {
        h: 'Checklist de 5 minutos',
        list: [
          'O texto responde ao tema e ao gênero pedido?',
          'Há tese clara na introdução?',
          'Cada parágrafo tem uma ideia central e evidência?',
          'A conclusão decorre dos argumentos?',
          'Há crase, concordância e pontuação corretas?',
          'O texto tem entre 20 e 30 linhas e está legível?'
        ],
        note: 'Treine com temas de interesse geral, não necessariamente ambientais: a banca pode propor assunto amplo. Cronometre 60–70 minutos.'
      }
    ],
    slides: [
      { t: 'Critérios de correção', b: ['Tema: 7,00', 'Recorte: 2,00', 'Interpretação crítica: 2,00', 'Progressão: 3,00', 'Norma padrão: 3,00'] },
      { t: 'Estrutura', b: ['Introdução com tese', 'Dois parágrafos de desenvolvimento', 'Conclusão articulada', '20 a 30 linhas'] },
      { t: 'Textos de apoio', b: ['Identifique a tese', 'Parafraseie, não copie', 'Dialogue criticamente', 'Use dados como evidência'] },
      { t: 'Coesão', b: ['Conectivos variados', 'Retomadas por pronomes', 'Evite repetição', 'Progressão temática'] },
      { t: 'Erros que zeram', b: ['Fuga ao tema', 'Fuga ao gênero', 'Menos de 8 linhas', 'Cópia de modelo', 'Assinatura ou marca'] }
    ],
    videos: [
      { t: 'Redação dissertativa-argumentativa para concursos', search: 'redação dissertativa argumentativa concurso estrutura introdução desenvolvimento conclusão aula', ch: 'Busca curada no YouTube', why: 'Estrutura e treino de argumentação.' },
      { t: 'Como analisar textos de apoio', search: 'redação concursos textos de apoio interpretação crítica aula', ch: 'Busca curada no YouTube', why: 'Uso dos textos motivadores sem paráfrase.' },
      { t: 'Correção de redação por critérios', search: 'correção redação concurso critérios FCC banca aula', ch: 'Busca curada no YouTube', why: 'Entenda como a banca atribui pontos.' }
    ],
    quiz: [
      {
        q: 'Na prova discursiva-redação da CETESB, o limite de linhas é:',
        o: ['10 a 20 linhas', '15 a 25 linhas', '20 a 30 linhas', '30 a 40 linhas', 'livre'],
        a: 2,
        e: 'O edital exige mínimo de 20 e máximo de 30 linhas, sob pena de perda de pontos. Texto com até 7 linhas é desconsiderado.'
      },
      {
        q: 'A nota mínima para habilitação na prova discursiva-redação é:',
        o: ['3,00', '5,00', '6,00', '7,00', '8,00'],
        a: 1,
        e: 'A redação é avaliada de 0 a 10 e o candidato precisa de nota igual ou superior a 5,00 para ser habilitado.'
      },
      {
        q: 'Dos 10 pontos da redação, a maior fatia (3,00) corresponde a:',
        o: ['recorte temático e progressão textual somados', 'progressão textual e domínio da norma somados', 'apenas morfossintaxe', 'apenas interpretação crítica', 'apenas propriedade vocabular'],
        a: 0,
        e: 'Tema vale 7,00 (recorte 2,00 + interpretação 2,00 + progressão 3,00) e norma 3,00. A maior parcela individual é a progressão textual (3,00).'
      },
      {
        q: 'Sobre o uso dos textos de apoio, a conduta adequada é:',
        o: ['copiar trechos para garantir fidelidade', 'parafrasear e discutir criticamente as ideias', 'ignorar completamente os textos', 'usar apenas citações de autores consagrados', 'reproduzir a estrutura da prova'],
        a: 1,
        e: 'A banca penaliza paráfrase e cópia. O esperado é interpretação crítica, com diálogo e posicionamento próprio.'
      },
      {
        q: 'Uma conclusão adequada em texto dissertativo-argumentativo deve:',
        o: ['introduzir um tema novo', 'retomar a tese e fechar a argumentação, articulada ao desenvolvimento', 'trazer apenas uma proposta desconectada', 'repetir literalmente a introdução', 'ser omitida para ganhar espaço'],
        a: 1,
        e: 'A conclusão deve estar relacionada aos argumentos apresentados, retomando a tese e fechando o raciocínio, sem propostas desarticuladas.'
      }
    ]
  }
);
