import type { ArcadeLevel } from "./arcade-content";
type QuestScene = {id:string;kind:"calendar"|"transport";description:string;group:string;label?:string;position?:number;image?:string;cols?:number;tile?:number};
export type QuestQuestion = {pt:string;answer:string;prompt:string;topic:string;audio:string;scene:QuestScene;sequence?:"days"|"months"|"date";spoken?:string};
export const CALENDAR_QUESTIONS: Record<ArcadeLevel,QuestQuestion[]> = {
  "start": [
    {
      "pt": "segunda-feira",
      "answer": "Monday",
      "prompt": "Place day 1 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-0",
        "kind": "calendar",
        "label": "segunda-feira",
        "description": "segunda-feira",
        "group": "days",
        "position": 0
      },
      "sequence": "days"
    },
    {
      "pt": "terça-feira",
      "answer": "Tuesday",
      "prompt": "Place day 2 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-1",
        "kind": "calendar",
        "label": "terça-feira",
        "description": "terça-feira",
        "group": "days",
        "position": 1
      },
      "sequence": "days"
    },
    {
      "pt": "quarta-feira",
      "answer": "Wednesday",
      "prompt": "Place day 3 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-2",
        "kind": "calendar",
        "label": "quarta-feira",
        "description": "quarta-feira",
        "group": "days",
        "position": 2
      },
      "sequence": "days"
    },
    {
      "pt": "quinta-feira",
      "answer": "Thursday",
      "prompt": "Place day 4 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-3",
        "kind": "calendar",
        "label": "quinta-feira",
        "description": "quinta-feira",
        "group": "days",
        "position": 3
      },
      "sequence": "days"
    },
    {
      "pt": "sexta-feira",
      "answer": "Friday",
      "prompt": "Place day 5 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-4",
        "kind": "calendar",
        "label": "sexta-feira",
        "description": "sexta-feira",
        "group": "days",
        "position": 4
      },
      "sequence": "days"
    },
    {
      "pt": "sábado",
      "answer": "Saturday",
      "prompt": "Place day 6 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-5",
        "kind": "calendar",
        "label": "sábado",
        "description": "sábado",
        "group": "days",
        "position": 5
      },
      "sequence": "days"
    },
    {
      "pt": "domingo",
      "answer": "Sunday",
      "prompt": "Place day 7 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-6",
        "kind": "calendar",
        "label": "domingo",
        "description": "domingo",
        "group": "days",
        "position": 6
      },
      "sequence": "days"
    },
    {
      "pt": "janeiro",
      "answer": "January",
      "prompt": "Place month 1 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-0",
        "kind": "calendar",
        "label": "janeiro",
        "description": "janeiro",
        "group": "months",
        "position": 0
      },
      "sequence": "months"
    },
    {
      "pt": "fevereiro",
      "answer": "February",
      "prompt": "Place month 2 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-1",
        "kind": "calendar",
        "label": "fevereiro",
        "description": "fevereiro",
        "group": "months",
        "position": 1
      },
      "sequence": "months"
    },
    {
      "pt": "março",
      "answer": "March",
      "prompt": "Place month 3 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-2",
        "kind": "calendar",
        "label": "março",
        "description": "março",
        "group": "months",
        "position": 2
      },
      "sequence": "months"
    },
    {
      "pt": "abril",
      "answer": "April",
      "prompt": "Place month 4 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-3",
        "kind": "calendar",
        "label": "abril",
        "description": "abril",
        "group": "months",
        "position": 3
      },
      "sequence": "months"
    },
    {
      "pt": "maio",
      "answer": "May",
      "prompt": "Place month 5 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-4",
        "kind": "calendar",
        "label": "maio",
        "description": "maio",
        "group": "months",
        "position": 4
      },
      "sequence": "months"
    },
    {
      "pt": "junho",
      "answer": "June",
      "prompt": "Place month 6 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-5",
        "kind": "calendar",
        "label": "junho",
        "description": "junho",
        "group": "months",
        "position": 5
      },
      "sequence": "months"
    },
    {
      "pt": "julho",
      "answer": "July",
      "prompt": "Place month 7 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-6",
        "kind": "calendar",
        "label": "julho",
        "description": "julho",
        "group": "months",
        "position": 6
      },
      "sequence": "months"
    },
    {
      "pt": "agosto",
      "answer": "August",
      "prompt": "Place month 8 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-7",
        "kind": "calendar",
        "label": "agosto",
        "description": "agosto",
        "group": "months",
        "position": 7
      },
      "sequence": "months"
    },
    {
      "pt": "setembro",
      "answer": "September",
      "prompt": "Place month 9 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-8",
        "kind": "calendar",
        "label": "setembro",
        "description": "setembro",
        "group": "months",
        "position": 8
      },
      "sequence": "months"
    },
    {
      "pt": "outubro",
      "answer": "October",
      "prompt": "Place month 10 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-9",
        "kind": "calendar",
        "label": "outubro",
        "description": "outubro",
        "group": "months",
        "position": 9
      },
      "sequence": "months"
    },
    {
      "pt": "novembro",
      "answer": "November",
      "prompt": "Place month 11 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-10",
        "kind": "calendar",
        "label": "novembro",
        "description": "novembro",
        "group": "months",
        "position": 10
      },
      "sequence": "months"
    },
    {
      "pt": "dezembro",
      "answer": "December",
      "prompt": "Place month 12 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-11",
        "kind": "calendar",
        "label": "dezembro",
        "description": "dezembro",
        "group": "months",
        "position": 11
      },
      "sequence": "months"
    },
    {
      "pt": "terça-feira",
      "answer": "Tuesday",
      "prompt": "Which day comes after Monday?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-1",
        "kind": "calendar",
        "label": "terça-feira",
        "description": "terça-feira",
        "group": "days",
        "position": 1
      },
      "sequence": "date",
      "spoken": "Que dia vem depois de segunda-feira?"
    },
    {
      "pt": "sábado",
      "answer": "Saturday",
      "prompt": "Which is the first day of the weekend?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-5",
        "kind": "calendar",
        "label": "sábado",
        "description": "sábado",
        "group": "days",
        "position": 5
      },
      "sequence": "date",
      "spoken": "Qual é o primeiro dia do fim de semana?"
    },
    {
      "pt": "março",
      "answer": "March",
      "prompt": "Which is the third month?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-2",
        "kind": "calendar",
        "label": "março",
        "description": "março",
        "group": "months",
        "position": 2
      },
      "sequence": "date",
      "spoken": "Qual é o terceiro mês do ano?"
    },
    {
      "pt": "dezembro",
      "answer": "December",
      "prompt": "Which is the last month of the year?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-11",
        "kind": "calendar",
        "label": "dezembro",
        "description": "dezembro",
        "group": "months",
        "position": 11
      },
      "sequence": "date",
      "spoken": "Qual é o último mês do ano?"
    },
    {
      "pt": "junho",
      "answer": "June",
      "prompt": "Which month comes after May?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-5",
        "kind": "calendar",
        "label": "junho",
        "description": "junho",
        "group": "months",
        "position": 5
      },
      "sequence": "date",
      "spoken": "Que mês vem depois de maio?"
    },
    {
      "pt": "domingo",
      "answer": "Sunday",
      "prompt": "Which day comes before Monday?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-6",
        "kind": "calendar",
        "label": "domingo",
        "description": "domingo",
        "group": "days",
        "position": 6
      },
      "sequence": "date",
      "spoken": "Que dia vem antes de segunda-feira?"
    }
  ],
  "smooth": [
    {
      "pt": "segunda-feira",
      "answer": "Monday",
      "prompt": "Place day 1 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-0",
        "kind": "calendar",
        "label": "segunda-feira",
        "description": "segunda-feira",
        "group": "days",
        "position": 0
      },
      "sequence": "days"
    },
    {
      "pt": "terça-feira",
      "answer": "Tuesday",
      "prompt": "Place day 2 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-1",
        "kind": "calendar",
        "label": "terça-feira",
        "description": "terça-feira",
        "group": "days",
        "position": 1
      },
      "sequence": "days"
    },
    {
      "pt": "quarta-feira",
      "answer": "Wednesday",
      "prompt": "Place day 3 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-2",
        "kind": "calendar",
        "label": "quarta-feira",
        "description": "quarta-feira",
        "group": "days",
        "position": 2
      },
      "sequence": "days"
    },
    {
      "pt": "quinta-feira",
      "answer": "Thursday",
      "prompt": "Place day 4 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-3",
        "kind": "calendar",
        "label": "quinta-feira",
        "description": "quinta-feira",
        "group": "days",
        "position": 3
      },
      "sequence": "days"
    },
    {
      "pt": "sexta-feira",
      "answer": "Friday",
      "prompt": "Place day 5 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-4",
        "kind": "calendar",
        "label": "sexta-feira",
        "description": "sexta-feira",
        "group": "days",
        "position": 4
      },
      "sequence": "days"
    },
    {
      "pt": "sábado",
      "answer": "Saturday",
      "prompt": "Place day 6 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-5",
        "kind": "calendar",
        "label": "sábado",
        "description": "sábado",
        "group": "days",
        "position": 5
      },
      "sequence": "days"
    },
    {
      "pt": "domingo",
      "answer": "Sunday",
      "prompt": "Place day 7 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-6",
        "kind": "calendar",
        "label": "domingo",
        "description": "domingo",
        "group": "days",
        "position": 6
      },
      "sequence": "days"
    },
    {
      "pt": "janeiro",
      "answer": "January",
      "prompt": "Place month 1 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-0",
        "kind": "calendar",
        "label": "janeiro",
        "description": "janeiro",
        "group": "months",
        "position": 0
      },
      "sequence": "months"
    },
    {
      "pt": "fevereiro",
      "answer": "February",
      "prompt": "Place month 2 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-1",
        "kind": "calendar",
        "label": "fevereiro",
        "description": "fevereiro",
        "group": "months",
        "position": 1
      },
      "sequence": "months"
    },
    {
      "pt": "março",
      "answer": "March",
      "prompt": "Place month 3 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-2",
        "kind": "calendar",
        "label": "março",
        "description": "março",
        "group": "months",
        "position": 2
      },
      "sequence": "months"
    },
    {
      "pt": "abril",
      "answer": "April",
      "prompt": "Place month 4 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-3",
        "kind": "calendar",
        "label": "abril",
        "description": "abril",
        "group": "months",
        "position": 3
      },
      "sequence": "months"
    },
    {
      "pt": "maio",
      "answer": "May",
      "prompt": "Place month 5 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-4",
        "kind": "calendar",
        "label": "maio",
        "description": "maio",
        "group": "months",
        "position": 4
      },
      "sequence": "months"
    },
    {
      "pt": "junho",
      "answer": "June",
      "prompt": "Place month 6 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-5",
        "kind": "calendar",
        "label": "junho",
        "description": "junho",
        "group": "months",
        "position": 5
      },
      "sequence": "months"
    },
    {
      "pt": "julho",
      "answer": "July",
      "prompt": "Place month 7 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-6",
        "kind": "calendar",
        "label": "julho",
        "description": "julho",
        "group": "months",
        "position": 6
      },
      "sequence": "months"
    },
    {
      "pt": "agosto",
      "answer": "August",
      "prompt": "Place month 8 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-7",
        "kind": "calendar",
        "label": "agosto",
        "description": "agosto",
        "group": "months",
        "position": 7
      },
      "sequence": "months"
    },
    {
      "pt": "setembro",
      "answer": "September",
      "prompt": "Place month 9 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-8",
        "kind": "calendar",
        "label": "setembro",
        "description": "setembro",
        "group": "months",
        "position": 8
      },
      "sequence": "months"
    },
    {
      "pt": "outubro",
      "answer": "October",
      "prompt": "Place month 10 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-9",
        "kind": "calendar",
        "label": "outubro",
        "description": "outubro",
        "group": "months",
        "position": 9
      },
      "sequence": "months"
    },
    {
      "pt": "novembro",
      "answer": "November",
      "prompt": "Place month 11 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-10",
        "kind": "calendar",
        "label": "novembro",
        "description": "novembro",
        "group": "months",
        "position": 10
      },
      "sequence": "months"
    },
    {
      "pt": "dezembro",
      "answer": "December",
      "prompt": "Place month 12 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-11",
        "kind": "calendar",
        "label": "dezembro",
        "description": "dezembro",
        "group": "months",
        "position": 11
      },
      "sequence": "months"
    },
    {
      "pt": "quinta-feira",
      "answer": "Thursday",
      "prompt": "Your appointment is two days after Tuesday. Which day?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-3",
        "kind": "calendar",
        "label": "quinta-feira",
        "description": "quinta-feira",
        "group": "days",
        "position": 3
      },
      "sequence": "date",
      "spoken": "A consulta é dois dias depois de terça-feira. Em que dia?"
    },
    {
      "pt": "agosto",
      "answer": "August",
      "prompt": "Your holiday is the month after July. Which month?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-7",
        "kind": "calendar",
        "label": "agosto",
        "description": "agosto",
        "group": "months",
        "position": 7
      },
      "sequence": "date",
      "spoken": "As férias são no mês a seguir a julho. Em que mês?"
    },
    {
      "pt": "segunda-feira",
      "answer": "Monday",
      "prompt": "Today is Sunday. What day is tomorrow?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-0",
        "kind": "calendar",
        "label": "segunda-feira",
        "description": "segunda-feira",
        "group": "days",
        "position": 0
      },
      "sequence": "date",
      "spoken": "Hoje é domingo. Que dia é amanhã?"
    },
    {
      "pt": "outubro",
      "answer": "October",
      "prompt": "Which month comes before November?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-9",
        "kind": "calendar",
        "label": "outubro",
        "description": "outubro",
        "group": "months",
        "position": 9
      },
      "sequence": "date",
      "spoken": "Que mês vem antes de novembro?"
    },
    {
      "pt": "abril",
      "answer": "April",
      "prompt": "Your course starts in the fourth month. Which month?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-3",
        "kind": "calendar",
        "label": "abril",
        "description": "abril",
        "group": "months",
        "position": 3
      },
      "sequence": "date",
      "spoken": "O curso começa no quarto mês. Em que mês?"
    },
    {
      "pt": "quarta-feira",
      "answer": "Wednesday",
      "prompt": "Yesterday was Tuesday. What day is today?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-2",
        "kind": "calendar",
        "label": "quarta-feira",
        "description": "quarta-feira",
        "group": "days",
        "position": 2
      },
      "sequence": "date",
      "spoken": "Ontem foi terça-feira. Que dia é hoje?"
    }
  ],
  "sturdy": [
    {
      "pt": "segunda-feira",
      "answer": "Monday",
      "prompt": "Place day 1 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-0",
        "kind": "calendar",
        "label": "segunda-feira",
        "description": "segunda-feira",
        "group": "days",
        "position": 0
      },
      "sequence": "days"
    },
    {
      "pt": "terça-feira",
      "answer": "Tuesday",
      "prompt": "Place day 2 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-1",
        "kind": "calendar",
        "label": "terça-feira",
        "description": "terça-feira",
        "group": "days",
        "position": 1
      },
      "sequence": "days"
    },
    {
      "pt": "quarta-feira",
      "answer": "Wednesday",
      "prompt": "Place day 3 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-2",
        "kind": "calendar",
        "label": "quarta-feira",
        "description": "quarta-feira",
        "group": "days",
        "position": 2
      },
      "sequence": "days"
    },
    {
      "pt": "quinta-feira",
      "answer": "Thursday",
      "prompt": "Place day 4 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-3",
        "kind": "calendar",
        "label": "quinta-feira",
        "description": "quinta-feira",
        "group": "days",
        "position": 3
      },
      "sequence": "days"
    },
    {
      "pt": "sexta-feira",
      "answer": "Friday",
      "prompt": "Place day 5 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-4",
        "kind": "calendar",
        "label": "sexta-feira",
        "description": "sexta-feira",
        "group": "days",
        "position": 4
      },
      "sequence": "days"
    },
    {
      "pt": "sábado",
      "answer": "Saturday",
      "prompt": "Place day 6 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-5",
        "kind": "calendar",
        "label": "sábado",
        "description": "sábado",
        "group": "days",
        "position": 5
      },
      "sequence": "days"
    },
    {
      "pt": "domingo",
      "answer": "Sunday",
      "prompt": "Place day 7 of the week",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-6",
        "kind": "calendar",
        "label": "domingo",
        "description": "domingo",
        "group": "days",
        "position": 6
      },
      "sequence": "days"
    },
    {
      "pt": "janeiro",
      "answer": "January",
      "prompt": "Place month 1 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-0",
        "kind": "calendar",
        "label": "janeiro",
        "description": "janeiro",
        "group": "months",
        "position": 0
      },
      "sequence": "months"
    },
    {
      "pt": "fevereiro",
      "answer": "February",
      "prompt": "Place month 2 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-1",
        "kind": "calendar",
        "label": "fevereiro",
        "description": "fevereiro",
        "group": "months",
        "position": 1
      },
      "sequence": "months"
    },
    {
      "pt": "março",
      "answer": "March",
      "prompt": "Place month 3 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-2",
        "kind": "calendar",
        "label": "março",
        "description": "março",
        "group": "months",
        "position": 2
      },
      "sequence": "months"
    },
    {
      "pt": "abril",
      "answer": "April",
      "prompt": "Place month 4 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-3",
        "kind": "calendar",
        "label": "abril",
        "description": "abril",
        "group": "months",
        "position": 3
      },
      "sequence": "months"
    },
    {
      "pt": "maio",
      "answer": "May",
      "prompt": "Place month 5 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-4",
        "kind": "calendar",
        "label": "maio",
        "description": "maio",
        "group": "months",
        "position": 4
      },
      "sequence": "months"
    },
    {
      "pt": "junho",
      "answer": "June",
      "prompt": "Place month 6 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-5",
        "kind": "calendar",
        "label": "junho",
        "description": "junho",
        "group": "months",
        "position": 5
      },
      "sequence": "months"
    },
    {
      "pt": "julho",
      "answer": "July",
      "prompt": "Place month 7 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-6",
        "kind": "calendar",
        "label": "julho",
        "description": "julho",
        "group": "months",
        "position": 6
      },
      "sequence": "months"
    },
    {
      "pt": "agosto",
      "answer": "August",
      "prompt": "Place month 8 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-7",
        "kind": "calendar",
        "label": "agosto",
        "description": "agosto",
        "group": "months",
        "position": 7
      },
      "sequence": "months"
    },
    {
      "pt": "setembro",
      "answer": "September",
      "prompt": "Place month 9 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-8",
        "kind": "calendar",
        "label": "setembro",
        "description": "setembro",
        "group": "months",
        "position": 8
      },
      "sequence": "months"
    },
    {
      "pt": "outubro",
      "answer": "October",
      "prompt": "Place month 10 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-9",
        "kind": "calendar",
        "label": "outubro",
        "description": "outubro",
        "group": "months",
        "position": 9
      },
      "sequence": "months"
    },
    {
      "pt": "novembro",
      "answer": "November",
      "prompt": "Place month 11 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-10",
        "kind": "calendar",
        "label": "novembro",
        "description": "novembro",
        "group": "months",
        "position": 10
      },
      "sequence": "months"
    },
    {
      "pt": "dezembro",
      "answer": "December",
      "prompt": "Place month 12 of the year",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-11",
        "kind": "calendar",
        "label": "dezembro",
        "description": "dezembro",
        "group": "months",
        "position": 11
      },
      "sequence": "months"
    },
    {
      "pt": "janeiro",
      "answer": "January",
      "prompt": "Your next appointment is two months after November. Which month?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-0",
        "kind": "calendar",
        "label": "janeiro",
        "description": "janeiro",
        "group": "months",
        "position": 0
      },
      "sequence": "date",
      "spoken": "A próxima consulta é dois meses depois de novembro. Em que mês?"
    },
    {
      "pt": "sexta-feira",
      "answer": "Friday",
      "prompt": "The meeting was moved from Wednesday to two days later. Which day?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-4",
        "kind": "calendar",
        "label": "sexta-feira",
        "description": "sexta-feira",
        "group": "days",
        "position": 4
      },
      "sequence": "date",
      "spoken": "A reunião foi adiada de quarta-feira para dois dias depois. Em que dia?"
    },
    {
      "pt": "novembro",
      "answer": "November",
      "prompt": "A year ends in one month. Which month is it now?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-10",
        "kind": "calendar",
        "label": "novembro",
        "description": "novembro",
        "group": "months",
        "position": 10
      },
      "sequence": "date",
      "spoken": "O ano acaba daqui a um mês. Em que mês estamos?"
    },
    {
      "pt": "terça-feira",
      "answer": "Tuesday",
      "prompt": "The deadline is the day before Wednesday. Which day?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-1",
        "kind": "calendar",
        "label": "terça-feira",
        "description": "terça-feira",
        "group": "days",
        "position": 1
      },
      "sequence": "date",
      "spoken": "O prazo termina na véspera de quarta-feira. Em que dia?"
    },
    {
      "pt": "setembro",
      "answer": "September",
      "prompt": "Which month is the first of the final four months of the year?",
      "topic": "Months of the year",
      "audio": "",
      "scene": {
        "id": "months-8",
        "kind": "calendar",
        "label": "setembro",
        "description": "setembro",
        "group": "months",
        "position": 8
      },
      "sequence": "date",
      "spoken": "Qual é o primeiro dos últimos quatro meses do ano?"
    },
    {
      "pt": "domingo",
      "answer": "Sunday",
      "prompt": "The train leaves three days after Thursday. Which day?",
      "topic": "Days of the week",
      "audio": "",
      "scene": {
        "id": "days-6",
        "kind": "calendar",
        "label": "domingo",
        "description": "domingo",
        "group": "days",
        "position": 6
      },
      "sequence": "date",
      "spoken": "O comboio parte três dias depois de quinta-feira. Em que dia?"
    }
  ]
};
export const TRANSPORT_QUESTIONS: Record<ArcadeLevel,QuestQuestion[]> = {
  "start": [
    {
      "pt": "carro",
      "answer": "car",
      "prompt": "carro",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-0",
        "kind": "transport",
        "description": "car",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 0
      }
    },
    {
      "pt": "autocarro",
      "answer": "bus",
      "prompt": "autocarro",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-1",
        "kind": "transport",
        "description": "bus",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 1
      }
    },
    {
      "pt": "comboio",
      "answer": "train",
      "prompt": "comboio",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-2",
        "kind": "transport",
        "description": "train",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 2
      }
    },
    {
      "pt": "elétrico",
      "answer": "tram",
      "prompt": "elétrico",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-3",
        "kind": "transport",
        "description": "tram",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 3
      }
    },
    {
      "pt": "bicicleta",
      "answer": "bicycle",
      "prompt": "bicicleta",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-4",
        "kind": "transport",
        "description": "bicycle",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 4
      }
    },
    {
      "pt": "mota",
      "answer": "motorbike",
      "prompt": "mota",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-5",
        "kind": "transport",
        "description": "motorbike",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 5
      }
    },
    {
      "pt": "avião",
      "answer": "plane",
      "prompt": "avião",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-6",
        "kind": "transport",
        "description": "plane",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 6
      }
    },
    {
      "pt": "barco",
      "answer": "boat",
      "prompt": "barco",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-7",
        "kind": "transport",
        "description": "boat",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 7
      }
    },
    {
      "pt": "camião",
      "answer": "lorry",
      "prompt": "camião",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-8",
        "kind": "transport",
        "description": "lorry",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 8
      }
    }
  ],
  "smooth": [
    {
      "pt": "Vou de carro para casa.",
      "answer": "I go home by car.",
      "prompt": "Vou de carro para casa.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-0",
        "kind": "transport",
        "description": "car",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 0
      }
    },
    {
      "pt": "Apanho o autocarro para o trabalho.",
      "answer": "I catch the bus to work.",
      "prompt": "Apanho o autocarro para o trabalho.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-1",
        "kind": "transport",
        "description": "bus",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 1
      }
    },
    {
      "pt": "Vou de comboio para o Porto.",
      "answer": "I am going to Porto by train.",
      "prompt": "Vou de comboio para o Porto.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-2",
        "kind": "transport",
        "description": "train",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 2
      }
    },
    {
      "pt": "Apanho o elétrico em Lisboa.",
      "answer": "I catch the tram in Lisbon.",
      "prompt": "Apanho o elétrico em Lisboa.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-3",
        "kind": "transport",
        "description": "tram",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 3
      }
    },
    {
      "pt": "Ando de bicicleta no parque.",
      "answer": "I ride a bicycle in the park.",
      "prompt": "Ando de bicicleta no parque.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-4",
        "kind": "transport",
        "description": "bicycle",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 4
      }
    },
    {
      "pt": "Ele vai de mota para o trabalho.",
      "answer": "He goes to work by motorbike.",
      "prompt": "Ele vai de mota para o trabalho.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-5",
        "kind": "transport",
        "description": "motorbike",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 5
      }
    },
    {
      "pt": "Vamos de avião para a Madeira.",
      "answer": "We are going to Madeira by plane.",
      "prompt": "Vamos de avião para a Madeira.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-6",
        "kind": "transport",
        "description": "plane",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 6
      }
    },
    {
      "pt": "Vamos atravessar o rio de barco.",
      "answer": "We are crossing the river by boat.",
      "prompt": "Vamos atravessar o rio de barco.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-7",
        "kind": "transport",
        "description": "boat",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 7
      }
    },
    {
      "pt": "O camião transporta mercadorias.",
      "answer": "The lorry carries goods.",
      "prompt": "O camião transporta mercadorias.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-8",
        "kind": "transport",
        "description": "lorry",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 8
      }
    }
  ],
  "sturdy": [
    {
      "pt": "O carro ficou estacionado junto à estação.",
      "answer": "The car was parked near the station.",
      "prompt": "O carro ficou estacionado junto à estação.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-0",
        "kind": "transport",
        "description": "car",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 0
      }
    },
    {
      "pt": "O autocarro para o centro passa de vinte em vinte minutos.",
      "answer": "The bus to the centre runs every twenty minutes.",
      "prompt": "O autocarro para o centro passa de vinte em vinte minutos.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-1",
        "kind": "transport",
        "description": "bus",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 1
      }
    },
    {
      "pt": "O comboio que liga Lisboa ao Porto parte da plataforma três.",
      "answer": "The train connecting Lisbon and Porto leaves from platform three.",
      "prompt": "O comboio que liga Lisboa ao Porto parte da plataforma três.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-2",
        "kind": "transport",
        "description": "train",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 2
      }
    },
    {
      "pt": "Se apanhar o elétrico, pode visitar o centro histórico.",
      "answer": "If you catch the tram, you can visit the historic centre.",
      "prompt": "Se apanhar o elétrico, pode visitar o centro histórico.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-3",
        "kind": "transport",
        "description": "tram",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 3
      }
    },
    {
      "pt": "Alugámos uma bicicleta para percorrer a ciclovia.",
      "answer": "We hired a bicycle to ride along the cycle path.",
      "prompt": "Alugámos uma bicicleta para percorrer a ciclovia.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-4",
        "kind": "transport",
        "description": "bicycle",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 4
      }
    },
    {
      "pt": "A mota ficou na oficina enquanto lhe arranjavam o motor.",
      "answer": "The motorbike stayed at the workshop while its engine was repaired.",
      "prompt": "A mota ficou na oficina enquanto lhe arranjavam o motor.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-5",
        "kind": "transport",
        "description": "motorbike",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 5
      }
    },
    {
      "pt": "O avião aterrou mais cedo do que estava previsto.",
      "answer": "The plane landed earlier than scheduled.",
      "prompt": "O avião aterrou mais cedo do que estava previsto.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-6",
        "kind": "transport",
        "description": "plane",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 6
      }
    },
    {
      "pt": "O barco que atravessa o Tejo parte do cais às nove.",
      "answer": "The boat crossing the Tagus departs from the quay at nine.",
      "prompt": "O barco que atravessa o Tejo parte do cais às nove.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-7",
        "kind": "transport",
        "description": "boat",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 7
      }
    },
    {
      "pt": "O camião de entregas teve de contornar o centro da cidade.",
      "answer": "The delivery lorry had to go around the city centre.",
      "prompt": "O camião de entregas teve de contornar o centro da cidade.",
      "topic": "Transport",
      "audio": "",
      "scene": {
        "id": "transport-8",
        "kind": "transport",
        "description": "lorry",
        "group": "transport",
        "image": "/arcade-art/transport-atlas.webp",
        "cols": 3,
        "tile": 8
      }
    }
  ]
};
