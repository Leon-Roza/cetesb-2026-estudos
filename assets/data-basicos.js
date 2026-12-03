/* Módulos de Conhecimentos Básicos */
window.COURSE_MODULES = window.COURSE_MODULES || [];

window.COURSE_MODULES.push(
  {
    id: 'portugues',
    code: 'PORT',
    title: 'Língua Portuguesa',
    area: 'Básico',
    priority: 'Alta',
    hours: 8,
    about: 'Interpretação, reescrita, coesão, crase, concordância, regência e pontuação — o bloco que abre a prova.',
    tip: 'A FCC cobra muito reescrita de frases e interpretação de texto. Treine substituições que preservem sentido e norma padrão.',
    resumo: [
      {
        h: 'Interpretação e gêneros textuais',
        p: 'A prova parte de textos variados (jornalístico, literário, científico, oficial). O comando costuma pedir <b>ideia central</b>, <b>inferência</b>, <b>função de uma expressão</b> ou <b>reescrita que preserve o sentido</b>.',
        list: [
          '<b>Denotação</b>: sentido literal/dicionário. <b>Conotação</b>: sentido figurado, dependente do contexto.',
          '<b>Intertextualidade</b>: diálogo entre textos (citação, paródia, paráfrase, alusão).',
          '<b>Discurso direto</b>: reproduz fala com verbos de elocução e pontuação. <b>Indireto</b>: o narrador incorpora a fala. <b>Indireto livre</b>: mistura voz do narrador e personagem.',
          'Gêneros argumentativos exigem tese, argumentos, contra-argumento e conclusão.'
        ],
        key: 'Na dúvida, volte ao texto: a alternativa correta não pode extrapolar nem contrariar o que está escrito.'
      },
      {
        h: 'Crase, regência e concordância',
        list: [
          '<b>Crase</b>: antes de substantivo feminino determinado (a + a). Não ocorre antes de verbo, palavra masculina, pronome pessoal e, em regra, antes de nome de cidade sem determinante.',
          '<b>Concordância verbal</b>: sujeito composto anteposto → plural; com “ou” excludente → singular; com “nem” → plural; expressões partitivas → verbo no singular ou plural.',
          '<b>Concordância nominal</b>: adjetivo posposto a substantivos de gêneros diferentes → masculino plural; “é proibido entrada” x “é proibida a entrada”.',
          '<b>Regência</b>: assistir (ver) → a; visar (almejar) → a; implicar (acarretar) → sem preposição; obedecer → a; preferir → a (não “mais que”).'
        ]
      },
      {
        h: 'Pontuação, coesão e reescrita',
        list: [
          'A vírgula separa termos da mesma função, explicações e orações deslocadas; <b>não</b> separa sujeito de predicado nem verbo de complemento.',
          'Conectivos estabelecem relações: causa, consequência, concessão, finalidade, condição, oposição, conclusão.',
          'Na reescrita, trocar “porque” por “já que” mantém causa; trocar “embora” por “porém” muda a relação lógica.',
          'Evite redundância, ambiguidade e mudança de tempo verbal.'
        ],
        note: 'Pegadinha comum: a reescrita “mais bonita” muda o sentido. Compare a relação lógica antes de escolher.'
      }
    ],
    slides: [
      { t: 'Leitura e interpretação', b: ['Tema = assunto central; tese = posição defendida', 'Inferência = conclusão autorizada pelo texto', 'Não confunda opinião do autor com opinião do leitor', 'Palavras-chave ajudam a localizar a resposta'], key: 'A resposta está no texto, não no seu conhecimento prévio.' },
      { t: 'Coesão e coerência', b: ['Coesão: ligação formal entre partes (conectivos, pronomes)', 'Coerência: sentido global e não contradição', 'Referência anafórica: retoma termo anterior', 'Referência catafórica: antecipa termo posterior'] },
      { t: 'Crase em 4 regras', b: ['Ocorre em “a + a(s)”', 'Diante de feminino determinado', 'Não ocorre antes de verbo, masculino ou pronome pessoal', 'Casos especiais: “à medida que”, “à moda de”, “às vezes”'] },
      { t: 'Concordância e regência', b: ['Sujeito composto anteposto: plural', 'Partitivo: singular ou plural', 'Assistir/visar = ver → preposição “a”', 'Implicar = acarretar → sem preposição'] },
      { t: 'Reescrita segura', b: ['Preserve relação lógica (causa, oposição, conclusão)', 'Preserve tempo e modo verbais', 'Não troque voz ativa por passiva sem ajustar o agente', 'Cuidado com “onde” sem ideia de lugar'] }
    ],
    videos: [
      { t: 'Português para concursos: interpretação e reescrita', search: 'português concursos interpretação reescrita de frases FCC', ch: 'Busca curada no YouTube', why: 'Aulas de interpretação e reescrita no estilo de banca.' },
      { t: 'Crase, concordância e regência', search: 'crase concordância verbal regência para concurso aula completa', ch: 'Busca curada no YouTube', why: 'Revisão dos tópicos com maior incidência em provas.' },
      { t: 'Pontuação e coesão textual', search: 'pontuação coesão conectivos aula concurso público', ch: 'Busca curada no YouTube', why: 'Base para as questões de reescrita e organização de períodos.' }
    ],
    quiz: [
      {
        q: '“A empresa foi autuada porque lançou efluentes acima do limite.” Em uma reescrita que preserve o sentido e a norma padrão, a conjunção “porque” pode ser substituída por:',
        o: ['embora', 'já que', 'portanto', 'contudo', 'caso'],
        a: 1,
        e: '“Porque” introduz causa. “Já que” também introduz causa. “Embora” e “contudo” expressam concessão/oposição; “portanto” expressa conclusão; “caso” expressa condição.'
      },
      {
        q: 'Assinale a frase em que o uso da crase está correto.',
        o: ['Ele se referiu à normas ambientais.', 'Entregou o relatório à diretora.', 'Começou à trabalhar cedo.', 'Fui à pé até a CETESB.', 'Aspirou à cargo de analista.'],
        a: 1,
        e: '“À diretora” = a + a diretora (feminino determinado). Não há crase antes de plural sem determinante (“a normas”), verbo (“a trabalhar”), palavra masculina (“a pé”, “a cargo”).'
      },
      {
        q: 'Na frase “É necessário que se revise o plano antes da audiência”, a oração destacada “que se revise o plano” exerce função de:',
        o: ['sujeito', 'objeto direto', 'complemento nominal', 'oração subordinada substantiva subjetiva', 'oração adverbial causal'],
        a: 3,
        e: 'A oração completa o sentido de “é necessário” e funciona como sujeito do verbo ser: oração subordinada substantiva subjetiva.'
      },
      {
        q: 'Considere: “Os técnicos e as analistas estavam atentos”. A concordância do adjetivo está:',
        o: ['incorreta, pois deveria concordar com o termo mais próximo', 'incorreta, pois o adjetivo deveria ir para o feminino', 'correta, pois, com gêneros diferentes, prevalece o masculino plural', 'correta apenas se o adjetivo viesse antes dos substantivos', 'incorreta, pois o verbo deveria ficar no singular'],
        a: 2,
        e: 'Adjetivo posposto a substantivos de gêneros diferentes vai para o masculino plural: “técnicos e analistas atentos”.'
      },
      {
        q: 'Assinale a alternativa em que a pontuação está de acordo com a norma padrão.',
        o: ['Os analistas, que trabalham na CETESB, participaram da vistoria.', 'Os analistas que trabalham na CETESB, participaram da vistoria.', 'Os analistas, que trabalham na CETESB participaram, da vistoria.', 'Os analistas que, trabalham na CETESB participaram da vistoria.', 'Os analistas que trabalham, na CETESB participaram da vistoria.'],
        a: 0,
        e: 'A oração entre vírgulas é explicativa. As demais separam sujeito de predicado ou colocam vírgula em posição que quebra a estrutura.'
      },
      {
        q: 'Na frase “O relatório, cuja conclusão foi contestada, será revisto”, o termo “cuja”:',
        o: ['é pronome pessoal e retoma “relatório”', 'é pronome relativo possessivo e liga “conclusão” a “relatório”', 'é conjunção causal', 'é artigo definido', 'deveria ser substituído por “que” sem prejuízo de sentido'],
        a: 1,
        e: '“Cuja” é pronome relativo possessivo: a conclusão pertence ao relatório. Substituir por “que” mudaria a relação de posse.'
      },
      {
        q: 'Assinale a frase com regência verbal correta segundo a norma padrão.',
        o: ['Assistimos o debate sobre licenciamento.', 'Implicou em atraso na obra.', 'Prefiro estudar do que trabalhar.', 'Obedeceu o edital de licitação.', 'Assistimos ao debate sobre licenciamento.'],
        a: 4,
        e: 'Assistir no sentido de ver exige a preposição “a”: assistimos ao debate. “Implicar” (acarretar) não pede “em”; “preferir” pede “a”; “obedecer” pede “ao”.'
      }
    ]
  },

  {
    id: 'raciocinio-logico',
    code: 'RLM',
    title: 'Raciocínio Lógico',
    area: 'Básico',
    priority: 'Alta',
    hours: 6,
    about: 'Estruturas lógicas, dedução, sequências, orientação espacial e temporal e raciocínio matemático — 8 questões.',
    tip: 'Resolva por etapas e escreva as hipóteses. Em questões de “verdade/mentira”, teste cada hipótese e elimine contradições.',
    resumo: [
      {
        h: 'Proposições e conectivos',
        p: 'Proposição é sentença declarativa com valor verdadeiro ou falso. Conectivos combinam proposições e têm tabela-verdade própria.',
        list: [
          '<b>Conjunção (e)</b>: verdadeira só se ambas forem verdadeiras.',
          '<b>Disjunção (ou)</b>: falsa só se ambas forem falsas.',
          '<b>Condicional (se... então)</b>: falsa apenas quando antecedente é verdadeiro e consequente falso.',
          '<b>Bicondicional (se e somente se)</b>: verdadeira quando os valores são iguais.',
          'Negação: ¬(p ∧ q) = ¬p ∨ ¬q; ¬(p ∨ q) = ¬p ∧ ¬q; ¬(p → q) = p ∧ ¬q.'
        ],
        key: 'Equivalências da condicional: p → q ≡ ¬q → ¬p (contrapositiva) ≡ ¬p ∨ q.'
      },
      {
        h: 'Dedução e silogismos',
        list: [
          'Todo A é B; todo B é C → todo A é C.',
          'Algum A é B; nenhum B é C → algum A não é C.',
          'Cuidado com a inversão indevida: “todo A é B” não implica “todo B é A”.',
          'Diagramas de conjuntos ajudam a visualizar e evitar conclusões inválidas.'
        ]
      },
      {
        h: 'Sequências e orientação',
        list: [
          'Sequências numéricas: procure diferença constante, razão multiplicativa, alternância, quadrados/cubos e Fibonacci.',
          'Sequências lógicas com letras: posição no alfabeto, saltos e padrões alternados.',
          'Orientação espacial: desenhe a rosa dos ventos e registre cada deslocamento.',
          'Orientação temporal: monte uma linha do tempo com horários e durações.'
        ],
        note: 'Em problemas com poucas alternativas, testar as opções pode ser mais rápido que formalizar.'
      }
    ],
    slides: [
      { t: 'Conectivos e tabela-verdade', b: ['E: exige V em ambas', 'OU: basta uma V', 'SE...ENTÃO: só é F com V→F', 'SE E SOMENTE SE: V quando iguais'] },
      { t: 'Negações que caem', b: ['¬(p e q) = ¬p ou ¬q', '¬(p ou q) = ¬p e ¬q', '¬(se p então q) = p e ¬q', '¬(todo A é B) = algum A não é B'] },
      { t: 'Equivalências', b: ['p → q ≡ ¬q → ¬p', 'p → q ≡ ¬p ou q', 'p ↔ q ≡ (p → q) e (q → p)', '“somente se” inverte a condicional'] },
      { t: 'Sequências', b: ['Verifique diferenças e razões', 'Teste padrões alternados', 'Observe quadrados e cubos', 'Letras: posição e saltos'] },
      { t: 'Orientação espacial', b: ['Desenhe eixos Norte-Sul/Leste-Oeste', 'Registre cada movimento', 'Atenção a “à direita de quem olha”', 'Gire o referencial, não a pessoa'] }
    ],
    videos: [
      { t: 'Raciocínio lógico: proposições e conectivos', search: 'raciocínio lógico proposições conectivos tabela verdade aula concurso', ch: 'Busca curada no YouTube', why: 'Base para condicionais, negações e equivalências.' },
      { t: 'Sequências lógicas e orientação espacial', search: 'sequências lógicas orientação espacial raciocínio lógico concursos', ch: 'Busca curada no YouTube', why: 'Treino dos formatos mais comuns em provas de banca.' }
    ],
    quiz: [
      {
        q: 'A negação lógica de “Todos os empreendimentos foram licenciados” é:',
        o: ['Nenhum empreendimento foi licenciado', 'Alguns empreendimentos não foram licenciados', 'Todos os empreendimentos não foram licenciados', 'Alguns empreendimentos foram licenciados', 'Apenas um empreendimento não foi licenciado'],
        a: 1,
        e: 'A negação de “todo A é B” é “algum A não é B”. “Nenhum” é negação de “algum”, não de “todo”.'
      },
      {
        q: 'Se “se chove, então a vistoria é cancelada” é verdadeira, então:',
        o: ['se não chove, a vistoria não é cancelada', 'se a vistoria é cancelada, então chove', 'se a vistoria não é cancelada, então não chove', 'chove e a vistoria não é cancelada', 'não chove e a vistoria é cancelada'],
        a: 2,
        e: 'Contrapositiva: p → q ≡ ¬q → ¬p. “Se a vistoria não é cancelada, então não chove.”'
      },
      {
        q: 'Considere verdadeiro: “Todo analista que atua em licenciamento conhece a LC 140/2011”. É correto concluir que:',
        o: ['quem conhece a LC 140/2011 é analista de licenciamento', 'todo analista conhece a LC 140/2011', 'algum analista de licenciamento não conhece a LC 140/2011', 'quem não é analista não conhece a LC 140/2011', 'não há analista que desconheça a LC 140/2011 se atua em licenciamento'],
        a: 4,
        e: 'A frase equivale a dizer que não existe analista de licenciamento que desconheça a lei. As demais invertem a relação ou ampliam o universo.'
      },
      {
        q: 'Na sequência 2, 6, 12, 20, 30, ..., o próximo termo é:',
        o: ['36', '40', '42', '44', '48'],
        a: 2,
        e: 'As diferenças são 4, 6, 8, 10 e o próximo salto é 12: 30 + 12 = 42. A regra é n(n+1): 1·2, 2·3, 3·4, 4·5, 5·6, 6·7.'
      },
      {
        q: 'Ana está ao norte de Bruno. Carla está ao sul de Bruno. Diego está ao leste de Ana. Em relação a Carla, Diego está:',
        o: ['ao norte', 'ao sul', 'a leste', 'a nordeste', 'a noroeste'],
        a: 3,
        e: 'Ana está acima de Bruno; Carla abaixo. Diego está à direita de Ana, portanto acima e à direita de Carla: nordeste.'
      },
      {
        q: 'A negação lógica de “Algum analista foi aprovado” é:',
        o: ['Algum analista não foi aprovado', 'Nenhum analista foi aprovado', 'Todos os analistas foram aprovados', 'Todos os analistas não foram aprovados', 'Apenas um analista foi aprovado'],
        a: 1,
        e: 'A negação de “algum A é B” é “nenhum A é B”. “Algum A não é B” nega “todo A é B”.'
      },
      {
        q: 'Se A é maior que B e B é maior que C, então:',
        o: ['C é maior que A', 'A é igual a C', 'A é maior que C', 'B é maior que A', 'não é possível concluir'],
        a: 2,
        e: 'A relação “maior que” é transitiva: se A > B e B > C, então A > C.'
      },
      {
        q: 'Na sequência de letras A, C, F, J, O, ..., a próxima letra é:',
        o: ['S', 'T', 'U', 'V', 'P'],
        a: 2,
        e: 'Os saltos aumentam: +2 (A→C), +3 (C→F), +4 (F→J), +5 (J→O). O próximo salto é +6: O (15ª letra) + 6 = U (21ª).'
      }
    ]
  },

  {
    id: 'informatica',
    code: 'INF',
    title: 'Informática',
    area: 'Básico',
    priority: 'Média',
    hours: 5,
    about: 'Windows 11, Office 2024, navegadores, nuvem, segurança da informação, LGPD e noções de IA.',
    tip: 'A FCC gosta de atalhos, fórmulas do Excel, conceitos de nuvem e segurança. Memorize atalhos e funções básicas.',
    resumo: [
      {
        h: 'Windows 11 e arquivos',
        list: [
          '<b>Ctrl+C / Ctrl+V / Ctrl+X</b>: copiar, colar, recortar. <b>Ctrl+Z</b>: desfazer. <b>Ctrl+Shift+Esc</b>: Gerenciador de Tarefas.',
          '<b>Win+E</b>: Explorador de Arquivos. <b>Win+L</b>: bloquear. <b>Alt+Tab</b>: alternar janelas.',
          'Extensões: .docx (Word), .xlsx (Excel), .pptx (PowerPoint), .pdf, .txt, .csv.',
          'Caminho, bibliotecas, área de transferência e lixeira fazem parte da organização de pastas.'
        ]
      },
      {
        h: 'Office 2024 e colaboração',
        list: [
          '<b>Word</b>: estilos, mala direta, controle de alterações, sumário automático, revisão.',
          '<b>Excel</b>: referência relativa (A1), absoluta ($A$1), fórmulas SOMA, MÉDIA, SE, CONT.SE, SOMASE, PROCX, PROCV; gráficos e tabelas dinâmicas.',
          '<b>PowerPoint</b>: layouts, transições, animações, apresentação de slides, modo apresentador.',
          '<b>Outlook</b>: caixa de entrada, calendário, regras, cópia oculta (Cco), assinatura.',
          '<b>Nuvem</b>: OneDrive/Microsoft 365 e Google Drive/Workspace; Teams e Google Meet para reuniões e compartilhamento.'
        ],
        key: 'No Excel, $ fixa linha/coluna. “A1” muda ao copiar; “$A$1” não muda.'
      },
      {
        h: 'Segurança, LGPD e IA',
        list: [
          '<b>Phishing</b>: mensagem que imita remetente confiável para roubar dados. <b>Engenharia social</b>: manipulação humana. <b>Malware</b>: software malicioso (vírus, worm, trojan, ransomware).',
          '<b>Backup</b>: cópia de segurança; regra 3-2-1 (3 cópias, 2 mídias, 1 externa/offsite).',
          '<b>Autenticação</b>: senha forte + MFA; nunca reutilizar senhas.',
          '<b>LGPD (Lei 13.709/2018)</b>: dados pessoais, dados sensíveis, bases legais, direitos do titular, ANPD.',
          '<b>IA</b>: ChatGPT, Copilot e Gemini geram conteúdo probabilístico; exigem verificação humana, cuidado com dados sensíveis e atenção a vieses e alucinações.'
        ],
        note: 'Nunca insira dados pessoais ou sigilosos em ferramentas de IA sem autorização e base legal.'
      }
    ],
    slides: [
      { t: 'Windows 11 essencial', b: ['Win+E: Explorador', 'Win+L: bloquear', 'Ctrl+Shift+Esc: Gerenciador de Tarefas', 'Alt+Tab: alternar janelas'] },
      { t: 'Excel que cai', b: ['SOMA, MÉDIA, SE, CONT.SE', 'Referência absoluta com $', 'PROCV e PROCX', 'Tabela dinâmica e gráfico'] },
      { t: 'Word, PowerPoint e Outlook', b: ['Estilos e sumário', 'Mala direta', 'Transições x animações', 'Cco e regras no Outlook'] },
      { t: 'Nuvem e colaboração', b: ['OneDrive e Google Drive', 'Compartilhamento por link e permissões', 'Teams e Meet', 'Edição simultânea e versionamento'] },
      { t: 'Segurança e LGPD', b: ['Phishing e engenharia social', 'MFA e senhas fortes', 'Backup 3-2-1', 'Dados pessoais e sensíveis'] },
      { t: 'IA no trabalho', b: ['Conteúdo gerado pode conter erro', 'Não inserir dado sigiloso', 'Verificar fontes', 'Uso responsável e transparente'] }
    ],
    videos: [
      { t: 'Windows 11 e Office 2024 para concursos', search: 'Windows 11 Word Excel PowerPoint 2024 informática concurso aula', ch: 'Busca curada no YouTube', why: 'Atalhos, recursos e diferenças das versões atuais.' },
      { t: 'Segurança da informação e LGPD', search: 'segurança da informação LGPD phishing backup concurso aula', ch: 'Busca curada no YouTube', why: 'Conceitos que a FCC cobra em informática básica.' },
      { t: 'Inteligência artificial para concursos', search: 'inteligência artificial ChatGPT Copilot Gemini uso responsável concurso', ch: 'Busca curada no YouTube', why: 'Noções de IA, privacidade e limitações.' }
    ],
    quiz: [
      {
        q: 'No Excel, ao copiar a fórmula =A1+$B$1 da célula C1 para C2, a fórmula resultante será:',
        o: ['=A1+$B$1', '=A2+$B$2', '=A2+$B$1', '=A1+$B$2', '=A2+B1'],
        a: 2,
        e: 'A referência A1 é relativa e passa a A2 ao descer uma linha. $B$1 é absoluta e permanece $B$1.'
      },
      {
        q: 'O atalho Win+L no Windows 11 serve para:',
        o: ['abrir o Explorador de Arquivos', 'bloquear a sessão do usuário', 'abrir o Gerenciador de Tarefas', 'alternar entre janelas', 'fechar o aplicativo ativo'],
        a: 1,
        e: 'Win+L bloqueia a sessão. Win+E abre o Explorador; Ctrl+Shift+Esc abre o Gerenciador; Alt+Tab alterna janelas.'
      },
      {
        q: 'Um e-mail que simula ser do banco e pede atualização urgente de senha por link é exemplo de:',
        o: ['ransomware', 'phishing', 'backup incremental', 'autenticação multifator', 'computação em nuvem'],
        a: 1,
        e: 'Phishing é a tentativa de obter dados sensíveis imitando comunicação legítima. Ransomware sequestra dados; MFA é proteção.'
      },
      {
        q: 'Sobre a LGPD, é correto afirmar que:',
        o: ['só se aplica a empresas privadas', 'dados sensíveis incluem origem racial, convicção religiosa e dados de saúde', 'o consentimento é a única base legal possível', 'a ANPD não possui competência para fiscalizar', 'dados de pessoas falecidas nunca podem ser tratados'],
        a: 1,
        e: 'Dados sensíveis estão no art. 5º da LGPD e incluem origem racial/étnica, convicção religiosa, opinião política, filiação sindical, saúde, biometria e vida sexual. Há outras bases legais além do consentimento.'
      },
      {
        q: 'Sobre ferramentas de IA generativa no ambiente de trabalho, a conduta adequada é:',
        o: ['confiar integralmente no texto gerado', 'inserir dados pessoais para melhorar a resposta', 'verificar informações e evitar dados sigilosos', 'usar sem informar a equipe em qualquer situação', 'substituir a revisão técnica pela IA'],
        a: 2,
        e: 'A IA generativa pode alucinar e produzir vieses. É necessário verificar fontes, proteger dados e manter revisão humana.'
      },
      {
        q: 'No Microsoft Word, o recurso que permite gerar documentos personalizados para vários destinatários a partir de uma lista é:',
        o: ['mala direta', 'controle de alterações', 'sumário automático', 'quebra de seção', 'modo de leitura'],
        a: 0,
        e: 'A mala direta combina um documento-modelo com uma fonte de dados (planilha, lista) para gerar cartas, etiquetas ou envelopes personalizados.'
      },
      {
        q: 'A regra de backup 3-2-1 recomenda:',
        o: ['3 senhas, 2 usuários e 1 administrador', '3 cópias dos dados, em 2 mídias diferentes, com 1 fora do local', '3 backups por dia, 2 por semana e 1 por mês', '3 antivírus, 2 firewalls e 1 proxy', '3 servidores, 2 nuvens e 1 local'],
        a: 1,
        e: 'A regra 3-2-1 preconiza três cópias, em duas mídias distintas, sendo uma externa/offsite, para reduzir risco de perda total.'
      }
    ]
  },

  {
    id: 'adm-publica',
    code: 'AP',
    title: 'Noções de Administração Pública',
    area: 'Básico',
    priority: 'Média',
    hours: 6,
    about: 'Teorias organizacionais, princípios, gestão de resultados, processos, projetos, contratos, qualidade e liderança.',
    tip: 'Diferencie gestão pública de privada e memorize os princípios expressos e implícitos. A FCC cobra conceitos, não decoreba de autores.',
    resumo: [
      {
        h: 'Teorias e estruturas organizacionais',
        list: [
          '<b>Patrimonialista</b>: confusão entre público e privado. <b>Burocrático</b>: formalidade, hierarquia, impessoalidade. <b>Gerencial</b>: foco em resultados, cidadão-cliente e eficiência.',
          'Estruturas: <b>linear</b> (hierarquia rígida), <b>funcional</b> (especialização), <b>linha-staff</b> (hierarquia + assessoria), <b>matricial</b> (dupla subordinação), <b>em rede</b> (colaboração).',
          'Departamentalização: por função, produto, cliente, território, processo ou projeto.'
        ]
      },
      {
        h: 'Princípios e gestão pública',
        list: [
          '<b>Expressos (art. 37 CF)</b>: legalidade, impessoalidade, moralidade, publicidade e eficiência.',
          '<b>Implícitos</b>: supremacia do interesse público, indisponibilidade do interesse público, razoabilidade, proporcionalidade, motivação, ampla defesa e contraditório.',
          'Gestão de resultados: indicadores, metas, monitoramento e avaliação. <b>PDCA</b> (planejar, executar, verificar, agir) é ciclo clássico.',
          'Governança: transparência, accountability, integridade, gestão de riscos e controles internos.',
          'Gestão de processos (BPM) x gestão de projetos (PMBOK): processo é contínuo; projeto é temporário e único.'
        ],
        key: 'Eficiência = fazer bem com menos; eficácia = atingir o objetivo; efetividade = gerar impacto real na sociedade.'
      },
      {
        h: 'Qualidade, pessoas e decisão',
        list: [
          'Excelência nos serviços públicos: foco no cidadão, qualidade percebida, melhoria contínua.',
          'Motivação: teorias de Maslow (hierarquia), Herzberg (fatores higiênicos e motivacionais), McGregor (X e Y).',
          'Liderança: autocrática, democrática e liberal; liderança situacional e por competências.',
          'Processo decisório: racional, limitado (Simon), incremental; decisão programada x não programada.'
        ],
        note: 'Gestão de contratos envolve fiscalização, acompanhamento de prazos, qualidade, pagamentos e sanções — não é só assinar.'
      }
    ],
    slides: [
      { t: 'Três modelos de Administração Pública', b: ['Patrimonialista: público = privado', 'Burocrático: formalismo e hierarquia', 'Gerencial: resultados e cidadão', 'Governança: rede e accountability'] },
      { t: 'Princípios', b: ['Legalidade, impessoalidade, moralidade', 'Publicidade e eficiência', 'Supremacia e indisponibilidade do interesse público', 'Razoabilidade e proporcionalidade'] },
      { t: 'Estruturas', b: ['Linear: cadeia única', 'Funcional: especialização', 'Linha-staff: assessoria', 'Matricial: dupla subordinação', 'Rede: colaboração'] },
      { t: 'Processos x projetos', b: ['Processo: contínuo e repetitivo', 'Projeto: temporário e único', 'BPM: melhoria de processos', 'PMBOK: escopo, prazo, custo, risco'] },
      { t: 'Eficiência, eficácia, efetividade', b: ['Eficiência: uso dos recursos', 'Eficácia: alcance da meta', 'Efetividade: impacto social', 'Indicadores medem as três dimensões'] }
    ],
    videos: [
      { t: 'Administração pública para concursos', search: 'administração pública modelos patrimonialista burocrático gerencial aula concurso', ch: 'Busca curada no YouTube', why: 'Base conceitual dos três modelos e princípios.' },
      { t: 'Gestão de processos e projetos', search: 'gestão de processos BPM gestão de projetos PMBOK aula concurso', ch: 'Busca curada no YouTube', why: 'Diferencia processo, projeto e indicadores.' },
      { t: 'Motivação, liderança e decisão', search: 'motivação liderança processo decisório administração pública aula', ch: 'Busca curada no YouTube', why: 'Tópicos recorrentes em provas de administração pública.' }
    ],
    quiz: [
      {
        q: 'A confusão entre o patrimônio público e o privado é característica do modelo:',
        o: ['burocrático', 'gerencial', 'patrimonialista', 'de governança em rede', 'de gestão por resultados'],
        a: 2,
        e: 'No patrimonialismo, não há separação clara entre o público e o privado; cargos e bens são tratados como extensão do poder pessoal.'
      },
      {
        q: 'São princípios expressos da Administração Pública no art. 37 da Constituição Federal:',
        o: ['legalidade, impessoalidade, moralidade, publicidade e eficiência', 'legalidade, discricionariedade, moralidade, sigilo e eficácia', 'supremacia do interesse público, motivação e razoabilidade', 'eficiência, eficácia, efetividade, economicidade e celeridade', 'hierarquia, disciplina, impessoalidade e publicidade'],
        a: 0,
        e: 'O caput do art. 37 traz os cinco princípios expressos: legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE).'
      },
      {
        q: 'Um projeto se diferencia de um processo porque o projeto é:',
        o: ['contínuo e repetitivo', 'temporário e único', 'permanente e padronizado', 'independente de escopo', 'sempre executado sem riscos'],
        a: 1,
        e: 'Projeto tem início, meio e fim, resultado único e escopo definido. Processo é contínuo e repetitivo.'
      },
      {
        q: 'A capacidade de atingir os objetivos organizacionais com o menor uso de recursos possível refere-se a:',
        o: ['eficácia', 'efetividade', 'eficiência', 'economicidade', 'equidade'],
        a: 2,
        e: 'Eficiência é a relação entre resultados e recursos. Eficácia é atingir o objetivo; efetividade é o impacto na sociedade.'
      },
      {
        q: 'A gestão de contratos na Administração Pública compreende, entre outras atividades:',
        o: ['apenas a assinatura do instrumento', 'fiscalização, acompanhamento de prazos e avaliação da execução', 'somente o pagamento das parcelas', 'a dispensa de controle interno', 'a substituição do processo licitatório'],
        a: 1,
        e: 'A gestão contratual inclui fiscalização, acompanhamento, registro de ocorrências, avaliação de qualidade, prazos e eventual aplicação de sanções.'
      },
      {
        q: 'O princípio da impessoalidade na Administração Pública significa que o agente público deve:',
        o: ['favorecer os servidores do próprio órgão', 'atuar sem discriminações e visando à finalidade pública', 'tratar de forma idêntica situações desiguais', 'omitir a motivação dos atos', 'priorizar interesses pessoais do gestor'],
        a: 1,
        e: 'Impessoalidade veda favoritismos e perseguições e impõe atuação voltada ao interesse público, com tratamento isonômico.'
      },
      {
        q: 'O ciclo PDCA é composto por:',
        o: ['planejar, executar, verificar e agir', 'prever, decidir, controlar e avaliar', 'programar, dirigir, coordenar e auditar', 'planejar, delegar, comunicar e arquivar', 'produzir, distribuir, consumir e reciclar'],
        a: 0,
        e: 'PDCA = Plan (planejar), Do (executar), Check (verificar) e Act (agir), ciclo de melhoria contínua.'
      },
      {
        q: 'Accountability, no contexto da gestão pública, refere-se a:',
        o: ['sigilo das decisões administrativas', 'prestação de contas e responsabilização dos agentes', 'aumento da discricionariedade sem controle', 'centralização das decisões no chefe', 'eliminação dos controles internos'],
        a: 1,
        e: 'Accountability envolve transparência, prestação de contas e responsabilização dos gestores perante a sociedade e os órgãos de controle.'
      }
    ]
  }
);



