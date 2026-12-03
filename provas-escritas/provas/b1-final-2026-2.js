/* Prova escrita online · B1 Final Exam · English File Pre-Intermediate · Files 1–10 · 2026/2
 * Conteúdo da prova e do gabarito enviados pela Luana (03/12/2026), organizado no modelo da escola:
 * uma resposta por item, redação (e-mail) corrigida à parte e fora da porcentagem.
 * Ordem das seções no padrão da escola: Vocabulary, Grammar, Useful Language, Reading, Writing.
 * Questões com gabarito exato: correção automática. Abertas: a professora corrige
 * (nas abertas com "aceitas", a resposta igual ao gabarito já entra certa; diferente vai para a professora).
 */
(function () {
  const TEXTO = {
    titulo: 'A different kind of adventure',
    paras: [
      'Last September, twenty-year-old Alex moved from a small town to Bristol to take a six-month photography course. He had never lived away from his family before, so he was excited but also worried about making friends. At home, he usually travelled by car, and his parents helped him with most of the housework. In Bristol, he had to learn to look after himself.',
      'His first week was not easy. While he was looking for his classroom on Monday morning, he got lost and arrived twenty minutes late. Fortunately, another student, Maya, showed him where to go. Later that week, she invited him to a photography club. Alex nearly said no because he was tired, but he decided to give it a try.',
      "Since then, Alex has made several friends and has become much more independent. He has already explored most of the city centre, although he hasn't visited the museum yet. He usually takes the bus because it is cheaper than driving, and he walks when the weather is good. He has also learned to cook simple meals instead of spending too much money on takeaway food.",
      'The course has changed the way he thinks about photography. At first, he only took pictures of famous buildings. Now he enjoys photographing everyday life, especially people who work in local markets. Some of his photographs were chosen for a small exhibition last month.',
      "Next Saturday, Alex is meeting Maya to plan a weekend trip. They are going to visit a village by the sea if the weather is good. Alex isn't sure what he will do after the course, but he would like to travel more. If he had enough money, he would spend a year visiting different countries. His advice to anyone thinking about studying away from home is simple: don't wait until you feel completely ready."
    ]
  };

  EXAMS.push({
    id: 'b1-final-2026-2',
    nome: 'B1 Final Exam',
    semestre: '2026/2',
    titulo: 'Written Exam',
    livro: 'English File Pre-Intermediate · Files 1–10',
    alunos: [['B1-1', 'Aluno(a) B1 (nome a confirmar)']],
    duracao: 90,
    fimAutomatico: true,
    intro: 'Read the instructions carefully. Answer in English. Do not use a dictionary, translator or notes.',

    secoes: [
      {
        s: 'V', atividades: [
          {
            tipo: 'escolha',
            instr: 'Choose the best option.',
            itens: [
              'I need to [*make / do / take] a decision before Friday.',
              'Could you [borrow / spend / *lend] me your charger for a minute?',
              'We left late and [lost / *missed / forgot] our flight.',
              'The documentary was so [interested / interest / *interesting] that I watched it twice.',
              "I've been looking [*for / at / after] my keys for twenty minutes.",
              'My sister is very good [on / *at / for] learning languages.'
            ],
            fonte: 'Part 3 A (opções reordenadas para variar a posição da resposta certa)'
          },
          {
            tipo: 'lacuna',
            instr: 'Complete the situations. Write one suitable word or phrase in each gap.',
            itens: [
              'Before going through security, I left my suitcase at the {bag drop|check-in desk|baggage drop|check-in|check-in counter|bag drop desk|baggage drop-off}.',
              "I wanted a refund, but I couldn't find the {receipt} that proved I had paid.",
              "The city centre is always full of people; it's very {crowded|busy}.",
              "My alarm didn't {go} off this morning, so I overslept."
            ],
            nota: 'Part 3 B. Gabarito aceita equivalentes: se a resposta for adequada e não estiver na lista, marque ✓ manualmente.'
          }
        ]
      },
      {
        s: 'G', atividades: [
          {
            tipo: 'lacuna',
            instr: 'Complete the story with the correct form of the verbs in brackets.',
            paras: [
              "Sam usually {works} (work) from home, but this week he {is staying|'s staying} (stay) with a friend in Edinburgh. He {arrived} (arrive) on Monday. While he {was waiting} (wait) for his luggage, his friend called him. Sam {has known|'s known} (know) his friend for six years. He {hasn't visited|has not visited} (not visit) the castle yet, but he has already been to two museums. Yesterday they {took} (take) a bus to the city centre. Tomorrow at 10, they {are meeting|'re meeting|are going to meet|'re going to meet} (meet) a guide; the appointment is confirmed. Sam has bought some ingredients because he {is going to cook|'s going to cook|is cooking|'s cooking} (cook) dinner for his friend tonight. He thinks the trip {will be|'ll be|is going to be|'s going to be} (be) one of his best holidays."
            ],
            fonte: 'Part 2 A',
            nota: 'Gabarito: aceitar outras formas de futuro adequadas ao contexto em (H)–(J).'
          },
          {
            tipo: 'lacuna',
            instr: 'Complete the conversation with the correct verb form or a suitable word.',
            paras: [
              'Nina: If we leave early, we {will avoid|\'ll avoid} (avoid) the traffic.',
              'Tom: If I had more money, I {would book|\'d book} (book) a nicer hotel.',
              "Nina: You {should|ought to|'d better|had better} book soon. That's my advice.",
              'Tom: Do we have to bring towels?',
              "Nina: No, we {don't|do not} have to. The hotel provides them.",
              "Tom: There isn't {anything} to eat on the train, so let's pack lunch.",
              "Nina: Good idea. We haven't got {enough} bread to make four sandwiches.",
              "Tom: Don't worry. I {will|'ll|can} buy some now.",
              "Nina: Let's choose a hotel {that|which} has a swimming pool."
            ],
            fonte: 'Part 2 B',
            nota: 'Gabarito: aceitar outras respostas gramatical e semanticamente adequadas nas lacunas abertas.'
          },
          {
            tipo: 'aberta',
            instr: 'Each sentence contains one mistake. Rewrite it correctly.',
            itens: [
              { q: "I've visited Rome last year.", r: 'I visited Rome last year.', aceitas: ['I visited Rome last year.'] },
              { q: 'I enjoy to travel by train.', r: 'I enjoy travelling by train. (traveling)', aceitas: ['I enjoy travelling by train.', 'I enjoy traveling by train.'] },
              { q: 'This hotel is more cheaper than the other one.', r: 'This hotel is cheaper than the other one.', aceitas: ['This hotel is cheaper than the other one.'] },
              { q: 'Our tickets were buy online.', r: 'Our tickets were bought online.', aceitas: ['Our tickets were bought online.'] },
              { q: 'Please turn off it before you leave.', r: 'Please turn it off before you leave.', aceitas: ['Please turn it off before you leave.'] },
              { q: "There isn't nothing in my suitcase.", r: "There isn't anything in my suitcase. / There is nothing in my suitcase.", aceitas: ["There isn't anything in my suitcase.", 'There is not anything in my suitcase.', 'There is nothing in my suitcase.', "There's nothing in my suitcase."] },
              { q: 'Where you went yesterday?', r: 'Where did you go yesterday?', aceitas: ['Where did you go yesterday?'] }
            ],
            fonte: 'Part 2 C'
          }
        ]
      },
      {
        s: 'U', atividades: [
          {
            tipo: 'aberta',
            instr: 'Write what you would say in each situation. Use one or two sentences.',
            itens: [
              { q: "The air conditioning in your hotel room isn't working. Ask reception for help.", r: "Excuse me, the air conditioning in my room isn't working. Could you send someone to look at it?", linhas: 2 },
              { q: 'You ordered a salad, but the waiter brought chips. Explain the problem politely.', r: "I'm sorry, but I ordered a salad, not chips. Could you bring me the salad, please?", linhas: 2 },
              { q: 'Your friend is nervous about a job interview. Give advice.', r: 'You should prepare some answers and practise before the interview.', linhas: 2 },
              { q: 'You cannot meet your friend on Friday. Suggest a different time and check availability.', r: "I'm afraid I can't meet on Friday. Are you free on Saturday instead?", linhas: 2 },
              { q: 'You are lost. Ask someone how to get to the nearest train station.', r: 'Excuse me, could you tell me how to get to the nearest train station?', linhas: 2 }
            ],
            fonte: 'Part 4',
            nota: 'Certa quando cumpre o propósito comunicativo com linguagem compreensível e adequada. Aceitar respostas alternativas.'
          }
        ]
      },
      {
        s: 'R', atividades: [
          {
            tipo: 'mc',
            instr: 'Read the article. Choose the best summary.',
            texto: TEXTO,
            itens: [
              { q: 'Which is the best summary of the article?', op: ['Alex explains why photography courses are expensive.', 'Alex describes how studying away from home helped him grow.', 'Alex gives instructions for travelling around Bristol.'], c: 1 }
            ],
            fonte: 'Part 1 A'
          },
          {
            tipo: 'aberta',
            instr: 'Answer the questions. Use your own words where possible.',
            texto: TEXTO,
            itens: [
              { q: 'What two things did Alex feel before moving?', r: 'He was excited and (also) worried about making friends.' },
              { q: 'Why did Alex arrive late on his first Monday?', r: 'He got lost while (he was) looking for his classroom.' },
              { q: 'How did Maya help Alex become more involved in student life?', r: 'She invited him to a photography club. (She also showed him where to go.)' },
              { q: 'Give two ways Alex has learned to spend less money.', r: 'He takes the bus / walks instead of driving, and he cooks simple meals instead of buying takeaway food.', linhas: 2 },
              { q: 'What has changed about the subjects of his photographs?', r: 'Before, he only took pictures of famous buildings; now he photographs everyday life, especially people who work in local markets.', linhas: 2 }
            ],
            fonte: 'Part 1 B',
            nota: 'Itens com duas informações (A, D, E) contam como uma resposta: certa se as duas partes estiverem presentes. Erros pequenos de língua não tiram a resposta se o sentido estiver claro.'
          },
          {
            tipo: 'tf',
            instr: 'Are the sentences true (T) or false (F)?',
            texto: TEXTO,
            itens: [
              { q: 'Alex has already been to the museum.', c: false },
              { q: "Some of Alex's photographs were displayed in an exhibition.", c: true },
              { q: 'Alex and Maya have definitely decided to visit the seaside, whatever the weather.', c: false }
            ],
            fonte: 'Part 1 C (parte T/F)'
          },
          {
            tipo: 'aberta',
            instr: 'Look at your answers in the previous activity. For each sentence, give evidence from the text or correct the false statement.',
            texto: TEXTO,
            itens: [
              { q: 'Alex has already been to the museum.', r: "False – he hasn't visited the museum yet." },
              { q: "Some of Alex's photographs were displayed in an exhibition.", r: 'True – some of his photographs were chosen for a small exhibition last month.' },
              { q: 'Alex and Maya have definitely decided to visit the seaside, whatever the weather.', r: "False – they are going to visit the village by the sea only if the weather is good. The trip depends on the weather." }
            ],
            fonte: 'Part 1 C (parte da evidência)',
            nota: 'No gabarito original, cada item vale 1 ponto pelo T/F e 1 pela evidência; por isso T/F e evidência são duas atividades.'
          },
          {
            tipo: 'aberta',
            instr: 'Vocabulary and inference.',
            texto: TEXTO,
            itens: [
              { q: 'Find a word in paragraph 3 meaning "able to manage without much help".', r: 'independent', aceitas: ['independent'] },
              { q: 'What does "give it a try" in paragraph 2 mean?', r: 'To try something new / to try it and see whether he likes it.' },
              { q: 'Why do you think Alex tells people not to wait until they feel completely ready? Use evidence from his experience.', r: 'He felt unsure / worried at first, but trying new things (e.g. going to the photography club) helped him make friends and become independent.', linhas: 3 }
            ],
            fonte: 'Part 1 D',
            nota: 'C: certa com inferência + evidência do texto.'
          }
        ]
      },
      {
        s: 'W', atividades: [
          {
            tipo: 'paragrafo',
            instr: 'Write an informal email to a friend about an experience that was important to you. It could be a trip, a new activity, a course, a competition or another personal experience.',
            topicos: [
              'Explain what happened and when.',
              'Describe how you felt during the experience.',
              'Explain how your life or routine has changed since then.',
              'Talk about your future plans.',
              'Give your friend a recommendation or some advice.'
            ],
            lembrete: 'Start with the subject line and a greeting. Organize your ideas into paragraphs and use appropriate linking words.',
            min: 120, max: 150,
            conta: false,
            fonte: 'Part 5',
            nota: 'Critérios do gabarito (30): Task achievement 6 · Grammar 8 · Vocabulary 6 · Coherence and cohesion 6 · Spelling and punctuation 4. Contagem de palavras só pesa em Task achievement quando afeta a tarefa.'
          }
        ]
      }
    ]
  });
})();
