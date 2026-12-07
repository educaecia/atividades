/* Prova oral · Kids 9 · 2026/2 · Wider World Starter · Units 3–5 */
EXAMS.push({
  id: 'kids9-2026-2',
  turma: 'TUR-006',
  nome: 'Kids 9',
  semestre: '2026/2',
  titulo: 'Oral Exam',
  livro: 'Wider World Starter · Units 3–5',
  alunos: [
    ['ALU-0024', 'Maria Clara'], ['ALU-0025', 'Alice'], ['ALU-0026', 'Cecylia'], ['ALU-0027', 'Geovana'], ['ALU-0028', 'Melissa'], ['ALU-0029', 'Cecília Faúla']
  ],
  intro: 'Today you are going to talk with your teacher about what you studied this semester. You will answer some questions, describe a picture, read a short text and listen to a conversation. Take your time. You can ask your teacher to repeat a question.',
  perguntas: [
    "Hello! What's your name, and how are you today?",
    'Can you tell me how old you are?',
    'What do you always do before you go to bed?',
    'What do you like to do on the weekend?',
    'Describe your bedroom. What is there in it?',
    'What is your desk (or table) made of?',
    'What is your water bottle made of?',
    'Do you always brush your teeth after breakfast?',
    'Do you usually go to bed early or late?',
    'What do you usually do in the morning before school?',
    'What time do you usually wake up?',
    'Do you do any activities during the weekend? What do you always, sometimes, or never do?',
    'What is your favorite day of the week? Why?',
    'What month is your birthday?',
    'What is your favorite month?',
    'What time is it now?',
    'What does your teacher never do in class?',
    'Which subjects do you have on Tuesdays?',
    "Think about our story. What can Henry do? What can't Katherine do?",
    'Is our story scary, funny or interesting?'
  ],
  picture: {
    backstory: 'This is Julia. Look at what she does every day of the week. Describe the picture as well as you can. Talk about what Julia does in her week.',
    imgs: ['img/k9-week-1.jpg']
  },
  reading: {
    titulo: 'What do you do with your free time?',
    texto: [
      "I'm Daniella and I'm almost 19 years old, and I finished my first year of university. I'm currently on holiday, and I have a lot of free time. Having free time is nice, but the problem is that when you are a student, you never have money. And when you have a lot of free time, but you don't have much money, it can get boring.",
      'Every morning I go to the gym, and I read in the afternoons. But I still have a lot of free time. Going to the gym takes me about two hours, including the road time and the post-gym shower. And I usually read for one hour. Another activity that I do is watch documentaries. I study history, and I love historical documentaries. I learn a lot from them. I watch documentaries for one and a half hours four or five times a week.',
      "But those activities are a small part of my day. When I'm not at the gym or reading, I get bored, and I often play video games for hours. I enjoy playing video games, but I don't think it's a productive activity. When I play for a long time, I feel bad. I'd like to find more productive activities to do, but it isn't easy. I live in a small town, and there aren't many things to do.",
      'Do you have any suggestions? What do you do with your free time?'
    ],
    perguntas: [
      ['How old is the person in the text?', 'She is almost 19 years old. / She is 18 years old.'],
      ['What two things does the person do in the morning and afternoon?', 'She goes to the gym in the morning and reads in the afternoon.'],
      ['How often does she watch documentaries?', 'She watches documentaries four or five times a week.'],
      ['What subject does she study?', 'She studies history.'],
      ['Why does she feel bored sometimes?', "Because she has a lot of free time but not much money, and there aren't many things to do in her town."],
      ['Do you think having a lot of free time is good or bad? Why?', 'Personal answer with a reason.'],
      ['She goes to the gym. Do you like doing exercise?', 'Personal answer.'],
      ['She lives in a small town and feels bored. What about your city or town? Are there fun things to do?', 'Personal answer.'],
      ['She wants more productive things to do. What can she do in her free time? Can you give her an idea?', 'Personal answer: a suggestion (She can… / Why don\'t you…?).']
    ]
  },
  listening: {
    tipo: 'Listening',
    audio: true,
    titulo: 'Hana and Daniel: Do you cook much?',
    fonte: 'elllo.org · Views #1450 · Hana and Daniel · Cooking (A2)',
    video: 'https://drive.google.com/file/d/1LbWPbhaAGCxHfD0rAhtaw_Lxqa5Mb5G1/view',
    instrucao: 'Listen to Hana and Daniel. Are the sentences True or False?',
    itens: [
      { q: 'Hana cooks often.', op: ['True', 'False'], c: 0 },
      { q: 'Hana and her roommate always make Italian food.', op: ['True', 'False'], c: 1 },
      { q: 'Daniel cooks every day during the week.', op: ['True', 'False'], c: 1 },
      { q: 'Daniel cooks on the weekends because he likes making food.', op: ['True', 'False'], c: 0 },
      { q: 'Hana never buys take-away.', op: ['True', 'False'], c: 0 },
      { q: 'Daniel sometimes buys food on his way home from work.', op: ['True', 'False'], c: 0 },
      { q: 'Daniel often has friends over for dinner.', op: ['True', 'False'], c: 1 },
      { q: 'Daniel eats out often.', op: ['True', 'False'], c: 1 },
      { q: 'Hana usually eats out during the week.', op: ['True', 'False'], c: 1 },
      { q: 'Hana only sometimes invites friends over to cook.', op: ['True', 'False'], c: 0 },
      { q: "Daniel's place is big enough for many friends.", op: ['True', 'False'], c: 1 },
      { q: 'Daniel prefers cooking to eating out.', op: ['True', 'False'], c: 0 }
    ]
  }
});
