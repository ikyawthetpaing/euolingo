import { numbersThreeFlashCard } from "@/content/courses/items/flashcard/numbers-three";
import { oneTwoTranslate } from "@/content/courses/items/translate/one-two";
import { ExerciseSet } from "@/types/course";

export const exerciseFive: ExerciseSet = {
  id: 5,
  xp: 10,
  difficulty: "easy",
  items: [oneTwoTranslate, numbersThreeFlashCard],
};