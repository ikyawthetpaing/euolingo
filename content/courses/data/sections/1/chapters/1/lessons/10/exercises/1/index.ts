import { tenFlashCard } from "@/content/courses/items/flashcard/ten";
import { nineTenTranslate } from "@/content/courses/items/translate/nine-ten";
import { ExerciseSet } from "@/types/course";

export const exerciseTen: ExerciseSet = {
  id: 10,
  xp: 10,
  difficulty: "easy",
  items: [nineTenTranslate, tenFlashCard],
};