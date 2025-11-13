import { greetingsFlashCard } from "@/content/courses/items/flashcard/greetings";
import { greetingsTranslate } from "@/content/courses/items/translate/greetings";
import { ExerciseSet } from "@/types/course";

export const exerciseTwo: ExerciseSet = {
  id: 2,
  xp: 10,
  difficulty: "easy",
  items: [greetingsTranslate, greetingsFlashCard],
};