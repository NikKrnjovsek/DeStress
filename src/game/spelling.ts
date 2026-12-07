import type { Word } from "../models/word";
import { shuffle } from "../utils/shuffle";

// Logika vaje »Zapiši«: dijak vidi slovensko besedo in natipka angleško.

export const SPELLING_WORDS_PER_PART = 5;

// given = prva črka je dana, fixed = presledek, vezaj ali opuščaj (ni za tipkanje),
// letter = črka, ki jo dijak natipka.
export interface SpellSlot {
	char: string;
	kind: "given" | "fixed" | "letter";
}

export interface SpellTarget {
	prefix: string; // »to « pri glagolih je že izpisan
	slots: SpellSlot[];
	letterCount: number; // število črk za tipkanje
}

const LETTER = /\p{L}/u;

export function isLetter(char: string): boolean {
	return LETTER.test(char);
}

export function getSpellTarget(en: string): SpellTarget {
	const text = en.trim();
	const prefix = /^to\s/i.test(text) ? text.slice(0, 3) : "";
	let hasGiven = false;
	const slots = [...text.slice(prefix.length)].map((char): SpellSlot => {
		if (!isLetter(char)) return { char, kind: "fixed" };
		if (!hasGiven) {
			hasGiven = true;
			return { char, kind: "given" };
		}
		return { char, kind: "letter" };
	});
	return {
		prefix,
		slots,
		letterCount: slots.filter((slot) => slot.kind === "letter").length,
	};
}

// Beseda je primerna, če ima poleg dane prve črke vsaj dve črki za tipkanje.
export function isSpellable(word: Word): boolean {
	return getSpellTarget(word.en).letterCount >= 2;
}

export function pickSpellingWords(
	words: readonly Word[],
	count = SPELLING_WORDS_PER_PART,
): Word[] {
	return shuffle(words.filter(isSpellable)).slice(0, count);
}

// Črke, ki jih mora dijak natipkati (brez prve, presledkov in vezajev).
export function getExpectedLetters(target: SpellTarget): string[] {
	return target.slots
		.filter((slot) => slot.kind === "letter")
		.map((slot) => slot.char);
}

// Za vsako črko pove, ali je na pravem mestu. Velike črke ne štejejo.
export function checkLetters(
	expected: readonly string[],
	typed: readonly string[],
): boolean[] {
	return expected.map(
		(char, i) =>
			(typed[i] ?? "").toLocaleLowerCase("en") ===
			char.toLocaleLowerCase("en"),
	);
}

// Iz vnosa obdrži samo črke, v malih črkah.
export function lettersFromInput(value: string): string[] {
	return [...value].filter(isLetter).map((c) => c.toLocaleLowerCase("en"));
}
