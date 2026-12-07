import type { ComponentType } from "react";
import type { Part } from "../../models/chapter";
import type { GameType } from "../../models/game";
import { isSpellable } from "../../game/spelling";
import { sample } from "../../utils/sample";
import BuildExercise from "./BuildExercise";
import GapFillExercise from "./GapFillExercise";
import ListenExercise from "./ListenExercise";
import MatchExercise from "./MatchExercise";
import MemoryExercise from "./MemoryExercise";
import SpellExercise from "./SpellExercise";
import type { ExerciseProps } from "./types";

interface Exercise {
	gameType: GameType;
	Component: ComponentType<ExerciseProps>;
	isReady: (part: Part) => boolean; // ali ima del dovolj vsebine za to vajo
}

export const EXERCISES_PER_PART = 4;

// Vsak del se začne s Poveži, da dijak najprej spozna besede.
const FIRST_EXERCISE: Exercise = {
	gameType: "matching",
	Component: MatchExercise,
	isReady: (part) => part.words.length >= 2,
};

// Iz teh vaj se naključno izberejo preostale.
const OTHER_EXERCISES: readonly Exercise[] = [
	{
		gameType: "spelling",
		Component: SpellExercise,
		isReady: (part) => part.words.some(isSpellable),
	},
	{
		gameType: "grammar",
		Component: GapFillExercise,
		isReady: (part) => part.grammar.length > 0,
	},
	{
		gameType: "build",
		Component: BuildExercise,
		isReady: (part) => part.sentences.length > 0,
	},
	{
		gameType: "listening",
		Component: ListenExercise,
		isReady: (part) => part.words.length >= 4,
	},
	{
		gameType: "memory",
		Component: MemoryExercise,
		isReady: (part) => part.words.length >= 4,
	},
];

// Vaje za eno reševanje dela: Poveži in 3 različne naključne vaje.
// Vsak klic vrne nov izbor.
export function pickPartExercises(part: Part): readonly Exercise[] {
	const others = OTHER_EXERCISES.filter((exercise) => exercise.isReady(part));
	return [FIRST_EXERCISE, ...sample(others, EXERCISES_PER_PART - 1)].filter(
		(exercise) => exercise.isReady(part),
	);
}
