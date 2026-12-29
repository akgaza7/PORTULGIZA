import type { ArcadeLevel } from "./arcade-content";
type Column={id:string;label:string;hint?:string;color?:string};
type Token={pt:string;en:string;token:string;category:string;position?:number;row?:number;color?:string};
type Stage={id:string;title:string;columns:Column[];rows:number;kind:"sort"|"sentence";tokens:Token[];sentences?:string[]};
const colors=[["green","verde","#40ca78"],["red","vermelho","#fe626f"],["blue","azul","#42a8ff"],["yellow","amarelo","#ffce46"],["purple","roxo","#a889f9"],["orange","laranja","#ff963b"]];
const numbers=[["1","um"],["2","dois"],["3","três"],["4","quatro"],["5","cinco"],["6","seis"]];
const rooms=[
 ["living","Sala","Living room",["sofá","sofa"],["candeeiro","lamp"],["televisão","television"]],
 ["kitchen","Cozinha","Kitchen",["frigorífico","fridge"],["forno","oven"],["panela","saucepan"]],
 ["bedroom","Quarto","Bedroom",["cama","bed"],["almofada","pillow"],["guarda-roupa","wardrobe"]],
 ["bathroom","Casa de banho","Bathroom",["toalha","towel"],["escova de dentes","toothbrush"],["duche","shower"]],
 ["garden","Jardim","Garden",["árvore","tree"],["flor","flower"],["regador","watering can"]]
] as const;
const grammar=[
 {id:"noun",label:"Nome",hint:"Noun",words:[["mesa","table"],["livro","book"],["casa","house"],["amigo","friend"],["cidade","city"]]},
 {id:"verb",label:"Verbo",hint:"Verb",words:[["comer","to eat"],["beber","to drink"],["falar","to speak"],["comprar","to buy"],["andar","to walk"]]}
];
const gender=[
 {id:"m",label:"O",hint:"Masculine",words:[["o pão","bread"],["o carro","car"],["o livro","book"],["o jardim","garden"],["o café","coffee"]]},
 {id:"f",label:"A",hint:"Feminine",words:[["a casa","house"],["a mesa","table"],["a escola","school"],["a água","water"],["a cidade","city"]]}
];
const sentences=[["Eu quero beber um café.","I want to drink a coffee."],["A Maria compra pão fresco.","Maria buys fresh bread."],["O João vai à escola.","João goes to school."]];
const colorStage:Stage={id:"colours",title:"Sort the colours",kind:"sort",rows:2,columns:colors.map(([id,label,color])=>({id,label,color})),tokens:colors.flatMap(([id,pt,color])=>Array.from({length:2},()=>({pt,en:id,token:pt,color,category:id})))};
const numberStage:Stage={id:"numbers",title:"Sort the numbers",kind:"sort",rows:3,columns:numbers.map(([id])=>({id,label:id})),tokens:numbers.flatMap(([id,pt])=>Array.from({length:id==="6"?3:2},()=>({pt,en:id,token:pt,category:id})))};
const roomsStage:Stage={id:"rooms",title:"Which room?",kind:"sort",rows:3,columns:rooms.map(([id,label,hint])=>({id,label,hint})),tokens:rooms.flatMap(([id,label,hint,...words])=>words.map(([pt,en])=>({pt,en,token:pt,category:id})))};
const grammarStage:Stage={id:"grammar",title:"Noun or verb?",kind:"sort",rows:5,columns:grammar.map(({id,label,hint})=>({id,label,hint})),tokens:grammar.flatMap(({id,words})=>words.map(([pt,en])=>({pt,en,token:pt,category:id})))};
const genderStage:Stage={id:"gender",title:"O or A?",kind:"sort",rows:5,columns:gender.map(({id,label,hint})=>({id,label,hint})),tokens:gender.flatMap(({id,words})=>words.map(([pt,en])=>({pt,en,token:pt.replace(/^[oa] /,""),category:id})))};
const sentenceStage:Stage={id:"sentences",title:"Build a sentence",kind:"sentence",rows:3,columns:Array.from({length:5},(_,i)=>({id:String(i),label:String(i+1)})),tokens:sentences.flatMap(([pt,en],row)=>pt.replace(/[.!?]$/,"").split(" ").map((word,position)=>({pt:word,en,token:word,category:String(position),row,position}))),sentences:sentences.map(([pt])=>pt)};
export const DROP_STAGES:Record<ArcadeLevel,Stage[]>={start:[colorStage,numberStage],smooth:[roomsStage,grammarStage],sturdy:[genderStage,sentenceStage]};
function questions(level:ArcadeLevel){return DROP_STAGES[level].flatMap(s=>s.tokens.map(t=>({pt:t.pt,prompt:s.kind==="sentence"?s.sentences![t.row!]:s.title+" · "+t.en,answer:t.en,audio:"",topic:s.kind==="sentence"?"Sentences":s.title,stage:s.id,category:t.category,token:t.token,color:t.color,row:t.row,position:t.position,scene:{id:t.category,description:t.en}})))}
export const DROP_QUESTIONS={start:questions("start"),smooth:questions("smooth"),sturdy:questions("sturdy")};
