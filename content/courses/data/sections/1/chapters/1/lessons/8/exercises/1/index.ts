import { riceFlashCard } from "@/content/courses/items/flashcard/rice";
import { riceTeaTranslate } from "@/content/courses/items/translate/rice-tea";
import { ExerciseSet } from "@/types/course";

export const exerciseEight: ExerciseSet = {
  id: 8,
  xp: 10,
  difficulty: "easy",
  items: [riceTeaTranslate, riceFlashCard],
};