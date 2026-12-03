/* Prova escrita online · Ana Beatriz (menos tempo de aula) · 2026/2 · nível A1–A2
 * Conteúdo: vocabulário geral (comida, cores, objetos, família); Simple Present × Present Continuous;
 * Simple Past; used to; prefixos negativos (un-, dis-, im-); memórias de infância; hobbies, likes and dislikes.
 * Atividades reaproveitadas: Teens 6 – Written Exam 2 (V2, V3, G5) e Kids 7 – Written Exam 2 (G7, U13), adaptadas.
 */
(function () {
  const TEXTO = {
    titulo: 'When I was a kid',
    paras: [
      "My name is Carla. I'm 35 now, but I remember my childhood very well. I grew up in a small town in the mountains of Minas Gerais. My family didn't use to have a car, so my brother and I used to walk to school every day. It took forty minutes!",
      "My favorite place was my grandparents' farm. Every summer, we used to stay there for three weeks. My grandmother used to make cheese and a delicious corn cake, and my grandfather taught us how to ride a horse. I was scared of the horse at first, but later riding became my favorite hobby.",
      "We didn't have video games or cell phones. In the evening, we used to play cards with our cousins or listen to my grandfather's stories. There wasn't a TV at the farm, but we never felt bored.",
      "One summer, when I was nine, I fell off the horse and broke my arm. I was very unhappy because I couldn't swim in the river with my cousins for the rest of the vacation!",
      "Today I live in Belo Horizonte and I work as a nurse. I'm very busy, but I still love horses. On weekends, I usually ride with my daughter. Right now, I'm planning a trip to the farm, because I want her to see the place where I was so happy."
    ]
  };

  EXAMS.push({
    id: 'aluna-a2-2026-2',
    nome: 'Ana Beatriz',
    semestre: '2026/2',
    titulo: 'Written Exam',
    livro: 'A1–A2 · vocabulário geral, tempos presentes, Simple Past, used to, prefixos negativos, infância, hobbies',
    alunos: [['ANA-BEATRIZ', 'Ana Beatriz']],
    duracao: 90,
    fimAutomatico: true,
    intro: 'This exam has vocabulary, grammar, useful language, reading, watching and writing activities. Read the instructions carefully. You can go back to any activity and change your answers before you submit.',

    secoes: [
      {
        s: 'V', atividades: [
          {
            tipo: 'escolha',
            instr: 'Food and drink. Choose the correct group for each word.',
            itens: [
              'salmon → [Fruit / Vegetables / *Meat and fish / Dairy]',
              'broccoli → [Fruit / *Vegetables / Meat and fish / Dairy]',
              'peach → [*Fruit / Vegetables / Meat and fish / Dairy]',
              'butter → [Fruit / Vegetables / Meat and fish / *Dairy]',
              'lamb → [Fruit / Vegetables / *Meat and fish / Dairy]',
              'mushrooms → [Fruit / *Vegetables / Meat and fish / Dairy]',
              'cherries → [*Fruit / Vegetables / Meat and fish / Dairy]',
              'milk → [Fruit / Vegetables / Meat and fish / *Dairy]'
            ],
            fonte: 'Adaptada de Teens 6 – Written Exam 2 (V2 A)'
          },
          {
            tipo: 'mc',
            instr: 'Choose the word that is different.',
            itens: [
              { q: 'carrot · onion · plum · cabbage', op: ['carrot', 'onion', 'plum', 'cabbage'], c: 2 },
              { q: 'purple · spoon · orange · brown', op: ['purple', 'spoon', 'orange', 'brown'], c: 1 },
              { q: 'neighbor · aunt · cousin · grandson', op: ['neighbor', 'aunt', 'cousin', 'grandson'], c: 0 },
              { q: 'fork · knife · spoon · pillow', op: ['fork', 'knife', 'spoon', 'pillow'], c: 3 },
              { q: 'milk · bread · cheese · yogurt', op: ['milk', 'bread', 'cheese', 'yogurt'], c: 1 },
              { q: 'umbrella · sofa · bed · armchair', op: ['umbrella', 'sofa', 'bed', 'armchair'], c: 0 }
            ],
            nota: 'Motivos: plum é fruta; spoon não é cor; neighbor não é da família; pillow não é talher; bread não é laticínio; umbrella não é móvel.'
          },
          {
            tipo: 'lacuna',
            instr: 'Read the clues and write the words. The first letter is there to help you.',
            exemplo: "Your father's mother is your (g) … → grandmother",
            itens: [
              "Your mother's sister is your (a) {aunt}.",
              "Your father's father is your (g) {grandfather|grandpa}.",
              "Your uncle's son is your (c) {cousin}.",
              'You sleep in this in your bedroom. (b) {bed}',
              'You keep food cold in this in the kitchen. (f) {fridge|refrigerator}',
              "You wear this on your head when it's cold or sunny. (h) {hat}",
              'Mix red and white and you get this color. (p) {pink}',
              'This is the color of bananas. (y) {yellow}'
            ],
            fonte: 'D, E e F adaptadas de Teens 6 – Written Exam 2 (V3)'
          }
        ]
      },
      {
        s: 'G', atividades: [
          {
            tipo: 'lacuna',
            instr: 'Complete the messages with the Simple Present or the Present Continuous of the verbs in brackets.',
            paras: [
              'Maya: Hi Leo! What {are you doing} (you / do)?',
              "Leo: I {am watching|'m watching} (watch) a cooking video. I usually {watch} (watch) videos about soccer, but today I {am learning|'m learning} (learn) to make pancakes!",
              "Maya: Cool! My brother {cooks} (cook) every Sunday. He {doesn't use|does not use} (not use) recipes – he just invents things.",
              'Leo: Haha! Where is he now?',
              "Maya: He {is sitting|'s sitting} (sit) next to me. He {is playing|'s playing} (play) a game on his tablet. He {plays} (play) games twice a day!",
              'Leo: {Do you want} (you / want) to come over and try my pancakes?'
            ],
            fonte: 'Teens 6 – Written Exam 2 (G5)'
          },
          {
            tipo: 'lacuna',
            instr: 'Complete the sentences with the Simple Past of the verbs in brackets.',
            itens: [
              "She {saw} (see) her friends at the park, but she {didn't talk|did not talk} (not talk) to them.",
              "I {ate} (eat) pizza for lunch, but I {didn't finish|did not finish} (not finish) it.",
              "They {left} (leave) the house early, but they {didn't arrive|did not arrive} (not arrive) on time.",
              "We {watched} (watch) a movie last night, but we {didn't like|did not like} (not like) it.",
              "Tom {found} (find) his keys, but he {didn't remember|did not remember} (not remember) where he left them."
            ],
            nota: 'Cada frase tem duas lacunas e conta como UMA resposta (as duas precisam estar certas).',
            fonte: 'Kids 7 – Written Exam 2 (G7)'
          },
          {
            tipo: 'escolha',
            instr: 'Childhood memories. Choose the correct option.',
            itens: [
              'When I was little, I [*used to / use to / am used to] sleep with the light on.',
              "My dad [didn't used to / *didn't use to / not used to] like vegetables, but now he loves them.",
              '[Used you to / *Did you use to / Do you use to] watch cartoons in the morning?',
              'We [*used to live / used to living / use to lived] in a small town near the beach.',
              'My grandparents [used to have / *had] a big party last Saturday.',
              "There [*used to be / used to was / use to be] a park here, but now there's a supermarket."
            ],
            nota: 'E testa used to × Simple Past: ação única com tempo definido (last Saturday) pede Simple Past.'
          },
          {
            tipo: 'aberta',
            instr: "Write sentences about the past. Use used to, didn't use to or Did … use to …?",
            exemplo: 'my mom / have / long hair → My mom used to have long hair.',
            itens: [
              { q: 'I / play / with my toy cars / when I was five', r: 'I used to play with my toy cars when I was five.' },
              { q: 'my brother / not / like / school', r: "My brother didn't use to like school. (did not use to)" },
              { q: 'you / have / a pet / when you were a child?', r: 'Did you use to have a pet when you were a child?' },
              { q: 'Write one TRUE sentence about your childhood with used to or didn\'t use to.', r: 'Resposta pessoal. Certa se usar used to / didn\'t use to + verbo no infinitivo corretamente.', linhas: 2 }
            ]
          },
          {
            tipo: 'lacuna',
            instr: 'Complete the sentences with the opposite of the word in brackets. Use un-, dis- or im-.',
            itens: [
              "Sorry, I can't sleep on this sofa. It's very {uncomfortable} (comfortable).",
              'I {dislike} (like) horror movies. They give me bad dreams.',
              "Don't be so {impatient} (patient)! The bus is coming.",
              "My little brother never tells the truth. He's {dishonest} (honest).",
              'This math problem is {impossible} (possible). Nobody can do it!',
              'I was very {unhappy} (happy) when my best friend moved to another city.'
            ]
          }
        ]
      },
      {
        s: 'U', atividades: [
          {
            tipo: 'lacuna',
            instr: 'Hobbies and free time. Complete the conversation with words from the box. There are five extra words.',
            banco: ['hobbies', 'interested', 'into', 'likes', 'many', 'of', 'open', 'out', 'really', 'time'],
            paras: [
              'Paul: What are your hobbies and interests, Julie?',
              "Julie: Oh, I'm really {into} ballet.",
              'Paul: What do you do in your free {time}?',
              'Julie: I hang {out} with my friends.',
              'Paul: Are you a big fan {of} skateboarding?',
              'Julie: No, not {really} – I prefer mountain biking.'
            ],
            fonte: 'Kids 7 – Written Exam 2 (U13)'
          },
          {
            tipo: 'escolha',
            instr: 'Likes and dislikes. Choose the correct option.',
            itens: [
              'I [*love / loves / loving] reading comics on the weekend.',
              "My sister can't stand [*getting up / get up / gets up] early.",
              'A: Do you like soccer? B: [Yes, I like. / *Yes, I do. / Yes, I am.]',
              "I don't mind [*helping / to helping / help] my mom in the kitchen.",
              'My friends are really [*good at / good in / good on] video games.',
              "A: I don't like spinach. B: [*Me neither. / Me too. / So do I.]"
            ]
          }
        ]
      },
      {
        s: 'R', atividades: [
          {
            tipo: 'tf',
            instr: 'Read the text. Are the sentences true (T) or false (F)?',
            texto: TEXTO,
            itens: [
              { q: "Carla's family used to drive to school.", c: false },
              { q: "Carla used to spend her summers at her grandparents' farm.", c: true },
              { q: 'Carla liked the horse from the first day.', c: false },
              { q: 'There was a TV at the farm.', c: false },
              { q: 'Carla still rides horses today.', c: true }
            ]
          },
          {
            tipo: 'mc',
            instr: 'Read the text again. Choose the correct answer.',
            texto: TEXTO,
            itens: [
              { q: "What did Carla's grandmother use to make?", op: ['bread and jam', 'cheese and corn cake', 'pizza and pasta'], c: 1 },
              { q: 'Why was Carla unhappy one summer?', op: ['She lost her favorite cards.', "She broke her arm and couldn't swim.", "Her cousins didn't visit the farm."], c: 1 },
              { q: 'What is Carla doing at the moment?', op: ['She is planning a trip to the farm.', 'She is learning to ride a horse.', 'She is moving to a small town.'], c: 0 }
            ]
          },
          {
            tipo: 'aberta',
            instr: 'Answer the questions in complete sentences.',
            texto: TEXTO,
            itens: [
              { q: 'What did Carla and her cousins use to do in the evening?', r: "They used to play cards or listen to her grandfather's stories." },
              { q: 'What does Carla usually do on weekends?', r: 'She usually rides (horses) with her daughter.' }
            ]
          }
        ]
      },
      {
        s: 'WT', atividades: [
          {
            tipo: 'mc',
            instr: 'Watch the video. Choose the correct answer. You can watch it as many times as you need.',
            video: 'https://youtu.be/AHCOzc143Ec',
            fonte: 'Crash Course Kids #1.2 · “Feed Me: Classifying Organisms” · YouTube · cerca de 3 min',
            itens: [
              { q: 'According to the video, where does the energy for all living things start?', op: ['in the water', 'in the sun', 'in the ground'], c: 1 },
              { q: 'Plants make their own food. What do they make with sunlight, air and water?', op: ['a kind of salt', 'a kind of meat', 'a kind of sugar'], c: 2 },
              { q: 'What is an herbivore?', op: ['an animal that eats mostly plants', 'an animal that eats mostly meat', 'an animal that eats plants and meat'], c: 0 },
              { q: 'What is an omnivore?', op: ['an animal that eats only insects', 'an animal that eats plants and animals', 'an animal that eats only fruit'], c: 1 },
              { q: 'In the example with the apple tree, which animal is a carnivore?', op: ['the raccoon', 'the insects', 'the hawk'], c: 2 },
              { q: 'At the end of the video, Sabrina goes to have lunch. What is she?', op: ['an omnivore', 'an herbivore', 'a carnivore'], c: 0 }
            ]
          },
          {
            tipo: 'escolha',
            instr: 'Watch the video again. Are these animals herbivores, carnivores or omnivores?',
            video: 'https://youtu.be/AHCOzc143Ec',
            itens: [
              'cow → [*herbivore / carnivore / omnivore]',
              'tiger → [herbivore / *carnivore / omnivore]',
              'bear → [herbivore / carnivore / *omnivore]',
              'deer → [*herbivore / carnivore / omnivore]',
              'hawk → [herbivore / *carnivore / omnivore]',
              'human → [herbivore / carnivore / *omnivore]'
            ]
          }
        ]
      },
      {
        s: 'W', atividades: [
          {
            tipo: 'paragrafo',
            instr: 'Write a paragraph about a happy childhood memory.',
            topicos: ['How old were you? Where were you?', 'Who was with you?', 'What did you do?', 'How did you feel? Why do you remember it?'],
            lembrete: 'Use the Simple Past and used to / didn\'t use to at least once.',
            min: 60, max: 100,
            conta: false
          }
        ]
      }
    ]
  });
})();
