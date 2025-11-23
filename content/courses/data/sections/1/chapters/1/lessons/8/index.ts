import { Lesson } from "@/types/course";

import { exerciseEight } from "./exercises/1";

export const lessonEight: Lesson = {
  id: 8,
  description: {
    en: "Food & drinks",
    ja: "食べ物と飲み物",
    my: "အစားအစာနှင့် သောက်သုံးစရာ",
    th: "อาหารและเครื่องดื่ม",
    cn: "食物与饮品",
    es: "Comida y bebidas",
    fr: "Nourriture et boissons",
    tw: "Aduan ne nsa",
    zu: "Ukudla neziphuzo",
    ha: "Abinci da abin sha",
    sw: "Chakula na vinywaji",
    hi: "भोजन और पेय",
    ru: "Еда и напитки",
  },
  exercises: [exerciseEight],
};