/* Prova oral em TRIO · Teens 5 · 2026/2 · PLANO B (se uma aluna faltar) · Wider World 3 · Welcome–Unit 3
   Mesma prova da dupla (teens5-2026-2.js), adaptada para 3 alunas: Student A e B mantêm os itens; Student C tem itens próprios. */
EXAMS.push({
 "id": "teens5-trio-2026-2",
 "dupla": true,
 "papeis": ["A", "B", "C"],
 "turma": "TUR-002",
 "nome": "Teens 5 · Plano B (trio)",
 "nomeRel": "Teens 5",
 "semestre": "2026/2",
 "titulo": "Oral Exam",
 "livro": "Wider World 3 · Welcome Unit and Units 1–3",
 "alunos": [["ALU-0003", "Sophia"], ["ALU-0004", "Julia Batista"], ["ALU-0005", "Flávia"], ["ALU-0006", "Manuella"]],
 "aviso": "<b>Plano B:</b> use esta prova só se uma aluna faltar. Escolha as 3 alunas presentes. Se as 4 vierem, use a prova normal da Teens 5 (em dupla).",
 "inicio": "Material impresso do trio: cada aluna recebe só as páginas da sua letra (A, B ou C). Duração prevista: cerca de 1h15.",
 "intro": "Today you are going to talk with your teacher and with your classmates about what you studied this semester. Listen to each other, ask questions and take your time. Good luck!",
 "criteriosExtra": [
  "Interação com as colegas: escuta, reage e dá continuidade à conversa",
  "Capacidade de formular perguntas"
 ],
 "partes": [
  {
   "t": "Getting to know you", "cor": "q", "min": 13, "modo": "Guided",
   "guia": "A. Perguntas da professora (Student A, depois B, depois C). B. <b>Ask your partner</b> em roda: <b>A pergunta à B, B pergunta à C, C pergunta à A</b> (primeiro o cartão 1 de cada uma, depois o cartão 2). Quem responde fala; quem perguntou comenta ou faz uma pergunta extra. O item avalia a pergunta bem formada. Se travar, aponte a primeira palavra (\"Have…?\" / \"How long…?\") e marque ½.",
   "tela": {
    "instr": "Answer your teacher's questions. Then use your clue cards to ask questions: A asks B, B asks C, C asks A.",
    "starters": "Have you ever…? · How long have you…? · Really? · What happened next? · Me too! / I haven't."
   },
   "itens": {
    "A": [
     ["A1", "What do you enjoy doing in your free time?", "verb + -ing"],
     ["A2", "What's the most exciting experience you've ever had?", "Present Perfect + superlative"],
     ["A3", "How long have you known your best friend? How did you meet?", "for / since · Simple Past"],
     ["A4", "What would you like to learn in the future? Why?", "verb + to"],
     ["A5", "Card (asks B): ever · travel · plane", "Have you ever traveled by plane? (Where did you go?)"],
     ["A6", "Card (asks B): how long · study · English", "How long have you studied / been studying English?"]
    ],
    "B": [
     ["B1", "What's something you can't stand doing? Why?", "verb + -ing"],
     ["B2", "Have you ever done something that made you feel really proud? What happened?", "Present Perfect / Simple Past"],
     ["B3", "What do you and your friends enjoy doing together?", "verb + -ing · relationships"],
     ["B4", "What do you hope to do during your next vacation?", "verb + to"],
     ["B5", "Card (asks C): ever · meet · someone famous", "Have you ever met someone famous? (Who?)"],
     ["B6", "Card (asks C): how long · live · your house", "How long have you lived in your house?"]
    ],
    "C": [
     ["C1", "What do you spend most of your time doing after school?", "spend time + verb + -ing"],
     ["C2", "What's the best place you've ever visited? What was it like?", "Present Perfect + superlative"],
     ["C3", "How long have you been at this school? What has changed since you started?", "for / since · Present Perfect"],
     ["C4", "What have you decided to do differently next year? Why?", "verb + to (decide to)"],
     ["C5", "Card (asks A): ever · lose · something important", "Have you ever lost something important? (What was it?)"],
     ["C6", "Card (asks A): how long · have · your phone", "How long have you had your phone?"]
    ]
   }
  },
  {
   "t": "Reading", "cor": "read", "min": 11, "modo": "Guided",
   "guia": "Student A lê o parágrafo 1; Student B lê o parágrafo 2 e o início do 3; Student C lê o restante do 3 e o parágrafo 4. Clique nas palavras lidas com erro. Depois, cada aluna responde a 3 perguntas sobre o texto <b>inteiro</b>.",
   "tela": {
    "instr": "Read your part of the text aloud. Student A reads first, then Student B, then Student C.",
    "texto": {
     "titulo": "The Night the Lights Went Out",
     "paras": [
      ["A", "Last winter, my town had the worst storm I have ever seen. It had rained for three days, and on Friday night the wind became incredibly strong. By the time my parents got home from work, a tree had fallen on our street and the power had gone out. Our house was freezing, and my little brother was terrified of the noise."],
      ["B", "I have known our neighbor, Mrs. Silva, since I was five, but I had never really talked to her. That night, she knocked on our door with candles and a big pot of hot soup. She had lived on our street for forty years, and she had seen storms like this before."],
      ["B", "The next morning, the whole street was a mess. Nobody had electricity yet, so people started helping each other."],
      ["C", "Some neighbors cleared the branches, others shared food, and my friend Leo and I carried water to older people who couldn't leave their homes. It was exhausting, but it was also one of the best days I've ever had."],
      ["C", "Since that storm, our street has changed. We have organized two community lunches, and Mrs. Silva has become a good friend of our family. I've learned that difficult experiences can bring people together."]
     ]
    }
   },
   "itens": {
    "A": [
     ["A7", "What had happened by the time the narrator's parents got home?", "A tree had fallen on the street and the power had gone out."],
     ["A8", "How did the narrator's little brother feel? Why?", "He was terrified of the noise (of the storm)."],
     ["A9", "What did the narrator and Leo do the next morning?", "They carried water to older people who couldn't leave their homes."]
    ],
    "B": [
     ["B7", "How long had it rained before the storm on Friday night?", "For three days."],
     ["B8", "What did Mrs. Silva bring to the narrator's house?", "Candles and a big pot of hot soup."],
     ["B9", "How has the street changed since the storm?", "They have organized two community lunches, and Mrs. Silva has become a friend of the family."]
    ],
    "C": [
     ["C7", "How long had Mrs. Silva lived on the street?", "For forty years."],
     ["C8", "Why did people start helping each other the next morning?", "Because nobody had electricity yet (the street was a mess)."],
     ["C9", "What has the narrator learned from the experience?", "That difficult experiences can bring people together."]
    ]
   }
  },
  {
   "t": "Describe the photo", "cor": "pic", "min": 12, "modo": "Semi-guided",
   "guia": "Modelo Cambridge B1 com 3 candidatos (Speaking Part 2): cada aluna fala <b>sozinha, cerca de 1 minuto</b>, sobre a sua foto, sem perguntas. Script: <i>\"Now I'd like each of you to talk on your own about something. I'm going to give each of you a photograph of people helping their community. Student A, here is your photograph. Please tell us what you can see in it. You have about one minute.\"</i> Repita com B e C. Depois mostre <b>As três</b>: <i>\"Which of these activities would you prefer to do? Why? Talk together.\"</i> Vale só nos critérios: present continuous, there is / there are, especulação (<i>They might be… · It looks like…</i>) e estratégias quando não souberem uma palavra.",
   "tela": {
    "instr": "Talk about your photograph for about one minute. Tell us what you can see.",
    "fotos": { "A": "img/t5-photo-a.jpg", "B": "img/t5-photo-b.jpg", "C": "img/t5-photo-c.jpg" },
    "nota": "Then look at all three photographs: which of these activities would you prefer to do? Why? Talk together."
   }
  },
  {
   "t": "What happened?", "cor": "gap", "min": 17, "modo": "Guided → spontaneous",
   "guia": "<b>An unexpected school trip.</b> Cada aluna tem o cartão privado impresso, sem horários: <b>A tem 4 acontecimentos, B tem 3 e C tem 3</b>. <b>Task 1:</b> perguntam umas às outras para achar a ordem dos 10. <b>Task 2:</b> contam a história em ordem, cada uma contando os seus acontecimentos (A começa). <b>Task 3:</b> perguntas da professora.",
   "chave": "<b>Ordem correta:</b> 1 chegaram ao acampamento (A) → 2 montaram as barracas (B) → 3 o céu fechou (C) → 4 trilha na floresta (A) → 5 tempestade danificou barracas (B) → 6 voltaram ao acampamento (C) → 7 guardas levaram todos ao abrigo (A) → 8 o rio transbordou (B) → 9 professores ligaram para as famílias (C) → 10 voltaram para casa (A).",
   "tela": {
    "instr": "An unexpected school trip. Don't show your page. Ask questions, find out the correct order of the events and then tell the story together.",
    "starters": "What happened before…? · What happened after…? · Where were the students when…? · Had they already… when…?"
   },
   "itens": {
    "A": [
     ["A10", "What had the students done before the weather changed?", "They had arrived and put up their tents."],
     ["A11", "Where had the group gone when the storm hit?", "They had gone hiking in the forest."],
     ["A12", "How do you think the students felt when they saw their tents? Why?", "Strong adjective + reason (shocked, devastated…)."]
    ],
    "B": [
     ["B10", "What had the storm done before the students got back to the campsite?", "It had damaged some tents."],
     ["B11", "Where were the students when the river flooded? Why?", "In a shelter: the rangers had moved them there."],
     ["B12", "How do you think the families felt when the teachers called? Why?", "Strong adjective + reason (worried, terrified…)."]
    ],
    "C": [
     ["C10", "What had happened to the sky before the group went hiking?", "It had gone dark / clouds had covered the sky."],
     ["C11", "Why do you think the rangers took everyone to a shelter?", "Coherent reason: the storm was dangerous / the river was rising / to keep them safe."],
     ["C12", "How do you think the teachers felt during the trip? Why?", "Strong adjective + reason (stressed, responsible, relieved…)."]
    ]
   }
  },
  {
   "t": "Let's discuss", "cor": "disc", "min": 10, "modo": "Spontaneous",
   "guia": "Student C escolhe um dos cartões. As três conversam entre si; <b>a professora não pergunta, só escuta</b>. Só intervém se a conversa parar ou se uma aluna ficar de fora (\"What do you think, ___?\" · \"Do you agree with her?\" · \"Can you give an example?\").",
   "tela": {
    "instr": "Choose one card. Do you agree or disagree? Talk together and give examples.",
    "cards": [
     "Teenagers are too busy to help their communities.",
     "Difficult experiences make friendships stronger.",
     "Young people learn more from problems than from success."
    ]
   },
   "itens": {
    "A": [["A13", "Gives an opinion and justifies it with an example", ""]],
    "B": [["B13", "Gives an opinion and justifies it with an example", ""]],
    "C": [["C13", "Gives an opinion and justifies it with an example", ""]]
   }
  }
 ]
});
