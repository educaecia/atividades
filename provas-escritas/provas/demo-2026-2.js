/* Prova escrita online · DEMONSTRAÇÃO (para testar a plataforma; não é uma prova real)
 *
 * COMO ESCREVER UMA PROVA
 * secoes: V Vocabulary · G Grammar · U Useful Language · R Reading · L Listening · WT Watching · W Writing
 * Os códigos (V1, V2, G3…) são numerados automaticamente, na ordem.
 *
 * Tipos de atividade (tipo):
 *  'mc'        múltipla escolha        itens: [{ q: 'pergunta', op: ['opção a', 'opção b', …], c: índice da certa (0 = a) }]
 *  'tf'        true / false            itens: [{ q: 'frase', c: true | false }]
 *  'escolha'   escolher na frase       itens: ['I [*was / were] tired.']   (* marca a opção certa)
 *  'lacuna'    completar               itens: ['She {has lived|\'s lived} here.']   ({certa|alternativa}; {*} = a professora corrige)
 *              ou texto com lacunas:   paras: ['Parágrafo com {gap} …', …]   (cada lacuna = 1 resposta)
 *  'ligar'     ligar palavra/definição defs: ['definição 1', …], itens: [{ w: 'palavra', c: número da definição (1, 2…) }]
 *  'aberta'    resposta escrita        itens: [{ q: 'pergunta', r: 'resposta modelo (só a professora vê)', linhas: 1 }]
 *  'paragrafo' produção de um parágrafo min / max (palavras), topicos: […], conta: false (não entra na porcentagem)
 *
 * Extras de qualquer atividade: exemplo, banco (caixa de palavras), texto: { titulo, paras: [] } (texto do reading),
 * video (link do Google Drive), maxPlays (quantas vezes pode assistir), fonte e nota (só a professora vê).
 */
(function () {
  const TEXTO = {
    titulo: 'My Saturday job',
    paras: [
      "Hi! I'm Lucas and I'm fourteen. From Monday to Friday I go to school, but on Saturdays I work at my aunt's bakery. It's a small bakery near the main square, and it's always busy in the morning.",
      "I get up at half past five, which is very early for me! I have a quick breakfast and my aunt drives me to the bakery. First, I help her make the bread. Then, at seven o'clock, we open the doors and the customers start to arrive. My job is to serve the customers and to put the cakes and the bread on the shelves.",
      "I don't get money for my work, but my aunt pays for my guitar lessons. I think that's a fair deal. The hardest part is being polite when I'm tired. The best part is the smell of fresh bread – and the free croissant at ten o'clock!",
      "In the afternoon I'm free. I usually meet my friends at the park or play the guitar at home. I never go out on Saturday night because I'm too tired."
    ]
  };

  EXAMS.push({
    id: 'demo-2026-2',
    nome: 'DEMO',
    semestre: '2026/2',
    titulo: 'Written Exam',
    livro: 'Prova de demonstração · conteúdo de exemplo',
    alunos: [['DEMO-1', 'Aluna Teste'], ['DEMO-2', 'Aluno Teste 2']],
    duracao: 90,            // minutos; null = sem limite de tempo
    fimAutomatico: true,    // entrega automaticamente quando o tempo acaba
    intro: 'This exam has vocabulary, grammar, useful language, reading, watching and writing activities. Read the instructions carefully and take your time.',

    secoes: [
      {
        s: 'V', atividades: [
          {
            tipo: 'ligar',
            instr: 'Match the words (A–F) to the definitions (1–6). Choose the number.',
            defs: [
              'a short time to rest between classes',
              'to prepare food',
              'to leave your bed in the morning',
              'to clean your teeth',
              'the first meal of the day',
              'to go to sleep at night'
            ],
            itens: [
              { w: 'get up', c: 3 }, { w: 'breakfast', c: 5 }, { w: 'brush your teeth', c: 4 },
              { w: 'break', c: 1 }, { w: 'go to bed', c: 6 }, { w: 'cook', c: 2 }
            ]
          },
          {
            tipo: 'lacuna',
            instr: 'Complete the sentences with the words from the box. There is one extra word.',
            banco: ['usually', 'every', 'never', 'twice', 'always', 'once'],
            itens: [
              'Tom goes to the gym {twice} a week, on Mondays and Thursdays.',
              "I {never} drink coffee. I don't like it.",
              'We have English classes {every} Tuesday and Thursday.',
              "She {usually} walks to school, but today she's taking the bus.",
              'I {always} have breakfast. I never skip it!'
            ],
            nota: '“usually” na D aceita também “often”, se a aluna escrever fora da caixa.'
          }
        ]
      },
      {
        s: 'G', atividades: [
          {
            tipo: 'escolha',
            instr: 'Choose the correct option.',
            itens: [
              "My sister [*doesn't / don't] like vegetables.",
              '[*Do / Does] your friends play video games?',
              'Look! The children [play / *are playing] in the park.',
              "I [*am studying / study] for a test right now, so I can't talk.",
              'There [is / *are] two cats in the garden.',
              'He [*works / is working] in a bank. He started there in 2019.'
            ]
          },
          {
            tipo: 'lacuna',
            instr: 'Complete the sentences with the present simple or the present continuous of the verbs in brackets.',
            exemplo: 'My mom ___ (cook) dinner every day. → cooks',
            itens: [
              "Listen! Somebody {is singing|'s singing} (sing) in the next room.",
              'My dad {doesn\'t work|does not work} (not work) on Saturdays.',
              'What {are you doing} (you / do) now?',
              'Water {boils} (boil) at 100°C.',
              "We {are visiting|'re visiting} (visit) our grandparents this weekend."
            ]
          },
          {
            tipo: 'aberta',
            instr: 'Write the questions for the answers.',
            itens: [
              { q: '______________________ ? — I get up at seven o\'clock.', r: 'What time do you get up?' },
              { q: '______________________ ? — She lives in Belo Horizonte.', r: 'Where does she live?' },
              { q: '______________________ ? — Yes, I can. I swim every weekend.', r: 'Can you swim?' },
              { q: '______________________ ? — They\'re watching a film.', r: 'What are they doing?' }
            ]
          }
        ]
      },
      {
        s: 'U', atividades: [
          {
            tipo: 'mc',
            instr: 'Choose the best answer.',
            itens: [
              { q: 'Would you like some orange juice?', op: ['Yes, I like.', 'Yes, please.', 'Yes, I would like.'], c: 1 },
              { q: 'How about going to the cinema tonight?', op: ["Yes, I am.", "It's at eight.", 'Good idea!'], c: 2 },
              { q: "What's the matter?", op: ["I've got a headache.", 'It is a matter.', 'Nothing, thanks you.'], c: 0 }
            ]
          }
        ]
      },
      {
        s: 'R', atividades: [
          {
            tipo: 'mc',
            instr: 'Read the text. Choose the correct answer.',
            texto: TEXTO,
            itens: [
              { q: 'Where is the bakery?', op: ["at Lucas's school", 'near the main square', 'next to the park'], c: 1 },
              { q: 'How does Lucas go to the bakery?', op: ['His aunt drives him.', 'He walks.', 'He takes the bus.'], c: 0 },
              { q: 'What does Lucas get for his work?', op: ['money every Saturday', 'free bread for his family', 'guitar lessons'], c: 2 },
              { q: 'What is difficult for Lucas?', op: ['getting up early', 'being polite when he is tired', 'making the bread'], c: 1 }
            ]
          },
          {
            tipo: 'tf',
            instr: 'Read the text again. Are the sentences true (T) or false (F)?',
            texto: TEXTO,
            itens: [
              { q: 'Lucas works at the bakery every day.', c: false },
              { q: 'The bakery opens at seven o\'clock.', c: true },
              { q: 'Lucas puts the cakes on the shelves.', c: true },
              { q: 'Lucas often goes out on Saturday night.', c: false }
            ]
          },
          {
            tipo: 'aberta',
            instr: 'Answer the questions in complete sentences.',
            texto: TEXTO,
            itens: [
              { q: 'What does Lucas do first at the bakery?', r: 'He helps his aunt (to) make the bread.' },
              { q: 'What does Lucas usually do on Saturday afternoon?', r: 'He usually meets his friends at the park or plays the guitar at home.' }
            ]
          }
        ]
      },
      {
        s: 'WT', atividades: [
          {
            tipo: 'mc',
            instr: 'Watch the video. Choose the correct answer.',
            video: 'https://drive.google.com/file/d/1flbvgxKENC_kuJgA2ok_W4R_Akef2XBp/view',
            maxPlays: 2,
            fonte: 'Wider World 1 · BBC Culture 3 · pages 94–95 · “A typical day?”',
            itens: [
              { q: 'Where are the children in the video from?', op: ['Brazil, Japan, the USA and Mexico', 'England, Japan, Wales and Papua New Guinea', 'England, China, Spain and Australia'], c: 1 },
              { q: 'How do the children go to school?', op: ['They all go by bus.', 'They all walk.', 'Some take the bus, some walk and some go by car.'], c: 2 },
              { q: 'When can the students play with their friends at school?', op: ['in their classes', 'after dinner', 'in the breaks'], c: 2 },
              { q: 'What do the children in Tokyo do after school?', op: ['They do karate.', 'They swim.', 'They play soccer.'], c: 0 },
              { q: 'What do the children do at the end of the day?', op: ['They go to school.', 'They have dinner and go to bed.', 'They meet friends at a club.'], c: 1 }
            ]
          }
        ]
      },
      {
        s: 'W', atividades: [
          {
            tipo: 'paragrafo',
            instr: 'Write a paragraph about your typical weekend.',
            topicos: ['What time do you get up?', 'What do you usually do?', 'Who do you spend time with?', 'What do you never do?'],
            lembrete: 'Use the present simple and adverbs of frequency (always, usually, sometimes, never).',
            min: 60, max: 90,
            conta: false
          }
        ]
      }
    ]
  });
})();
