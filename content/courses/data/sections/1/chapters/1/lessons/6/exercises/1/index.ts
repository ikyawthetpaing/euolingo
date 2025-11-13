import { childFlashCard } from "@/content/courses/items/flashcard/child";
import { motherFatherTranslate } from "@/content/courses/items/translate/mother-father";
import { ExerciseSet } from "@/types/course";

export const exerciseSix: ExerciseSet = {
  id: 6,
  xp: 10,
  difficulty: "easy",
  items: [motherFatherTranslate, childFlashCard],
};