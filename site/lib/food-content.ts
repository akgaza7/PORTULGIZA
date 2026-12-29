import type { ArcadeLevel } from "./arcade-content";

type FoodEntry = {id:string; pt:string; en:string; order:string; englishOrder:string; atlas:string; cols:number; tile:number; group:string; note?:string};
const everyday = "food-everyday";
const extra = "food-extra";
const traditional = "food-portuguese";
export const FOOD_ENTRIES: FoodEntry[] = [
{id:"water",pt:"água",en:"water",order:"um copo de água",englishOrder:"a glass of water",atlas:everyday,cols:3,tile:0,group:"drinks"},
{id:"bread",pt:"pão",en:"bread",order:"um pouco de pão",englishOrder:"some bread",atlas:everyday,cols:3,tile:1,group:"bread"},
{id:"cheese",pt:"queijo",en:"cheese",order:"um pouco de queijo",englishOrder:"some cheese",atlas:everyday,cols:3,tile:2,group:"dairy"},
{id:"soup",pt:"sopa",en:"soup",order:"uma sopa",englishOrder:"a bowl of soup",atlas:everyday,cols:3,tile:3,group:"soup"},
{id:"milk",pt:"leite",en:"milk",order:"um copo de leite",englishOrder:"a glass of milk",atlas:everyday,cols:3,tile:4,group:"drinks"},
{id:"coffee",pt:"café",en:"coffee",order:"um café",englishOrder:"a coffee",atlas:everyday,cols:3,tile:5,group:"drinks"},
{id:"sugar",pt:"açúcar",en:"sugar",order:"um pouco de açúcar",englishOrder:"some sugar",atlas:everyday,cols:3,tile:6,group:"pantry"},
{id:"nata",pt:"pastel de nata",en:"custard tart",order:"um pastel de nata",englishOrder:"a custard tart",atlas:everyday,cols:3,tile:7,group:"pastry",note:"A Portuguese egg custard tart in crisp puff pastry."},
{id:"apple",pt:"maçã",en:"apple",order:"uma maçã",englishOrder:"an apple",atlas:everyday,cols:3,tile:8,group:"fruit"},
{id:"tea",pt:"chá",en:"tea",order:"um chá",englishOrder:"a tea",atlas:extra,cols:2,tile:0,group:"drinks"},
{id:"rice",pt:"arroz",en:"rice",order:"uma porção de arroz",englishOrder:"a portion of rice",atlas:extra,cols:2,tile:1,group:"rice"},
{id:"fish",pt:"peixe",en:"fish",order:"um prato de peixe",englishOrder:"a fish dish",atlas:extra,cols:2,tile:2,group:"fish"},
{id:"oil",pt:"azeite",en:"olive oil",order:"um pouco de azeite",englishOrder:"some olive oil",atlas:traditional,cols:4,tile:0,group:"pantry"},
{id:"olives",pt:"azeitonas",en:"olives",order:"umas azeitonas",englishOrder:"some olives",atlas:traditional,cols:4,tile:1,group:"olives"},
{id:"cod",pt:"bacalhau à lagareiro",en:"roasted cod with olive oil",order:"bacalhau à lagareiro",englishOrder:"roasted cod with olive oil",atlas:traditional,cols:4,tile:2,group:"fish",note:"Cod with olive oil, garlic and potatoes."},
{id:"codcakes",pt:"pastéis de bacalhau",en:"salt cod fritters",order:"uns pastéis de bacalhau",englishOrder:"some salt cod fritters",atlas:traditional,cols:4,tile:3,group:"fried",note:"Small fritters of salt cod and potato."},
{id:"rissoles",pt:"rissóis de camarão",en:"prawn rissoles",order:"uns rissóis de camarão",englishOrder:"some prawn rissoles",atlas:traditional,cols:4,tile:4,group:"fried",note:"Half-moon pastries filled with prawn."},
{id:"octopus",pt:"polvo à lagareiro",en:"roasted octopus with olive oil",order:"polvo à lagareiro",englishOrder:"roasted octopus with olive oil",atlas:traditional,cols:4,tile:5,group:"octopus",note:"Tender octopus served with potatoes and olive oil."},
{id:"sardines",pt:"sardinhas assadas",en:"grilled sardines",order:"umas sardinhas assadas",englishOrder:"some grilled sardines",atlas:traditional,cols:4,tile:6,group:"fish",note:"A familiar favourite at Portuguese summer festivals."},
{id:"clams",pt:"amêijoas à Bulhão Pato",en:"clams with garlic and coriander",order:"amêijoas à Bulhão Pato",englishOrder:"clams with garlic and coriander",atlas:traditional,cols:4,tile:7,group:"shellfish",note:"Clams cooked with garlic, olive oil and coriander."},
{id:"espetada",pt:"espetada",en:"Madeiran beef skewer",order:"uma espetada",englishOrder:"a beef skewer",atlas:traditional,cols:4,tile:8,group:"meat",note:"A Madeiran dish of grilled beef on a skewer."},
{id:"pork",pt:"carne de porco à alentejana",en:"pork with clams",order:"carne de porco à alentejana",englishOrder:"pork with clams",atlas:traditional,cols:4,tile:9,group:"shellfish",note:"Pork, clams and potatoes combine land and sea."},
{id:"bolo",pt:"bolo do caco",en:"Madeiran flatbread",order:"um bolo do caco",englishOrder:"a Madeiran flatbread",atlas:traditional,cols:4,tile:10,group:"bread",note:"Round Madeiran bread often eaten with garlic butter."},
{id:"chicken",pt:"frango assado com piri-piri",en:"piri-piri roast chicken",order:"frango assado com piri-piri",englishOrder:"piri-piri roast chicken",atlas:traditional,cols:4,tile:11,group:"meat",note:"Roast or grilled chicken with a spicy chilli sauce."},
{id:"sponge",pt:"pão de ló",en:"Portuguese sponge cake",order:"uma fatia de pão de ló",englishOrder:"a slice of Portuguese sponge cake",atlas:traditional,cols:4,tile:12,group:"pastry",note:"A traditional light sponge cake with regional variations."}
];

function makeFoodQuestions(level:ArcadeLevel){
 return FOOD_ENTRIES.map(e=>{
 const pt=level==="start"?e.pt:level==="smooth"?`Queria ${e.order}, por favor.`:`Será que me pode trazer ${e.order}, por favor?`;
 const answer=level==="start"?e.en:level==="smooth"?`I would like ${e.englishOrder}, please.`:`Could you bring me ${e.englishOrder}, please?`;
 return {pt,prompt:pt,answer,audio:"",topic:"Food" as const,scene:{id:e.id,kind:"food",description:e.en,image:`/arcade-art/${e.atlas}.webp`,cols:e.cols,tile:e.tile,group:e.group}};
 });
}
export const FOOD_QUESTIONS={start:makeFoodQuestions("start"),smooth:makeFoodQuestions("smooth"),sturdy:makeFoodQuestions("sturdy")};
