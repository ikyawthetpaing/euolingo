import { drinkFlashCard } from "@/content/courses/items/flashcard/drink";
import { goComeTranslate } from "@/content/courses/items/translate/go-come";
import { ExerciseSet } from "@/types/course";

export const exerciseFour: ExerciseSet = {
  id: 4,
  xp: 10,
  difficulty: "easy",
  items: [goComeTranslate, drinkFlashCard],
};