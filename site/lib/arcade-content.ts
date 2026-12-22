// Server-only arcade content. Original game artwork and mechanics; questions use Portulgiza's recorded curriculum.
export type ArcadeLevel = "start" | "smooth" | "sturdy";
type ArcadeQuestion = { prompt: string; pt: string; answer: string; wrong: string[]; topic: string; kind: string; tip: string; audio: string };
export const ARCADE_QUESTIONS: Record<ArcadeLevel, ArcadeQuestion[]> = {
  "start": [
    {
      "prompt": "Olá",
      "pt": "Olá",
      "answer": "Hello",
      "wrong": [
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-dd859ed3db1eeee5.mp3"
    },
    {
      "prompt": "Bom dia",
      "pt": "Bom dia",
      "answer": "Good morning",
      "wrong": [
        "Hello",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-691abb8e9e66fb15.mp3"
    },
    {
      "prompt": "Boa tarde",
      "pt": "Boa tarde",
      "answer": "Good afternoon",
      "wrong": [
        "Hello",
        "Good morning",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-913b2770f7de1233.mp3"
    },
    {
      "prompt": "Boa noite",
      "pt": "Boa noite",
      "answer": "Good evening / good night",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-47a6a13e54781828.mp3"
    },
    {
      "prompt": "Como está?",
      "pt": "Como está?",
      "answer": "How are you?",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-69ef767b69be2251.mp3"
    },
    {
      "prompt": "Obrigado",
      "pt": "Obrigado",
      "answer": "Thank you (male speaker)",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-b16a942831489e9b.mp3"
    },
    {
      "prompt": "Obrigada",
      "pt": "Obrigada",
      "answer": "Thank you (female speaker)",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-8a71d14a067c7973.mp3"
    },
    {
      "prompt": "Por favor",
      "pt": "Por favor",
      "answer": "Please",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "You're welcome",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-1e5126970ff5aba1.mp3"
    },
    {
      "prompt": "De nada",
      "pt": "De nada",
      "answer": "You're welcome",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "Goodbye"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-50f6428a20b8b6e7.mp3"
    },
    {
      "prompt": "Adeus",
      "pt": "Adeus",
      "answer": "Goodbye",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome"
      ],
      "topic": "Greetings",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-4447079a81c881a3.mp3"
    },
    {
      "prompt": "um",
      "pt": "um",
      "answer": "one",
      "wrong": [
        "two",
        "three",
        "four",
        "five",
        "six",
        "seven",
        "eight",
        "nine",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-a8113c692a311a60.mp3"
    },
    {
      "prompt": "dois",
      "pt": "dois",
      "answer": "two",
      "wrong": [
        "one",
        "three",
        "four",
        "five",
        "six",
        "seven",
        "eight",
        "nine",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-cb7d7af2b29f7208.mp3"
    },
    {
      "prompt": "três",
      "pt": "três",
      "answer": "three",
      "wrong": [
        "one",
        "two",
        "four",
        "five",
        "six",
        "seven",
        "eight",
        "nine",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-ab8b4fa54890e222.mp3"
    },
    {
      "prompt": "quatro",
      "pt": "quatro",
      "answer": "four",
      "wrong": [
        "one",
        "two",
        "three",
        "five",
        "six",
        "seven",
        "eight",
        "nine",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-98c33a3a969b2913.mp3"
    },
    {
      "prompt": "cinco",
      "pt": "cinco",
      "answer": "five",
      "wrong": [
        "one",
        "two",
        "three",
        "four",
        "six",
        "seven",
        "eight",
        "nine",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-1d3f8342ea659a60.mp3"
    },
    {
      "prompt": "seis",
      "pt": "seis",
      "answer": "six",
      "wrong": [
        "one",
        "two",
        "three",
        "four",
        "five",
        "seven",
        "eight",
        "nine",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-c2ced8353e18b3ae.mp3"
    },
    {
      "prompt": "sete",
      "pt": "sete",
      "answer": "seven",
      "wrong": [
        "one",
        "two",
        "three",
        "four",
        "five",
        "six",
        "eight",
        "nine",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-57f12d8062b1bc0a.mp3"
    },
    {
      "prompt": "oito",
      "pt": "oito",
      "answer": "eight",
      "wrong": [
        "one",
        "two",
        "three",
        "four",
        "five",
        "six",
        "seven",
        "nine",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-5e19c778bb8c694c.mp3"
    },
    {
      "prompt": "nove",
      "pt": "nove",
      "answer": "nine",
      "wrong": [
        "one",
        "two",
        "three",
        "four",
        "five",
        "six",
        "seven",
        "eight",
        "ten"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-7fedeb52a3b047d2.mp3"
    },
    {
      "prompt": "dez",
      "pt": "dez",
      "answer": "ten",
      "wrong": [
        "one",
        "two",
        "three",
        "four",
        "five",
        "six",
        "seven",
        "eight",
        "nine"
      ],
      "topic": "Numbers",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-34065e69f8778514.mp3"
    },
    {
      "prompt": "água",
      "pt": "água",
      "answer": "water",
      "wrong": [
        "bread",
        "cheese",
        "soup",
        "milk",
        "coffee",
        "tea",
        "sugar",
        "rice",
        "fish"
      ],
      "topic": "Food",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-7d77f4d67d00610b.mp3"
    },
    {
      "prompt": "pão",
      "pt": "pão",
      "answer": "bread",
      "wrong": [
        "water",
        "cheese",
        "soup",
        "milk",
        "coffee",
        "tea",
        "sugar",
        "rice",
        "fish"
      ],
      "topic": "Food",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-207aaa5b9e871987.mp3"
    },
    {
      "prompt": "queijo",
      "pt": "queijo",
      "answer": "cheese",
      "wrong": [
        "water",
        "bread",
        "soup",
        "milk",
        "coffee",
        "tea",
        "sugar",
        "rice",
        "fish"
      ],
      "topic": "Food",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-032be38fc3570a20.mp3"
    },
    {
      "prompt": "sopa",
      "pt": "sopa",
      "answer": "soup",
      "wrong": [
        "water",
        "bread",
        "cheese",
        "milk",
        "coffee",
        "tea",
        "sugar",
        "rice",
        "fish"
      ],
      "topic": "Food",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-7b3c1c67c9e2f876.mp3"
    },
    {
      "prompt": "leite",
      "pt": "leite",
      "answer": "milk",
      "wrong": [
        "water",
        "bread",
        "cheese",
        "soup",
        "coffee",
        "tea",
        "sugar",
        "rice",
        "fish"
      ],
      "topic": "Food",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-526e1531ae02c098.mp3"
    },
    {
      "prompt": "café",
      "pt": "café",
      "answer": "coffee",
      "wrong": [
        "water",
        "bread",
        "cheese",
        "soup",
        "milk",
        "tea",
        "sugar",
        "rice",
        "fish"
      ],
      "topic": "Food",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-9230eccc850d14a0.mp3"
    },
    {
      "prompt": "açúcar",
      "pt": "açúcar",
      "answer": "sugar",
      "wrong": [
        "water",
        "bread",
        "cheese",
        "soup",
        "milk",
        "coffee",
        "tea",
        "rice",
        "fish"
      ],
      "topic": "Food",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-9cb39bf82926fded.mp3"
    },
    {
      "prompt": "Onde fica a estação?",
      "pt": "Onde fica a estação?",
      "answer": "Where is the station?",
      "wrong": [
        "ticket",
        "To the left",
        "To the right",
        "I have a reservation",
        "Where is the stop?",
        "The metro",
        "Straight ahead",
        "How much does the ticket cost?",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-2a756b172265f1df.mp3"
    },
    {
      "prompt": "Bilhete",
      "pt": "Bilhete",
      "answer": "ticket",
      "wrong": [
        "Where is the station?",
        "To the left",
        "To the right",
        "I have a reservation",
        "Where is the stop?",
        "The metro",
        "Straight ahead",
        "How much does the ticket cost?",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-a85765bdb53193ce.mp3"
    },
    {
      "prompt": "À esquerda",
      "pt": "À esquerda",
      "answer": "To the left",
      "wrong": [
        "Where is the station?",
        "ticket",
        "To the right",
        "I have a reservation",
        "Where is the stop?",
        "The metro",
        "Straight ahead",
        "How much does the ticket cost?",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-73ebabc82573db46.mp3"
    },
    {
      "prompt": "À direita",
      "pt": "À direita",
      "answer": "To the right",
      "wrong": [
        "Where is the station?",
        "ticket",
        "To the left",
        "I have a reservation",
        "Where is the stop?",
        "The metro",
        "Straight ahead",
        "How much does the ticket cost?",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-f4e15768db2353a9.mp3"
    },
    {
      "prompt": "Tenho uma reserva",
      "pt": "Tenho uma reserva",
      "answer": "I have a reservation",
      "wrong": [
        "Where is the station?",
        "ticket",
        "To the left",
        "To the right",
        "Where is the stop?",
        "The metro",
        "Straight ahead",
        "How much does the ticket cost?",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-b6ba9413aae14a25.mp3"
    },
    {
      "prompt": "Onde fica a paragem?",
      "pt": "Onde fica a paragem?",
      "answer": "Where is the stop?",
      "wrong": [
        "Where is the station?",
        "ticket",
        "To the left",
        "To the right",
        "I have a reservation",
        "The metro",
        "Straight ahead",
        "How much does the ticket cost?",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-ad46aa24e51abd0d.mp3"
    },
    {
      "prompt": "O metro",
      "pt": "O metro",
      "answer": "The metro",
      "wrong": [
        "Where is the station?",
        "ticket",
        "To the left",
        "To the right",
        "I have a reservation",
        "Where is the stop?",
        "Straight ahead",
        "How much does the ticket cost?",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-71c96ffb629dc9a5.mp3"
    },
    {
      "prompt": "Em frente",
      "pt": "Em frente",
      "answer": "Straight ahead",
      "wrong": [
        "Where is the station?",
        "ticket",
        "To the left",
        "To the right",
        "I have a reservation",
        "Where is the stop?",
        "The metro",
        "How much does the ticket cost?",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-ed624ab9b5bb9c42.mp3"
    },
    {
      "prompt": "Quanto custa o bilhete?",
      "pt": "Quanto custa o bilhete?",
      "answer": "How much does the ticket cost?",
      "wrong": [
        "Where is the station?",
        "ticket",
        "To the left",
        "To the right",
        "I have a reservation",
        "Where is the stop?",
        "The metro",
        "Straight ahead",
        "I need a taxi"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-66feed5f3fdb10d5.mp3"
    },
    {
      "prompt": "Preciso de um táxi",
      "pt": "Preciso de um táxi",
      "answer": "I need a taxi",
      "wrong": [
        "Where is the station?",
        "ticket",
        "To the left",
        "To the right",
        "I have a reservation",
        "Where is the stop?",
        "The metro",
        "Straight ahead",
        "How much does the ticket cost?"
      ],
      "topic": "Travel",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-474c9fab1c2126a7.mp3"
    },
    {
      "prompt": "Chamo-me Ana",
      "pt": "Chamo-me Ana",
      "answer": "My name is Ana",
      "wrong": [
        "What is your name?",
        "I am from England",
        "Nice to meet you",
        "And you?"
      ],
      "topic": "Introductions",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-e462383f10625edd.mp3"
    },
    {
      "prompt": "Como se chama?",
      "pt": "Como se chama?",
      "answer": "What is your name?",
      "wrong": [
        "My name is Ana",
        "I am from England",
        "Nice to meet you",
        "And you?"
      ],
      "topic": "Introductions",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-63c28362a8a27e3f.mp3"
    },
    {
      "prompt": "Sou de Inglaterra",
      "pt": "Sou de Inglaterra",
      "answer": "I am from England",
      "wrong": [
        "My name is Ana",
        "What is your name?",
        "Nice to meet you",
        "And you?"
      ],
      "topic": "Introductions",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-92acae9fe05408ba.mp3"
    },
    {
      "prompt": "Muito prazer",
      "pt": "Muito prazer",
      "answer": "Nice to meet you",
      "wrong": [
        "My name is Ana",
        "What is your name?",
        "I am from England",
        "And you?"
      ],
      "topic": "Introductions",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-cff0a3641d0c4996.mp3"
    },
    {
      "prompt": "E você?",
      "pt": "E você?",
      "answer": "And you?",
      "wrong": [
        "My name is Ana",
        "What is your name?",
        "I am from England",
        "Nice to meet you"
      ],
      "topic": "Introductions",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-b256aa7f13850987.mp3"
    },
    {
      "prompt": "Por favor",
      "pt": "Por favor",
      "answer": "Please",
      "wrong": [
        "Thank you very much",
        "Excuse me",
        "I am sorry",
        "No problem"
      ],
      "topic": "Polite Phrases",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-1e5126970ff5aba1.mp3"
    },
    {
      "prompt": "Muito obrigado",
      "pt": "Muito obrigado",
      "answer": "Thank you very much",
      "wrong": [
        "Please",
        "Excuse me",
        "I am sorry",
        "No problem"
      ],
      "topic": "Polite Phrases",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-8b914431889aba35.mp3"
    },
    {
      "prompt": "Com licença",
      "pt": "Com licença",
      "answer": "Excuse me",
      "wrong": [
        "Please",
        "Thank you very much",
        "I am sorry",
        "No problem"
      ],
      "topic": "Polite Phrases",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-639edbd2cec99e53.mp3"
    },
    {
      "prompt": "Peço desculpa",
      "pt": "Peço desculpa",
      "answer": "I am sorry",
      "wrong": [
        "Please",
        "Thank you very much",
        "Excuse me",
        "No problem"
      ],
      "topic": "Polite Phrases",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-e8b9dd2879563185.mp3"
    },
    {
      "prompt": "Não faz mal",
      "pt": "Não faz mal",
      "answer": "No problem",
      "wrong": [
        "Please",
        "Thank you very much",
        "Excuse me",
        "I am sorry"
      ],
      "topic": "Polite Phrases",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-49128e26f237d460.mp3"
    },
    {
      "prompt": "Que horas são?",
      "pt": "Que horas são?",
      "answer": "What time is it?",
      "wrong": [
        "It is one o'clock",
        "It is two o'clock",
        "Today is Monday",
        "Tomorrow morning"
      ],
      "topic": "Time and Dates",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-745cca5b9be85314.mp3"
    },
    {
      "prompt": "É uma hora",
      "pt": "É uma hora",
      "answer": "It is one o'clock",
      "wrong": [
        "What time is it?",
        "It is two o'clock",
        "Today is Monday",
        "Tomorrow morning"
      ],
      "topic": "Time and Dates",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-681edbbcd1cb1c5f.mp3"
    },
    {
      "prompt": "São duas horas",
      "pt": "São duas horas",
      "answer": "It is two o'clock",
      "wrong": [
        "What time is it?",
        "It is one o'clock",
        "Today is Monday",
        "Tomorrow morning"
      ],
      "topic": "Time and Dates",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-7bdde40dbd657dc2.mp3"
    },
    {
      "prompt": "Hoje é segunda-feira",
      "pt": "Hoje é segunda-feira",
      "answer": "Today is Monday",
      "wrong": [
        "What time is it?",
        "It is one o'clock",
        "It is two o'clock",
        "Tomorrow morning"
      ],
      "topic": "Time and Dates",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-899435d27d83be60.mp3"
    },
    {
      "prompt": "Amanhã de manhã",
      "pt": "Amanhã de manhã",
      "answer": "Tomorrow morning",
      "wrong": [
        "What time is it?",
        "It is one o'clock",
        "It is two o'clock",
        "Today is Monday"
      ],
      "topic": "Time and Dates",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-3674f2f60b36815c.mp3"
    },
    {
      "prompt": "Esta é a minha mãe",
      "pt": "Esta é a minha mãe",
      "answer": "This is my mother",
      "wrong": [
        "This is my father",
        "I have a sister",
        "I have a brother",
        "My family"
      ],
      "topic": "Family",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-92d1f1e61be83dda.mp3"
    },
    {
      "prompt": "Este é o meu pai",
      "pt": "Este é o meu pai",
      "answer": "This is my father",
      "wrong": [
        "This is my mother",
        "I have a sister",
        "I have a brother",
        "My family"
      ],
      "topic": "Family",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-b6580a286005b337.mp3"
    },
    {
      "prompt": "Tenho uma irmã",
      "pt": "Tenho uma irmã",
      "answer": "I have a sister",
      "wrong": [
        "This is my mother",
        "This is my father",
        "I have a brother",
        "My family"
      ],
      "topic": "Family",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-6f58dd538333b9c3.mp3"
    },
    {
      "prompt": "Tenho um irmão",
      "pt": "Tenho um irmão",
      "answer": "I have a brother",
      "wrong": [
        "This is my mother",
        "This is my father",
        "I have a sister",
        "My family"
      ],
      "topic": "Family",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-5bf12f6d0696f60b.mp3"
    },
    {
      "prompt": "A minha família",
      "pt": "A minha família",
      "answer": "My family",
      "wrong": [
        "This is my mother",
        "This is my father",
        "I have a sister",
        "I have a brother"
      ],
      "topic": "Family",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-3cd440650d889097.mp3"
    },
    {
      "prompt": "Queria um café, por favor.",
      "pt": "Queria um café, por favor.",
      "answer": "I would like a coffee, please.",
      "wrong": [
        "I would like a glass of water.",
        "I would like the bill, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-7661b718b54fb68f.mp3"
    },
    {
      "prompt": "A conta, por favor.",
      "pt": "A conta, por favor.",
      "answer": "The bill, please.",
      "wrong": [
        "The menu, please.",
        "A table, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-13dd38fe23c7dced.mp3"
    },
    {
      "prompt": "Um pastel de nata.",
      "pt": "Um pastel de nata.",
      "answer": "A custard tart.",
      "wrong": [
        "A loaf of bread.",
        "A bowl of soup."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-1c5af3f7cab49f2c.mp3"
    },
    {
      "pt": "Olá, bom dia.",
      "answer": "Hello, good morning.",
      "prompt": "Olá, bom dia.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)"
      ],
      "audio": "/audio/pt-pt/feminine-d06fb594b33b4505.mp3"
    },
    {
      "pt": "Boa tarde / Boa noite.",
      "answer": "Good afternoon / Good evening or good night.",
      "prompt": "Boa tarde / Boa noite.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please"
      ],
      "audio": "/audio/pt-pt/feminine-2ba382aec8b99a9c.mp3"
    },
    {
      "pt": "Tudo bem, obrigado/a.",
      "answer": "Everything is good, thank you.",
      "prompt": "Tudo bem, obrigado/a.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome"
      ],
      "audio": "/audio/pt-pt/feminine-78d9c8f3b470f3b5.mp3"
    },
    {
      "pt": "Por favor / Se faz favor.",
      "answer": "Please.",
      "prompt": "Por favor / Se faz favor.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "audio": "/audio/pt-pt/feminine-e41986f1d3c0e927.mp3"
    },
    {
      "pt": "Chamo-me [nome].",
      "answer": "My name is [name].",
      "prompt": "Chamo-me [nome].",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye",
        "one"
      ],
      "audio": "/audio/pt-pt/feminine-1ee3b60205f68b62.mp3"
    },
    {
      "pt": "Prazer em conhecê-lo/a.",
      "answer": "Nice to meet you.",
      "prompt": "Prazer em conhecê-lo/a.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)"
      ],
      "audio": "/audio/pt-pt/feminine-9c90f2ccfb36a94b.mp3"
    },
    {
      "pt": "Desculpe.",
      "answer": "Excuse me / Sorry.",
      "prompt": "Desculpe.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please"
      ],
      "audio": "/audio/pt-pt/feminine-b17c59d42b3219c1.mp3"
    },
    {
      "pt": "Fala inglês?",
      "answer": "Do you speak English?",
      "prompt": "Fala inglês?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome"
      ],
      "audio": "/audio/pt-pt/feminine-a10e21ff4b4361d0.mp3"
    },
    {
      "pt": "Não percebo.",
      "answer": "I do not understand.",
      "prompt": "Não percebo.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "audio": "/audio/pt-pt/feminine-d8d1bb246f4bf567.mp3"
    },
    {
      "pt": "Pode repetir, por favor?",
      "answer": "Can you repeat that, please?",
      "prompt": "Pode repetir, por favor?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye",
        "one"
      ],
      "audio": "/audio/pt-pt/feminine-5b071781588c880d.mp3"
    },
    {
      "pt": "Como se diz isto em português?",
      "answer": "How do you say this in Portuguese?",
      "prompt": "Como se diz isto em português?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)"
      ],
      "audio": "/audio/pt-pt/feminine-91e40ce50f5c8454.mp3"
    },
    {
      "pt": "Onde fica o metro / a casa de banho?",
      "answer": "Where is the metro / bathroom?",
      "prompt": "Onde fica o metro / a casa de banho?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please"
      ],
      "audio": "/audio/pt-pt/feminine-cf0cb1518b195fbf.mp3"
    },
    {
      "pt": "Quanto custa isto?",
      "answer": "How much does this cost?",
      "prompt": "Quanto custa isto?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome"
      ],
      "audio": "/audio/pt-pt/feminine-c26c75a3f19289af.mp3"
    },
    {
      "pt": "Onde posso comprar bilhetes?",
      "answer": "Where can I buy tickets?",
      "prompt": "Onde posso comprar bilhetes?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye"
      ],
      "audio": "/audio/pt-pt/feminine-4bd1a4622972ee7a.mp3"
    },
    {
      "pt": "Está aberto / fechado?",
      "answer": "Is it open / closed?",
      "prompt": "Está aberto / fechado?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)",
        "Please",
        "You're welcome",
        "Goodbye",
        "one"
      ],
      "audio": "/audio/pt-pt/feminine-06199ddb1dcfae15.mp3"
    },
    {
      "pt": "Adeus, até amanhã.",
      "answer": "Goodbye, see you tomorrow.",
      "prompt": "Adeus, até amanhã.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Hello",
        "Good morning",
        "Good afternoon",
        "Good evening / good night",
        "How are you?",
        "Thank you (male speaker)",
        "Thank you (female speaker)"
      ],
      "audio": "/audio/pt-pt/feminine-9e30a856d4fbc2d7.mp3"
    }
  ],
  "smooth": [
    {
      "pt": "Já moro em Portugal há seis meses.",
      "answer": "I have been living in Portugal for six months.",
      "prompt": "Já moro em Portugal há seis meses.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I am trying to learn Portuguese, but it is still difficult.",
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?"
      ],
      "audio": "/audio/pt-pt/feminine-81c4f857d3369715.mp3"
    },
    {
      "pt": "Estou a tentar aprender português, mas ainda é difícil.",
      "answer": "I am trying to learn Portuguese, but it is still difficult.",
      "prompt": "Estou a tentar aprender português, mas ainda é difícil.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?"
      ],
      "audio": "/audio/pt-pt/feminine-d2281a18d556e139.mp3"
    },
    {
      "pt": "O que é que me recomenda fazer por aqui?",
      "answer": "What do you recommend I do around here?",
      "prompt": "O que é que me recomenda fazer por aqui?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?",
        "They told me this restaurant was very good."
      ],
      "audio": "/audio/pt-pt/feminine-d2b833cff818aa2e.mp3"
    },
    {
      "pt": "Combinado, encontramo-nos às oito horas.",
      "answer": "It is a deal; we will meet at eight o'clock.",
      "prompt": "Combinado, encontramo-nos às oito horas.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?",
        "They told me this restaurant was very good.",
        "Sorry for the delay; there was a lot of traffic on the way."
      ],
      "audio": "/audio/pt-pt/feminine-696d20edbad15cd9.mp3"
    },
    {
      "pt": "Fiquei muito contente por o/a ver hoje.",
      "answer": "I was very happy to see you today.",
      "prompt": "Fiquei muito contente por o/a ver hoje.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?",
        "They told me this restaurant was very good.",
        "Sorry for the delay; there was a lot of traffic on the way.",
        "My phone ran out of battery; can you help me?"
      ],
      "audio": "/audio/pt-pt/feminine-ebdabf7bc26b68be.mp3"
    },
    {
      "pt": "Sabe se há alguma farmácia ou supermercado por perto?",
      "answer": "Do you know if there is a pharmacy or supermarket nearby?",
      "prompt": "Sabe se há alguma farmácia ou supermercado por perto?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I have been living in Portugal for six months.",
        "I am trying to learn Portuguese, but it is still difficult.",
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?"
      ],
      "audio": "/audio/pt-pt/feminine-db879832a805a2bf.mp3"
    },
    {
      "pt": "Queria marcar uma consulta / uma mesa para amanhã.",
      "answer": "I would like to book an appointment / a table for tomorrow.",
      "prompt": "Queria marcar uma consulta / uma mesa para amanhã.",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "I am trying to learn Portuguese, but it is still difficult.",
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?"
      ],
      "audio": "/audio/pt-pt/feminine-4683378070bce355.mp3"
    },
    {
      "pt": "Aceitam pagamento com cartão ou tem de ser em dinheiro?",
      "answer": "Do you accept card payments or does it have to be cash?",
      "prompt": "Aceitam pagamento com cartão ou tem de ser em dinheiro?",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Can you tell me where the nearest bus stop is?",
        "They told me this restaurant was very good."
      ],
      "audio": "/audio/pt-pt/feminine-e61cbc3d7ac4479b.mp3"
    },
    {
      "pt": "Pode dizer-me onde fica a paragem de autocarro mais próxima?",
      "answer": "Can you tell me where the nearest bus stop is?",
      "prompt": "Pode dizer-me onde fica a paragem de autocarro mais próxima?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "They told me this restaurant was very good.",
        "Sorry for the delay; there was a lot of traffic on the way."
      ],
      "audio": "/audio/pt-pt/feminine-60fe5488b5ae0d2a.mp3"
    },
    {
      "pt": "Disseram-me que este restaurante era muito bom.",
      "answer": "They told me this restaurant was very good.",
      "prompt": "Disseram-me que este restaurante era muito bom.",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?",
        "Sorry for the delay; there was a lot of traffic on the way.",
        "My phone ran out of battery; can you help me?"
      ],
      "audio": "/audio/pt-pt/feminine-2ff5e049b2e6a80f.mp3"
    },
    {
      "pt": "Desculpe o atraso, houve muito trânsito no caminho.",
      "answer": "Sorry for the delay; there was a lot of traffic on the way.",
      "prompt": "Desculpe o atraso, houve muito trânsito no caminho.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I have been living in Portugal for six months.",
        "I am trying to learn Portuguese, but it is still difficult.",
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow."
      ],
      "audio": "/audio/pt-pt/feminine-a80c03ff778a5efc.mp3"
    },
    {
      "pt": "O meu telemóvel ficou sem bateria, pode ajudar-me?",
      "answer": "My phone ran out of battery; can you help me?",
      "prompt": "O meu telemóvel ficou sem bateria, pode ajudar-me?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I am trying to learn Portuguese, but it is still difficult.",
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?"
      ],
      "audio": "/audio/pt-pt/feminine-114e9b3a290001b2.mp3"
    },
    {
      "pt": "Acho que me perdi, pode mostrar-me o caminho no mapa?",
      "answer": "I think I am lost; can you show me the way on the map?",
      "prompt": "Acho que me perdi, pode mostrar-me o caminho no mapa?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?"
      ],
      "audio": "/audio/pt-pt/feminine-f62be210da7510a9.mp3"
    },
    {
      "pt": "Há algum problema com o meu pedido, falta aqui um prato.",
      "answer": "There is a problem with my order; a dish is missing.",
      "prompt": "Há algum problema com o meu pedido, falta aqui um prato.",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?",
        "They told me this restaurant was very good."
      ],
      "audio": "/audio/pt-pt/feminine-a33e11e0ef0847eb.mp3"
    },
    {
      "pt": "Acho que vai chover mais tarde, é melhor levar o guarda-chuva.",
      "answer": "I think it will rain later; it is better to take an umbrella.",
      "prompt": "Acho que vai chover mais tarde, é melhor levar o guarda-chuva.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?",
        "They told me this restaurant was very good.",
        "Sorry for the delay; there was a lot of traffic on the way."
      ],
      "audio": "/audio/pt-pt/feminine-570c93018d9f425e.mp3"
    },
    {
      "pt": "No próximo fim de semana gostava de ir passear a Sintra.",
      "answer": "Next weekend I would like to take a trip to Sintra.",
      "prompt": "No próximo fim de semana gostava de ir passear a Sintra.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I have been living in Portugal for six months.",
        "I am trying to learn Portuguese, but it is still difficult.",
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow."
      ],
      "audio": "/audio/pt-pt/feminine-d3901efcb05f63ad.mp3"
    },
    {
      "pt": "Diverti-me imenso e a comida estava deliciosa.",
      "answer": "I had a great time and the food was delicious.",
      "prompt": "Diverti-me imenso e a comida estava deliciosa.",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "I am trying to learn Portuguese, but it is still difficult.",
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?"
      ],
      "audio": "/audio/pt-pt/feminine-8e5bd31742858bbf.mp3"
    },
    {
      "pt": "Se eu tiver tempo amanhã, passo por tua casa.",
      "answer": "If I have time tomorrow, I will stop by your house.",
      "prompt": "Se eu tiver tempo amanhã, passo por tua casa.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "What do you recommend I do around here?",
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?"
      ],
      "audio": "/audio/pt-pt/feminine-61acfcd5abbe63aa.mp3"
    },
    {
      "pt": "Não sei se concordo com isso, mas compreendo o teu ponto.",
      "answer": "I do not know if I agree, but I understand your point.",
      "prompt": "Não sei se concordo com isso, mas compreendo o teu ponto.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "It is a deal; we will meet at eight o'clock.",
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?",
        "They told me this restaurant was very good."
      ],
      "audio": "/audio/pt-pt/feminine-2ca28b16d28c8f4c.mp3"
    },
    {
      "pt": "Tenho de ir embora agora, senão vou perder o comboio.",
      "answer": "I have to leave now, otherwise I will miss the train.",
      "prompt": "Tenho de ir embora agora, senão vou perder o comboio.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I was very happy to see you today.",
        "Do you know if there is a pharmacy or supermarket nearby?",
        "I would like to book an appointment / a table for tomorrow.",
        "Do you accept card payments or does it have to be cash?",
        "Can you tell me where the nearest bus stop is?",
        "They told me this restaurant was very good.",
        "Sorry for the delay; there was a lot of traffic on the way."
      ],
      "audio": "/audio/pt-pt/feminine-e3c245157f43aeaf.mp3"
    }
  ],
  "sturdy": [
    {
      "pt": "Gostaria que revíssemos os termos do contrato antes de avançarmos.",
      "answer": "I would like us to review the contract terms before moving forward.",
      "prompt": "Gostaria que revíssemos os termos do contrato antes de avançarmos.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "If an unexpected issue arises, I will contact you immediately.",
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult."
      ],
      "audio": "/audio/pt-pt/feminine-55bf536ae7dde016.mp3"
    },
    {
      "pt": "Caso surja algum imprevisto, entrarei em contacto imediatamente.",
      "answer": "If an unexpected issue arises, I will contact you immediately.",
      "prompt": "Caso surja algum imprevisto, entrarei em contacto imediatamente.",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible."
      ],
      "audio": "/audio/pt-pt/feminine-a5bc3d7e0e07854d.mp3"
    },
    {
      "pt": "Ficou acordado que a entrega seria feita até ao final da semana.",
      "answer": "It was agreed that delivery would be made by the end of the week.",
      "prompt": "Ficou acordado que a entrega seria feita até ao final da semana.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "Unless objections arise, we will consider the project complete."
      ],
      "audio": "/audio/pt-pt/feminine-9cd715905bf7fe31.mp3"
    },
    {
      "pt": "Precisamos de otimizar este processo para evitar desperdício de tempo.",
      "answer": "We need to optimise this process to avoid wasting time.",
      "prompt": "Precisamos de otimizar este processo para evitar desperdício de tempo.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "Unless objections arise, we will consider the project complete.",
        "We have to face the facts; things did not go as planned."
      ],
      "audio": "/audio/pt-pt/feminine-a30528d17a78deca.mp3"
    },
    {
      "pt": "Agradeço desde já a sua disponibilidade para reunir comigo.",
      "answer": "Thank you in advance for your availability to meet with me.",
      "prompt": "Agradeço desde já a sua disponibilidade para reunir comigo.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "Unless objections arise, we will consider the project complete.",
        "We have to face the facts; things did not go as planned.",
        "It is better to be safe than sorry, so it is best to be careful."
      ],
      "audio": "/audio/pt-pt/feminine-6b9ae3166274b7f6.mp3"
    },
    {
      "pt": "Se eu soubesse que ia demorar tanto, teria saído mais cedo.",
      "answer": "If I had known it would take so long, I would have left earlier.",
      "prompt": "Se eu soubesse que ia demorar tanto, teria saído mais cedo.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I would like us to review the contract terms before moving forward.",
        "If an unexpected issue arises, I will contact you immediately.",
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult."
      ],
      "audio": "/audio/pt-pt/feminine-a93a36e520d58eb1.mp3"
    },
    {
      "pt": "Desde que faças a tua parte, não haverá qualquer problema.",
      "answer": "As long as you do your part, there will not be any problem.",
      "prompt": "Desde que faças a tua parte, não haverá qualquer problema.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "If an unexpected issue arises, I will contact you immediately.",
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible."
      ],
      "audio": "/audio/pt-pt/feminine-fe0636bc558fc555.mp3"
    },
    {
      "pt": "Por mais que tente, ainda me custa habituar ao sotaque daqui.",
      "answer": "No matter how hard I try, I still find the local accent difficult.",
      "prompt": "Por mais que tente, ainda me custa habituar ao sotaque daqui.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "Unless objections arise, we will consider the project complete."
      ],
      "audio": "/audio/pt-pt/feminine-a37d943d3d050d9b.mp3"
    },
    {
      "pt": "Oxalá a situação se resolva o mais rapidamente possível.",
      "answer": "Hopefully the situation will be resolved as quickly as possible.",
      "prompt": "Oxalá a situação se resolva o mais rapidamente possível.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Unless objections arise, we will consider the project complete.",
        "We have to face the facts; things did not go as planned."
      ],
      "audio": "/audio/pt-pt/feminine-d48d8d7c7b8a82ea.mp3"
    },
    {
      "pt": "A menos que surjam objeções, daremos o projeto por concluído.",
      "answer": "Unless objections arise, we will consider the project complete.",
      "prompt": "A menos que surjam objeções, daremos o projeto por concluído.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "We have to face the facts; things did not go as planned.",
        "It is better to be safe than sorry, so it is best to be careful."
      ],
      "audio": "/audio/pt-pt/feminine-650693b6900e6a30.mp3"
    },
    {
      "pt": "Temos de encarar os factos, as coisas não correram como planeado.",
      "answer": "We have to face the facts; things did not go as planned.",
      "prompt": "Temos de encarar os factos, as coisas não correram como planeado.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I would like us to review the contract terms before moving forward.",
        "If an unexpected issue arises, I will contact you immediately.",
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem."
      ],
      "audio": "/audio/pt-pt/feminine-f937a06f0157eb7e.mp3"
    },
    {
      "pt": "Vale mais prevenir do que remediar, por isso convém ter cuidado.",
      "answer": "It is better to be safe than sorry, so it is best to be careful.",
      "prompt": "Vale mais prevenir do que remediar, por isso convém ter cuidado.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "If an unexpected issue arises, I will contact you immediately.",
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult."
      ],
      "audio": "/audio/pt-pt/feminine-59e8bf0ace74cacf.mp3"
    },
    {
      "pt": "Isso não faz o menor sentido, estás a ver as coisas ao contrário.",
      "answer": "That makes no sense; you are looking at things backwards.",
      "prompt": "Isso não faz o menor sentido, estás a ver as coisas ao contrário.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible."
      ],
      "audio": "/audio/pt-pt/feminine-84dfa82c9ac64243.mp3"
    },
    {
      "pt": "No que toca a este assunto, prefiro manter-me neutro.",
      "answer": "On this matter, I prefer to remain neutral.",
      "prompt": "No que toca a este assunto, prefiro manter-me neutro.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "Unless objections arise, we will consider the project complete."
      ],
      "audio": "/audio/pt-pt/feminine-1668628ce811da05.mp3"
    },
    {
      "pt": "Não vale a pena chorar sobre o leite derramado, temos de avançar.",
      "answer": "There is no use crying over spilled milk; we must move forward.",
      "prompt": "Não vale a pena chorar sobre o leite derramado, temos de avançar.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "Unless objections arise, we will consider the project complete.",
        "We have to face the facts; things did not go as planned."
      ],
      "audio": "/audio/pt-pt/feminine-affde35946075ae6.mp3"
    },
    {
      "pt": "Estás a dar graxa ao chefe para ver se consegues uma promoção?",
      "answer": "Are you flattering the boss to try to get a promotion?",
      "prompt": "Estás a dar graxa ao chefe para ver se consegues uma promoção?",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "I would like us to review the contract terms before moving forward.",
        "If an unexpected issue arises, I will contact you immediately.",
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem."
      ],
      "audio": "/audio/pt-pt/feminine-cb7deef301c5305f.mp3"
    },
    {
      "pt": "Ficámos a ver navios, porque o fornecedor falhou o prazo.",
      "answer": "We were left empty-handed because the supplier missed the deadline.",
      "prompt": "Ficámos a ver navios, porque o fornecedor falhou o prazo.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "If an unexpected issue arises, I will contact you immediately.",
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult."
      ],
      "audio": "/audio/pt-pt/feminine-03a1207590bbb627.mp3"
    },
    {
      "pt": "Não fiques a engolir sapos, diz claramente o que pensas.",
      "answer": "Do not bite your tongue; say clearly what you think.",
      "prompt": "Não fiques a engolir sapos, diz claramente o que pensas.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "It was agreed that delivery would be made by the end of the week.",
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible."
      ],
      "audio": "/audio/pt-pt/feminine-648c800771a55f23.mp3"
    },
    {
      "pt": "Aquela conversa foi só para inglês ver, nada vai mudar realmente.",
      "answer": "That conversation was just for show; nothing will really change.",
      "prompt": "Aquela conversa foi só para inglês ver, nada vai mudar realmente.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "We need to optimise this process to avoid wasting time.",
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "Unless objections arise, we will consider the project complete."
      ],
      "audio": "/audio/pt-pt/feminine-cee63f40c580f2a3.mp3"
    },
    {
      "pt": "Calma, não ponhas a carroça à frente dos bois.",
      "answer": "Calm down; do not put the cart before the horse.",
      "prompt": "Calma, não ponhas a carroça à frente dos bois.",
      "kind": "meaning",
      "tip": "",
      "topic": "Everyday Portuguese",
      "wrong": [
        "Thank you in advance for your availability to meet with me.",
        "If I had known it would take so long, I would have left earlier.",
        "As long as you do your part, there will not be any problem.",
        "No matter how hard I try, I still find the local accent difficult.",
        "Hopefully the situation will be resolved as quickly as possible.",
        "Unless objections arise, we will consider the project complete.",
        "We have to face the facts; things did not go as planned."
      ],
      "audio": "/audio/pt-pt/feminine-fdd4f3bbf81acd9b.mp3"
    }
  ]
};
