// The 25 questions at each level are selected from the existing taught curriculum.
// Additional short phrases are exact extracts taught in Match the Item; use its recording lookup.
import { ARCADE_QUESTIONS, type ArcadeLevel } from "./arcade-content";
import { ITEM_MATCH_QUESTIONS } from "./item-match-content";
const selection: Record<ArcadeLevel, { arcade: string[]; item: string[] }> = {
  start: { arcade: ["Olá", "Obrigado", "Obrigada", "Adeus", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "água", "pão", "queijo", "sopa", "leite", "café", "açúcar", "Bilhete"], item: ["chá", "arroz", "peixe"] },
  smooth: { arcade: ["Já moro em Portugal há seis meses.", "Estou a tentar aprender português, mas ainda é difícil.", "O que é que me recomenda fazer por aqui?", "Combinado, encontramo-nos às oito horas.", "Sabe se há alguma farmácia ou supermercado por perto?", "Aceitam pagamento com cartão ou tem de ser em dinheiro?", "Pode dizer-me onde fica a paragem de autocarro mais próxima?", "Disseram-me que este restaurante era muito bom.", "Desculpe o atraso, houve muito trânsito no caminho.", "O meu telemóvel ficou sem bateria, pode ajudar-me?", "Acho que me perdi, pode mostrar-me o caminho no mapa?", "Há algum problema com o meu pedido, falta aqui um prato.", "Acho que vai chover mais tarde, é melhor levar o guarda-chuva.", "No próximo fim de semana gostava de ir passear a Sintra.", "Diverti-me imenso e a comida estava deliciosa.", "Se eu tiver tempo amanhã, passo por tua casa.", "Não sei se concordo com isso, mas compreendo o teu ponto.", "Tenho de ir embora agora, senão vou perder o comboio."], item: ["aprender português", "oito horas", "marcar uma consulta", "pagamento com cartão", "paragem de autocarro", "muito trânsito", "sem bateria"] },
  sturdy: { arcade: ["Gostaria que revíssemos os termos do contrato antes de avançarmos.", "Caso surja algum imprevisto, entrarei em contacto imediatamente.", "Ficou acordado que a entrega seria feita até ao final da semana.", "Precisamos de otimizar este processo para evitar desperdício de tempo.", "Agradeço desde já a sua disponibilidade para reunir comigo.", "Se eu soubesse que ia demorar tanto, teria saído mais cedo.", "Desde que faças a tua parte, não haverá qualquer problema.", "Por mais que tente, ainda me custa habituar ao sotaque daqui.", "Oxalá a situação se resolva o mais rapidamente possível.", "A menos que surjam objeções, daremos o projeto por concluído.", "Temos de encarar os factos, as coisas não correram como planeado.", "Vale mais prevenir do que remediar, por isso convém ter cuidado.", "Isso não faz o menor sentido, estás a ver as coisas ao contrário.", "No que toca a este assunto, prefiro manter-me neutro.", "Não vale a pena chorar sobre o leite derramado, temos de avançar.", "Estás a dar graxa ao chefe para ver se consegues uma promoção?", "Ficámos a ver navios, porque o fornecedor falhou o prazo.", "Não fiques a engolir sapos, diz claramente o que pensas.", "Aquela conversa foi só para inglês ver, nada vai mudar realmente.", "Calma, não ponhas a carroça à frente dos bois."], item: ["termos do contrato", "a entrega", "otimizar este processo", "faças a tua parte", "o fornecedor falhou o prazo"] },
};
type BuilderQuestion = { pt:string; prompt:string; answer:string; audio:string; topic:string };
export const WORD_BUILDER_QUESTIONS = Object.fromEntries(
  (Object.keys(selection) as ArcadeLevel[]).map(level => {
    const questions: BuilderQuestion[] = [
      ...selection[level].arcade.map(pt => {
        const q = ARCADE_QUESTIONS[level].find(q => q.pt === pt);
        if (!q) throw new Error("Missing taught Word Builder question: " + pt);
        return q;
      }),
      ...selection[level].item.map(pt => {
        const q = ITEM_MATCH_QUESTIONS[level].find(q => q.pt === pt);
        if (!q) throw new Error("Missing taught Word Builder phrase: " + pt);
        return {pt:q.pt,prompt:q.prompt,answer:q.answer,audio:q.audio,topic:level==="start"?"Food":"Taught phrases"};
      })
    ];
    if (questions.length !== 25 || new Set(questions.map(q => q.pt)).size !== 25) throw new Error("Word Builder requires 25 unique taught prompts at "+level);
    return [level,questions];
  })
) as Record<ArcadeLevel, BuilderQuestion[]>;
