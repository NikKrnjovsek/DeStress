import type { Part } from "../models/chapter";
import { sample } from "../utils/sample";
import { shuffle } from "../utils/shuffle";

// Ista beseda se lahko v povedi ponovi, zato ima vsaka svoj id.
export interface BuildToken {
	id: string;
	text: string;
}

export interface BuildQuestion {
	id: string;
	sentence: string;
	tokens: BuildToken[]; // premešane besede povedi
}

// Primerjamo besedilo in ne id-jev: zamenjani enaki besedi nista napaka.
export function isSentenceCorrect(
	sentence: string,
	tokens: readonly BuildToken[],
) {
	return tokens.map((token) => token.text).join(" ") === normalize(sentence);
}

export function createBuildQuestions(
	part: Part,
	count: number,
): BuildQuestion[] {
	const questions = part.sentences.map((sentence, index) => ({
		id: `${part.id}-s${index + 1}`,
		sentence,
	}));
	return sample(questions, count).map((question) => ({
		...question,
		tokens: scrambleWords(question.sentence),
	}));
}

function normalize(sentence: string) {
	return sentence.trim().split(/\s+/).join(" ");
}

function scrambleWords(sentence: string): BuildToken[] {
	const tokens = normalize(sentence)
		.split(" ")
		.map((text, index) => ({ id: `w${index}`, text }));
	if (new Set(tokens.map((token) => token.text)).size < 2) return tokens;

	// Premešane besede ne smejo biti že pravilna poved.
	let scrambled = shuffle(tokens);
	while (isSentenceCorrect(sentence, scrambled)) scrambled = shuffle(tokens);
	return scrambled;
}
