/* Prova oral · Isadora (online) · 2026/2 · Oxford Discover 2 · Units 1–3 */
EXAMS.push({
  id: 'isadora-2026-2', turma: 'TUR-010', nome: 'Isadora (online)', semestre: '2026/2', titulo: 'Oral Exam',
  livro: 'Oxford Discover 2 · Units 1–3',
  alunos: [['ALU-0034', 'Isadora']],
  intro: 'Today you are going to talk with your teacher. You will answer some questions, look at two pictures, read a short text and listen to an audio. Take your time. You can ask your teacher to repeat a question.',
  perguntas: [
    "Hello! What's your name?",
    'What is your favorite animal? Describe it.',
    'What parts of the body can you name?',
    'Is water a solid, a liquid or a gas? And ice?',
    'What happens to ice in the sun? Why?',
    'How often do you play outside?',
    'What do you always do after school?',
    'What do you never do on Sunday?',
    'Do you do any activities during the weekend? What do you always, sometimes, or never do?',
    'Where were you yesterday?',
    'Is a lion gentle or fierce? Do you like it?',
    'Compare a bird and a fish. What is the same? What is different?',
    'Do you have a pet at home? If so, what kind of animal is your pet? If not, what kind of animal would you like to have as a pet?'
  ],
  picture: { backstory: '', label: 'Picture', imgs: ['img/isa-pic-1.jpg', 'img/isa-pic-2.jpg'] },
  reading: {
    titulo: 'Lola the Parrot',
    texto: [
      'Lola is a colorful parrot. She has red and blue feathers, two strong wings and a small orange beak. Birds are not mammals, and they lay eggs. Lola lives in a big tree near my house.',
      'Lola is very smart. She can talk, and she always squawks in the morning! My brother and I love her. We give her berries, and she grabs them with her feet to eat. She sometimes eats a worm, but she never eats fish.',
      'Yesterday it was very hot, so Lola was tired and thirsty. We were with her under the tree. Today my brother has an ice pop. It is a solid, but in the sun it melts and it is a liquid. Lola is calm and happy now, because it is cooler today.'
    ],
    perguntas: [
      ['True or false? Lola has green feathers.', 'False'],
      ['True or false? Lola lives in a tree near the house.', 'True'],
      ['True or false? Lola always squawks in the morning.', 'True'],
      ['True or false? Lola sometimes eats fish.', 'False'],
      ['True or false? Lola was thirsty yesterday.', 'True'],
      ['True or false? The ice pop is a gas.', 'False']
    ]
  },
  listening: {
    tipo: 'Listening', audio: true, titulo: 'Pets',
    fonte: 'British Council · LearnEnglish Kids · Level 1 listening · Pets',
    video: 'https://drive.google.com/file/d/1jBHhKENJOfaG9EGnI158ICrP2WKCtSsT/view',
    instrucao: 'Listen to Jack and Emma talking about pets, then do the exercises.',
    itens: [
      { q: "True or false? The dog's name is Mika.", op: ['True', 'False'], c: 0 },
      { q: "True or false? Emma hasn't got a dog.", op: ['True', 'False'], c: 0 },
      { q: "True or false? She's got a cat.", op: ['True', 'False'], c: 1 },
      { q: "True or false? She's got a fish.", op: ['True', 'False'], c: 1 },
      { q: 'True or false? Her mum wants a pet.', op: ['True', 'False'], c: 1 },
      { q: 'True or false? She wants to play with Mika.', op: ['True', 'False'], c: 0 },
      { q: 'Put the words in the correct order.', parts: ['Mika', 'His', "name's"], ans: [1, 2, 0] },
      { q: 'Put the words in the correct order.', parts: ['got a', 'have', 'you', 'dog?'], ans: [1, 2, 0, 3] },
      { q: 'Put the words in the correct order.', parts: ['pets?', 'have', 'got any', 'you'], ans: [1, 3, 2, 0] },
      { q: 'Put the words in the correct order.', parts: ['any pets', 'got', 'I', "haven't"], ans: [2, 3, 1, 0] },
      { q: 'Put the words in the correct order.', parts: ['too small', 'Our', 'flat', 'is'], ans: [1, 2, 3, 0] },
      { q: 'Put the words in the correct order.', parts: ['to play', 'with Mika?', 'want', 'Do you'], ans: [3, 2, 0, 1] }
    ]
  }
});
