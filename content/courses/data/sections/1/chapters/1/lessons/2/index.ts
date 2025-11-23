import { Lesson } from "@/types/course";

import { exerciseTwo } from "./exercises/1";

export const lessonTwo: Lesson = {
  id: 2,
  description: {
    en: "Greetings and politeness",
    ja: "あいさつと礼儀",
    my: "နှုတ်ခွန်းဆက်နှင့်ယဉ်ကျေးမှု",
    th: "คำทักทายและความสุภาพ",
    cn: "问候与礼貌",
    es: "Saludos y cortesía",
    fr: "Salutations et politesse",
    tw: "Nkyia ne obu",
    zu: "Ukubingelela nokuhlonipha",
    ha: "Gaisuwa da ladabi",
    sw: "Salamu na heshima",
    hi: "अभिवादन और शिष्टाचार",
    ru: "Приветствия и вежливость",
  },
  exercises: [exerciseTwo],
};