/* Prova oral · Daniel e Mateus (dupla online) · 2026/2 · Metro 1 · Units 1–2 */
EXAMS.push({
  id: 'daniel-mateus-2026-2', turma: 'TUR-009', nome: 'Daniel e Mateus', semestre: '2026/2', titulo: 'Oral Exam',
  livro: 'Metro 1 · Units 1–2',
  alunos: [['ALU-0032', 'Daniel'], ['ALU-0033', 'Mateus']],
  intro: 'Today you are going to talk with your teacher about what you studied this semester. You will answer some questions, describe a picture, talk about a topic, read a story and listen to an audio. Take your time. You can ask your teacher to repeat a question.',
  perguntas: [
    'What do you like doing on vacation?', 'Tell me three vacation activities.', 'How do you feel on the first day of vacation?',
    'How do you feel before a big test?', 'What makes you angry?', 'What are you wearing right now?', 'What is your teacher doing right now?',
    'What do you think your parents are doing right now?', 'Are you sitting or standing?', 'Is it raining right now?', "What's the weather like today?",
    'What is the difference between climate and weather?', "What's your favorite season? Why?", 'What do you wear in winter? And in summer?',
    'What do you usually do on Saturdays?', 'What are you doing now?'
  ],
  picture: { backstory: 'Describe the picture.', imgs: ['img/dm-pic-1.jpg'] },
  speaking: {
    instrucao: 'Choose ONE card. Prepare for two minutes, take notes if necessary. Then talk for about one minute.',
    prep: 120, talk: 60,
    cards: [
      { t: 'My dream vacation', p: 'Imagine you are on your dream vacation right now.', f: "I'm in… with… · It's… (weather) · Right now, I'm… and my… is… · I'm wearing… · I feel… because…" },
      { t: 'My kind of day', p: 'Talk about your usual day and about today.', f: "I usually get up at… · I always / never… · Today is different. Right now, I'm… · The weather today is… · I'm wearing…" },
      { t: 'A staycation', p: 'You are on vacation in your own city.', f: "This year, we're staying in… · Today, we're visiting… · My mom / dad is… · The… isn't mine. It's… · I feel…" }
    ]
  },
  reading: {
    titulo: 'Storm Chaser for a Day',
    texto: [
      "Hi! My name is Lucas, and today I'm a storm chaser for a day! I usually go to school on Tuesdays, but today I'm traveling in a big truck with my uncle, Paulo. He is a scientist, and he studies extreme weather.",
      "Right now, it's windy and cloudy, and the sky is very dark. My uncle is driving, and I'm taking photos of the clouds. I'm wearing a raincoat and boots. The camera isn't mine – it's his!",
      "Oh, look! It's raining now, and there's lightning. I'm a little scared, but I'm very excited too. My uncle is smiling. He always says, “Storms are dangerous, so we never stop the truck near them.”",
      "We are driving slowly because the roads are wet. My uncle is looking at the weather information on his computer, and I'm watching the sky through the window. Suddenly, I can see a big rainbow in the distance! The rain is getting lighter, but the wind is still very strong. My uncle is explaining how storms move and why some clouds are darker than others. I'm listening carefully because I want to learn more about the weather.",
      "Now we are stopping at a small town to get some food and wait for the storm to pass. Some people are running into their houses, and others are closing their windows. I'm writing everything in my notebook. This is a very different day from my usual school routine! I'm tired, but I'm having a great time. Being a storm chaser is exciting, but I know that safety is always important!"
    ],
    perguntas: [
      ['True or false? Lucas usually goes to school on Tuesdays.', 'True'],
      ['True or false? His uncle Paulo is a scientist who studies extreme weather.', 'True'],
      ['True or false? The weather is sunny and hot at the beginning of the story.', 'False'],
      ['True or false? Lucas is wearing a T-shirt and sneakers.', 'False'],
      ['True or false? It is raining, and there is lightning.', 'True'],
      ['True or false? The roads are wet, so they are driving slowly.', 'True'],
      ['True or false? Everyone in the town is playing outside in the rain.', 'False'],
      ["True or false? Lucas's uncle is explaining how storms move.", 'True'],
      ['True or false? Lucas is traveling with his father.', 'False'],
      ['True or false? Lucas thinks being a storm chaser is exciting, but safety is important.', 'True']
    ]
  },
  listening: {
    tipo: 'Listening', audio: true, titulo: 'My Favourite Season',
    fonte: 'esl-lounge.com · My Favourite Season',
    video: 'https://drive.google.com/file/d/1LlLf_AOQvHjQvygtM7-qNDXBHMhMnAbb/view',
    instrucao: 'Listen to Anna talk about her favorite season. Choose the correct answer.',
    /* gabarito ainda não informado: a professora marca Certo/Errado em cada questão */
    itens: [
      { q: "What is Anna's favorite season?", op: ['Summer', 'Spring', 'Winter', 'Autumn'] },
      { q: 'Why does she like that season?', op: ['Because she can play in the snow', 'Because the weather is warm and the flowers bloom', 'Because she can go to the beach every day', "Because it's her birthday"] },
      { q: 'What does she say about the weather in her favorite season?', op: ['It is very cold', 'It rains every day', "It's warm and sometimes windy", 'It snows a lot'] },
      { q: 'What does she usually do during her favorite season?', op: ['Stay inside and watch movies', 'Visit her grandparents', 'Build a snowman', 'Go jogging in the park'] },
      { q: 'How often does she go outside in this season?', op: ['Never', 'Sometimes', 'Often', 'Always'] },
      { q: 'What is she doing right now in the audio?', op: ['Talking about her favorite season', 'Watching TV', 'Playing outside', 'Cooking lunch'] }
    ]
  }
});
