import { eightFlashCard } from "@/content/courses/items/flashcard/eight";
import { sixSevenTranslate } from "@/content/courses/items/translate/six-seven";
import { ExerciseSet } from "@/types/course";

export const exerciseNine: ExerciseSet = {
  id: 9,
  xp: 10,
  difficulty: "easy",
  items: [sixSevenTranslate, eightFlashCard],
};