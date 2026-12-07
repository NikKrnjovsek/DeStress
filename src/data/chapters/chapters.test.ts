import { describe, expect, it } from "vitest";
import { chapters, isPartReady, partsById, TOTAL_PARTS } from ".";

describe("vsebina poglavij", () => {
	it("ima 9 poglavij po 4 dele z edinstvenimi id-ji", () => {
		expect(chapters).toHaveLength(9);
		expect(partsById.size).toBe(TOTAL_PARTS);
		chapters.forEach((chapter, index) => {
			expect(chapter.id).toBe(`ch${index + 1}`);
			expect(chapter.number).toBe(index + 1);
			expect(chapter.parts.map((part) => part.id)).toEqual(
				[1, 2, 3, 4].map((n) => `${chapter.id}-p${n}`),
			);
		});
	});

	for (const part of partsById.values()) {
		if (!isPartReady(part)) continue;

		it(`${part.id}: besede in vaje so veljavne`, () => {
			const wordIds = part.words.map((word) => word.id);
			expect(new Set(wordIds).size).toBe(wordIds.length);
			expect(new Set(part.words.map((w) => w.sl)).size).toBe(
				part.words.length,
			);
			for (const word of part.words) {
				expect(word.id.startsWith(`${part.id}-`)).toBe(true);
				expect(word.en.trim()).not.toBe("");
				expect(word.sl.trim()).not.toBe("");
			}

			const grammarIds = part.grammar.map((q) => q.id);
			expect(new Set(grammarIds).size).toBe(grammarIds.length);
			for (const question of part.grammar) {
				expect(question.sentence.split("___")).toHaveLength(2);
				expect(new Set(question.options).size).toBe(
					question.options.length,
				);
				expect(question.options).toContain(question.correctAnswer);
			}
		});
	}
});
