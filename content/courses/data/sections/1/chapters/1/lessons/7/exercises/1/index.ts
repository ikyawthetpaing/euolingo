import { goodFlashCard } from "@/content/courses/items/flashcard/good";
import { bigSmallTranslate } from "@/content/courses/items/translate/big-small";
import { ExerciseSet } from "@/types/course";

export const exerciseSeven: ExerciseSet = {
  id: 7,
  xp: 10,
  difficulty: "easy",
  items: [bigSmallTranslate, goodFlashCard],
};