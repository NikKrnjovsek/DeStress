import type { ComponentType } from "react";
import type { Part } from "../../models/chapter";
import BuildExercise from "./BuildExercise";
import GapFillExercise from "./GapFillExercise";
import ListenExercise from "./ListenExercise";
import MatchExercise from "./MatchExercise";
import MemoryExercise from "./MemoryExercise";
import SpellExercise from "./SpellExercise";
import { isSpellable } from "../../game/spelling";
import type { ExerciseProps } from "./types";

interface Exercise {
	slug: string; // pri dodatni vadbi zadnji del poti, npr. /poglavje/7/del/ch7-p1/spomin
	Component: ComponentType<ExerciseProps>;
	isReady: (part: Part) => boolean; // ali ima del dovolj vsebine za to vajo
}

// Vaje za zvezdico, v vrstnem redu reševanja. Veljajo za vse dele.
const EXERCISES: readonly Exercise[] = [
	{
		slug: "povezi",
		Component: MatchExercise,
		isReady: (part) => part.words.length >= 2,
	},
	{
		slug: "zapisi",
		Component: SpellExercise,
		isReady: (part) => part.words.some(isSpellable),
	},
	{
		slug: "dopolni",
		Component: GapFillExercise,
		isReady: (part) => part.grammar.length > 0,
	},
	{
		slug: "sestavi",
		Component: BuildExercise,
		isReady: (part) => part.sentences.length > 0,
	},
];

// Dodatna vadba: vsaka se rešuje posebej in ne vpliva na zvezdico.
const EXTRA_EXERCISES: readonly Exercise[] = [
	{
		slug: "poslusaj",
		Component: ListenExercise,
		isReady: (part) => part.words.length >= 4,
	},
	{
		slug: "spomin",
		Component: MemoryExercise,
		isReady: (part) => part.words.length >= 4,
	},
];

// Vaje, za katere ima del vsebino. Prazen seznam pomeni, da del še ni pripravljen.
export function getPartExercises(part: Part): readonly Exercise[] {
	return EXERCISES.filter((exercise) => exercise.isReady(part));
}

export function getExtraExercises(part: Part): readonly Exercise[] {
	return EXTRA_EXERCISES.filter((exercise) => exercise.isReady(part));
}
