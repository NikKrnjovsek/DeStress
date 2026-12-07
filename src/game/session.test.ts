import { describe, expect, it } from "vitest";
import type { GameSessionAction } from "../models/game";
import {
	createGameSession,
	gameSessionReducer,
	getSessionSummary,
	type GameSessionState,
} from "./session";

function play(state: GameSessionState, actions: GameSessionAction[]) {
	return actions.reduce(gameSessionReducer, state);
}

describe("createGameSession", () => {
	it("zahteva neprazne in edinstvene id-je", () => {
		expect(() =>
			createGameSession({ gameType: "matching", itemIds: [] }),
		).toThrow();
		expect(() =>
			createGameSession({ gameType: "matching", itemIds: ["a", " "] }),
		).toThrow();
		expect(() =>
			createGameSession({ gameType: "matching", itemIds: ["a", "a"] }),
		).toThrow();
	});

	it("začne brez rešenih elementov", () => {
		const summary = getSessionSummary(
			createGameSession({ gameType: "grammar", itemIds: ["a", "b"] }),
		);
		expect(summary).toMatchObject({
			resolvedCount: 0,
			totalCount: 2,
			progress: 0,
			isComplete: false,
			result: null,
		});
	});
});

describe("gameSessionReducer", () => {
	const start = () =>
		createGameSession({ gameType: "matching", itemIds: ["a", "b", "c"] });

	it("vse pravilno v prvem poskusu", () => {
		const state = play(start(), [
			{ type: "answer", itemId: "a", correct: true },
			{ type: "answer", itemId: "b", correct: true },
			{ type: "answer", itemId: "c", correct: true },
		]);
		expect(getSessionSummary(state).result).toEqual({
			gameType: "matching",
			totalItems: 3,
			firstTryCorrect: 3,
			rawIncorrectSubmissions: 0,
			firstAttemptErrorItems: 0,
			memoryMismatches: 0,
		});
	});

	it("napačen poskus šteje kot napaka elementa", () => {
		const state = play(start(), [
			{ type: "answer", itemId: "a", correct: false },
			{ type: "answer", itemId: "a", correct: false },
			{ type: "answer", itemId: "a", correct: true },
			{ type: "answer", itemId: "b", correct: true },
		]);
		const summary = getSessionSummary(state);
		expect(summary).toMatchObject({
			resolvedCount: 2,
			isComplete: false,
			rawIncorrectSubmissions: 2,
			firstAttemptErrorItems: 1,
			firstTryCorrect: 1,
			result: null,
		});

		const done = getSessionSummary(
			gameSessionReducer(state, {
				type: "answer",
				itemId: "c",
				correct: true,
			}),
		);
		expect(done.isComplete).toBe(true);
		expect(done.result).toMatchObject({
			firstTryCorrect: 2,
			firstAttemptErrorItems: 1,
		});
	});

	it("prezre neznane in že rešene elemente", () => {
		const state = play(start(), [
			{ type: "answer", itemId: "a", correct: true },
			{ type: "answer", itemId: "a", correct: false },
			{ type: "answer", itemId: "x", correct: false },
		]);
		expect(getSessionSummary(state)).toMatchObject({
			resolvedCount: 1,
			rawIncorrectSubmissions: 0,
			firstAttemptErrorItems: 0,
		});
	});

	it("po koncu igre se stanje ne spreminja več", () => {
		const done = play(
			createGameSession({ gameType: "grammar", itemIds: ["a"] }),
			[{ type: "answer", itemId: "a", correct: true }],
		);
		expect(
			gameSessionReducer(done, {
				type: "answer",
				itemId: "a",
				correct: false,
			}),
		).toBe(done);
	});

	it("spomin šteje samo pare in zgrešene poskuse", () => {
		const state = play(
			createGameSession({ gameType: "memory", itemIds: ["a", "b"] }),
			[
				{ type: "memory-mismatch" },
				{ type: "answer", itemId: "a", correct: false },
				{ type: "resolve-pair", itemId: "a" },
				{ type: "memory-mismatch" },
				{ type: "resolve-pair", itemId: "b" },
			],
		);
		expect(getSessionSummary(state).result).toEqual({
			gameType: "memory",
			totalItems: 2,
			firstTryCorrect: null,
			rawIncorrectSubmissions: 0,
			firstAttemptErrorItems: 0,
			memoryMismatches: 2,
		});
	});

	it("druge igre ne sprejmejo akcij spomina", () => {
		const state = play(start(), [
			{ type: "resolve-pair", itemId: "a" },
			{ type: "memory-mismatch" },
		]);
		expect(state).toEqual(start());
	});
});
