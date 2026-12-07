import { describe, expect, it } from "vitest";
import { partsById } from "../../data/chapters";
import { EXERCISES_PER_PART, pickPartExercises } from "./exercises";

const RUNS = 200;

describe("pickPartExercises", () => {
	it("vsak del ima 4 različne vaje in začne s Poveži", () => {
		for (const part of partsById.values()) {
			const types = pickPartExercises(part).map((e) => e.gameType);
			expect(types).toHaveLength(EXERCISES_PER_PART);
			expect(new Set(types).size).toBe(EXERCISES_PER_PART);
			expect(types[0]).toBe("matching");
		}
	});

	it("vsak del lahko dobi vse ostale vaje, tudi Poslušaj in Spomin", () => {
		for (const part of partsById.values()) {
			const seen = new Set(
				Array.from({ length: RUNS }).flatMap(() =>
					pickPartExercises(part)
						.slice(1)
						.map((e) => e.gameType),
				),
			);
			expect([...seen].sort()).toEqual([
				"build",
				"grammar",
				"listening",
				"memory",
				"spelling",
			]);
		}
	});
});
