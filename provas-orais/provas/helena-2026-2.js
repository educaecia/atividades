/* Prova oral · Helena (online) · 2026/2 · Oxford Discover 2 · Units 14–16 */
EXAMS.push({
  id: 'helena-2026-2', turma: 'TUR-012', nome: 'Helena (online)', semestre: '2026/2', titulo: 'Oral Exam',
  livro: 'Oxford Discover 2 · Units 14–16',
  alunos: [['ALU-0036', 'Helena']],
  intro: 'Today you are going to talk with your teacher about what you studied this semester. You will answer some questions, describe a picture, talk about a topic, read a story, spell some words and listen to an audio. Take your time. You can ask your teacher to repeat a question.',
  perguntas: [
    'What did you do yesterday morning?',
    'When did you last listen to music?',
    "What's the past of go, give and make?",
    'Tell me three things a musician does in a day.',
    'When did you have lunch yesterday?',
    "What's heavier: a suitcase or a stapler?",
    "What's the opposite of push? And of heavy?",
    'Is a ball heavier than a desk?',
    "What's faster than a bicycle?",
    'How do you open a door? And a desk drawer?',
    'Who is the youngest person in your family?',
    'Who is the tallest person in your family?',
    'Name four sports.',
    'Which sport do you like the best? Why?',
    "What's the biggest animal you know?"
  ],
  picture: { backstory: '', imgs: ['img/hel-pic-1.jpg'] },
  speaking: {
    instrucao: 'Choose ONE card. Prepare for two minutes, take notes if necessary. Then talk for about one minute.',
    prep: 120, talk: 60,
    cards: [
      { t: "A musician's day", p: 'Imagine a musician you like. What did he or she do yesterday?', f: 'Yesterday, … got up at… · In the morning, he / she… · In the afternoon, he / she gave… · In the evening, … · It was a … day!', qs: 'Where did he / she give a concert? Did he / she make a mistake?' },
      { t: 'My family', p: 'Talk about the people in your family.', f: "The oldest person in my family is… · The youngest is… · The tallest is… · I'm …-er than my… · I love my family because…", qs: 'Who is the funniest? Who is the best cook?' },
      { t: 'Things at home and school', p: 'Talk about the objects in your room or classroom.', f: 'The heaviest thing in my room is… · My … is lighter than my… · I push… / I pull… · My favorite object is… because…', qs: 'What is easy to move? What is hard to move?' }
    ]
  },
  reading: {
    titulo: 'Working Together',
    texto: [
      "Ben and Lucy were playing in the park when they found a big, old box under a tree. It was very heavy. “It's heavier than my backpack!” said Ben. He tried to push the box, but it didn't move. Lucy pulled it, but it was too heavy for her, too.",
      "“I'm the strongest person here! I can do it alone!” said Ben. He pushed the box again, using all his strength. Suddenly, he slipped and fell on the wet grass. Lucy laughed, but Ben wasn't happy. He was a little angry because he couldn't move the box.",
      "“Don't be stubborn, Ben! Let's try together,” Lucy said. “Two people are stronger than one!”",
      'Ben stood up, and they looked around the box. They tried to move it in different directions. First, Lucy pushed and Ben pulled, but it didn\'t work. Then, they changed positions. Lucy pulled the box while Ben pushed it from behind. This time, the box started to move slowly!',
      "“Look! It's moving!” shouted Lucy. They moved the box forward, around the tree, and closer to the park door. It wasn't easy, but working together was much easier than working alone.",
      'When they finally opened the box, they found an old guitar, a small suitcase, a broom, and some other things. There was even a computer mouse and a stapler inside!',
      '“What a strange box!” said Ben. “I wonder who it belongs to.”',
      "Just then, they heard a noise behind them. A little goat was standing near the tree. It had two small horns and looked very stubborn. The goat wanted to get inside the box, but it couldn't. It jumped forward and pushed the box with its head!",
      "Lucy started laughing. “This is the funniest thing I've ever seen!”",
      "They decided to take the guitar to the park's community center. That afternoon, they played music for the children. Some children played basketball and soccer, while others listened to the music and clapped their hands.",
      "Ben was happy. He learned an important lesson that day: being the strongest person isn't always the most important thing. Sometimes, working together is the easiest and best way to solve a problem!"
    ],
    perguntas: [
      ['True or false? Ben and Lucy found a big box under a tree in the park.', 'True'],
      ['True or false? Ben thought the box was lighter than his backpack.', 'False'],
      ["True or false? Lucy tried to pull the box, but it didn't move.", 'True'],
      ['True or false? Ben was happy when he fell on the wet grass.', 'False'],
      ['True or false? Lucy told Ben that working together was better than working alone.', 'True'],
      ['True or false? Ben and Lucy moved the box by pushing and pulling at the same time.', 'True'],
      ['True or false? They found an old guitar, a suitcase, a broom, a computer mouse, and a stapler inside the box.', 'True'],
      ['True or false? A little goat tried to push the box with its horns.', 'True'],
      ['True or false? The children played basketball and soccer inside the community center.', 'False'],
      ['True or false? Ben learned that working together can make difficult things easier.', 'True']
    ]
  },
  spelling: {
    instrucao: 'Listen to the word and the sentence. Then spell the word.',
    palavras: [
      ['swim', 'Dolphins can swim very fast.'], ['heavier', 'A suitcase is heavier than a stapler.'], ['easier', 'Tennis is easier than golf.'],
      ['biggest', 'The elephant is the biggest animal in the zoo.'], ['juiciest', 'This is the juiciest apple.'], ['mountain', 'The goats live on a mountain.'],
      ['autograph', 'The musician signed an autograph.'], ['afternoon', 'I play the guitar in the afternoon.']
    ]
  },
  listening: {
    tipo: 'Listening', titulo: 'Comparing things and people',
    fonte: 'test-english.com · A1 listening · Comparing things and people (YouTube)',
    video: 'https://www.youtube.com/watch?v=ydq6HWfmz4k',
    instrucao: 'Listen to five people comparing things and people and choose the correct answers.',
    itens: [
      { q: 'Speaker 1 · Which car is more expensive?', op: ['The red Nissan', 'The black Kia'], c: 0 },
      { q: 'Speaker 1 · Which car is better for parking?', op: ['The red Nissan', 'The black Kia'], c: 1 },
      { q: 'Speaker 2 · Which jeans are more expensive?', op: ['The blue jeans', 'The black jeans'], c: 1 },
      { q: 'Speaker 2 · Which jeans are warmer?', op: ['The blue jeans', 'The black jeans'], c: 1 },
      { q: 'Speaker 3 · Which brother is taller?', op: ['Liam', 'Mike'], c: 1 },
      { q: 'Speaker 3 · Which brother is happier?', op: ['Liam', 'Mike'], c: 1 },
      { q: 'Speaker 4 · Which phone has a smaller screen?', op: ['iPhone', 'Samsung'], c: 0 },
      { q: 'Speaker 4 · Which phone is safer?', op: ['iPhone', 'Samsung'], c: 0 },
      { q: 'Speaker 5 · Which apartment is more modern?', op: ['The apartment on Maple Avenue', 'The apartment on Pine Street'], c: 0 },
      { q: 'Speaker 5 · Which apartment is cheaper?', op: ['The apartment on Maple Avenue', 'The apartment on Pine Street'], c: 1 }
    ]
  }
});
