import { homeFlashCard } from "@/content/courses/items/flashcard/home";
import { foodWaterTranslate } from "@/content/courses/items/translate/food-water";
import { ExerciseSet } from "@/types/course";

export const exerciseThree: ExerciseSet = {
  id: 3,
  xp: 10,
  difficulty: "easy",
  items: [foodWaterTranslate, homeFlashCard],
};