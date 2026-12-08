/* Prova oral em grupo · Teens 3 · 2026/2 · Final Speaking Assessment — Class of 2026
 * Presencial, 4 alunos, ~60 min. Avaliação só por critérios (6 critérios com pesos), sem itens certo/errado.
 * Estrutura aprovada em 08/12/2026: Part 1 Conversation Chain · Part 2 Real-Life Challenge · Part 3 Discussion Room.
 * Conteúdo do aluno em inglês; orientações da professora em português.
 */
EXAMS.push({
  id: 'teens3-2026-2',
  grupo: true,
  turma: 'TUR-005',
  nome: 'Teens 3',
  semestre: '2026/2',
  titulo: 'Final Speaking Assessment',
  lema: 'Communicate. Connect. Think.',
  livro: 'Class of 2026 · B1–B2',
  alunos: [['ALU-0020', 'Marina'], ['ALU-0021', 'Julia Paschoal'], ['ALU-0022', 'Matheus Batista'], ['ALU-0023', 'Otavio']],
  intro: 'Today you will talk, solve a problem and discuss ideas together. Listen to each other, ask questions and take your time. This is your moment.',

  /* critérios: pesos somam 100; "inclui" mostra os critérios da escola que cada um reúne */
  crit: [
    { t: 'Interactive Communication', pt: 'comunicação e interação com os colegas', w: 25, inclui: 'responder adequadamente · demonstrar compreensão · interagir com os colegas',
      d: { 100: 'Inicia, mantém e desenvolve a interação; reage ao que os colegas dizem, faz perguntas relevantes e conecta ideias, sem apoio.', 75: 'Interage bem e reage aos colegas; perguntas e conexões adequadas, com pequenas falhas ou apoio raro.', 50: 'Responde de forma adequada, mas inicia pouco; perguntas genéricas ou desconectadas; precisa ser convidado a participar.', 25: 'Interação limitada a respostas curtas; depende de estímulos da professora.', 0: 'Não interage de forma funcional, mesmo com oportunidade e apoio.' } },
    { t: 'Autonomy & Communication Strategies', pt: 'autonomia e uso de estratégias de comunicação', w: 20, inclui: 'estratégias de comunicação (reformular, explicar, pedir esclarecimento)',
      d: { 100: 'Resolve sozinho os bloqueios: reformula, explica palavras que não sabe, pede e dá esclarecimentos; não recorre ao português.', 75: 'Usa estratégias na maior parte das vezes; apoio raro.', 50: 'Às vezes trava e precisa de apoio da professora ou dos colegas; poucas estratégias.', 25: 'Depende com frequência da professora ou do português.', 0: 'Não consegue contornar dificuldades, mesmo com apoio.' } },
    { t: 'Fluency', pt: 'fluência', w: 15, inclui: 'pausas naturais em vez de longos silêncios',
      d: { 100: 'Fala com continuidade; pausas apenas para organizar ideias.', 75: 'Boa continuidade; algumas hesitações que não atrapalham.', 50: 'Hesitações frequentes; o ouvinte precisa de paciência.', 25: 'Fala fragmentada, com pausas longas.', 0: 'Não sustenta a fala.' } },
    { t: 'Discourse Management', pt: 'organização e desenvolvimento das ideias', w: 15, inclui: 'organizar ideias de forma clara e lógica',
      d: { 100: 'Desenvolve ideias com razões e exemplos; organiza e conecta com conectivos variados.', 75: 'Desenvolve e justifica a maior parte das ideias; conexões simples.', 50: 'Ideias pouco desenvolvidas; respostas curtas ou em lista.', 25: 'Frases soltas, sem desenvolvimento.', 0: 'Não desenvolve ideias.' } },
    { t: 'Grammar & Vocabulary', pt: 'gramática e vocabulário', w: 15, inclui: 'variedade e adequação do vocabulário · estruturas gramaticais',
      d: { 100: 'Boa variedade de estruturas e vocabulário B1–B2, com bom controle; erros não atrapalham.', 75: 'Variedade adequada; erros ocasionais sem prejuízo do sentido.', 50: 'Repertório básico; erros recorrentes às vezes dificultam a compreensão.', 25: 'Repertório limitado; erros frequentes atrapalham o sentido.', 0: 'Não consegue formar enunciados.' } },
    { t: 'Pronunciation', pt: 'pronúncia', w: 10, inclui: 'clareza · entonação, ritmo e ênfase · interferência da língua materna',
      d: { 100: 'Facilmente compreensível; entonação e acentuação adequadas; pouca interferência.', 75: 'Compreensível; interferência ocasional.', 50: 'Geralmente compreensível, com algum esforço do ouvinte.', 25: 'Frequentemente difícil de entender.', 0: 'Incompreensível.' } }
  ],

  /* mc em cada parte: a que critérios (índices de crit) cada marca dá indício */
  /* frases de intervenção (sempre visíveis na tela da professora) */
  intervencoes: [
    ['Silêncio prolongado', 'Take a moment. What is your main idea?'],
    ['Alguém domina a conversa', "Thank you. Let's hear from someone who hasn't spoken yet."],
    ['Aluno participa pouco', 'What do you think about what [name] just said?'],
    ['Resposta muito curta', 'Could you tell us a bit more? Why? / Can you give an example?'],
    ['Pede palavra ou ajuda', 'Try to explain it in another way.'],
    ['Fala em português', "In English, please. Try to say it in a different way."],
    ['Não entendeu a instrução', '(repita a instrução com outras palavras, sem dar conteúdo)'],
    ['Saiu do assunto', "Let's go back to the task. What have you decided so far?"]
  ],

  partes: [
    {
      t: 'The Conversation Chain', cor: 'q', min: 15,
      objetivo: 'Sustentar uma conversa espontânea, ouvir o colega, conectar ideias e fazer perguntas relevantes.',
      roteiro: [
        ['Instrução (leia em voz alta)', "I'll ask the first question. Answer it in detail. Then ask a classmate a new question connected to something someone has just said. In the first round, ask the next person at the table. In the second round, you choose who to ask, but only someone who hasn't answered yet in that round. \"And you?\" or \"What about you?\" is not enough. Everyone will answer and ask at least twice."],
        ['Pergunta inicial (para o Student A)', 'This is your last year at Educa&Cia. What moment from these years will you remember, and why?']
      ],
      segmentos: [['0–2', 'Instrução e pergunta inicial para o Student A.'], ['2–8', 'Rodada 1: A → B → C → D (ordem da mesa). Cerca de 80–90 s por turno.'], ['8–13', 'Rodada 2: quem responde escolhe quem ainda não respondeu nesta rodada. Marque as rodadas nos cartões dos alunos.'], ['13–15', 'Fechamento: complete os turnos que faltarem. Se alguém ainda não fez 2 perguntas, dê a oportunidade.']],
      rodadas: true,
      apoio: {
        escada: ['Espere 5 segundos em silêncio.', 'Is there anything in what [name] said that you would like to know more about?', 'Dê só uma palavra-tema: independence · friendship · the future · mistakes.', 'Último recurso: use uma pergunta de reserva (registre como apoio).'],
        reserva: [
          ['Independence', "What is one thing you can do on your own now that you couldn't do a few years ago?"],
          ['Learning from mistakes', 'Tell us about a mistake that taught you something important.'],
          ['Role models', 'Who has influenced the way you think or make decisions? How?'],
          ['Planning vs. spontaneity', 'Do you prefer to plan everything or to see what happens? Has that ever caused a problem?'],
          ['Friendship', 'What helps a friendship survive when people’s lives change, for example after school?'],
          ['The future', 'Where would you like to be in five years, and what might help you get there?'],
          ['Learning English', 'How has learning English changed the things you can do or the way you see the world?'],
          ['Taking risks', 'When is it worth taking a risk instead of choosing the safest option?']
        ]
      },
      marcas: ['Desenvolveu as respostas (razões, exemplos)', 'Fez perguntas conectadas ao que foi dito', 'Demonstrou escuta (retomou falas dos colegas)'],
      mc: [[3, 2], [0], [0]],
      curtas: ['Desenvolveu', 'Pergunta conectada', 'Escuta'],
      tela: {
        instr: 'Answer the question. Then ask a classmate a new question connected to something someone has just said.',
        regras: ['Round 1: ask the next person at the table.', "Round 2: you choose who to ask, someone who hasn't answered yet in this round.", 'Not enough: "And you?" · "What about you?" · "Do you agree?"'],
        starters: 'You mentioned… · That reminds me of… · What made you…? · How did you feel when…? · Going back to what … said…'
      }
    },
    {
      t: 'The Real-Life Challenge', cor: 'read', min: 20,
      objetivo: 'Usar o inglês para trocar informações, negociar, decidir, lidar com um imprevisto e obter informações de uma pessoa externa.',
      roteiro: [
        ['Instrução (leia em voz alta)', "You are four friends traveling together. Read your private card, but don't show it to anyone and don't read it aloud. Explain your information in your own words, ask questions, compare the options and agree on a plan. Be ready: things can change."],
        ['Depois da primeira decisão', "So, what's your plan? Tell me in one or two sentences."],
        ['Ao revelar o imprevisto', 'Look at the screen. What will you do now? The Information Desk is open. I am the person at the desk.'],
        ['Plano final', 'Now each of you will explain one part of your final plan: A, the cost; B, the timing and registration; C, the tickets; D, the route in Westbridge.']
      ],
      segmentos: [['0–2', 'Entregue os cartões A–D e mostre a missão na tela. Leitura silenciosa.'], ['2–9', 'Troca de informações e primeiro plano. Não interfira. Ao final, peça o plano.'], ['9–10', 'Revele o imprevisto conforme o plano escolhido (trem ou ônibus).'], ['10–15', 'Balcão de informações: você só responde ao que perguntarem. O grupo refaz o plano.'], ['15–20', 'Plano final: cada aluno explica uma parte (cerca de 1 min). Use uma pergunta individual para quem tiver pouca evidência.']],
      cartoes: {
        A: ['Train: leaves Central Station at 10:05 and arrives at Westbridge Station at 11:20. A ticket costs £15 per person.', 'Money: the group has £70 in total for transport today. You also want to keep some money for lunch, so cheaper is better.'],
        B: ['Coach: leaves from the coach stop outside Central Station at 10:00 and arrives at Westbridge Coach Station at 11:10. A ticket costs £9 per person.', 'The Open Day: registration at the Main Hall closes at 11:45, and the welcome talk starts at 12:00. One person can collect the welcome packs for the whole group.'],
        C: ['Taxi: a taxi can leave now and take you directly to the Main Hall, arriving at about 11:10. It costs £68. The taxi can take a maximum of 3 passengers.', 'All four of you have your student cards with you.'],
        D: ['In Westbridge: the train station is a 5-minute walk from the Main Hall. The coach station is on the other side of town: a 30-minute walk, or bus number 7 (every 15 minutes, 15-minute journey, £2 per person).', 'You are carrying a heavy bag with camera equipment for a photography workshop at the Open Day.']
      },
      imprevistos: {
        trem: { t: 'Train delayed', txt: 'The 10:05 train to Westbridge is delayed. New departure time: 10:50 (arrival 12:05). Your tickets will be refunded if you choose not to travel.' },
        onibus: { t: 'Coach cancelled', txt: 'The 10:00 coach to Westbridge is cancelled because of a technical problem. The next coach leaves at 11:00 (arrival 12:10). Your tickets will be refunded.' }
      },
      balcao: {
        abre: 'Good morning, Information Desk. How can I help you?',
        regra: 'Responda só ao que for perguntado. Não ofereça opções nem desconto. Se precisar, pergunte: "How many people are traveling?" / "Where do you need to go?"',
        info: [
          ['Trem via Northgate', 'Leaves at 10:20 from platform 4. Change at Northgate (8-minute connection, same platform). Arrives at Westbridge Station at 11:35. £18 per person. Buy the tickets here at the desk; card or cash.'],
          ['Desconto de estudante', 'SÓ se perguntarem por desconto ou disserem que são estudantes: "With a student card, it\'s £2 off per person." (£16 por pessoa = £64)'],
          ['Ônibus expresso', 'Westbridge Campus Express: stops right outside the Main Hall. £11 per person. 10:30 (arrives 11:40): only 2 seats left. 10:45 (arrives 11:55): plenty of seats. One large bag per passenger is fine.'],
          ['Táxi', '"Taxis take a maximum of 3 passengers. A bigger taxi isn\'t available until 11:30."'],
          ['Qualquer outra coisa', '"I\'m afraid I don\'t have that information."']
        ]
      },
      chave: [
        'Primeiro plano · Trem: £60 (cabe nos £70), chega 11:20 + 5 min a pé = 11:25. Seguro. · Ônibus + ônibus nº 7: £36 + £8 = £44, chega entre 11:25 e 11:40 (espera de até 15 min). Mais barato e mais arriscado. · Táxi: impossível (máximo 3 passageiros; dois táxis = £136). Trem e ônibus são defensáveis: não premie só uma preferência.',
        'Depois do imprevisto · Trem via Northgate: £72 sem desconto (passa £2 dos £70); com carteirinha £64. Chega 11:35 + 5 min = 11:40, antes das 11:45. Os quatro juntos. · Dividir no expresso: 2 no das 10:30 (11:40, retiram os kits de todos, cartão B) e 2 no das 10:45 (11:55, antes da palestra das 12:00). £44. Mais barato, mas o grupo se separa. · Todos no das 10:45: chegam depois do registro, a não ser que ninguém precise retirar kit: não funciona. · Esperar o trem atrasado ou o ônibus das 11:00: chegam atrasados.',
        'Os dados escondidos que precisam aparecer: carteirinha (C) → desconto; kits retirados por uma pessoa (B) → grupo dividido; bolsa pesada (D) → evitar 30 min a pé, bagagem no expresso.'
      ],
      marcas: ['Explicou a informação do seu cartão (sem ler)', 'Fez perguntas para obter informação', 'Contribuiu para a decisão do grupo', 'Adaptou-se ao imprevisto', 'Interagiu com o balcão (pediu e confirmou informações)'],
      mc: [[1, 3], [0], [0, 3], [1], [0, 1]],
      curtas: ['Explicou cartão', 'Pediu informação', 'Decisão', 'Imprevisto', 'Balcão'],
      tela: {
        titulo: 'Mission: Make It to the Open Day',
        texto: "You are four friends traveling together to the Open Day at Westbridge University. You have just arrived at Central Station, but your bus to Westbridge has been cancelled. It's 9:45 a.m. Each of you has different information on a private card. Together, find the best way to get to the Main Hall in time. (The clock stops while you plan.)",
        missao: ["Don't show your card: explain it in your own words.", 'Ask questions and share what you know.', 'Compare the options: time, cost, comfort and risk.', "If possible, you'd like to travel together.", 'Agree on a plan that everyone can explain. Be ready if something changes.'],
        decisao: ['How will you travel?', 'How much will it cost the group?', 'When will you arrive at the Main Hall?', 'Why is this the best plan?']
      }
    },
    {
      t: 'The Discussion Room', cor: 'crit', min: 20,
      objetivo: 'Expressar e defender opiniões, considerar outras perspectivas e participar de uma discussão espontânea; mudar de ideia é permitido.',
      roteiro: [
        ['Instrução (leia em voz alta)', "Read the statement and think about it for two minutes. You can make short notes. Then each of you will give your opinion with a reason or an example. After that, discuss it together: react, ask questions, agree or disagree politely. At the end, each of you will tell us your final view. You're free to change your mind."],
        ['Reflexão final (leia em voz alta)', "After listening to the group, what's your final view? Tell us one idea that made you think, or explain why your opinion hasn't changed."]
      ],
      segmentos: [['0–2', 'Mostre a frase na tela. Reflexão silenciosa; notas breves.'], ['2–6', 'Posicionamento individual, cerca de 1 min cada, na ordem C → D → A → B. Não interrompa.'], ['6–16', 'Discussão livre. Estímulos só se a conversa parar, um de cada vez.'], ['16–20', 'Reflexão final, cerca de 1 min cada, na ordem B → C → D → A.']],
      temas: {
        main: {
          nome: 'Tecnologia (principal)',
          frase: "We can find any answer in seconds, so we don't need to remember things or work them out for ourselves anymore.",
          cena: 'Two students get the same difficult assignment. Leo tries to solve it alone first and asks for help only when he is stuck. Mia asks an AI tool for explanations and ideas from the start. Both get a good grade. A month later, their teacher asks them to explain their work without any help.',
          ideias: ['Knowing an answer vs. understanding it', 'Saving time vs. learning', 'Depending on tools', 'When technology really helps you learn', 'What schools should teach'],
          estimulos: ["What's the difference between using technology to learn and using it to avoid thinking?", 'Think about Leo and Mia. What happens when the teacher asks them to explain their work?', 'Is there anything you think everyone should still know by heart? Why?', 'Should schools limit some tools, or teach students how to use them well?', 'If two people get the same result, does it matter how they got there?', 'Has technology ever made you better at something? How?']
        },
        res: {
          nome: 'Dinheiro e sucesso (reserva)',
          frase: 'Success is about how much money you make.',
          cena: 'Ana earns a very high salary, but she works twelve hours a day and rarely sees her friends. Bruno earns much less, loves his job and has time for his family and hobbies. Both of them say they are successful.',
          ideias: ['Freedom and security', 'Happiness and job satisfaction', "Other people's opinions", 'What changes over a lifetime', 'Different definitions of success'],
          estimulos: ['What makes a person successful, in your opinion?', 'Can money give people more freedom? Is there a limit?', 'Is job satisfaction more important than job security?', 'Do you think your definition of success will change when you are older? Why?', 'Can society measure success in a fairer way?']
        }
      },
      marcas: ['Posicionou-se com razão ou exemplo', 'Reagiu às ideias dos colegas', 'Fez perguntas ou questionou argumentos', 'Concluiu considerando a discussão'],
      mc: [[3], [0], [0], [3, 0]],
      curtas: ['Opinião', 'Reagiu', 'Questionou', 'Concluiu'],
      tela: {
        instr: ['Think (2 min): read the statement. You can make short notes.', 'Your view (about 1 min each): give your opinion with a reason or an example.', 'Discussion (about 10 min): react, ask, agree or disagree politely.', 'Final view (about 1 min each): has anything changed your mind?'],
        nota: 'There is no correct opinion. You are assessed on how you communicate, not on what you think.'
      }
    }
  ]
});
