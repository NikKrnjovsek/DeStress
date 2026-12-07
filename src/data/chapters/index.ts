import type { Chapter, Part } from "../../models/chapter";
import { ch1 } from "./ch1";
import { ch2 } from "./ch2";
import { ch3 } from "./ch3";
import { ch4 } from "./ch4";
import { ch5 } from "./ch5";
import { ch6 } from "./ch6";
import { ch7 } from "./ch7";
import { ch8 } from "./ch8";
import { ch9 } from "./ch9";

// Vsa poglavja iz učbenika Angleščina 1 (9 poglavij × 4 deli).
// Strani in igre berejo vsebino samo prek tega modula.
export const chapters: readonly Chapter[] = [
	ch1,
	ch2,
	ch3,
	ch4,
	ch5,
	ch6,
	ch7,
	ch8,
	ch9,
];

export const PARTS_PER_CHAPTER = 4;
export const TOTAL_PARTS = chapters.length * PARTS_PER_CHAPTER; // 36

export const chaptersById = new Map<string, Chapter>(
	chapters.map((chapter) => [chapter.id, chapter]),
);

export const partsById = new Map<string, Part>(
	chapters.flatMap((chapter) =>
		chapter.parts.map((part) => [part.id, part] as const),
	),
);

// Poglavje, ki mu del pripada (npr. "ch7-p1" → ch7).
const chapterByPartId = new Map<string, Chapter>(
	chapters.flatMap((chapter) =>
		chapter.parts.map((part) => [part.id, chapter] as const),
	),
);

export function getChapterOfPart(partId: string): Chapter | undefined {
	return chapterByPartId.get(partId);
}

// Del ima vsebino za vaje (prazni deli se v UI lahko označijo »kmalu«).
export function isPartReady(part: Part): boolean {
	return part.words.length > 0 && part.grammar.length > 0;
}

// Vsi deli po vrsti (poglavje 1 del 1 … poglavje 9 del 4).
const allParts: readonly Part[] = chapters.flatMap((chapter) => chapter.parts);

// Naslednji del z vsebino za podanim delom (za gumb »Naslednji del«).
export function getNextReadyPart(partId: string): Part | undefined {
	const index = allParts.findIndex((part) => part.id === partId);
	if (index === -1) return undefined;
	return allParts.slice(index + 1).find(isPartReady);
}

// Pot do reševanja dela, npr. /poglavje/7/del/ch7-p1.
export function getPartPath(part: Part): string {
	const chapter = getChapterOfPart(part.id);
	return chapter ? `/poglavje/${chapter.number}/del/${part.id}` : "/";
}

// Prvi del z vsebino, ki še ni rešen (za gumb »Nadaljuj«).
export function getFirstOpenPart(
	isDone: (partId: string) => boolean,
): Part | undefined {
	return allParts.find((part) => isPartReady(part) && !isDone(part.id));
}
