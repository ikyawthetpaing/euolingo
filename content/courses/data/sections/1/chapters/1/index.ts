import { Chapter } from "@/types/course";

import { lessonOne } from "./lessons/1";
import { lessonTwo } from "./lessons/2";
import { lessonThree } from "./lessons/3";
import { lessonFour } from "./lessons/4";
import { lessonFive } from "./lessons/5";
import { lessonSix } from "./lessons/6";
import { lessonSeven } from "./lessons/7";
import { lessonEight } from "./lessons/8";
import { lessonNine } from "./lessons/9";
import { lessonTen } from "./lessons/10";

export const chapterOne: Chapter = {
  id: 1,
  title: {
    en: "Unit 1",
    ja: "ユニット1",
    my: "ယူနစ် ၁",
    th: "บทที่ 1",
    cn: "单元1",
    es: "Unidad 1",
    fr: "Unité 1",
    tw: "Yunit 1",
    zu: "Iyunithi 1",
    ha: "Naúri 1",
    sw: "Kitengo cha 1",
    hi: "यूनिट 1",
    ru: "Раздел 1",
  },
  description: {
    en: "Order food, describe people",
    ja: "食べ物を注文し、人々について説明する",
    my: "အစားအစာကို မှာယူပါ၊ လူများကို ဖော်ပြပါ။",
    th: "สั่งอาหารบรรยายคน",
    cn: "点菜、描述人",
    es: "Ordenar comida, describir personas.",
    fr: "Commander de la nourriture, décrire les gens",
    tw: "Di nsuo ne aduan ne wɔfo ho",
    zu: "Oda ukudla, chaza abantu",
    ha: "Oda abinci, bayyana mutane",
    sw: "Agiza chakula, eleza watu",
    hi: "खाना ऑर्डर करें, लोगों का वर्णन करें",
    ru: "Заказать еду, описать людей",
  },
  lessons: [
    lessonOne,
    lessonTwo,
    lessonThree,
    lessonFour,
    lessonFive,
    lessonSix,
    lessonSeven,
    lessonEight,
    lessonNine,
    lessonTen,
  ],
};
