import discoverExampleContent from './discover-examples.json';

export type JourneyLevel = 'start'|'smooth'|'sturdy';
export type Pair = { pt:string; en:string; id:string };
export type JourneyUnit = { slug:string; title:string; description:string; words:Pair[]; sentences:Pair[] };
const pair = (entries:[string,string][], prefix:string):Pair[] => entries.map(([pt,en],i)=>({pt,en,id:`${prefix}${i}`}));
const unit = (slug:string,title:string,description:string,words:[string,string][],sentences:[string,string][]):JourneyUnit => ({slug,title,description,words:pair(words,'w'),sentences:pair(sentences,'s')});
// Original teaching sequence, using useful recorded European Portuguese vocabulary and sentences.
export const JOURNEY:Record<JourneyLevel,JourneyUnit[]> = {
 start:[
 unit('frequency','The first ten words','Say hello, respond and talk about here and now.',
 [["olá","hello"],["sim","yes"],["não","no"],["bem","well"],["aqui","here"],["hoje","today"],["casa","house"],["água","water"],["muito","very"],["agora","now"]],
 [["Olá, como está?","Hello, how are you?"],["Sim, estou bem.","Yes, I’m well."],["Não, obrigado.","No, thank you."],["Estou muito bem.","I’m very well."],["Estou aqui.","I’m here."],["Hoje estou em casa.","I’m at home today."],["A minha casa fica aqui.","My house is here."],["Queria água, por favor.","I’d like water, please."],["Está muito bom.","It’s very good."],["Agora vou para casa.","I’m going home now."]]),

 unit('food','At the café','Order food and drinks, and pay politely.',[
 ['chá','tea'],['pão','bread'],['Queijo','cheese'],['sopa','soup'],['leite','milk'],['café','coffee'],['Queria','I would like'],['conta','bill'],['cartão','card'],['açúcar','sugar']],[
 ['Queria leite e pão, por favor.','I would like milk and bread, please.'],['Queria um café, por favor.','I would like a coffee, please.'],['A conta, por favor.','The bill, please.'],['sem açúcar','without sugar'],['Pago com cartão','I’ll pay by card.'],['Quer tomar um café?','Would you like to have a coffee?']]),
 unit('numbers','Numbers & time','Learn one to ten and use numbers to arrange your day.',[
 ['um','one'],['dois','two'],['três','three'],['quatro','four'],['cinco','five'],['seis','six'],['sete','seven'],['oito','eight'],['nove','nine'],['dez','ten']],[
 ['É uma hora','It’s one o’clock.'],['São duas horas','It’s two o’clock.'],['Encontramo-nos às três','We’ll meet at three.'],['Acordo às sete','I wake up at seven.'],['Janto às oito','I have dinner at eight.'],['Que horas são?','What time is it?']]),
 unit('travel','Getting around','Find places, ask directions and buy tickets.',[
 ['Onde','Where'],['estação','station'],['bilhete','ticket'],['esquerda','left'],['direita','right'],['paragem','stop'],['Preciso','I need'],['Quanto','How much'],['Vou','I’m going'],['comboio','train']],[
 ['Onde fica a estação?','Where is the station?'],['Quanto custa o bilhete?','How much does the ticket cost?'],['Preciso de um táxi','I need a taxi.'],['Vire à esquerda','Turn left.'],['Vire à direita','Turn right.'],['É este o comboio?','Is this the train?']])
 ],
 smooth:[
 unit('frequency','Everyday conversation','Talk about what you want, know and can do.',
 [["quero","I want"],["posso","I can"],["tenho","I have"],["falar","to speak"],["saber","to know"],["gosto","I like"],["fácil","easy"],["melhor","better"],["sempre","always"],["talvez","perhaps"]],
 [["Quero falar contigo hoje.","I want to talk to you today."],["Posso ajudar agora.","I can help now."],["Tenho uma pergunta.","I have a question."],["É fácil falar contigo.","It’s easy to speak to you."],["Quero saber mais.","I want to know more."],["Gosto muito de café.","I really like coffee."],["Este exercício é fácil.","This exercise is easy."],["Hoje estou melhor.","I’m better today."],["Chego sempre cedo.","I always arrive early."],["Talvez amanhã seja melhor.","Perhaps tomorrow will be better."]]),

 unit('food','Dining & services','Make requests, pay, and resolve a problem.',[
 ['restaurante','restaurant'],['mesa','table'],['pagamento','payment'],['cartão','card'],['dinheiro','cash'],['pedido','order'],['prato','dish'],['falta','is missing'],['comida','food'],['deliciosa','delicious']],[
 ['Aceitam pagamento com cartão ou tem de ser em dinheiro?','Do you accept card payment or does it have to be cash?'],['Disseram-me que este restaurante era muito bom.','They told me this restaurant was very good.'],['Há algum problema com o meu pedido, falta aqui um prato.','There is a problem with my order; a dish is missing.'],['Diverti-me imenso e a comida estava deliciosa.','I had a great time and the food was delicious.']]),
 unit('numbers','Dates, arrangements & time','Arrange meetings and make plans around time.',[
 ['meses','months'],['horas','hours'],['Combinado','Agreed'],['tempo','time'],['próximo','next'],['semana','week'],['tarde','late / afternoon'],['agora','now'],['gostava','I would like'],['senão','otherwise']],[
 ['Combinado, encontramo-nos às oito horas.','Agreed, we’ll meet at eight o’clock.'],['No próximo fim de semana gostava de ir passear a Sintra.','Next weekend I would like to take a trip to Sintra.'],['Acho que vai chover mais tarde, é melhor levar o guarda-chuva.','I think it will rain later; it’s better to take an umbrella.'],['Tenho de ir embora agora, senão vou perder o comboio.','I have to leave now, otherwise I’ll miss the train.']]),
 unit('travel','Travel & solving problems','Find your way and ask someone to assist you.',[
 ['recomenda','you recommend'],['perto','nearby'],['paragem','stop'],['autocarro','bus'],['próxima','nearest'],['trânsito','traffic'],['caminho','way'],['telemóvel','mobile phone'],['bateria','battery'],['mapa','map']],[
 ['O que é que me recomenda fazer por aqui?','What do you recommend I do around here?'],['Pode dizer-me onde fica a paragem de autocarro mais próxima?','Can you tell me where the nearest bus stop is?'],['Desculpe o atraso, houve muito trânsito no caminho.','Sorry for the delay; there was a lot of traffic on the way.'],['O meu telemóvel ficou sem bateria, pode ajudar-me?','My phone ran out of battery; can you help me?'],['Acho que me perdi, pode mostrar-me o caminho no mapa?','I think I’m lost; can you show me the way on the map?']])
 ],
 sturdy:[
 unit('frequency','Linking ideas','Connect ideas, explain a choice and express a condition.',
 [["embora","although"],["apesar","in spite (of)"],["afinal","after all"],["caso","in case"],["assim","like this"],["porém","however"],["prever","to predict"],["aliás","in fact"],["logo","therefore"],["apenas","only"]],
 [["Embora seja tarde, ainda temos tempo.","Although it’s late, we still have time."],["Apesar da chuva, saí de casa.","In spite of the rain, I left home."],["Afinal, não era preciso pagar.","After all, there was no need to pay."],["Caso precise de ajuda, estou aqui.","In case you need help, I’m here."],["Se fizer assim, será mais fácil.","If you do it like this, it will be easier."],["Queria ir, porém já era tarde.","I wanted to go, however it was already late."],["É difícil prever o que vai acontecer.","It’s hard to predict what will happen."],["Aliás, já falei com ela sobre isso.","In fact, I’ve already spoken to her about it."],["Não há comboios, logo temos de ir de carro.","There are no trains, therefore we have to go by car."],["Temos apenas uma hora para decidir.","We only have an hour to decide."]]),

 unit('food','Professional & formal requests','Use polite structures for appointments, services and agreements.',[
 ['Gostaria','I would like'],['termos','terms'],['contrato','contract'],['antes','before'],['Agradeço','I appreciate'],['disponibilidade','availability'],['reunir','to meet'],['processo','process'],['evitar','to avoid'],['desperdício','waste']],[
 ['Gostaria que revíssemos os termos do contrato antes de avançarmos.','I would like us to review the contract terms before moving forward.'],['Agradeço desde já a sua disponibilidade para reunir comigo.','Thank you in advance for your availability to meet with me.'],['Precisamos de otimizar este processo para evitar desperdício de tempo.','We need to optimise this process to avoid wasting time.'],['A menos que surjam objeções, daremos o projeto por concluído.','Unless objections arise, we will consider the project complete.']]),
 unit('numbers','Time, deadlines & conditions','Use conditional language, time and deadlines.',[
 ['acordado','agreed'],['entrega','delivery'],['final','end'],['semana','week'],['soubesse','if I knew'],['demorar','to take time'],['cedo','early'],['faças','you do'],['parte','part'],['qualquer','any']],[
 ['Ficou acordado que a entrega seria feita até ao final da semana.','It was agreed that delivery would be made by the end of the week.'],['Se eu soubesse que ia demorar tanto, teria saído mais cedo.','If I had known it would take so long, I would have left earlier.'],['Desde que faças a tua parte, não haverá qualquer problema.','As long as you do your part, there will be no problem.'],['Caso surja algum imprevisto, entrarei em contacto imediatamente.','If an unexpected issue arises, I will contact you immediately.']]),
 unit('travel','Handling unexpected situations','Explain a difficulty, advise others and decide what to do next.',[
 ['imprevisto','unexpected issue'],['contacto','contact'],['imediatamente','immediately'],['problema','problem'],['cuidado','care'],['convém','it is advisable'],['tanto','so much'],['planeado','planned'],['avançar','to move forward'],['pena','worth / pity']],[
 ['Caso surja algum imprevisto, entrarei em contacto imediatamente.','If an unexpected issue arises, I will contact you immediately.'],['Vale mais prevenir do que remediar, por isso convém ter cuidado.','It’s better to be safe than sorry, so it’s best to be careful.'],['Se eu soubesse que ia demorar tanto, teria saído mais cedo.','If I had known it would take so long, I would have left earlier.'],['Temos de encarar os factos, as coisas não correram como planeado.','We have to face the facts; things did not go as planned.']])
 ]
};
export const EXTRAS:Record<JourneyLevel,JourneyUnit>={
 start:unit('greetings','Hello & everyday communication','Introduce yourself, be polite and ask for help.',[
 ['Olá','Hello'],['Bom dia','Good morning'],['Como está?','How are you?'],['Obrigado','Thank you (male speaker)'],['Obrigada','Thank you (female speaker)'],['Por favor','Please'],['Não','No'],['Sim','Yes'],['Desculpe','Excuse me'],['De nada','You’re welcome']],[
 ['Olá, bom dia.','Hello, good morning.'],['Chamo-me Ana','My name is Ana.'],['Não percebo.','I don’t understand.'],['Pode repetir, por favor?','Can you repeat, please?'],['Como se chama?','What is your name?'],['Muito obrigado pela ajuda','Thank you very much for the help.']]),
 smooth:unit('greetings','Everyday conversations','Talk about life, learning, opinions and plans.',[
 ['Já','already'],['moro','I live'],['há','there is / ago'],['aprender','to learn'],['ainda','still'],['hoje','today'],['contente','happy'],['concordo','I agree'],['compreendo','I understand'],['amanhã','tomorrow']],[
 ['Já moro em Portugal há seis meses.','I have been living in Portugal for six months.'],['Estou a tentar aprender português, mas ainda é difícil.','I am trying to learn Portuguese, but it is still difficult.'],['Não sei se concordo com isso, mas compreendo o teu ponto.','I don’t know if I agree, but I understand your point.'],['Se eu tiver tempo amanhã, passo por tua casa.','If I have time tomorrow, I’ll stop by your house.']]),
 sturdy:unit('greetings','Expressing opinions & feelings','Discuss viewpoints, experiences and hopes.',[
 ['tente','I try'],['sotaque','accent'],['situação','situation'],['possível','possible'],['factos','facts'],['sentido','sense'],['contrário','opposite'],['assunto','subject'],['prefiro','I prefer'],['claramente','clearly']],[
 ['Por mais que tente, ainda me custa habituar ao sotaque daqui.','No matter how hard I try, I still find the local accent difficult.'],['Oxalá a situação se resolva o mais rapidamente possível.','Hopefully the situation will be resolved as quickly as possible.'],['Temos de encarar os factos, as coisas não correram como planeado.','We have to face the facts; things did not go as planned.'],['No que toca a este assunto, prefiro manter-me neutro.','On this matter, I prefer to remain neutral.']])
};
export const STAGES = ['Discover','Recognise','Recall','Construct','Practise independently','Apply','Consolidate'] as const;
export const progressKey=(level:JourneyLevel,slug:string)=>`${level}:${slug}`;
export const canonical=(s:string)=>s.trim().normalize('NFC').toLocaleLowerCase('pt-PT').replace(/[.!?…,;:]+$/u,'').replace(/\s+/g,' ');
// Discover examples are teaching material only; they do not change quiz or sentence-builder pools.
const discoverExamples=new Map<string,Pair>(discoverExampleContent.map(entry=>[`${entry.level}:${canonical(entry.word)}`,{id:`example:${entry.level}:${canonical(entry.word)}`,pt:entry.pt,en:entry.en}]));
export function discoverExample(level:JourneyLevel,word:Pair,pool:Pair[]):Pair|undefined{
 const explicit=discoverExamples.get(`${level}:${canonical(word.pt)}`);if(explicit)return explicit;
 const tokens=(text:string)=>canonical(text).split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
 const target=tokens(word.pt);
 return pool.find(p=>{const parts=tokens(p.pt);return p.id.startsWith('s')&&parts.length>target.length&&parts.some((_,i)=>target.every((t,j)=>parts[i+j]===t));});
}
export const shuffle=<T,>(array:readonly T[]):T[]=>{const a=[...array];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// Four questions from every unit plus an extra word from each, with a fresh draw on a retry.
export function finalItems(level:JourneyLevel):Pair[]{
 const seen=new Set<string>(),result:Pair[]=[];
 for(const u of JOURNEY[level]){
  for(const [count,group] of [[3,u.words],[2,u.sentences]] as const){
   for(const p of shuffle(group.filter(p=>!seen.has(canonical(p.pt)))).slice(0,count)){
    seen.add(canonical(p.pt));result.push({...p,id:u.slug+':'+p.id});
   }
  }
 }
 return shuffle(result);
}
