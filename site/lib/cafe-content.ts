// Café Rush: original level-specific European Portuguese vocabulary. The complete bank is retained for spaced revision.
import type { ArcadeLevel } from "./arcade-content";
export type CafeQuestion = { prompt: string; pt: string; answer: string; wrong: string[]; topic: string; kind: string; tip: string; audio: string };
export const CAFE_QUESTIONS: Record<ArcadeLevel, CafeQuestion[]> = {
  "start": [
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
        "sugar",
        "tea",
        "rice"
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
        "cheese",
        "soup",
        "milk",
        "coffee",
        "sugar",
        "tea",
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
        "soup",
        "milk",
        "coffee",
        "sugar",
        "tea",
        "rice",
        "fish",
        "chicken"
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
        "milk",
        "coffee",
        "sugar",
        "tea",
        "rice",
        "fish",
        "chicken",
        "butter"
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
        "coffee",
        "sugar",
        "tea",
        "rice",
        "fish",
        "chicken",
        "butter",
        "toast"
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
        "sugar",
        "tea",
        "rice",
        "fish",
        "chicken",
        "butter",
        "toast",
        "sandwich"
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
        "tea",
        "rice",
        "fish",
        "chicken",
        "butter",
        "toast",
        "sandwich",
        "cake"
      ],
      "topic": "Food",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-9cb39bf82926fded.mp3"
    },
    {
      "prompt": "Queria um café, por favor.",
      "pt": "Queria um café, por favor.",
      "answer": "I would like a coffee, please.",
      "wrong": [
        "milky coffee served in a tall glass",
        "How much does this cost?",
        "I will pay by card",
        "I would like milk and bread, please.",
        "Would you like to have a coffee?",
        "Do you have any allergies?",
        "Could you repeat that, please?",
        "The bill, please."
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
        "A custard tart.",
        "Is it open?",
        "orange juice",
        "without sugar",
        "sparkling water",
        "still water",
        "In cash",
        "tea"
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
        "Is it open?",
        "The bill, please.",
        "orange juice",
        "without sugar",
        "sparkling water",
        "still water",
        "In cash",
        "tea"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-1c5af3f7cab49f2c.mp3"
    },
    {
      "prompt": "chá",
      "pt": "chá",
      "answer": "tea",
      "wrong": [
        "rice",
        "fish",
        "chicken",
        "butter",
        "toast",
        "sandwich",
        "cake",
        "egg"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "sumo de laranja",
      "pt": "sumo de laranja",
      "answer": "orange juice",
      "wrong": [
        "without sugar",
        "sparkling water",
        "still water",
        "In cash",
        "rice",
        "fish",
        "chicken",
        "butter"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-bad815ee9be35c5c.mp3"
    },
    {
      "prompt": "sem açúcar",
      "pt": "sem açúcar",
      "answer": "without sugar",
      "wrong": [
        "sparkling water",
        "still water",
        "In cash",
        "orange juice",
        "rice",
        "fish",
        "chicken",
        "butter"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-1e5ec56caa044af0.mp3"
    },
    {
      "prompt": "arroz",
      "pt": "arroz",
      "answer": "rice",
      "wrong": [
        "fish",
        "chicken",
        "butter",
        "toast",
        "sandwich",
        "cake",
        "egg",
        "fruit"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "peixe",
      "pt": "peixe",
      "answer": "fish",
      "wrong": [
        "chicken",
        "butter",
        "toast",
        "sandwich",
        "cake",
        "egg",
        "fruit",
        "salad"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "frango",
      "pt": "frango",
      "answer": "chicken",
      "wrong": [
        "butter",
        "toast",
        "sandwich",
        "cake",
        "egg",
        "fruit",
        "salad",
        "meat"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "manteiga",
      "pt": "manteiga",
      "answer": "butter",
      "wrong": [
        "toast",
        "sandwich",
        "cake",
        "egg",
        "fruit",
        "salad",
        "meat",
        "potatoes"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "torrada",
      "pt": "torrada",
      "answer": "toast",
      "wrong": [
        "sandwich",
        "cake",
        "egg",
        "fruit",
        "salad",
        "meat",
        "potatoes",
        "wine"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "sandes",
      "pt": "sandes",
      "answer": "sandwich",
      "wrong": [
        "cake",
        "egg",
        "fruit",
        "salad",
        "meat",
        "potatoes",
        "wine",
        "beer"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "bolo",
      "pt": "bolo",
      "answer": "cake",
      "wrong": [
        "egg",
        "fruit",
        "salad",
        "meat",
        "potatoes",
        "wine",
        "beer",
        "breakfast"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "ovo",
      "pt": "ovo",
      "answer": "egg",
      "wrong": [
        "fruit",
        "salad",
        "meat",
        "potatoes",
        "wine",
        "beer",
        "breakfast",
        "lunch"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "fruta",
      "pt": "fruta",
      "answer": "fruit",
      "wrong": [
        "salad",
        "meat",
        "potatoes",
        "wine",
        "beer",
        "breakfast",
        "lunch",
        "dinner"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "salada",
      "pt": "salada",
      "answer": "salad",
      "wrong": [
        "meat",
        "potatoes",
        "wine",
        "beer",
        "breakfast",
        "lunch",
        "dinner",
        "menu"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "carne",
      "pt": "carne",
      "answer": "meat",
      "wrong": [
        "potatoes",
        "wine",
        "beer",
        "breakfast",
        "lunch",
        "dinner",
        "menu",
        "table"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "batatas",
      "pt": "batatas",
      "answer": "potatoes",
      "wrong": [
        "wine",
        "beer",
        "breakfast",
        "lunch",
        "dinner",
        "menu",
        "table",
        "plate"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "vinho",
      "pt": "vinho",
      "answer": "wine",
      "wrong": [
        "beer",
        "breakfast",
        "lunch",
        "dinner",
        "menu",
        "table",
        "plate",
        "cup"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "cerveja",
      "pt": "cerveja",
      "answer": "beer",
      "wrong": [
        "breakfast",
        "lunch",
        "dinner",
        "menu",
        "table",
        "plate",
        "cup",
        "glass"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "água com gás",
      "pt": "água com gás",
      "answer": "sparkling water",
      "wrong": [
        "still water",
        "In cash",
        "orange juice",
        "without sugar",
        "breakfast",
        "lunch",
        "dinner",
        "menu"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "água sem gás",
      "pt": "água sem gás",
      "answer": "still water",
      "wrong": [
        "In cash",
        "orange juice",
        "without sugar",
        "sparkling water",
        "breakfast",
        "lunch",
        "dinner",
        "menu"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "galão",
      "pt": "galão",
      "answer": "milky coffee served in a tall glass",
      "wrong": [
        "I would like milk and bread, please.",
        "Would you like to have a coffee?",
        "I would like a coffee, please.",
        "How much does this cost?",
        "I will pay by card",
        "Do you have any allergies?",
        "Could you repeat that, please?",
        "Is it open?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "pequeno-almoço",
      "pt": "pequeno-almoço",
      "answer": "breakfast",
      "wrong": [
        "lunch",
        "dinner",
        "menu",
        "table",
        "plate",
        "cup",
        "glass",
        "fork"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-a33b5e093356b988.mp3"
    },
    {
      "prompt": "almoço",
      "pt": "almoço",
      "answer": "lunch",
      "wrong": [
        "dinner",
        "menu",
        "table",
        "plate",
        "cup",
        "glass",
        "fork",
        "knife"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "jantar",
      "pt": "jantar",
      "answer": "dinner",
      "wrong": [
        "menu",
        "table",
        "plate",
        "cup",
        "glass",
        "fork",
        "knife",
        "spoon"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "ementa",
      "pt": "ementa",
      "answer": "menu",
      "wrong": [
        "table",
        "plate",
        "cup",
        "glass",
        "fork",
        "knife",
        "spoon",
        "napkin"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "mesa",
      "pt": "mesa",
      "answer": "table",
      "wrong": [
        "plate",
        "cup",
        "glass",
        "fork",
        "knife",
        "spoon",
        "napkin",
        "water"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-c0f49c08f4e8872f.mp3"
    },
    {
      "prompt": "prato",
      "pt": "prato",
      "answer": "plate",
      "wrong": [
        "cup",
        "glass",
        "fork",
        "knife",
        "spoon",
        "napkin",
        "water",
        "bread"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-1dd213557d4002e7.mp3"
    },
    {
      "prompt": "chávena",
      "pt": "chávena",
      "answer": "cup",
      "wrong": [
        "glass",
        "fork",
        "knife",
        "spoon",
        "napkin",
        "water",
        "bread",
        "cheese"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "copo",
      "pt": "copo",
      "answer": "glass",
      "wrong": [
        "fork",
        "knife",
        "spoon",
        "napkin",
        "water",
        "bread",
        "cheese",
        "soup"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "garfo",
      "pt": "garfo",
      "answer": "fork",
      "wrong": [
        "knife",
        "spoon",
        "napkin",
        "water",
        "bread",
        "cheese",
        "soup",
        "milk"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "faca",
      "pt": "faca",
      "answer": "knife",
      "wrong": [
        "spoon",
        "napkin",
        "water",
        "bread",
        "cheese",
        "soup",
        "milk",
        "coffee"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "colher",
      "pt": "colher",
      "answer": "spoon",
      "wrong": [
        "napkin",
        "water",
        "bread",
        "cheese",
        "soup",
        "milk",
        "coffee",
        "sugar"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "guardanapo",
      "pt": "guardanapo",
      "answer": "napkin",
      "wrong": [
        "water",
        "bread",
        "cheese",
        "soup",
        "milk",
        "coffee",
        "sugar",
        "tea"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Quanto custa isto?",
      "pt": "Quanto custa isto?",
      "answer": "How much does this cost?",
      "wrong": [
        "I will pay by card",
        "Do you have any allergies?",
        "Could you repeat that, please?",
        "I would like a coffee, please.",
        "I would like milk and bread, please.",
        "Would you like to have a coffee?",
        "Is it open?",
        "The bill, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-c26c75a3f19289af.mp3"
    },
    {
      "prompt": "Pago com cartão",
      "pt": "Pago com cartão",
      "answer": "I will pay by card",
      "wrong": [
        "Do you have any allergies?",
        "Could you repeat that, please?",
        "How much does this cost?",
        "I would like a coffee, please.",
        "I would like milk and bread, please.",
        "Would you like to have a coffee?",
        "Is it open?",
        "The bill, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-b00f02306648d26b.mp3"
    },
    {
      "prompt": "Em dinheiro",
      "pt": "Em dinheiro",
      "answer": "In cash",
      "wrong": [
        "orange juice",
        "without sugar",
        "sparkling water",
        "still water",
        "Is it open?",
        "water",
        "bread",
        "cheese"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria leite e pão, por favor.",
      "pt": "Queria leite e pão, por favor.",
      "answer": "I would like milk and bread, please.",
      "wrong": [
        "Would you like to have a coffee?",
        "milky coffee served in a tall glass",
        "I would like a coffee, please.",
        "Do you have any allergies?",
        "Could you repeat that, please?",
        "How much does this cost?",
        "I will pay by card",
        "Is it open?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-adec8c4c6bb64044.mp3"
    },
    {
      "prompt": "Quer tomar um café?",
      "pt": "Quer tomar um café?",
      "answer": "Would you like to have a coffee?",
      "wrong": [
        "milky coffee served in a tall glass",
        "I would like milk and bread, please.",
        "I would like a coffee, please.",
        "Do you have any allergies?",
        "Could you repeat that, please?",
        "How much does this cost?",
        "I will pay by card",
        "Is it open?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-a4ba2e3c9d85b54e.mp3"
    },
    {
      "prompt": "Tem alguma alergia?",
      "pt": "Tem alguma alergia?",
      "answer": "Do you have any allergies?",
      "wrong": [
        "Could you repeat that, please?",
        "How much does this cost?",
        "I will pay by card",
        "I would like a coffee, please.",
        "Is it open?",
        "The bill, please.",
        "A custard tart.",
        "milky coffee served in a tall glass"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-f19f050a1767e4f6.mp3"
    },
    {
      "prompt": "Está aberto?",
      "pt": "Está aberto?",
      "answer": "Is it open?",
      "wrong": [
        "The bill, please.",
        "A custard tart.",
        "orange juice",
        "without sugar",
        "sparkling water",
        "still water",
        "In cash",
        "Could you repeat that, please?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode repetir, por favor?",
      "pt": "Pode repetir, por favor?",
      "answer": "Could you repeat that, please?",
      "wrong": [
        "How much does this cost?",
        "I will pay by card",
        "Do you have any allergies?",
        "I would like a coffee, please.",
        "The bill, please.",
        "A custard tart.",
        "milky coffee served in a tall glass",
        "I would like milk and bread, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-5b071781588c880d.mp3"
    },
    {
      "prompt": "conta",
      "pt": "conta",
      "answer": "bill",
      "wrong": [
        "cash",
        "order",
        "restaurant",
        "table",
        "plate",
        "coffee",
        "bread"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-6389f6c9951b439e.mp3"
    },
    {
      "prompt": "dinheiro",
      "pt": "dinheiro",
      "answer": "cash",
      "wrong": [
        "bill",
        "order",
        "restaurant",
        "table",
        "plate",
        "coffee",
        "bread"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-3fc75add285076c2.mp3"
    },
    {
      "prompt": "pedido",
      "pt": "pedido",
      "answer": "order",
      "wrong": [
        "bill",
        "cash",
        "restaurant",
        "table",
        "plate",
        "coffee",
        "bread"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-2908bab561d5b5ba.mp3"
    },
    {
      "prompt": "restaurante",
      "pt": "restaurante",
      "answer": "restaurant",
      "wrong": [
        "bill",
        "cash",
        "order",
        "table",
        "plate",
        "coffee",
        "bread"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": "/audio/pt-pt/feminine-0243d5ed4b5e5ce4.mp3"
    }
  ],
  "smooth": [
    {
      "pt": "Aceitam pagamento com cartão ou tem de ser em dinheiro?",
      "answer": "Do you accept card payments or does it have to be cash?",
      "prompt": "Aceitam pagamento com cartão ou tem de ser em dinheiro?",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "There is a problem with my order; a dish is missing.",
        "I had a great time and the food was delicious.",
        "I would like to book a table for two.",
        "They told me this restaurant was very good.",
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered."
      ],
      "audio": "/audio/pt-pt/feminine-e61cbc3d7ac4479b.mp3"
    },
    {
      "pt": "Disseram-me que este restaurante era muito bom.",
      "answer": "They told me this restaurant was very good.",
      "prompt": "Disseram-me que este restaurante era muito bom.",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered.",
        "I would like to try the chocolate cake.",
        "I would like to take the leftovers home.",
        "I would like to book a table for two.",
        "I prefer a table by the window."
      ],
      "audio": "/audio/pt-pt/feminine-2ff5e049b2e6a80f.mp3"
    },
    {
      "pt": "Há algum problema com o meu pedido, falta aqui um prato.",
      "answer": "There is a problem with my order; a dish is missing.",
      "prompt": "Há algum problema com o meu pedido, falta aqui um prato.",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "I had a great time and the food was delicious.",
        "Do you accept card payments or does it have to be cash?",
        "I would like to book a table for two.",
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered.",
        "I would like to try the chocolate cake."
      ],
      "audio": "/audio/pt-pt/feminine-a33e11e0ef0847eb.mp3"
    },
    {
      "pt": "Diverti-me imenso e a comida estava deliciosa.",
      "answer": "I had a great time and the food was delicious.",
      "prompt": "Diverti-me imenso e a comida estava deliciosa.",
      "kind": "meaning",
      "tip": "",
      "topic": "Café",
      "wrong": [
        "I would like to book a table for two.",
        "There is a problem with my order; a dish is missing.",
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered.",
        "I would like to try the chocolate cake.",
        "I would like to take the leftovers home."
      ],
      "audio": "/audio/pt-pt/feminine-8e5bd31742858bbf.mp3"
    },
    {
      "prompt": "Queria reservar uma mesa para duas pessoas.",
      "pt": "Queria reservar uma mesa para duas pessoas.",
      "answer": "I would like to book a table for two.",
      "wrong": [
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered.",
        "I would like to try the chocolate cake.",
        "I would like to take the leftovers home.",
        "They told me this restaurant was very good.",
        "I had a great time and the food was delicious."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Tem uma mesa livre?",
      "pt": "Tem uma mesa livre?",
      "answer": "Do you have a free table?",
      "wrong": [
        "Is the outdoor seating area open?",
        "Could you bring us the menu?",
        "I prefer the meat well done.",
        "Do you have a vegetarian dish?",
        "I would like a long espresso.",
        "I would like a lemon tea.",
        "A glass of red wine, please.",
        "Could you warm up the sandwich?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podemos sentar-nos aqui?",
      "pt": "Podemos sentar-nos aqui?",
      "answer": "Can we sit here?",
      "wrong": [
        "What do you recommend?",
        "We are still choosing.",
        "A short espresso, please.",
        "A decaffeinated coffee, please.",
        "A small beer, please.",
        "A spoon is missing.",
        "The soup is cold.",
        "The food was great."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Prefiro uma mesa junto à janela.",
      "pt": "Prefiro uma mesa junto à janela.",
      "answer": "I prefer a table by the window.",
      "wrong": [
        "What is the dish of the day?",
        "I would like a soup to start.",
        "Please bring me a salad without onion.",
        "Could you add a little more milk?",
        "Could you bring a bottle of water?",
        "Could you bring us some more cutlery?",
        "We have been waiting a long time.",
        "I do not want dessert, thank you."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A esplanada está aberta?",
      "pt": "A esplanada está aberta?",
      "answer": "Is the outdoor seating area open?",
      "wrong": [
        "Could you bring us the menu?",
        "I prefer the meat well done.",
        "Do you have a vegetarian dish?",
        "I would like a long espresso.",
        "I would like a lemon tea.",
        "A glass of red wine, please.",
        "Could you warm up the sandwich?",
        "How long will the food take?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode trazer-nos a ementa?",
      "pt": "Pode trazer-nos a ementa?",
      "answer": "Could you bring us the menu?",
      "wrong": [
        "I prefer the meat well done.",
        "Do you have a vegetarian dish?",
        "I would like a long espresso.",
        "I would like a lemon tea.",
        "A glass of red wine, please.",
        "Could you warm up the sandwich?",
        "How long will the food take?",
        "My order has not arrived yet."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Qual é o prato do dia?",
      "pt": "Qual é o prato do dia?",
      "answer": "What is the dish of the day?",
      "wrong": [
        "I would like a soup to start.",
        "Please bring me a salad without onion.",
        "Could you add a little more milk?",
        "Could you bring a bottle of water?",
        "Could you bring us some more cutlery?",
        "We have been waiting a long time.",
        "I do not want dessert, thank you.",
        "Can we split the bill three ways?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O que recomenda?",
      "pt": "O que recomenda?",
      "answer": "What do you recommend?",
      "wrong": [
        "We are still choosing.",
        "A short espresso, please.",
        "A decaffeinated coffee, please.",
        "A small beer, please.",
        "A spoon is missing.",
        "The soup is cold.",
        "The food was great.",
        "Can we pay separately?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Que sobremesas têm?",
      "pt": "Que sobremesas têm?",
      "answer": "What desserts do you have?",
      "wrong": [
        "We are ready to order.",
        "The grilled fish for me.",
        "I want my steak rare.",
        "Does this dish contain milk?",
        "I am allergic to nuts.",
        "I do not eat meat.",
        "Is there a gluten-free option?",
        "Is the juice freshly squeezed?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Ainda estamos a escolher.",
      "pt": "Ainda estamos a escolher.",
      "answer": "We are still choosing.",
      "wrong": [
        "A short espresso, please.",
        "A decaffeinated coffee, please.",
        "A small beer, please.",
        "A spoon is missing.",
        "The soup is cold.",
        "The food was great.",
        "Can we pay separately?",
        "I need a receipt."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Estamos prontos para pedir.",
      "pt": "Estamos prontos para pedir.",
      "answer": "We are ready to order.",
      "wrong": [
        "The grilled fish for me.",
        "I want my steak rare.",
        "Does this dish contain milk?",
        "I am allergic to nuts.",
        "I do not eat meat.",
        "Is there a gluten-free option?",
        "Is the juice freshly squeezed?",
        "Do you have wholemeal bread?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria uma sopa para começar.",
      "pt": "Queria uma sopa para começar.",
      "answer": "I would like a soup to start.",
      "wrong": [
        "Please bring me a salad without onion.",
        "Could you add a little more milk?",
        "Could you bring a bottle of water?",
        "Could you bring us some more cutlery?",
        "We have been waiting a long time.",
        "I do not want dessert, thank you.",
        "Can we split the bill three ways?",
        "What time is the café open until?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Para mim, o peixe grelhado.",
      "pt": "Para mim, o peixe grelhado.",
      "answer": "The grilled fish for me.",
      "wrong": [
        "I want my steak rare.",
        "Does this dish contain milk?",
        "I am allergic to nuts.",
        "I do not eat meat.",
        "Is there a gluten-free option?",
        "Is the juice freshly squeezed?",
        "Do you have wholemeal bread?",
        "Can we share this starter?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Quero o bife mal passado.",
      "pt": "Quero o bife mal passado.",
      "answer": "I want my steak rare.",
      "wrong": [
        "Does this dish contain milk?",
        "I am allergic to nuts.",
        "I do not eat meat.",
        "Is there a gluten-free option?",
        "Is the juice freshly squeezed?",
        "Do you have wholemeal bread?",
        "Can we share this starter?",
        "I would like another napkin."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Prefiro a carne bem passada.",
      "pt": "Prefiro a carne bem passada.",
      "answer": "I prefer the meat well done.",
      "wrong": [
        "Do you have a vegetarian dish?",
        "I would like a long espresso.",
        "I would like a lemon tea.",
        "A glass of red wine, please.",
        "Could you warm up the sandwich?",
        "How long will the food take?",
        "My order has not arrived yet.",
        "Everything is very good, thank you."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode ser com arroz em vez de batatas?",
      "pt": "Pode ser com arroz em vez de batatas?",
      "answer": "Could it come with rice instead of potatoes?",
      "wrong": [
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered.",
        "I would like to try the chocolate cake.",
        "I would like to take the leftovers home.",
        "They told me this restaurant was very good.",
        "Please bring me a salad without onion.",
        "Could you add a little more milk?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Traga-me uma salada sem cebola, por favor.",
      "pt": "Traga-me uma salada sem cebola, por favor.",
      "answer": "Please bring me a salad without onion.",
      "wrong": [
        "Could you add a little more milk?",
        "Could you bring a bottle of water?",
        "Could you bring us some more cutlery?",
        "We have been waiting a long time.",
        "I do not want dessert, thank you.",
        "Can we split the bill three ways?",
        "What time is the café open until?",
        "Could you keep this table for us?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Tem algum prato vegetariano?",
      "pt": "Tem algum prato vegetariano?",
      "answer": "Do you have a vegetarian dish?",
      "wrong": [
        "I would like a long espresso.",
        "I would like a lemon tea.",
        "A glass of red wine, please.",
        "Could you warm up the sandwich?",
        "How long will the food take?",
        "My order has not arrived yet.",
        "Everything is very good, thank you.",
        "Could you bring the bill, please?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Este prato leva leite?",
      "pt": "Este prato leva leite?",
      "answer": "Does this dish contain milk?",
      "wrong": [
        "I am allergic to nuts.",
        "I do not eat meat.",
        "Is there a gluten-free option?",
        "Is the juice freshly squeezed?",
        "Do you have wholemeal bread?",
        "Can we share this starter?",
        "I would like another napkin.",
        "The coffee is too hot."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Sou alérgico a frutos secos.",
      "pt": "Sou alérgico a frutos secos.",
      "answer": "I am allergic to nuts.",
      "wrong": [
        "I do not eat meat.",
        "Is there a gluten-free option?",
        "Is the juice freshly squeezed?",
        "Do you have wholemeal bread?",
        "Can we share this starter?",
        "I would like another napkin.",
        "The coffee is too hot.",
        "Could you check the order?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Não como carne.",
      "pt": "Não como carne.",
      "answer": "I do not eat meat.",
      "wrong": [
        "Is there a gluten-free option?",
        "Is the juice freshly squeezed?",
        "Do you have wholemeal bread?",
        "Can we share this starter?",
        "I would like another napkin.",
        "The coffee is too hot.",
        "Could you check the order?",
        "Is the dessert made here?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Há alguma opção sem glúten?",
      "pt": "Há alguma opção sem glúten?",
      "answer": "Is there a gluten-free option?",
      "wrong": [
        "Is the juice freshly squeezed?",
        "Do you have wholemeal bread?",
        "Can we share this starter?",
        "I would like another napkin.",
        "The coffee is too hot.",
        "Could you check the order?",
        "Is the dessert made here?",
        "Does this price include drinks?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria um galão e uma torrada.",
      "pt": "Queria um galão e uma torrada.",
      "answer": "I would like a milky coffee and toast.",
      "wrong": [
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered.",
        "I would like to try the chocolate cake.",
        "I would like to take the leftovers home.",
        "They told me this restaurant was very good.",
        "Could it come with rice instead of potatoes?",
        "Could you add a little more milk?",
        "Could you bring a bottle of water?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Um café curto, se faz favor.",
      "pt": "Um café curto, se faz favor.",
      "answer": "A short espresso, please.",
      "wrong": [
        "A decaffeinated coffee, please.",
        "A small beer, please.",
        "A spoon is missing.",
        "The soup is cold.",
        "The food was great.",
        "Can we pay separately?",
        "I need a receipt.",
        "Can I pay contactless?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria um café cheio.",
      "pt": "Queria um café cheio.",
      "answer": "I would like a long espresso.",
      "wrong": [
        "I would like a lemon tea.",
        "A glass of red wine, please.",
        "Could you warm up the sandwich?",
        "How long will the food take?",
        "My order has not arrived yet.",
        "Everything is very good, thank you.",
        "Could you bring the bill, please?",
        "Is there space for a pushchair?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode pôr um pouco mais de leite?",
      "pt": "Pode pôr um pouco mais de leite?",
      "answer": "Could you add a little more milk?",
      "wrong": [
        "Could you bring a bottle of water?",
        "Could you bring us some more cutlery?",
        "We have been waiting a long time.",
        "I do not want dessert, thank you.",
        "Can we split the bill three ways?",
        "What time is the café open until?",
        "Could you keep this table for us?",
        "I prefer a table by the window."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Um café descafeinado, por favor.",
      "pt": "Um café descafeinado, por favor.",
      "answer": "A decaffeinated coffee, please.",
      "wrong": [
        "A small beer, please.",
        "A spoon is missing.",
        "The soup is cold.",
        "The food was great.",
        "Can we pay separately?",
        "I need a receipt.",
        "Can I pay contactless?",
        "Is the bill correct?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria um chá de limão.",
      "pt": "Queria um chá de limão.",
      "answer": "I would like a lemon tea.",
      "wrong": [
        "A glass of red wine, please.",
        "Could you warm up the sandwich?",
        "How long will the food take?",
        "My order has not arrived yet.",
        "Everything is very good, thank you.",
        "Could you bring the bill, please?",
        "Is there space for a pushchair?",
        "Is there a queue to order?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode trazer uma garrafa de água?",
      "pt": "Pode trazer uma garrafa de água?",
      "answer": "Could you bring a bottle of water?",
      "wrong": [
        "Could you bring us some more cutlery?",
        "We have been waiting a long time.",
        "I do not want dessert, thank you.",
        "Can we split the bill three ways?",
        "What time is the café open until?",
        "Could you keep this table for us?",
        "I prefer a table by the window.",
        "What is the dish of the day?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Um copo de vinho tinto, por favor.",
      "pt": "Um copo de vinho tinto, por favor.",
      "answer": "A glass of red wine, please.",
      "wrong": [
        "Could you warm up the sandwich?",
        "How long will the food take?",
        "My order has not arrived yet.",
        "Everything is very good, thank you.",
        "Could you bring the bill, please?",
        "Is there space for a pushchair?",
        "Is there a queue to order?",
        "Could you call the waiter, please?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Uma cerveja pequena, se faz favor.",
      "pt": "Uma cerveja pequena, se faz favor.",
      "answer": "A small beer, please.",
      "wrong": [
        "A spoon is missing.",
        "The soup is cold.",
        "The food was great.",
        "Can we pay separately?",
        "I need a receipt.",
        "Can I pay contactless?",
        "Is the bill correct?",
        "Do you serve breakfast?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O sumo é natural?",
      "pt": "O sumo é natural?",
      "answer": "Is the juice freshly squeezed?",
      "wrong": [
        "Do you have wholemeal bread?",
        "Can we share this starter?",
        "I would like another napkin.",
        "The coffee is too hot.",
        "Could you check the order?",
        "Is the dessert made here?",
        "Does this price include drinks?",
        "It is to eat here."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria uma sandes de queijo e fiambre.",
      "pt": "Queria uma sandes de queijo e fiambre.",
      "answer": "I would like a cheese and ham sandwich.",
      "wrong": [
        "Excuse me, this is not what I ordered.",
        "I would like to try the chocolate cake.",
        "I would like to take the leftovers home.",
        "They told me this restaurant was very good.",
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "Could you bring us some more cutlery?",
        "We have been waiting a long time."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Tem pão integral?",
      "pt": "Tem pão integral?",
      "answer": "Do you have wholemeal bread?",
      "wrong": [
        "Can we share this starter?",
        "I would like another napkin.",
        "The coffee is too hot.",
        "Could you check the order?",
        "Is the dessert made here?",
        "Does this price include drinks?",
        "It is to eat here.",
        "It is to take away."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode aquecer a sandes?",
      "pt": "Pode aquecer a sandes?",
      "answer": "Could you warm up the sandwich?",
      "wrong": [
        "How long will the food take?",
        "My order has not arrived yet.",
        "Everything is very good, thank you.",
        "Could you bring the bill, please?",
        "Is there space for a pushchair?",
        "Is there a queue to order?",
        "Could you call the waiter, please?",
        "We will come back here tomorrow."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podemos partilhar esta entrada?",
      "pt": "Podemos partilhar esta entrada?",
      "answer": "Can we share this starter?",
      "wrong": [
        "I would like another napkin.",
        "The coffee is too hot.",
        "Could you check the order?",
        "Is the dessert made here?",
        "Does this price include drinks?",
        "It is to eat here.",
        "It is to take away.",
        "Has the kitchen closed already?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria mais um guardanapo.",
      "pt": "Queria mais um guardanapo.",
      "answer": "I would like another napkin.",
      "wrong": [
        "The coffee is too hot.",
        "Could you check the order?",
        "Is the dessert made here?",
        "Does this price include drinks?",
        "It is to eat here.",
        "It is to take away.",
        "Has the kitchen closed already?",
        "What desserts do you have?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode trazer-nos mais talheres?",
      "pt": "Pode trazer-nos mais talheres?",
      "answer": "Could you bring us some more cutlery?",
      "wrong": [
        "We have been waiting a long time.",
        "I do not want dessert, thank you.",
        "Can we split the bill three ways?",
        "What time is the café open until?",
        "Could you keep this table for us?",
        "I prefer a table by the window.",
        "What is the dish of the day?",
        "I would like a soup to start."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Falta uma colher.",
      "pt": "Falta uma colher.",
      "answer": "A spoon is missing.",
      "wrong": [
        "The soup is cold.",
        "The food was great.",
        "Can we pay separately?",
        "I need a receipt.",
        "Can I pay contactless?",
        "Is the bill correct?",
        "Do you serve breakfast?",
        "Where is the toilet?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A sopa está fria.",
      "pt": "A sopa está fria.",
      "answer": "The soup is cold.",
      "wrong": [
        "The food was great.",
        "Can we pay separately?",
        "I need a receipt.",
        "Can I pay contactless?",
        "Is the bill correct?",
        "Do you serve breakfast?",
        "Where is the toilet?",
        "Can we sit here?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O café está demasiado quente.",
      "pt": "O café está demasiado quente.",
      "answer": "The coffee is too hot.",
      "wrong": [
        "Could you check the order?",
        "Is the dessert made here?",
        "Does this price include drinks?",
        "It is to eat here.",
        "It is to take away.",
        "Has the kitchen closed already?",
        "What desserts do you have?",
        "We are ready to order."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Desculpe, não foi isto que pedi.",
      "pt": "Desculpe, não foi isto que pedi.",
      "answer": "Excuse me, this is not what I ordered.",
      "wrong": [
        "I would like to try the chocolate cake.",
        "I would like to take the leftovers home.",
        "They told me this restaurant was very good.",
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "We have been waiting a long time.",
        "I do not want dessert, thank you."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Estamos à espera há muito tempo.",
      "pt": "Estamos à espera há muito tempo.",
      "answer": "We have been waiting a long time.",
      "wrong": [
        "I do not want dessert, thank you.",
        "Can we split the bill three ways?",
        "What time is the café open until?",
        "Could you keep this table for us?",
        "I prefer a table by the window.",
        "What is the dish of the day?",
        "I would like a soup to start.",
        "Please bring me a salad without onion."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Quanto tempo demora a comida?",
      "pt": "Quanto tempo demora a comida?",
      "answer": "How long will the food take?",
      "wrong": [
        "My order has not arrived yet.",
        "Everything is very good, thank you.",
        "Could you bring the bill, please?",
        "Is there space for a pushchair?",
        "Is there a queue to order?",
        "Could you call the waiter, please?",
        "We will come back here tomorrow.",
        "Do you have a free table?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O meu pedido ainda não chegou.",
      "pt": "O meu pedido ainda não chegou.",
      "answer": "My order has not arrived yet.",
      "wrong": [
        "Everything is very good, thank you.",
        "Could you bring the bill, please?",
        "Is there space for a pushchair?",
        "Is there a queue to order?",
        "Could you call the waiter, please?",
        "We will come back here tomorrow.",
        "Do you have a free table?",
        "Is the outdoor seating area open?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode verificar o pedido?",
      "pt": "Pode verificar o pedido?",
      "answer": "Could you check the order?",
      "wrong": [
        "Is the dessert made here?",
        "Does this price include drinks?",
        "It is to eat here.",
        "It is to take away.",
        "Has the kitchen closed already?",
        "What desserts do you have?",
        "We are ready to order.",
        "The grilled fish for me."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Está tudo muito bom, obrigado.",
      "pt": "Está tudo muito bom, obrigado.",
      "answer": "Everything is very good, thank you.",
      "wrong": [
        "Could you bring the bill, please?",
        "Is there space for a pushchair?",
        "Is there a queue to order?",
        "Could you call the waiter, please?",
        "We will come back here tomorrow.",
        "Do you have a free table?",
        "Is the outdoor seating area open?",
        "Could you bring us the menu?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A comida estava ótima.",
      "pt": "A comida estava ótima.",
      "answer": "The food was great.",
      "wrong": [
        "Can we pay separately?",
        "I need a receipt.",
        "Can I pay contactless?",
        "Is the bill correct?",
        "Do you serve breakfast?",
        "Where is the toilet?",
        "Can we sit here?",
        "What do you recommend?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria provar o bolo de chocolate.",
      "pt": "Queria provar o bolo de chocolate.",
      "answer": "I would like to try the chocolate cake.",
      "wrong": [
        "I would like to take the leftovers home.",
        "They told me this restaurant was very good.",
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered.",
        "I do not want dessert, thank you.",
        "Can we split the bill three ways?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A sobremesa é feita aqui?",
      "pt": "A sobremesa é feita aqui?",
      "answer": "Is the dessert made here?",
      "wrong": [
        "Does this price include drinks?",
        "It is to eat here.",
        "It is to take away.",
        "Has the kitchen closed already?",
        "What desserts do you have?",
        "We are ready to order.",
        "The grilled fish for me.",
        "I want my steak rare."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Não quero sobremesa, obrigado.",
      "pt": "Não quero sobremesa, obrigado.",
      "answer": "I do not want dessert, thank you.",
      "wrong": [
        "Can we split the bill three ways?",
        "What time is the café open until?",
        "Could you keep this table for us?",
        "I prefer a table by the window.",
        "What is the dish of the day?",
        "I would like a soup to start.",
        "Please bring me a salad without onion.",
        "Could you add a little more milk?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode trazer a conta, por favor?",
      "pt": "Pode trazer a conta, por favor?",
      "answer": "Could you bring the bill, please?",
      "wrong": [
        "Is there space for a pushchair?",
        "Is there a queue to order?",
        "Could you call the waiter, please?",
        "We will come back here tomorrow.",
        "Do you have a free table?",
        "Is the outdoor seating area open?",
        "Could you bring us the menu?",
        "I prefer the meat well done."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podemos pagar separadamente?",
      "pt": "Podemos pagar separadamente?",
      "answer": "Can we pay separately?",
      "wrong": [
        "I need a receipt.",
        "Can I pay contactless?",
        "Is the bill correct?",
        "Do you serve breakfast?",
        "Where is the toilet?",
        "Can we sit here?",
        "What do you recommend?",
        "We are still choosing."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podemos dividir a conta por três?",
      "pt": "Podemos dividir a conta por três?",
      "answer": "Can we split the bill three ways?",
      "wrong": [
        "What time is the café open until?",
        "Could you keep this table for us?",
        "I prefer a table by the window.",
        "What is the dish of the day?",
        "I would like a soup to start.",
        "Please bring me a salad without onion.",
        "Could you add a little more milk?",
        "Could you bring a bottle of water?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Fique com o troco.",
      "pt": "Fique com o troco.",
      "answer": "Keep the change.",
      "wrong": [
        "I need a receipt.",
        "Can I pay contactless?",
        "Is the bill correct?",
        "Do you serve breakfast?",
        "Where is the toilet?",
        "Can we sit here?",
        "What do you recommend?",
        "We are still choosing."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Preciso de um recibo.",
      "pt": "Preciso de um recibo.",
      "answer": "I need a receipt.",
      "wrong": [
        "Can I pay contactless?",
        "Is the bill correct?",
        "Do you serve breakfast?",
        "Where is the toilet?",
        "Can we sit here?",
        "What do you recommend?",
        "We are still choosing.",
        "A short espresso, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Posso pagar sem contacto?",
      "pt": "Posso pagar sem contacto?",
      "answer": "Can I pay contactless?",
      "wrong": [
        "Is the bill correct?",
        "Do you serve breakfast?",
        "Where is the toilet?",
        "Can we sit here?",
        "What do you recommend?",
        "We are still choosing.",
        "A short espresso, please.",
        "A decaffeinated coffee, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A conta está certa?",
      "pt": "A conta está certa?",
      "answer": "Is the bill correct?",
      "wrong": [
        "Do you serve breakfast?",
        "Where is the toilet?",
        "Can we sit here?",
        "What do you recommend?",
        "We are still choosing.",
        "A short espresso, please.",
        "A decaffeinated coffee, please.",
        "A small beer, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Este preço inclui bebidas?",
      "pt": "Este preço inclui bebidas?",
      "answer": "Does this price include drinks?",
      "wrong": [
        "It is to eat here.",
        "It is to take away.",
        "Has the kitchen closed already?",
        "What desserts do you have?",
        "We are ready to order.",
        "The grilled fish for me.",
        "I want my steak rare.",
        "Does this dish contain milk?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Queria levar o resto para casa.",
      "pt": "Queria levar o resto para casa.",
      "answer": "I would like to take the leftovers home.",
      "wrong": [
        "They told me this restaurant was very good.",
        "Could it come with rice instead of potatoes?",
        "I would like a milky coffee and toast.",
        "I would like a cheese and ham sandwich.",
        "Excuse me, this is not what I ordered.",
        "I would like to try the chocolate cake.",
        "What time is the café open until?",
        "Could you keep this table for us?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "É para comer aqui.",
      "pt": "É para comer aqui.",
      "answer": "It is to eat here.",
      "wrong": [
        "It is to take away.",
        "Has the kitchen closed already?",
        "What desserts do you have?",
        "We are ready to order.",
        "The grilled fish for me.",
        "I want my steak rare.",
        "Does this dish contain milk?",
        "I am allergic to nuts."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "É para levar.",
      "pt": "É para levar.",
      "answer": "It is to take away.",
      "wrong": [
        "Has the kitchen closed already?",
        "What desserts do you have?",
        "We are ready to order.",
        "The grilled fish for me.",
        "I want my steak rare.",
        "Does this dish contain milk?",
        "I am allergic to nuts.",
        "I do not eat meat."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O café está aberto até que horas?",
      "pt": "O café está aberto até que horas?",
      "answer": "What time is the café open until?",
      "wrong": [
        "Could you keep this table for us?",
        "I prefer a table by the window.",
        "What is the dish of the day?",
        "I would like a soup to start.",
        "Please bring me a salad without onion.",
        "Could you add a little more milk?",
        "Could you bring a bottle of water?",
        "Could you bring us some more cutlery?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Servem pequenos-almoços?",
      "pt": "Servem pequenos-almoços?",
      "answer": "Do you serve breakfast?",
      "wrong": [
        "Where is the toilet?",
        "Can we sit here?",
        "What do you recommend?",
        "We are still choosing.",
        "A short espresso, please.",
        "A decaffeinated coffee, please.",
        "A small beer, please.",
        "A spoon is missing."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A cozinha já fechou?",
      "pt": "A cozinha já fechou?",
      "answer": "Has the kitchen closed already?",
      "wrong": [
        "What desserts do you have?",
        "We are ready to order.",
        "The grilled fish for me.",
        "I want my steak rare.",
        "Does this dish contain milk?",
        "I am allergic to nuts.",
        "I do not eat meat.",
        "Is there a gluten-free option?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Há lugar para um carrinho de bebé?",
      "pt": "Há lugar para um carrinho de bebé?",
      "answer": "Is there space for a pushchair?",
      "wrong": [
        "Is there a queue to order?",
        "Could you call the waiter, please?",
        "We will come back here tomorrow.",
        "Do you have a free table?",
        "Is the outdoor seating area open?",
        "Could you bring us the menu?",
        "I prefer the meat well done.",
        "Do you have a vegetarian dish?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Onde fica a casa de banho?",
      "pt": "Onde fica a casa de banho?",
      "answer": "Where is the toilet?",
      "wrong": [
        "Can we sit here?",
        "What do you recommend?",
        "We are still choosing.",
        "A short espresso, please.",
        "A decaffeinated coffee, please.",
        "A small beer, please.",
        "A spoon is missing.",
        "The soup is cold."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode guardar-nos esta mesa?",
      "pt": "Pode guardar-nos esta mesa?",
      "answer": "Could you keep this table for us?",
      "wrong": [
        "I prefer a table by the window.",
        "What is the dish of the day?",
        "I would like a soup to start.",
        "Please bring me a salad without onion.",
        "Could you add a little more milk?",
        "Could you bring a bottle of water?",
        "Could you bring us some more cutlery?",
        "We have been waiting a long time."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Há uma fila para pedir?",
      "pt": "Há uma fila para pedir?",
      "answer": "Is there a queue to order?",
      "wrong": [
        "Could you call the waiter, please?",
        "We will come back here tomorrow.",
        "Do you have a free table?",
        "Is the outdoor seating area open?",
        "Could you bring us the menu?",
        "I prefer the meat well done.",
        "Do you have a vegetarian dish?",
        "I would like a long espresso."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode chamar o empregado, por favor?",
      "pt": "Pode chamar o empregado, por favor?",
      "answer": "Could you call the waiter, please?",
      "wrong": [
        "We will come back here tomorrow.",
        "Do you have a free table?",
        "Is the outdoor seating area open?",
        "Could you bring us the menu?",
        "I prefer the meat well done.",
        "Do you have a vegetarian dish?",
        "I would like a long espresso.",
        "I would like a lemon tea."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Voltaremos cá amanhã.",
      "pt": "Voltaremos cá amanhã.",
      "answer": "We will come back here tomorrow.",
      "wrong": [
        "Do you have a free table?",
        "Is the outdoor seating area open?",
        "Could you bring us the menu?",
        "I prefer the meat well done.",
        "Do you have a vegetarian dish?",
        "I would like a long espresso.",
        "I would like a lemon tea.",
        "A glass of red wine, please."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    }
  ],
  "sturdy": [
    {
      "prompt": "Tínhamos uma reserva em nome de Silva, mas chegámos um pouco mais cedo.",
      "pt": "Tínhamos uma reserva em nome de Silva, mas chegámos um pouco mais cedo.",
      "answer": "We had a reservation under the name Silva, but we arrived a little early.",
      "wrong": [
        "Would it be possible to adapt the dish without changing the flavour too much?",
        "Are the products that are not sold at the end of the day donated?",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Seria possível adiantar a nossa reserva meia hora?",
      "pt": "Seria possível adiantar a nossa reserva meia hora?",
      "answer": "Would it be possible to move our reservation forward by half an hour?",
      "wrong": [
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time.",
        "Can you confirm whether the bread and appetisers were included in the bill?",
        "If you wish to organise a group dinner, we have a dedicated menu."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Precisávamos de alterar a reserva de quatro para seis pessoas.",
      "pt": "Precisávamos de alterar a reserva de quatro para seis pessoas.",
      "answer": "We needed to change the booking from four to six people.",
      "wrong": [
        "Could we sit at a quieter table, away from the door?",
        "Is it possible to join two tables without obstructing the walkway?",
        "If no table is available, we can leave our contact details.",
        "Is the dish prepared to order or is it already cooked?",
        "I would like to replace the cheese with a lactose-free alternative.",
        "Is it possible to order a coffee brewed with less water?",
        "What options do you have for people who prefer caffeine-free drinks?",
        "It seems the orders for the two tables were mixed up."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Se houver uma desistência, agradecíamos que nos avisassem.",
      "pt": "Se houver uma desistência, agradecíamos que nos avisassem.",
      "answer": "If there is a cancellation, we would appreciate being notified.",
      "wrong": [
        "We booked a place outdoors, but it started to rain.",
        "I would appreciate an indication of the expected waiting time.",
        "I would like to know what the house specialities are.",
        "Could the preparation of this dish involve contact with nuts?",
        "It is essential that the meal does not contain shellfish.",
        "Could you recommend a coffee with a less intense flavour?",
        "What is the origin of the beans you use here?",
        "Would you mind confirming that my order was recorded correctly?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podíamos ficar numa mesa mais sossegada, longe da porta?",
      "pt": "Podíamos ficar numa mesa mais sossegada, longe da porta?",
      "answer": "Could we sit at a quieter table, away from the door?",
      "wrong": [
        "Is it possible to join two tables without obstructing the walkway?",
        "If no table is available, we can leave our contact details.",
        "Is the dish prepared to order or is it already cooked?",
        "I would like to replace the cheese with a lactose-free alternative.",
        "Is it possible to order a coffee brewed with less water?",
        "What options do you have for people who prefer caffeine-free drinks?",
        "It seems the orders for the two tables were mixed up.",
        "Although the dining room was full, we were served very warmly."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Reservámos um lugar na esplanada, mas começou a chover.",
      "pt": "Reservámos um lugar na esplanada, mas começou a chover.",
      "answer": "We booked a place outdoors, but it started to rain.",
      "wrong": [
        "I would appreciate an indication of the expected waiting time.",
        "I would like to know what the house specialities are.",
        "Could the preparation of this dish involve contact with nuts?",
        "It is essential that the meal does not contain shellfish.",
        "Could you recommend a coffee with a less intense flavour?",
        "What is the origin of the beans you use here?",
        "Would you mind confirming that my order was recorded correctly?",
        "Forty minutes have already passed since we placed the order."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Agradecia que nos indicassem o tempo de espera previsto.",
      "pt": "Agradecia que nos indicassem o tempo de espera previsto.",
      "answer": "I would appreciate an indication of the expected waiting time.",
      "wrong": [
        "I would like to know what the house specialities are.",
        "Could the preparation of this dish involve contact with nuts?",
        "It is essential that the meal does not contain shellfish.",
        "Could you recommend a coffee with a less intense flavour?",
        "What is the origin of the beans you use here?",
        "Would you mind confirming that my order was recorded correctly?",
        "Forty minutes have already passed since we placed the order.",
        "If the dish is unavailable, could you suggest an alternative?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "É possível juntar duas mesas sem prejudicar a circulação?",
      "pt": "É possível juntar duas mesas sem prejudicar a circulação?",
      "answer": "Is it possible to join two tables without obstructing the walkway?",
      "wrong": [
        "If no table is available, we can leave our contact details.",
        "Is the dish prepared to order or is it already cooked?",
        "I would like to replace the cheese with a lactose-free alternative.",
        "Is it possible to order a coffee brewed with less water?",
        "What options do you have for people who prefer caffeine-free drinks?",
        "It seems the orders for the two tables were mixed up.",
        "Although the dining room was full, we were served very warmly.",
        "It was a shame that the dessert had already sold out."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Há alguma zona com acesso adequado a cadeiras de rodas?",
      "pt": "Há alguma zona com acesso adequado a cadeiras de rodas?",
      "answer": "Is there an area with suitable wheelchair access?",
      "wrong": [
        "Could you explain what this starter consists of?",
        "Is there a typical regional dish worth trying?",
        "How many courses are in the tasting menu?",
        "Do you use separate utensils for gluten-free dishes?",
        "This decaffeinated coffee has quite a balanced flavour.",
        "The team's effort made our visit very pleasant.",
        "We thought the value for money was fair.",
        "I would like you to itemise the bill."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Se não houver mesa disponível, podemos deixar o nosso contacto.",
      "pt": "Se não houver mesa disponível, podemos deixar o nosso contacto.",
      "answer": "If no table is available, we can leave our contact details.",
      "wrong": [
        "Is the dish prepared to order or is it already cooked?",
        "I would like to replace the cheese with a lactose-free alternative.",
        "Is it possible to order a coffee brewed with less water?",
        "What options do you have for people who prefer caffeine-free drinks?",
        "It seems the orders for the two tables were mixed up.",
        "Although the dining room was full, we were served very warmly.",
        "It was a shame that the dessert had already sold out.",
        "If the payment fails again, can I make a bank transfer?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Gostaria de saber quais são as especialidades da casa.",
      "pt": "Gostaria de saber quais são as especialidades da casa.",
      "answer": "I would like to know what the house specialities are.",
      "wrong": [
        "Could the preparation of this dish involve contact with nuts?",
        "It is essential that the meal does not contain shellfish.",
        "Could you recommend a coffee with a less intense flavour?",
        "What is the origin of the beans you use here?",
        "Would you mind confirming that my order was recorded correctly?",
        "Forty minutes have already passed since we placed the order.",
        "If the dish is unavailable, could you suggest an alternative?",
        "I would like to pass my compliments to the chef."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Que acompanhamento sugere para este prato?",
      "pt": "Que acompanhamento sugere para este prato?",
      "answer": "What side dish do you suggest for this dish?",
      "wrong": [
        "Which of these wines pairs best with the fish?",
        "What is the difference between the chef's two recommendations?",
        "I would prefer the milk to be served separately.",
        "The meat is more well cooked than I ordered.",
        "Has there been a delay in preparing the starters?",
        "We intend to recommend this restaurant to our friends.",
        "Please correct the bill before we make the payment.",
        "Does the bag contain all the items we ordered?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Qual destes vinhos combina melhor com o peixe?",
      "pt": "Qual destes vinhos combina melhor com o peixe?",
      "answer": "Which of these wines pairs best with the fish?",
      "wrong": [
        "What is the difference between the chef's two recommendations?",
        "I would prefer the milk to be served separately.",
        "The meat is more well cooked than I ordered.",
        "Has there been a delay in preparing the starters?",
        "We intend to recommend this restaurant to our friends.",
        "Please correct the bill before we make the payment.",
        "Does the bag contain all the items we ordered?",
        "At weekends, it is advisable to book in advance."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O prato é preparado na hora ou já está confecionado?",
      "pt": "O prato é preparado na hora ou já está confecionado?",
      "answer": "Is the dish prepared to order or is it already cooked?",
      "wrong": [
        "I would like to replace the cheese with a lactose-free alternative.",
        "Is it possible to order a coffee brewed with less water?",
        "What options do you have for people who prefer caffeine-free drinks?",
        "It seems the orders for the two tables were mixed up.",
        "Although the dining room was full, we were served very warmly.",
        "It was a shame that the dessert had already sold out.",
        "If the payment fails again, can I make a bank transfer?",
        "I received a payment confirmation, but not the proof of payment."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Este peixe é selvagem ou de aquicultura?",
      "pt": "Este peixe é selvagem ou de aquicultura?",
      "answer": "Is this fish wild-caught or farmed?",
      "wrong": [
        "Was the bread baked this morning?",
        "The puff pastry is nicely crisp.",
        "The meal fully met our expectations.",
        "Meal preparation follows strict hygiene procedures.",
        "Managing reservations helps avoid unnecessary queues.",
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?",
        "The presentation of the dish was impeccable."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podia explicar-me em que consiste esta entrada?",
      "pt": "Podia explicar-me em que consiste esta entrada?",
      "answer": "Could you explain what this starter consists of?",
      "wrong": [
        "Is there a typical regional dish worth trying?",
        "How many courses are in the tasting menu?",
        "Do you use separate utensils for gluten-free dishes?",
        "This decaffeinated coffee has quite a balanced flavour.",
        "The team's effort made our visit very pleasant.",
        "We thought the value for money was fair.",
        "I would like you to itemise the bill.",
        "Please issue the invoice with my tax number."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Qual é a diferença entre as duas sugestões do chef?",
      "pt": "Qual é a diferença entre as duas sugestões do chef?",
      "answer": "What is the difference between the chef's two recommendations?",
      "wrong": [
        "I would prefer the milk to be served separately.",
        "The meat is more well cooked than I ordered.",
        "Has there been a delay in preparing the starters?",
        "We intend to recommend this restaurant to our friends.",
        "Please correct the bill before we make the payment.",
        "Does the bag contain all the items we ordered?",
        "At weekends, it is advisable to book in advance.",
        "We can prepare a proposal tailored to your budget."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Há algum prato típico da região que valha a pena experimentar?",
      "pt": "Há algum prato típico da região que valha a pena experimentar?",
      "answer": "Is there a typical regional dish worth trying?",
      "wrong": [
        "How many courses are in the tasting menu?",
        "Do you use separate utensils for gluten-free dishes?",
        "This decaffeinated coffee has quite a balanced flavour.",
        "The team's effort made our visit very pleasant.",
        "We thought the value for money was fair.",
        "I would like you to itemise the bill.",
        "Please issue the invoice with my tax number.",
        "The payment terminal did not recognise my card."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Preferia algo mais leve, visto que ainda vamos jantar fora.",
      "pt": "Preferia algo mais leve, visto que ainda vamos jantar fora.",
      "answer": "I would prefer something lighter, since we are still going out for dinner.",
      "wrong": [
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time.",
        "Can you confirm whether the bread and appetisers were included in the bill?",
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "Any changes to the number of participants should be communicated in good time."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A ementa de degustação tem quantos momentos?",
      "pt": "A ementa de degustação tem quantos momentos?",
      "answer": "How many courses are in the tasting menu?",
      "wrong": [
        "Do you use separate utensils for gluten-free dishes?",
        "This decaffeinated coffee has quite a balanced flavour.",
        "The team's effort made our visit very pleasant.",
        "We thought the value for money was fair.",
        "I would like you to itemise the bill.",
        "Please issue the invoice with my tax number.",
        "The payment terminal did not recognise my card.",
        "Is the advertised collection time still the same?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Seria possível adaptar o prato sem alterar demasiado o sabor?",
      "pt": "Seria possível adaptar o prato sem alterar demasiado o sabor?",
      "answer": "Would it be possible to adapt the dish without changing the flavour too much?",
      "wrong": [
        "Are the products that are not sold at the end of the day donated?",
        "We had a reservation under the name Silva, but we arrived a little early.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time.",
        "Can you confirm whether the bread and appetisers were included in the bill?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Peço que não acrescentem sal, pois tenho de limitar o seu consumo.",
      "pt": "Peço que não acrescentem sal, pois tenho de limitar o seu consumo.",
      "answer": "Please do not add salt, as I need to limit my intake.",
      "wrong": [
        "I would like to try a slice before taking the whole cake.",
        "The dish arrived cold; would it be possible to heat it up?",
        "I think we were charged for a drink we did not have.",
        "The team must manage orders in the order in which they arrive.",
        "The team will be available to answer any questions about the menu.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "I would like to replace the cheese with a lactose-free alternative.",
        "Please explain the dietary restrictions to the person in charge of the kitchen."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Tenho uma alergia grave; podem confirmar os ingredientes com a cozinha?",
      "pt": "Tenho uma alergia grave; podem confirmar os ingredientes com a cozinha?",
      "answer": "I have a severe allergy; can you confirm the ingredients with the kitchen?",
      "wrong": [
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time.",
        "Can you confirm whether the bread and appetisers were included in the bill?",
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "Any changes to the number of participants should be communicated in good time.",
        "Would it be possible to move our reservation forward by half an hour?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A preparação deste prato pode envolver contacto com frutos secos?",
      "pt": "A preparação deste prato pode envolver contacto com frutos secos?",
      "answer": "Could the preparation of this dish involve contact with nuts?",
      "wrong": [
        "It is essential that the meal does not contain shellfish.",
        "Could you recommend a coffee with a less intense flavour?",
        "What is the origin of the beans you use here?",
        "Would you mind confirming that my order was recorded correctly?",
        "Forty minutes have already passed since we placed the order.",
        "If the dish is unavailable, could you suggest an alternative?",
        "I would like to pass my compliments to the chef.",
        "Is it possible to divide the amount unequally between us?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Utilizam utensílios separados para os pratos sem glúten?",
      "pt": "Utilizam utensílios separados para os pratos sem glúten?",
      "answer": "Do you use separate utensils for gluten-free dishes?",
      "wrong": [
        "This decaffeinated coffee has quite a balanced flavour.",
        "The team's effort made our visit very pleasant.",
        "We thought the value for money was fair.",
        "I would like you to itemise the bill.",
        "Please issue the invoice with my tax number.",
        "The payment terminal did not recognise my card.",
        "Is the advertised collection time still the same?",
        "The dining room manager resolved the situation professionally."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O molho contém algum derivado de leite?",
      "pt": "O molho contém algum derivado de leite?",
      "answer": "Does the sauce contain any milk-derived ingredient?",
      "wrong": [
        "Is today's cake made with seasonal fruit?",
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive.",
        "Is the service charge optional or compulsory?",
        "Can the packaging be recycled after use?",
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "É indispensável que a refeição não contenha marisco.",
      "pt": "É indispensável que a refeição não contenha marisco.",
      "answer": "It is essential that the meal does not contain shellfish.",
      "wrong": [
        "Could you recommend a coffee with a less intense flavour?",
        "What is the origin of the beans you use here?",
        "Would you mind confirming that my order was recorded correctly?",
        "Forty minutes have already passed since we placed the order.",
        "If the dish is unavailable, could you suggest an alternative?",
        "I would like to pass my compliments to the chef.",
        "Is it possible to divide the amount unequally between us?",
        "I would like to order lunch for collection at noon."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Se não puderem garantir a ausência do alergénio, prefiro escolher outro prato.",
      "pt": "Se não puderem garantir a ausência do alergénio, prefiro escolher outro prato.",
      "answer": "If you cannot guarantee the absence of the allergen, I would prefer to choose another dish.",
      "wrong": [
        "If you are satisfied with the experience, we will be delighted to welcome you again.",
        "Are the products that are not sold at the end of the day donated?",
        "We had a reservation under the name Silva, but we arrived a little early.",
        "Would it be possible to adapt the dish without changing the flavour too much?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Gostaria de substituir o queijo por uma alternativa sem lactose.",
      "pt": "Gostaria de substituir o queijo por uma alternativa sem lactose.",
      "answer": "I would like to replace the cheese with a lactose-free alternative.",
      "wrong": [
        "Is it possible to order a coffee brewed with less water?",
        "What options do you have for people who prefer caffeine-free drinks?",
        "It seems the orders for the two tables were mixed up.",
        "Although the dining room was full, we were served very warmly.",
        "It was a shame that the dessert had already sold out.",
        "If the payment fails again, can I make a bank transfer?",
        "I received a payment confirmation, but not the proof of payment.",
        "Is it possible to pack the sauces separately for the journey?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Agradeço que expliquem as restrições alimentares à pessoa responsável pela cozinha.",
      "pt": "Agradeço que expliquem as restrições alimentares à pessoa responsável pela cozinha.",
      "answer": "Please explain the dietary restrictions to the person in charge of the kitchen.",
      "wrong": [
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time.",
        "Can you confirm whether the bread and appetisers were included in the bill?",
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "Any changes to the number of participants should be communicated in good time.",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podia recomendar um café de sabor menos intenso?",
      "pt": "Podia recomendar um café de sabor menos intenso?",
      "answer": "Could you recommend a coffee with a less intense flavour?",
      "wrong": [
        "What is the origin of the beans you use here?",
        "Would you mind confirming that my order was recorded correctly?",
        "Forty minutes have already passed since we placed the order.",
        "If the dish is unavailable, could you suggest an alternative?",
        "I would like to pass my compliments to the chef.",
        "Is it possible to divide the amount unequally between us?",
        "I would like to order lunch for collection at noon.",
        "I need to confirm whether you deliver in this area."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Qual é a origem dos grãos que utilizam nesta casa?",
      "pt": "Qual é a origem dos grãos que utilizam nesta casa?",
      "answer": "What is the origin of the beans you use here?",
      "wrong": [
        "Would you mind confirming that my order was recorded correctly?",
        "Forty minutes have already passed since we placed the order.",
        "If the dish is unavailable, could you suggest an alternative?",
        "I would like to pass my compliments to the chef.",
        "Is it possible to divide the amount unequally between us?",
        "I would like to order lunch for collection at noon.",
        "I need to confirm whether you deliver in this area.",
        "If there is a delay, please send me a message."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "É possível pedir um café extraído com menos água?",
      "pt": "É possível pedir um café extraído com menos água?",
      "answer": "Is it possible to order a coffee brewed with less water?",
      "wrong": [
        "What options do you have for people who prefer caffeine-free drinks?",
        "It seems the orders for the two tables were mixed up.",
        "Although the dining room was full, we were served very warmly.",
        "It was a shame that the dessert had already sold out.",
        "If the payment fails again, can I make a bank transfer?",
        "I received a payment confirmation, but not the proof of payment.",
        "Is it possible to pack the sauces separately for the journey?",
        "Can you package the food so that it retains its heat?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Este descafeinado tem um sabor bastante equilibrado.",
      "pt": "Este descafeinado tem um sabor bastante equilibrado.",
      "answer": "This decaffeinated coffee has quite a balanced flavour.",
      "wrong": [
        "The team's effort made our visit very pleasant.",
        "We thought the value for money was fair.",
        "I would like you to itemise the bill.",
        "Please issue the invoice with my tax number.",
        "The payment terminal did not recognise my card.",
        "Is the advertised collection time still the same?",
        "The dining room manager resolved the situation professionally.",
        "Is there an area with suitable wheelchair access?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Prefiro que o leite seja servido à parte.",
      "pt": "Prefiro que o leite seja servido à parte.",
      "answer": "I would prefer the milk to be served separately.",
      "wrong": [
        "The meat is more well cooked than I ordered.",
        "Has there been a delay in preparing the starters?",
        "We intend to recommend this restaurant to our friends.",
        "Please correct the bill before we make the payment.",
        "Does the bag contain all the items we ordered?",
        "At weekends, it is advisable to book in advance.",
        "We can prepare a proposal tailored to your budget.",
        "We can accommodate the guests' preferences with prior notice."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O bolo do dia é feito com fruta da época?",
      "pt": "O bolo do dia é feito com fruta da época?",
      "answer": "Is today's cake made with seasonal fruit?",
      "wrong": [
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive.",
        "Is the service charge optional or compulsory?",
        "Can the packaging be recycled after use?",
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Gostaria de experimentar uma fatia antes de levar o bolo inteiro.",
      "pt": "Gostaria de experimentar uma fatia antes de levar o bolo inteiro.",
      "answer": "I would like to try a slice before taking the whole cake.",
      "wrong": [
        "The dish arrived cold; would it be possible to heat it up?",
        "I think we were charged for a drink we did not have.",
        "The team must manage orders in the order in which they arrive.",
        "The team will be available to answer any questions about the menu.",
        "Please do not add salt, as I need to limit my intake.",
        "What options do you have for people who prefer caffeine-free drinks?",
        "It seems the orders for the two tables were mixed up.",
        "I had asked for the side dish separately, but it came mixed in."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O pão foi cozido esta manhã?",
      "pt": "O pão foi cozido esta manhã?",
      "answer": "Was the bread baked this morning?",
      "wrong": [
        "The puff pastry is nicely crisp.",
        "The meal fully met our expectations.",
        "Meal preparation follows strict hygiene procedures.",
        "Managing reservations helps avoid unnecessary queues.",
        "Is this fish wild-caught or farmed?",
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A massa folhada está bem estaladiça.",
      "pt": "A massa folhada está bem estaladiça.",
      "answer": "The puff pastry is nicely crisp.",
      "wrong": [
        "The meal fully met our expectations.",
        "Meal preparation follows strict hygiene procedures.",
        "Managing reservations helps avoid unnecessary queues.",
        "Is this fish wild-caught or farmed?",
        "Was the bread baked this morning?",
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Que opções têm para quem prefere bebidas sem cafeína?",
      "pt": "Que opções têm para quem prefere bebidas sem cafeína?",
      "answer": "What options do you have for people who prefer caffeine-free drinks?",
      "wrong": [
        "It seems the orders for the two tables were mixed up.",
        "Although the dining room was full, we were served very warmly.",
        "It was a shame that the dessert had already sold out.",
        "If the payment fails again, can I make a bank transfer?",
        "I received a payment confirmation, but not the proof of payment.",
        "Is it possible to pack the sauces separately for the journey?",
        "Can you package the food so that it retains its heat?",
        "The waiter should inform the customer if any ingredient is unavailable."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Importa-se de confirmar se o meu pedido foi registado corretamente?",
      "pt": "Importa-se de confirmar se o meu pedido foi registado corretamente?",
      "answer": "Would you mind confirming that my order was recorded correctly?",
      "wrong": [
        "Forty minutes have already passed since we placed the order.",
        "If the dish is unavailable, could you suggest an alternative?",
        "I would like to pass my compliments to the chef.",
        "Is it possible to divide the amount unequally between us?",
        "I would like to order lunch for collection at noon.",
        "I need to confirm whether you deliver in this area.",
        "If there is a delay, please send me a message.",
        "I intended to order a cake for a special occasion."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Parece que houve uma troca entre os pedidos das duas mesas.",
      "pt": "Parece que houve uma troca entre os pedidos das duas mesas.",
      "answer": "It seems the orders for the two tables were mixed up.",
      "wrong": [
        "Although the dining room was full, we were served very warmly.",
        "It was a shame that the dessert had already sold out.",
        "If the payment fails again, can I make a bank transfer?",
        "I received a payment confirmation, but not the proof of payment.",
        "Is it possible to pack the sauces separately for the journey?",
        "Can you package the food so that it retains its heat?",
        "The waiter should inform the customer if any ingredient is unavailable.",
        "The agreed conditions are set out in the quotation we sent."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Tinha pedido o acompanhamento à parte, mas veio misturado.",
      "pt": "Tinha pedido o acompanhamento à parte, mas veio misturado.",
      "answer": "I had asked for the side dish separately, but it came mixed in.",
      "wrong": [
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time.",
        "Can you confirm whether the bread and appetisers were included in the bill?",
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "Any changes to the number of participants should be communicated in good time.",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O prato veio frio; seria possível aquecê-lo?",
      "pt": "O prato veio frio; seria possível aquecê-lo?",
      "answer": "The dish arrived cold; would it be possible to heat it up?",
      "wrong": [
        "I think we were charged for a drink we did not have.",
        "The team must manage orders in the order in which they arrive.",
        "The team will be available to answer any questions about the menu.",
        "Please do not add salt, as I need to limit my intake.",
        "I would like to try a slice before taking the whole cake.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time.",
        "Although the dining room was full, we were served very warmly."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A carne está mais passada do que tinha pedido.",
      "pt": "A carne está mais passada do que tinha pedido.",
      "answer": "The meat is more well cooked than I ordered.",
      "wrong": [
        "Has there been a delay in preparing the starters?",
        "We intend to recommend this restaurant to our friends.",
        "Please correct the bill before we make the payment.",
        "Does the bag contain all the items we ordered?",
        "At weekends, it is advisable to book in advance.",
        "We can prepare a proposal tailored to your budget.",
        "We can accommodate the guests' preferences with prior notice.",
        "The venue has a room reserved for private events."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Não quero causar incómodo, mas este copo não está limpo.",
      "pt": "Não quero causar incómodo, mas este copo não está limpo.",
      "answer": "I do not want to cause inconvenience, but this glass is not clean.",
      "wrong": [
        "We would appreciate having the main courses brought out at the same time.",
        "Can you confirm whether the bread and appetisers were included in the bill?",
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "Any changes to the number of participants should be communicated in good time.",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Houve algum atraso na preparação das entradas?",
      "pt": "Houve algum atraso na preparação das entradas?",
      "answer": "Has there been a delay in preparing the starters?",
      "wrong": [
        "We intend to recommend this restaurant to our friends.",
        "Please correct the bill before we make the payment.",
        "Does the bag contain all the items we ordered?",
        "At weekends, it is advisable to book in advance.",
        "We can prepare a proposal tailored to your budget.",
        "We can accommodate the guests' preferences with prior notice.",
        "The venue has a room reserved for private events.",
        "What side dish do you suggest for this dish?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Já passaram quarenta minutos desde que fizemos o pedido.",
      "pt": "Já passaram quarenta minutos desde que fizemos o pedido.",
      "answer": "Forty minutes have already passed since we placed the order.",
      "wrong": [
        "If the dish is unavailable, could you suggest an alternative?",
        "I would like to pass my compliments to the chef.",
        "Is it possible to divide the amount unequally between us?",
        "I would like to order lunch for collection at noon.",
        "I need to confirm whether you deliver in this area.",
        "If there is a delay, please send me a message.",
        "I intended to order a cake for a special occasion.",
        "Can you tell me the conditions for cancelling an order?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Se o prato estiver indisponível, pode sugerir uma alternativa?",
      "pt": "Se o prato estiver indisponível, pode sugerir uma alternativa?",
      "answer": "If the dish is unavailable, could you suggest an alternative?",
      "wrong": [
        "I would like to pass my compliments to the chef.",
        "Is it possible to divide the amount unequally between us?",
        "I would like to order lunch for collection at noon.",
        "I need to confirm whether you deliver in this area.",
        "If there is a delay, please send me a message.",
        "I intended to order a cake for a special occasion.",
        "Can you tell me the conditions for cancelling an order?",
        "It is important to maintain the cold chain during transport."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Agradecíamos que trouxessem os pratos principais ao mesmo tempo.",
      "pt": "Agradecíamos que trouxessem os pratos principais ao mesmo tempo.",
      "answer": "We would appreciate having the main courses brought out at the same time.",
      "wrong": [
        "Can you confirm whether the bread and appetisers were included in the bill?",
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "Any changes to the number of participants should be communicated in good time.",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O empenho da equipa tornou a nossa visita muito agradável.",
      "pt": "O empenho da equipa tornou a nossa visita muito agradável.",
      "answer": "The team's effort made our visit very pleasant.",
      "wrong": [
        "We thought the value for money was fair.",
        "I would like you to itemise the bill.",
        "Please issue the invoice with my tax number.",
        "The payment terminal did not recognise my card.",
        "Is the advertised collection time still the same?",
        "The dining room manager resolved the situation professionally.",
        "Is there an area with suitable wheelchair access?",
        "Could you explain what this starter consists of?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A apresentação do prato estava impecável.",
      "pt": "A apresentação do prato estava impecável.",
      "answer": "The presentation of the dish was impeccable.",
      "wrong": [
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive.",
        "Is the service charge optional or compulsory?",
        "Can the packaging be recycled after use?",
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A combinação de sabores surpreendeu-nos pela positiva.",
      "pt": "A combinação de sabores surpreendeu-nos pela positiva.",
      "answer": "The combination of flavours pleasantly surprised us.",
      "wrong": [
        "The service was attentive without being intrusive.",
        "Is the service charge optional or compulsory?",
        "Can the packaging be recycled after use?",
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?",
        "The presentation of the dish was impeccable."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O atendimento foi atencioso sem ser intrusivo.",
      "pt": "O atendimento foi atencioso sem ser intrusivo.",
      "answer": "The service was attentive without being intrusive.",
      "wrong": [
        "Is the service charge optional or compulsory?",
        "Can the packaging be recycled after use?",
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?",
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Gostaria de transmitir os meus elogios ao chef.",
      "pt": "Gostaria de transmitir os meus elogios ao chef.",
      "answer": "I would like to pass my compliments to the chef.",
      "wrong": [
        "Is it possible to divide the amount unequally between us?",
        "I would like to order lunch for collection at noon.",
        "I need to confirm whether you deliver in this area.",
        "If there is a delay, please send me a message.",
        "I intended to order a cake for a special occasion.",
        "Can you tell me the conditions for cancelling an order?",
        "It is important to maintain the cold chain during transport.",
        "We request confirmation of the number of guests by Friday."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Apesar de a sala estar cheia, fomos atendidos com muita simpatia.",
      "pt": "Apesar de a sala estar cheia, fomos atendidos com muita simpatia.",
      "answer": "Although the dining room was full, we were served very warmly.",
      "wrong": [
        "It was a shame that the dessert had already sold out.",
        "If the payment fails again, can I make a bank transfer?",
        "I received a payment confirmation, but not the proof of payment.",
        "Is it possible to pack the sauces separately for the journey?",
        "Can you package the food so that it retains its heat?",
        "The waiter should inform the customer if any ingredient is unavailable.",
        "The agreed conditions are set out in the quotation we sent.",
        "We needed to change the booking from four to six people."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A relação entre o preço e a qualidade pareceu-nos justa.",
      "pt": "A relação entre o preço e a qualidade pareceu-nos justa.",
      "answer": "We thought the value for money was fair.",
      "wrong": [
        "I would like you to itemise the bill.",
        "Please issue the invoice with my tax number.",
        "The payment terminal did not recognise my card.",
        "Is the advertised collection time still the same?",
        "The dining room manager resolved the situation professionally.",
        "Is there an area with suitable wheelchair access?",
        "Could you explain what this starter consists of?",
        "Is there a typical regional dish worth trying?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Foi uma pena a sobremesa já ter esgotado.",
      "pt": "Foi uma pena a sobremesa já ter esgotado.",
      "answer": "It was a shame that the dessert had already sold out.",
      "wrong": [
        "If the payment fails again, can I make a bank transfer?",
        "I received a payment confirmation, but not the proof of payment.",
        "Is it possible to pack the sauces separately for the journey?",
        "Can you package the food so that it retains its heat?",
        "The waiter should inform the customer if any ingredient is unavailable.",
        "The agreed conditions are set out in the quotation we sent.",
        "We needed to change the booking from four to six people.",
        "Could we sit at a quieter table, away from the door?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A refeição correspondeu plenamente às nossas expectativas.",
      "pt": "A refeição correspondeu plenamente às nossas expectativas.",
      "answer": "The meal fully met our expectations.",
      "wrong": [
        "Meal preparation follows strict hygiene procedures.",
        "Managing reservations helps avoid unnecessary queues.",
        "Is this fish wild-caught or farmed?",
        "Was the bread baked this morning?",
        "The puff pastry is nicely crisp.",
        "Is the service charge optional or compulsory?",
        "Can the packaging be recycled after use?",
        "The establishment prioritises local suppliers."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Contamos recomendar este restaurante aos nossos amigos.",
      "pt": "Contamos recomendar este restaurante aos nossos amigos.",
      "answer": "We intend to recommend this restaurant to our friends.",
      "wrong": [
        "Please correct the bill before we make the payment.",
        "Does the bag contain all the items we ordered?",
        "At weekends, it is advisable to book in advance.",
        "We can prepare a proposal tailored to your budget.",
        "We can accommodate the guests' preferences with prior notice.",
        "The venue has a room reserved for private events.",
        "What side dish do you suggest for this dish?",
        "Which of these wines pairs best with the fish?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Gostaria que discriminassem os artigos da conta.",
      "pt": "Gostaria que discriminassem os artigos da conta.",
      "answer": "I would like you to itemise the bill.",
      "wrong": [
        "Please issue the invoice with my tax number.",
        "The payment terminal did not recognise my card.",
        "Is the advertised collection time still the same?",
        "The dining room manager resolved the situation professionally.",
        "Is there an area with suitable wheelchair access?",
        "Could you explain what this starter consists of?",
        "Is there a typical regional dish worth trying?",
        "How many courses are in the tasting menu?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Penso que foi cobrada uma bebida que não consumimos.",
      "pt": "Penso que foi cobrada uma bebida que não consumimos.",
      "answer": "I think we were charged for a drink we did not have.",
      "wrong": [
        "The team must manage orders in the order in which they arrive.",
        "The team will be available to answer any questions about the menu.",
        "Please do not add salt, as I need to limit my intake.",
        "I would like to try a slice before taking the whole cake.",
        "The dish arrived cold; would it be possible to heat it up?",
        "Can you confirm whether the bread and appetisers were included in the bill?",
        "If the payment fails again, can I make a bank transfer?",
        "I received a payment confirmation, but not the proof of payment."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode confirmar se o couvert foi incluído na conta?",
      "pt": "Pode confirmar se o couvert foi incluído na conta?",
      "answer": "Can you confirm whether the bread and appetisers were included in the bill?",
      "wrong": [
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "Any changes to the number of participants should be communicated in good time.",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A taxa de serviço é facultativa ou obrigatória?",
      "pt": "A taxa de serviço é facultativa ou obrigatória?",
      "answer": "Is the service charge optional or compulsory?",
      "wrong": [
        "Can the packaging be recycled after use?",
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?",
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Peço que emitam a fatura com o meu número de contribuinte.",
      "pt": "Peço que emitam a fatura com o meu número de contribuinte.",
      "answer": "Please issue the invoice with my tax number.",
      "wrong": [
        "The payment terminal did not recognise my card.",
        "Is the advertised collection time still the same?",
        "The dining room manager resolved the situation professionally.",
        "Is there an area with suitable wheelchair access?",
        "Could you explain what this starter consists of?",
        "Is there a typical regional dish worth trying?",
        "How many courses are in the tasting menu?",
        "Do you use separate utensils for gluten-free dishes?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "É possível repartir o valor de forma desigual entre nós?",
      "pt": "É possível repartir o valor de forma desigual entre nós?",
      "answer": "Is it possible to divide the amount unequally between us?",
      "wrong": [
        "I would like to order lunch for collection at noon.",
        "I need to confirm whether you deliver in this area.",
        "If there is a delay, please send me a message.",
        "I intended to order a cake for a special occasion.",
        "Can you tell me the conditions for cancelling an order?",
        "It is important to maintain the cold chain during transport.",
        "We request confirmation of the number of guests by Friday.",
        "If there is a cancellation, we would appreciate being notified."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O terminal de pagamento não reconheceu o meu cartão.",
      "pt": "O terminal de pagamento não reconheceu o meu cartão.",
      "answer": "The payment terminal did not recognise my card.",
      "wrong": [
        "Is the advertised collection time still the same?",
        "The dining room manager resolved the situation professionally.",
        "Is there an area with suitable wheelchair access?",
        "Could you explain what this starter consists of?",
        "Is there a typical regional dish worth trying?",
        "How many courses are in the tasting menu?",
        "Do you use separate utensils for gluten-free dishes?",
        "This decaffeinated coffee has quite a balanced flavour."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Se o pagamento falhar novamente, posso fazer uma transferência?",
      "pt": "Se o pagamento falhar novamente, posso fazer uma transferência?",
      "answer": "If the payment fails again, can I make a bank transfer?",
      "wrong": [
        "I received a payment confirmation, but not the proof of payment.",
        "Is it possible to pack the sauces separately for the journey?",
        "Can you package the food so that it retains its heat?",
        "The waiter should inform the customer if any ingredient is unavailable.",
        "The agreed conditions are set out in the quotation we sent.",
        "We needed to change the booking from four to six people.",
        "Could we sit at a quieter table, away from the door?",
        "Is it possible to join two tables without obstructing the walkway?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Recebi uma confirmação de pagamento, mas não o comprovativo.",
      "pt": "Recebi uma confirmação de pagamento, mas não o comprovativo.",
      "answer": "I received a payment confirmation, but not the proof of payment.",
      "wrong": [
        "Is it possible to pack the sauces separately for the journey?",
        "Can you package the food so that it retains its heat?",
        "The waiter should inform the customer if any ingredient is unavailable.",
        "The agreed conditions are set out in the quotation we sent.",
        "We needed to change the booking from four to six people.",
        "Could we sit at a quieter table, away from the door?",
        "Is it possible to join two tables without obstructing the walkway?",
        "If no table is available, we can leave our contact details."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Agradeço que retifiquem a conta antes de efetuarmos o pagamento.",
      "pt": "Agradeço que retifiquem a conta antes de efetuarmos o pagamento.",
      "answer": "Please correct the bill before we make the payment.",
      "wrong": [
        "Does the bag contain all the items we ordered?",
        "At weekends, it is advisable to book in advance.",
        "We can prepare a proposal tailored to your budget.",
        "We can accommodate the guests' preferences with prior notice.",
        "The venue has a room reserved for private events.",
        "What side dish do you suggest for this dish?",
        "Which of these wines pairs best with the fish?",
        "What is the difference between the chef's two recommendations?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Gostaria de encomendar um almoço para recolher ao meio-dia.",
      "pt": "Gostaria de encomendar um almoço para recolher ao meio-dia.",
      "answer": "I would like to order lunch for collection at noon.",
      "wrong": [
        "I need to confirm whether you deliver in this area.",
        "If there is a delay, please send me a message.",
        "I intended to order a cake for a special occasion.",
        "Can you tell me the conditions for cancelling an order?",
        "It is important to maintain the cold chain during transport.",
        "We request confirmation of the number of guests by Friday.",
        "If there is a cancellation, we would appreciate being notified.",
        "We booked a place outdoors, but it started to rain."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "É possível embalar os molhos separadamente para a viagem?",
      "pt": "É possível embalar os molhos separadamente para a viagem?",
      "answer": "Is it possible to pack the sauces separately for the journey?",
      "wrong": [
        "Can you package the food so that it retains its heat?",
        "The waiter should inform the customer if any ingredient is unavailable.",
        "The agreed conditions are set out in the quotation we sent.",
        "We needed to change the booking from four to six people.",
        "Could we sit at a quieter table, away from the door?",
        "Is it possible to join two tables without obstructing the walkway?",
        "If no table is available, we can leave our contact details.",
        "Is the dish prepared to order or is it already cooked?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podem acondicionar os alimentos de forma a conservar o calor?",
      "pt": "Podem acondicionar os alimentos de forma a conservar o calor?",
      "answer": "Can you package the food so that it retains its heat?",
      "wrong": [
        "The waiter should inform the customer if any ingredient is unavailable.",
        "The agreed conditions are set out in the quotation we sent.",
        "We needed to change the booking from four to six people.",
        "Could we sit at a quieter table, away from the door?",
        "Is it possible to join two tables without obstructing the walkway?",
        "If no table is available, we can leave our contact details.",
        "Is the dish prepared to order or is it already cooked?",
        "I would like to replace the cheese with a lactose-free alternative."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O saco contém todos os itens que encomendámos?",
      "pt": "O saco contém todos os itens que encomendámos?",
      "answer": "Does the bag contain all the items we ordered?",
      "wrong": [
        "At weekends, it is advisable to book in advance.",
        "We can prepare a proposal tailored to your budget.",
        "We can accommodate the guests' preferences with prior notice.",
        "The venue has a room reserved for private events.",
        "What side dish do you suggest for this dish?",
        "Which of these wines pairs best with the fish?",
        "What is the difference between the chef's two recommendations?",
        "I would prefer the milk to be served separately."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Preciso de confirmar se fazem entregas nesta zona.",
      "pt": "Preciso de confirmar se fazem entregas nesta zona.",
      "answer": "I need to confirm whether you deliver in this area.",
      "wrong": [
        "If there is a delay, please send me a message.",
        "I intended to order a cake for a special occasion.",
        "Can you tell me the conditions for cancelling an order?",
        "It is important to maintain the cold chain during transport.",
        "We request confirmation of the number of guests by Friday.",
        "If there is a cancellation, we would appreciate being notified.",
        "We booked a place outdoors, but it started to rain.",
        "I would appreciate an indication of the expected waiting time."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O prazo de recolha anunciado continua a ser o mesmo?",
      "pt": "O prazo de recolha anunciado continua a ser o mesmo?",
      "answer": "Is the advertised collection time still the same?",
      "wrong": [
        "The dining room manager resolved the situation professionally.",
        "Is there an area with suitable wheelchair access?",
        "Could you explain what this starter consists of?",
        "Is there a typical regional dish worth trying?",
        "How many courses are in the tasting menu?",
        "Do you use separate utensils for gluten-free dishes?",
        "This decaffeinated coffee has quite a balanced flavour.",
        "The team's effort made our visit very pleasant."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Se houver um atraso, agradeço que me enviem uma mensagem.",
      "pt": "Se houver um atraso, agradeço que me enviem uma mensagem.",
      "answer": "If there is a delay, please send me a message.",
      "wrong": [
        "I intended to order a cake for a special occasion.",
        "Can you tell me the conditions for cancelling an order?",
        "It is important to maintain the cold chain during transport.",
        "We request confirmation of the number of guests by Friday.",
        "If there is a cancellation, we would appreciate being notified.",
        "We booked a place outdoors, but it started to rain.",
        "I would appreciate an indication of the expected waiting time.",
        "I would like to know what the house specialities are."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A embalagem pode ser reciclada depois de utilizada?",
      "pt": "A embalagem pode ser reciclada depois de utilizada?",
      "answer": "Can the packaging be recycled after use?",
      "wrong": [
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?",
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive.",
        "Is the service charge optional or compulsory?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pretendia encomendar um bolo para uma ocasião especial.",
      "pt": "Pretendia encomendar um bolo para uma ocasião especial.",
      "answer": "I intended to order a cake for a special occasion.",
      "wrong": [
        "Can you tell me the conditions for cancelling an order?",
        "It is important to maintain the cold chain during transport.",
        "We request confirmation of the number of guests by Friday.",
        "If there is a cancellation, we would appreciate being notified.",
        "We booked a place outdoors, but it started to rain.",
        "I would appreciate an indication of the expected waiting time.",
        "I would like to know what the house specialities are.",
        "Could the preparation of this dish involve contact with nuts?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Pode indicar-me as condições para cancelar uma encomenda?",
      "pt": "Pode indicar-me as condições para cancelar uma encomenda?",
      "answer": "Can you tell me the conditions for cancelling an order?",
      "wrong": [
        "It is important to maintain the cold chain during transport.",
        "We request confirmation of the number of guests by Friday.",
        "If there is a cancellation, we would appreciate being notified.",
        "We booked a place outdoors, but it started to rain.",
        "I would appreciate an indication of the expected waiting time.",
        "I would like to know what the house specialities are.",
        "Could the preparation of this dish involve contact with nuts?",
        "It is essential that the meal does not contain shellfish."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Durante os fins de semana, convém reservar com antecedência.",
      "pt": "Durante os fins de semana, convém reservar com antecedência.",
      "answer": "At weekends, it is advisable to book in advance.",
      "wrong": [
        "We can prepare a proposal tailored to your budget.",
        "We can accommodate the guests' preferences with prior notice.",
        "The venue has a room reserved for private events.",
        "What side dish do you suggest for this dish?",
        "Which of these wines pairs best with the fish?",
        "What is the difference between the chef's two recommendations?",
        "I would prefer the milk to be served separately.",
        "The meat is more well cooked than I ordered."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O estabelecimento dá prioridade a fornecedores locais.",
      "pt": "O estabelecimento dá prioridade a fornecedores locais.",
      "answer": "The establishment prioritises local suppliers.",
      "wrong": [
        "Meal preparation follows strict hygiene procedures.",
        "Managing reservations helps avoid unnecessary queues.",
        "Is this fish wild-caught or farmed?",
        "Was the bread baked this morning?",
        "The puff pastry is nicely crisp.",
        "The meal fully met our expectations.",
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Os produtos que não são vendidos ao fim do dia são doados?",
      "pt": "Os produtos que não são vendidos ao fim do dia são doados?",
      "answer": "Are the products that are not sold at the end of the day donated?",
      "wrong": [
        "We had a reservation under the name Silva, but we arrived a little early.",
        "Would it be possible to adapt the dish without changing the flavour too much?",
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "Any changes to the number of participants should be communicated in good time.",
        "If you are satisfied with the experience, we will be delighted to welcome you again.",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A confeção das refeições segue procedimentos de higiene rigorosos.",
      "pt": "A confeção das refeições segue procedimentos de higiene rigorosos.",
      "answer": "Meal preparation follows strict hygiene procedures.",
      "wrong": [
        "Managing reservations helps avoid unnecessary queues.",
        "Is this fish wild-caught or farmed?",
        "Was the bread baked this morning?",
        "The puff pastry is nicely crisp.",
        "The meal fully met our expectations.",
        "At peak times, service becomes more demanding.",
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "É importante manter a cadeia de frio durante o transporte.",
      "pt": "É importante manter a cadeia de frio durante o transporte.",
      "answer": "It is important to maintain the cold chain during transport.",
      "wrong": [
        "We request confirmation of the number of guests by Friday.",
        "If there is a cancellation, we would appreciate being notified.",
        "We booked a place outdoors, but it started to rain.",
        "I would appreciate an indication of the expected waiting time.",
        "I would like to know what the house specialities are.",
        "Could the preparation of this dish involve contact with nuts?",
        "It is essential that the meal does not contain shellfish.",
        "Could you recommend a coffee with a less intense flavour?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A equipa tem de gerir os pedidos por ordem de chegada.",
      "pt": "A equipa tem de gerir os pedidos por ordem de chegada.",
      "answer": "The team must manage orders in the order in which they arrive.",
      "wrong": [
        "The team will be available to answer any questions about the menu.",
        "Please do not add salt, as I need to limit my intake.",
        "I would like to try a slice before taking the whole cake.",
        "The dish arrived cold; would it be possible to heat it up?",
        "I think we were charged for a drink we did not have.",
        "The waiter should inform the customer if any ingredient is unavailable.",
        "If you wish to organise a group dinner, we have a dedicated menu.",
        "The agreed conditions are set out in the quotation we sent."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Em horas de maior afluência, o serviço torna-se mais exigente.",
      "pt": "Em horas de maior afluência, o serviço torna-se mais exigente.",
      "answer": "At peak times, service becomes more demanding.",
      "wrong": [
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?",
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive.",
        "Is the service charge optional or compulsory?",
        "Can the packaging be recycled after use?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O empregado deve informar o cliente caso algum ingrediente esteja em falta.",
      "pt": "O empregado deve informar o cliente caso algum ingrediente esteja em falta.",
      "answer": "The waiter should inform the customer if any ingredient is unavailable.",
      "wrong": [
        "The agreed conditions are set out in the quotation we sent.",
        "We needed to change the booking from four to six people.",
        "Could we sit at a quieter table, away from the door?",
        "Is it possible to join two tables without obstructing the walkway?",
        "If no table is available, we can leave our contact details.",
        "Is the dish prepared to order or is it already cooked?",
        "I would like to replace the cheese with a lactose-free alternative.",
        "Is it possible to order a coffee brewed with less water?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A gestão das reservas permite evitar filas desnecessárias.",
      "pt": "A gestão das reservas permite evitar filas desnecessárias.",
      "answer": "Managing reservations helps avoid unnecessary queues.",
      "wrong": [
        "Is this fish wild-caught or farmed?",
        "Was the bread baked this morning?",
        "The puff pastry is nicely crisp.",
        "The meal fully met our expectations.",
        "Meal preparation follows strict hygiene procedures.",
        "The drinks service will be charged separately.",
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O responsável pela sala resolveu a situação com profissionalismo.",
      "pt": "O responsável pela sala resolveu a situação com profissionalismo.",
      "answer": "The dining room manager resolved the situation professionally.",
      "wrong": [
        "Is there an area with suitable wheelchair access?",
        "Could you explain what this starter consists of?",
        "Is there a typical regional dish worth trying?",
        "How many courses are in the tasting menu?",
        "Do you use separate utensils for gluten-free dishes?",
        "This decaffeinated coffee has quite a balanced flavour.",
        "The team's effort made our visit very pleasant.",
        "We thought the value for money was fair."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Caso pretendam organizar um jantar de grupo, temos uma ementa própria.",
      "pt": "Caso pretendam organizar um jantar de grupo, temos uma ementa própria.",
      "answer": "If you wish to organise a group dinner, we have a dedicated menu.",
      "wrong": [
        "Any changes to the number of participants should be communicated in good time.",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podemos preparar uma proposta ajustada ao vosso orçamento.",
      "pt": "Podemos preparar uma proposta ajustada ao vosso orçamento.",
      "answer": "We can prepare a proposal tailored to your budget.",
      "wrong": [
        "We can accommodate the guests' preferences with prior notice.",
        "The venue has a room reserved for private events.",
        "What side dish do you suggest for this dish?",
        "Which of these wines pairs best with the fish?",
        "What is the difference between the chef's two recommendations?",
        "I would prefer the milk to be served separately.",
        "The meat is more well cooked than I ordered.",
        "Has there been a delay in preparing the starters?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Solicitamos a confirmação do número de convidados até sexta-feira.",
      "pt": "Solicitamos a confirmação do número de convidados até sexta-feira.",
      "answer": "We request confirmation of the number of guests by Friday.",
      "wrong": [
        "If there is a cancellation, we would appreciate being notified.",
        "We booked a place outdoors, but it started to rain.",
        "I would appreciate an indication of the expected waiting time.",
        "I would like to know what the house specialities are.",
        "Could the preparation of this dish involve contact with nuts?",
        "It is essential that the meal does not contain shellfish.",
        "Could you recommend a coffee with a less intense flavour?",
        "What is the origin of the beans you use here?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "As condições acordadas constam do orçamento enviado.",
      "pt": "As condições acordadas constam do orçamento enviado.",
      "answer": "The agreed conditions are set out in the quotation we sent.",
      "wrong": [
        "We needed to change the booking from four to six people.",
        "Could we sit at a quieter table, away from the door?",
        "Is it possible to join two tables without obstructing the walkway?",
        "If no table is available, we can leave our contact details.",
        "Is the dish prepared to order or is it already cooked?",
        "I would like to replace the cheese with a lactose-free alternative.",
        "Is it possible to order a coffee brewed with less water?",
        "What options do you have for people who prefer caffeine-free drinks?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Podemos acomodar as preferências dos convidados mediante aviso prévio.",
      "pt": "Podemos acomodar as preferências dos convidados mediante aviso prévio.",
      "answer": "We can accommodate the guests' preferences with prior notice.",
      "wrong": [
        "The venue has a room reserved for private events.",
        "What side dish do you suggest for this dish?",
        "Which of these wines pairs best with the fish?",
        "What is the difference between the chef's two recommendations?",
        "I would prefer the milk to be served separately.",
        "The meat is more well cooked than I ordered.",
        "Has there been a delay in preparing the starters?",
        "We intend to recommend this restaurant to our friends."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O espaço dispõe de uma sala reservada para eventos privados.",
      "pt": "O espaço dispõe de uma sala reservada para eventos privados.",
      "answer": "The venue has a room reserved for private events.",
      "wrong": [
        "What side dish do you suggest for this dish?",
        "Which of these wines pairs best with the fish?",
        "What is the difference between the chef's two recommendations?",
        "I would prefer the milk to be served separately.",
        "The meat is more well cooked than I ordered.",
        "Has there been a delay in preparing the starters?",
        "We intend to recommend this restaurant to our friends.",
        "Please correct the bill before we make the payment."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "O serviço de bebidas será contabilizado à parte.",
      "pt": "O serviço de bebidas será contabilizado à parte.",
      "answer": "The drinks service will be charged separately.",
      "wrong": [
        "Does the sauce contain any milk-derived ingredient?",
        "Is today's cake made with seasonal fruit?",
        "The presentation of the dish was impeccable.",
        "The combination of flavours pleasantly surprised us.",
        "The service was attentive without being intrusive.",
        "Is the service charge optional or compulsory?",
        "Can the packaging be recycled after use?",
        "At peak times, service becomes more demanding."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Eventuais alterações ao número de participantes devem ser comunicadas atempadamente.",
      "pt": "Eventuais alterações ao número de participantes devem ser comunicadas atempadamente.",
      "answer": "Any changes to the number of participants should be communicated in good time.",
      "wrong": [
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen.",
        "I had asked for the side dish separately, but it came mixed in.",
        "I do not want to cause inconvenience, but this glass is not clean.",
        "We would appreciate having the main courses brought out at the same time.",
        "Can you confirm whether the bread and appetisers were included in the bill?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "A equipa estará disponível para esclarecer quaisquer dúvidas sobre a ementa.",
      "pt": "A equipa estará disponível para esclarecer quaisquer dúvidas sobre a ementa.",
      "answer": "The team will be available to answer any questions about the menu.",
      "wrong": [
        "Please do not add salt, as I need to limit my intake.",
        "I would like to try a slice before taking the whole cake.",
        "The dish arrived cold; would it be possible to heat it up?",
        "I think we were charged for a drink we did not have.",
        "The team must manage orders in the order in which they arrive.",
        "Would it be possible to move our reservation forward by half an hour?",
        "We needed to change the booking from four to six people.",
        "Could we sit at a quieter table, away from the door?"
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    },
    {
      "prompt": "Se ficarem satisfeitos com a experiência, teremos todo o gosto em recebê-los novamente.",
      "pt": "Se ficarem satisfeitos com a experiência, teremos todo o gosto em recebê-los novamente.",
      "answer": "If you are satisfied with the experience, we will be delighted to welcome you again.",
      "wrong": [
        "We had a reservation under the name Silva, but we arrived a little early.",
        "Would it be possible to adapt the dish without changing the flavour too much?",
        "If you cannot guarantee the absence of the allergen, I would prefer to choose another dish.",
        "Are the products that are not sold at the end of the day donated?",
        "Would it be possible to move our reservation forward by half an hour?",
        "I would prefer something lighter, since we are still going out for dinner.",
        "I have a severe allergy; can you confirm the ingredients with the kitchen?",
        "Please explain the dietary restrictions to the person in charge of the kitchen."
      ],
      "topic": "Café",
      "kind": "meaning",
      "tip": "",
      "audio": ""
    }
  ]
};
