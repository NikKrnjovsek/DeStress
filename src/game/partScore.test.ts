import { describe, expect, it } from "vitest";
import { getPartScore } from "./partScore";

describe("getPartScore", () => {
	it("sešteje ocenjene vaje, spomin ne šteje", () => {
		expect(
			getPartScore([
				{
					gameType: "matching",
					totalItems: 10,
					firstTryCorrect: 8,
					rawIncorrectSubmissions: 3,
					firstAttemptErrorItems: 2,
					memoryMismatches: 0,
				},
				{
					gameType: "grammar",
					totalItems: 4,
					firstTryCorrect: 4,
					rawIncorrectSubmissions: 0,
					firstAttemptErrorItems: 0,
					memoryMismatches: 0,
				},
				{
					gameType: "memory",
					totalItems: 6,
					firstTryCorrect: null,
					rawIncorrectSubmissions: 0,
					firstAttemptErrorItems: 0,
					memoryMismatches: 5,
				},
			]),
		).toEqual({ correct: 12, total: 14, score: 12 / 14 });
	});

	it("brez ocenjenih vaj je rezultat 1", () => {
		expect(getPartScore([])).toEqual({ correct: 0, total: 0, score: 1 });
	});
});
