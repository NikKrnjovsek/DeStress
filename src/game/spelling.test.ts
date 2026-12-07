import { describe, expect, it } from "vitest";
import {
	checkLetters,
	getExpectedLetters,
	getSpellTarget,
	isSpellable,
	lettersFromInput,
	pickSpellingWords,
} from "./spelling";

describe("getSpellTarget", () => {
	it("prva črka je dana, ostale se tipkajo", () => {
		const target = getSpellTarget("journey");
		expect(target.prefix).toBe("");
		expect(target.slots[0]).toEqual({ char: "j", kind: "given" });
		expect(target.letterCount).toBe(6);
		expect(getExpectedLetters(target).join("")).toBe("ourney");
	});

	it("»to« pri glagolih je že izpisan", () => {
		const target = getSpellTarget("to pack");
		expect(target.prefix).toBe("to ");
		expect(target.slots[0]).toEqual({ char: "p", kind: "given" });
		expect(getExpectedLetters(target).join("")).toBe("ack");
	});

	it("presledki, vezaji in opuščaji se ne tipkajo", () => {
		const target = getSpellTarget("dry-cured ham");
		expect(target.slots.filter((s) => s.kind === "fixed")).toEqual([
			{ char: "-", kind: "fixed" },
			{ char: " ", kind: "fixed" },
		]);
		expect(getExpectedLetters(target).join("")).toBe("rycuredham");
	});
});

describe("preverjanje", () => {
	it("velike črke ne štejejo", () => {
		expect(checkLetters([..."ourney"], [..."OURNEY"])).toEqual(
			Array(6).fill(true),
		);
	});

	it("pove, katere črke so na pravem mestu", () => {
		expect(checkLetters([..."ourney"], [..."urney"])).toEqual([
			false,
			false,
			false,
			false,
			false,
			false,
		]);
		expect(checkLetters([..."ourney"], [..."ournay"])).toEqual([
			true,
			true,
			true,
			true,
			false,
			true,
		]);
	});

	it("iz vnosa obdrži samo črke", () => {
		expect(lettersFromInput("Ou r-ney1")).toEqual([..."ourney"]);
	});
});

describe("izbira besed", () => {
	const words = [
		{ id: "a", en: "journey", sl: "potovanje" },
		{ id: "b", en: "to pack", sl: "pakirati" },
		{ id: "c", en: "ox", sl: "vol" },
		{ id: "d", en: "map", sl: "zemljevid" },
		{ id: "e", en: "ticket", sl: "vozovnica" },
		{ id: "f", en: "luggage", sl: "prtljaga" },
		{ id: "g", en: "passport", sl: "potni list" },
	];

	it("izbere 5 primernih besed brez ponavljanja", () => {
		expect(isSpellable(words[2])).toBe(false);
		const picked = pickSpellingWords(words);
		expect(picked).toHaveLength(5);
		expect(new Set(picked.map((w) => w.id)).size).toBe(5);
		expect(picked.map((w) => w.id)).not.toContain("c");
	});
});
