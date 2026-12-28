// MATCH THE ITEM: each prompt is an exact taught Study word, phrase or sentence.
// Scenes may be reused for a phrase and its source sentence, but never duplicated within a question.
import type { ArcadeLevel } from "./arcade-content";
import { portugueseAudioManifest } from "./portuguese-audio-manifest";
const normalize = (text:string) => text.trim().normalize("NFC").toLocaleLowerCase("pt-PT").replace(/[.!?…,;:]+$/u, "").replace(/\s+/g, " ");
const recordings = new Map(Object.entries(portugueseAudioManifest).map(([text,sources])=>[normalize(text),sources.feminine]));
export const ITEM_MATCH_RETRY_AUDIO = recordings.get(normalize("Tente outra vez.")) ?? "";
export type ItemScene = {id:string; kind:"photo"|"count"|"direction"; description:string; group:string; tile?:number; count?:number; direction?:string};
export type ItemQuestion = {pt:string; prompt:string; answer:string; audio:string; scene:ItemScene};
export const ITEM_MATCH_QUESTIONS: Record<ArcadeLevel, ItemQuestion[]> = {
  "start": [
    {
      "pt": "água",
      "prompt": "água",
      "answer": "water",
      "audio": "",
      "scene": {
        "id": "food-0",
        "kind": "photo",
        "description": "A glass of water",
        "group": "food",
        "tile": 0
      }
    },
    {
      "pt": "pão",
      "prompt": "pão",
      "answer": "bread",
      "audio": "",
      "scene": {
        "id": "food-1",
        "kind": "photo",
        "description": "A loaf of bread",
        "group": "food",
        "tile": 1
      }
    },
    {
      "pt": "queijo",
      "prompt": "queijo",
      "answer": "cheese",
      "audio": "",
      "scene": {
        "id": "food-2",
        "kind": "photo",
        "description": "A wedge of cheese",
        "group": "food",
        "tile": 2
      }
    },
    {
      "pt": "sopa",
      "prompt": "sopa",
      "answer": "soup",
      "audio": "",
      "scene": {
        "id": "food-3",
        "kind": "photo",
        "description": "A bowl of soup",
        "group": "food",
        "tile": 3
      }
    },
    {
      "pt": "leite",
      "prompt": "leite",
      "answer": "milk",
      "audio": "",
      "scene": {
        "id": "food-4",
        "kind": "photo",
        "description": "A bottle of milk",
        "group": "food",
        "tile": 4
      }
    },
    {
      "pt": "café",
      "prompt": "café",
      "answer": "coffee",
      "audio": "",
      "scene": {
        "id": "food-5",
        "kind": "photo",
        "description": "A cup of coffee",
        "group": "food",
        "tile": 5
      }
    },
    {
      "pt": "chá",
      "prompt": "chá",
      "answer": "tea",
      "audio": "",
      "scene": {
        "id": "food-6",
        "kind": "photo",
        "description": "A cup of tea",
        "group": "food",
        "tile": 6
      }
    },
    {
      "pt": "açúcar",
      "prompt": "açúcar",
      "answer": "sugar",
      "audio": "",
      "scene": {
        "id": "food-7",
        "kind": "photo",
        "description": "Sugar cubes",
        "group": "food",
        "tile": 7
      }
    },
    {
      "pt": "arroz",
      "prompt": "arroz",
      "answer": "rice",
      "audio": "",
      "scene": {
        "id": "food-8",
        "kind": "photo",
        "description": "A bowl of rice",
        "group": "food",
        "tile": 8
      }
    },
    {
      "pt": "peixe",
      "prompt": "peixe",
      "answer": "fish",
      "audio": "",
      "scene": {
        "id": "food-9",
        "kind": "photo",
        "description": "A fish on a plate",
        "group": "food",
        "tile": 9
      }
    },
    {
      "pt": "um",
      "prompt": "um",
      "answer": "one",
      "audio": "",
      "scene": {
        "id": "number-1",
        "kind": "count",
        "description": "1 dots",
        "group": "number",
        "count": 1
      }
    },
    {
      "pt": "dois",
      "prompt": "dois",
      "answer": "two",
      "audio": "",
      "scene": {
        "id": "number-2",
        "kind": "count",
        "description": "2 dots",
        "group": "number",
        "count": 2
      }
    },
    {
      "pt": "três",
      "prompt": "três",
      "answer": "three",
      "audio": "",
      "scene": {
        "id": "number-3",
        "kind": "count",
        "description": "3 dots",
        "group": "number",
        "count": 3
      }
    },
    {
      "pt": "quatro",
      "prompt": "quatro",
      "answer": "four",
      "audio": "",
      "scene": {
        "id": "number-4",
        "kind": "count",
        "description": "4 dots",
        "group": "number",
        "count": 4
      }
    },
    {
      "pt": "cinco",
      "prompt": "cinco",
      "answer": "five",
      "audio": "",
      "scene": {
        "id": "number-5",
        "kind": "count",
        "description": "5 dots",
        "group": "number",
        "count": 5
      }
    },
    {
      "pt": "seis",
      "prompt": "seis",
      "answer": "six",
      "audio": "",
      "scene": {
        "id": "number-6",
        "kind": "count",
        "description": "6 dots",
        "group": "number",
        "count": 6
      }
    },
    {
      "pt": "sete",
      "prompt": "sete",
      "answer": "seven",
      "audio": "",
      "scene": {
        "id": "number-7",
        "kind": "count",
        "description": "7 dots",
        "group": "number",
        "count": 7
      }
    },
    {
      "pt": "oito",
      "prompt": "oito",
      "answer": "eight",
      "audio": "",
      "scene": {
        "id": "number-8",
        "kind": "count",
        "description": "8 dots",
        "group": "number",
        "count": 8
      }
    },
    {
      "pt": "nove",
      "prompt": "nove",
      "answer": "nine",
      "audio": "",
      "scene": {
        "id": "number-9",
        "kind": "count",
        "description": "9 dots",
        "group": "number",
        "count": 9
      }
    },
    {
      "pt": "dez",
      "prompt": "dez",
      "answer": "ten",
      "audio": "",
      "scene": {
        "id": "number-10",
        "kind": "count",
        "description": "10 dots",
        "group": "number",
        "count": 10
      }
    },
    {
      "pt": "Bilhete",
      "prompt": "Bilhete",
      "answer": "ticket",
      "audio": "",
      "scene": {
        "id": "ticket",
        "kind": "photo",
        "description": "A public transport ticket",
        "group": "travel",
        "tile": 12
      }
    },
    {
      "pt": "À esquerda",
      "prompt": "À esquerda",
      "answer": "To the left",
      "audio": "",
      "scene": {
        "id": "left",
        "kind": "direction",
        "description": "Arrow pointing left",
        "group": "travel",
        "direction": "←"
      }
    },
    {
      "pt": "À direita",
      "prompt": "À direita",
      "answer": "To the right",
      "audio": "",
      "scene": {
        "id": "right",
        "kind": "direction",
        "description": "Arrow pointing right",
        "group": "travel",
        "direction": "→"
      }
    },
    {
      "pt": "O metro",
      "prompt": "O metro",
      "answer": "The metro",
      "audio": "",
      "scene": {
        "id": "metro",
        "kind": "photo",
        "description": "An underground metro train",
        "group": "travel",
        "tile": 10
      }
    },
    {
      "pt": "Preciso de um táxi",
      "prompt": "Preciso de um táxi",
      "answer": "I need a taxi",
      "audio": "",
      "scene": {
        "id": "taxi",
        "kind": "photo",
        "description": "A taxi",
        "group": "travel",
        "tile": 11
      }
    }
  ],
  "smooth": [
    {
      "pt": "Estou a tentar aprender português, mas ainda é difícil.",
      "prompt": "Estou a tentar aprender português, mas ainda é difícil.",
      "answer": "I am trying to learn Portuguese, but it is still difficult.",
      "audio": "",
      "scene": {
        "id": "smooth-0",
        "kind": "photo",
        "description": "A student studying with a language workbook and headphones",
        "group": "study",
        "tile": 0
      }
    },
    {
      "pt": "aprender português",
      "prompt": "aprender português",
      "answer": "learn Portuguese",
      "audio": "",
      "scene": {
        "id": "smooth-0",
        "kind": "photo",
        "description": "A student studying with a language workbook and headphones",
        "group": "study",
        "tile": 0
      }
    },
    {
      "pt": "Combinado, encontramo-nos às oito horas.",
      "prompt": "Combinado, encontramo-nos às oito horas.",
      "answer": "It is a deal; we will meet at eight o'clock.",
      "audio": "",
      "scene": {
        "id": "smooth-1",
        "kind": "photo",
        "description": "Two friends arranging a meeting at eight o’clock",
        "group": "time",
        "tile": 1
      }
    },
    {
      "pt": "oito horas",
      "prompt": "oito horas",
      "answer": "eight o’clock",
      "audio": "",
      "scene": {
        "id": "smooth-1",
        "kind": "photo",
        "description": "Two friends arranging a meeting at eight o’clock",
        "group": "time",
        "tile": 1
      }
    },
    {
      "pt": "Sabe se há alguma farmácia ou supermercado por perto?",
      "prompt": "Sabe se há alguma farmácia ou supermercado por perto?",
      "answer": "Do you know if there is a pharmacy or supermarket nearby?",
      "audio": "",
      "scene": {
        "id": "smooth-2",
        "kind": "photo",
        "description": "A pharmacy storefront",
        "group": "shop",
        "tile": 2
      }
    },
    {
      "pt": "farmácia",
      "prompt": "farmácia",
      "answer": "pharmacy",
      "audio": "",
      "scene": {
        "id": "smooth-2",
        "kind": "photo",
        "description": "A pharmacy storefront",
        "group": "shop",
        "tile": 2
      }
    },
    {
      "pt": "Queria marcar uma consulta / uma mesa para amanhã.",
      "prompt": "Queria marcar uma consulta / uma mesa para amanhã.",
      "answer": "I would like to book an appointment / a table for tomorrow.",
      "audio": "",
      "scene": {
        "id": "smooth-3",
        "kind": "photo",
        "description": "A person booking an appointment using a phone and calendar",
        "group": "booking",
        "tile": 3
      }
    },
    {
      "pt": "marcar uma consulta",
      "prompt": "marcar uma consulta",
      "answer": "book an appointment",
      "audio": "",
      "scene": {
        "id": "smooth-3",
        "kind": "photo",
        "description": "A person booking an appointment using a phone and calendar",
        "group": "booking",
        "tile": 3
      }
    },
    {
      "pt": "Aceitam pagamento com cartão ou tem de ser em dinheiro?",
      "prompt": "Aceitam pagamento com cartão ou tem de ser em dinheiro?",
      "answer": "Do you accept card payments or does it have to be cash?",
      "audio": "",
      "scene": {
        "id": "smooth-4",
        "kind": "photo",
        "description": "A customer paying with a card",
        "group": "payment",
        "tile": 4
      }
    },
    {
      "pt": "pagamento com cartão",
      "prompt": "pagamento com cartão",
      "answer": "card payment",
      "audio": "",
      "scene": {
        "id": "smooth-4",
        "kind": "photo",
        "description": "A customer paying with a card",
        "group": "payment",
        "tile": 4
      }
    },
    {
      "pt": "Pode dizer-me onde fica a paragem de autocarro mais próxima?",
      "prompt": "Pode dizer-me onde fica a paragem de autocarro mais próxima?",
      "answer": "Can you tell me where the nearest bus stop is?",
      "audio": "",
      "scene": {
        "id": "smooth-5",
        "kind": "photo",
        "description": "A person waiting at a bus stop",
        "group": "transport",
        "tile": 5
      }
    },
    {
      "pt": "paragem de autocarro",
      "prompt": "paragem de autocarro",
      "answer": "bus stop",
      "audio": "",
      "scene": {
        "id": "smooth-5",
        "kind": "photo",
        "description": "A person waiting at a bus stop",
        "group": "transport",
        "tile": 5
      }
    },
    {
      "pt": "Disseram-me que este restaurante era muito bom.",
      "prompt": "Disseram-me que este restaurante era muito bom.",
      "answer": "They told me this restaurant was very good.",
      "audio": "",
      "scene": {
        "id": "smooth-6",
        "kind": "photo",
        "description": "A restaurant storefront",
        "group": "restaurant",
        "tile": 6
      }
    },
    {
      "pt": "restaurante",
      "prompt": "restaurante",
      "answer": "restaurant",
      "audio": "",
      "scene": {
        "id": "smooth-6",
        "kind": "photo",
        "description": "A restaurant storefront",
        "group": "restaurant",
        "tile": 6
      }
    },
    {
      "pt": "Desculpe o atraso, houve muito trânsito no caminho.",
      "prompt": "Desculpe o atraso, houve muito trânsito no caminho.",
      "answer": "Sorry for the delay; there was a lot of traffic on the way.",
      "audio": "",
      "scene": {
        "id": "smooth-7",
        "kind": "photo",
        "description": "A traffic jam",
        "group": "traffic",
        "tile": 7
      }
    },
    {
      "pt": "muito trânsito",
      "prompt": "muito trânsito",
      "answer": "a lot of traffic",
      "audio": "",
      "scene": {
        "id": "smooth-7",
        "kind": "photo",
        "description": "A traffic jam",
        "group": "traffic",
        "tile": 7
      }
    },
    {
      "pt": "O meu telemóvel ficou sem bateria, pode ajudar-me?",
      "prompt": "O meu telemóvel ficou sem bateria, pode ajudar-me?",
      "answer": "My phone ran out of battery; can you help me?",
      "audio": "",
      "scene": {
        "id": "smooth-8",
        "kind": "photo",
        "description": "A mobile phone with an empty battery",
        "group": "phone",
        "tile": 8
      }
    },
    {
      "pt": "sem bateria",
      "prompt": "sem bateria",
      "answer": "out of battery",
      "audio": "",
      "scene": {
        "id": "smooth-8",
        "kind": "photo",
        "description": "A mobile phone with an empty battery",
        "group": "phone",
        "tile": 8
      }
    },
    {
      "pt": "Acho que me perdi, pode mostrar-me o caminho no mapa?",
      "prompt": "Acho que me perdi, pode mostrar-me o caminho no mapa?",
      "answer": "I think I am lost; can you show me the way on the map?",
      "audio": "",
      "scene": {
        "id": "smooth-9",
        "kind": "photo",
        "description": "A traveller asking for directions on a map",
        "group": "map",
        "tile": 9
      }
    },
    {
      "pt": "mapa",
      "prompt": "mapa",
      "answer": "map",
      "audio": "",
      "scene": {
        "id": "smooth-9",
        "kind": "photo",
        "description": "A traveller asking for directions on a map",
        "group": "map",
        "tile": 9
      }
    },
    {
      "pt": "Há algum problema com o meu pedido, falta aqui um prato.",
      "prompt": "Há algum problema com o meu pedido, falta aqui um prato.",
      "answer": "There is a problem with my order; a dish is missing.",
      "audio": "",
      "scene": {
        "id": "smooth-10",
        "kind": "photo",
        "description": "A customer with an empty place setting asking the waiter about a missing dish",
        "group": "restaurant",
        "tile": 10
      }
    },
    {
      "pt": "Acho que vai chover mais tarde, é melhor levar o guarda-chuva.",
      "prompt": "Acho que vai chover mais tarde, é melhor levar o guarda-chuva.",
      "answer": "I think it will rain later; it is better to take an umbrella.",
      "audio": "",
      "scene": {
        "id": "smooth-11",
        "kind": "photo",
        "description": "A person using an umbrella in the rain",
        "group": "weather",
        "tile": 11
      }
    },
    {
      "pt": "guarda-chuva",
      "prompt": "guarda-chuva",
      "answer": "umbrella",
      "audio": "",
      "scene": {
        "id": "smooth-11",
        "kind": "photo",
        "description": "A person using an umbrella in the rain",
        "group": "weather",
        "tile": 11
      }
    },
    {
      "pt": "Tenho de ir embora agora, senão vou perder o comboio.",
      "prompt": "Tenho de ir embora agora, senão vou perder o comboio.",
      "answer": "I have to leave now, otherwise I will miss the train.",
      "audio": "",
      "scene": {
        "id": "smooth-12",
        "kind": "photo",
        "description": "A passenger rushing towards a departing train",
        "group": "transport",
        "tile": 12
      }
    },
    {
      "pt": "comboio",
      "prompt": "comboio",
      "answer": "train",
      "audio": "",
      "scene": {
        "id": "smooth-12",
        "kind": "photo",
        "description": "A passenger rushing towards a departing train",
        "group": "transport",
        "tile": 12
      }
    }
  ],
  "sturdy": [
    {
      "pt": "Gostaria que revíssemos os termos do contrato antes de avançarmos.",
      "prompt": "Gostaria que revíssemos os termos do contrato antes de avançarmos.",
      "answer": "I would like us to review the contract terms before moving forward.",
      "audio": "",
      "scene": {
        "id": "sturdy-0",
        "kind": "photo",
        "description": "Two people reviewing a contract",
        "group": "contract",
        "tile": 0
      }
    },
    {
      "pt": "termos do contrato",
      "prompt": "termos do contrato",
      "answer": "contract terms",
      "audio": "",
      "scene": {
        "id": "sturdy-0",
        "kind": "photo",
        "description": "Two people reviewing a contract",
        "group": "contract",
        "tile": 0
      }
    },
    {
      "pt": "Caso surja algum imprevisto, entrarei em contacto imediatamente.",
      "prompt": "Caso surja algum imprevisto, entrarei em contacto imediatamente.",
      "answer": "If an unexpected issue arises, I will contact you immediately.",
      "audio": "",
      "scene": {
        "id": "sturdy-1",
        "kind": "photo",
        "description": "A worried person telephoning about broken equipment",
        "group": "problem",
        "tile": 1
      }
    },
    {
      "pt": "algum imprevisto",
      "prompt": "algum imprevisto",
      "answer": "an unexpected issue",
      "audio": "",
      "scene": {
        "id": "sturdy-1",
        "kind": "photo",
        "description": "A worried person telephoning about broken equipment",
        "group": "problem",
        "tile": 1
      }
    },
    {
      "pt": "Ficou acordado que a entrega seria feita até ao final da semana.",
      "prompt": "Ficou acordado que a entrega seria feita até ao final da semana.",
      "answer": "It was agreed that delivery would be made by the end of the week.",
      "audio": "",
      "scene": {
        "id": "sturdy-2",
        "kind": "photo",
        "description": "A delivery worker handing over a parcel",
        "group": "delivery",
        "tile": 2
      }
    },
    {
      "pt": "a entrega",
      "prompt": "a entrega",
      "answer": "the delivery",
      "audio": "",
      "scene": {
        "id": "sturdy-2",
        "kind": "photo",
        "description": "A delivery worker handing over a parcel",
        "group": "delivery",
        "tile": 2
      }
    },
    {
      "pt": "Precisamos de otimizar este processo para evitar desperdício de tempo.",
      "prompt": "Precisamos de otimizar este processo para evitar desperdício de tempo.",
      "answer": "We need to optimise this process to avoid wasting time.",
      "audio": "",
      "scene": {
        "id": "sturdy-3",
        "kind": "photo",
        "description": "A worker organising a packing process efficiently",
        "group": "process",
        "tile": 3
      }
    },
    {
      "pt": "otimizar este processo",
      "prompt": "otimizar este processo",
      "answer": "optimise this process",
      "audio": "",
      "scene": {
        "id": "sturdy-3",
        "kind": "photo",
        "description": "A worker organising a packing process efficiently",
        "group": "process",
        "tile": 3
      }
    },
    {
      "pt": "Agradeço desde já a sua disponibilidade para reunir comigo.",
      "prompt": "Agradeço desde já a sua disponibilidade para reunir comigo.",
      "answer": "Thank you in advance for your availability to meet with me.",
      "audio": "",
      "scene": {
        "id": "sturdy-4",
        "kind": "photo",
        "description": "Two people meeting for a scheduled business meeting",
        "group": "meeting",
        "tile": 4
      }
    },
    {
      "pt": "reunir comigo",
      "prompt": "reunir comigo",
      "answer": "meet with me",
      "audio": "",
      "scene": {
        "id": "sturdy-4",
        "kind": "photo",
        "description": "Two people meeting for a scheduled business meeting",
        "group": "meeting",
        "tile": 4
      }
    },
    {
      "pt": "Se eu soubesse que ia demorar tanto, teria saído mais cedo.",
      "prompt": "Se eu soubesse que ia demorar tanto, teria saído mais cedo.",
      "answer": "If I had known it would take so long, I would have left earlier.",
      "audio": "",
      "scene": {
        "id": "sturdy-5",
        "kind": "photo",
        "description": "A person checking their watch in a long queue",
        "group": "delay",
        "tile": 5
      }
    },
    {
      "pt": "demorar tanto",
      "prompt": "demorar tanto",
      "answer": "take so long",
      "audio": "",
      "scene": {
        "id": "sturdy-5",
        "kind": "photo",
        "description": "A person checking their watch in a long queue",
        "group": "delay",
        "tile": 5
      }
    },
    {
      "pt": "Desde que faças a tua parte, não haverá qualquer problema.",
      "prompt": "Desde que faças a tua parte, não haverá qualquer problema.",
      "answer": "As long as you do your part, there will not be any problem.",
      "audio": "",
      "scene": {
        "id": "sturdy-6",
        "kind": "photo",
        "description": "Two colleagues each doing their part assembling furniture",
        "group": "team",
        "tile": 6
      }
    },
    {
      "pt": "faças a tua parte",
      "prompt": "faças a tua parte",
      "answer": "do your part",
      "audio": "",
      "scene": {
        "id": "sturdy-6",
        "kind": "photo",
        "description": "Two colleagues each doing their part assembling furniture",
        "group": "team",
        "tile": 6
      }
    },
    {
      "pt": "Por mais que tente, ainda me custa habituar ao sotaque daqui.",
      "prompt": "Por mais que tente, ainda me custa habituar ao sotaque daqui.",
      "answer": "No matter how hard I try, I still find the local accent difficult.",
      "audio": "",
      "scene": {
        "id": "sturdy-7",
        "kind": "photo",
        "description": "A person struggling to understand someone speaking",
        "group": "speech",
        "tile": 7
      }
    },
    {
      "pt": "sotaque daqui",
      "prompt": "sotaque daqui",
      "answer": "local accent",
      "audio": "",
      "scene": {
        "id": "sturdy-7",
        "kind": "photo",
        "description": "A person struggling to understand someone speaking",
        "group": "speech",
        "tile": 7
      }
    },
    {
      "pt": "A menos que surjam objeções, daremos o projeto por concluído.",
      "prompt": "A menos que surjam objeções, daremos o projeto por concluído.",
      "answer": "Unless objections arise, we will consider the project complete.",
      "audio": "",
      "scene": {
        "id": "sturdy-8",
        "kind": "photo",
        "description": "A team celebrating completion of a project",
        "group": "project",
        "tile": 8
      }
    },
    {
      "pt": "projeto por concluído",
      "prompt": "projeto por concluído",
      "answer": "project complete",
      "audio": "",
      "scene": {
        "id": "sturdy-8",
        "kind": "photo",
        "description": "A team celebrating completion of a project",
        "group": "project",
        "tile": 8
      }
    },
    {
      "pt": "Temos de encarar os factos, as coisas não correram como planeado.",
      "prompt": "Temos de encarar os factos, as coisas não correram como planeado.",
      "answer": "We have to face the facts; things did not go as planned.",
      "audio": "",
      "scene": {
        "id": "sturdy-9",
        "kind": "photo",
        "description": "A person studying failed plans and a broken model",
        "group": "problem",
        "tile": 9
      }
    },
    {
      "pt": "Vale mais prevenir do que remediar, por isso convém ter cuidado.",
      "prompt": "Vale mais prevenir do que remediar, por isso convém ter cuidado.",
      "answer": "It is better to be safe than sorry, so it is best to be careful.",
      "audio": "",
      "scene": {
        "id": "sturdy-10",
        "kind": "photo",
        "description": "A cyclist putting on a safety helmet",
        "group": "safety",
        "tile": 10
      }
    },
    {
      "pt": "ter cuidado",
      "prompt": "ter cuidado",
      "answer": "be careful",
      "audio": "",
      "scene": {
        "id": "sturdy-10",
        "kind": "photo",
        "description": "A cyclist putting on a safety helmet",
        "group": "safety",
        "tile": 10
      }
    },
    {
      "pt": "Ficámos a ver navios, porque o fornecedor falhou o prazo.",
      "prompt": "Ficámos a ver navios, porque o fornecedor falhou o prazo.",
      "answer": "We were left empty-handed because the supplier missed the deadline.",
      "audio": "",
      "scene": {
        "id": "sturdy-11",
        "kind": "photo",
        "description": "A worker waiting at an empty loading bay after a missed delivery deadline",
        "group": "delivery",
        "tile": 11
      }
    },
    {
      "pt": "o fornecedor falhou o prazo",
      "prompt": "o fornecedor falhou o prazo",
      "answer": "the supplier missed the deadline",
      "audio": "",
      "scene": {
        "id": "sturdy-11",
        "kind": "photo",
        "description": "A worker waiting at an empty loading bay after a missed delivery deadline",
        "group": "delivery",
        "tile": 11
      }
    },
    {
      "pt": "Não fiques a engolir sapos, diz claramente o que pensas.",
      "prompt": "Não fiques a engolir sapos, diz claramente o que pensas.",
      "answer": "Do not bite your tongue; say clearly what you think.",
      "audio": "",
      "scene": {
        "id": "sturdy-12",
        "kind": "photo",
        "description": "A person speaking frankly to a small discussion group",
        "group": "speech",
        "tile": 12
      }
    },
    {
      "pt": "diz claramente o que pensas",
      "prompt": "diz claramente o que pensas",
      "answer": "say clearly what you think",
      "audio": "",
      "scene": {
        "id": "sturdy-12",
        "kind": "photo",
        "description": "A person speaking frankly to a small discussion group",
        "group": "speech",
        "tile": 12
      }
    }
  ]
};
for (const questions of Object.values(ITEM_MATCH_QUESTIONS)) for (const question of questions) question.audio=recordings.get(normalize(question.pt))??"";
export function shuffleItems<T>(items: readonly T[]): T[] {
  const result = [...items];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
export function itemOptions(level: ArcadeLevel, question: ItemQuestion): ItemScene[] {
  const unique = [...new Map(ITEM_MATCH_QUESTIONS[level].map(q=>[q.scene.id,q.scene])).values()].filter(s=>s.id!==question.scene.id);
  const preferred = unique.filter(s=>level==="start"?s.group===question.scene.group:s.group!==question.scene.group);
  const first = shuffleItems(preferred).slice(0,5);
  return shuffleItems([question.scene,...first,...shuffleItems(unique.filter(s=>!first.some(p=>p.id===s.id))).slice(0,5-first.length)]);
}
