import type { Part } from "../models/chapter";
import type { Word } from "../models/word";
import { sample } from "../utils/sample";
import { shuffle } from "../utils/shuffle";

export interface ListeningQuestion {
	word: Word;
	options: Word[];
}

const WRONG_OPTIONS = 3;

// Napačne možnosti so druge besede istega dela z drugačnim prevodom.
export function createListeningQuestions(
	part: Part,
	count: number,
): ListeningQuestion[] {
	return sample(part.words, count).map((word) => {
		const others = part.words.filter((other) => other.sl !== word.sl);
		return {
			word,
			options: shuffle([word, ...sample(others, WRONG_OPTIONS)]),
		};
	});
}
