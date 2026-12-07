import type { Part } from "../models/chapter";
import { sample } from "../utils/sample";
import { shuffle } from "../utils/shuffle";

// Par sestavljata angleška in slovenska karta z istim wordId.
export interface MemoryCard {
	id: string;
	wordId: string;
	language: "en" | "sl";
	text: string;
}

export function createMemoryCards(part: Part, pairCount: number) {
	return shuffle(
		sample(part.words, pairCount).flatMap<MemoryCard>((word) => [
			{
				id: `${word.id}:en`,
				wordId: word.id,
				language: "en",
				text: word.en,
			},
			{
				id: `${word.id}:sl`,
				wordId: word.id,
				language: "sl",
				text: word.sl,
			},
		]),
	);
}
