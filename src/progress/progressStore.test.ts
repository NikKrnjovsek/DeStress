import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	completePart,
	getChapterStars,
	getProgress,
	getTotalStars,
	importProgressText,
	isPartDone,
	resetProgress,
	serializeProgress,
	STORAGE_KEY,
	subscribeProgress,
} from "./progressStore";

function store(value: unknown) {
	localStorage.setItem(
		STORAGE_KEY,
		typeof value === "string" ? value : JSON.stringify(value),
	);
}

beforeEach(() => {
	localStorage.clear();
});

describe("branje napredka", () => {
	it("začne s praznim napredkom", () => {
		expect(getProgress()).toEqual({ parts: {}, issue: null });
		expect(getTotalStars()).toBe(0);
	});

	it("ob nespremenjenih podatkih vrne isti objekt", () => {
		store({ version: 1, parts: {} });
		expect(getProgress()).toBe(getProgress());
	});

	it("poškodovan JSON ne podre aplikacije", () => {
		store("{to ni json");
		expect(getProgress()).toEqual({ parts: {}, issue: "corrupted" });
	});

	it("napačna oblika je poškodovan napredek", () => {
		store({ lessons: { colours: { stars: 3 } } });
		expect(getProgress().issue).toBe("corrupted");
	});

	it("druga verzija začne s praznim napredkom", () => {
		store({
			version: 2,
			parts: { "ch7-p1": { completedAt: "2026-12-01", bestScore: 1 } },
		});
		expect(getProgress()).toEqual({
			parts: {},
			issue: "unsupported-version",
		});
	});

	it("preskoči neznane in poškodovane dele, ostale obdrži", () => {
		store({
			version: 1,
			parts: {
				"ch7-p1": {
					completedAt: "2026-12-01T10:00:00Z",
					bestScore: 0.5,
				},
				"ch99-p1": {
					completedAt: "2026-12-01T10:00:00Z",
					bestScore: 1,
				},
				"ch7-p2": { completedAt: "včeraj", bestScore: 1 },
				"ch7-p3": { completedAt: "2026-12-01T10:00:00Z", bestScore: 2 },
			},
		});
		expect(getProgress()).toEqual({
			parts: {
				"ch7-p1": {
					completedAt: "2026-12-01T10:00:00Z",
					bestScore: 0.5,
				},
			},
			issue: null,
		});
	});
});

describe("completePart", () => {
	it("prvič rešen del prinese zvezdico", () => {
		const now = new Date("2026-12-07T10:00:00Z");
		expect(completePart("ch7-p1", 0.75, now)).toEqual({
			newlyCompleted: true,
			improved: false,
			bestScore: 0.75,
			previousBestScore: null,
		});
		expect(isPartDone("ch7-p1")).toBe(true);
		expect(getProgress().parts["ch7-p1"]).toEqual({
			completedAt: now.toISOString(),
			bestScore: 0.75,
		});
		expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual({
			version: 1,
			parts: {
				"ch7-p1": { completedAt: now.toISOString(), bestScore: 0.75 },
			},
		});
	});

	it("ohrani najboljši rezultat in datum prve rešitve", () => {
		completePart("ch7-p1", 0.6, new Date("2026-12-01T10:00:00Z"));

		const better = completePart("ch7-p1", 0.9, new Date("2026-12-02"));
		expect(better).toMatchObject({
			newlyCompleted: false,
			improved: true,
			bestScore: 0.9,
			previousBestScore: 0.6,
		});

		const worse = completePart("ch7-p1", 0.3, new Date("2026-12-03"));
		expect(worse).toMatchObject({ improved: false, bestScore: 0.9 });
		expect(getProgress().parts["ch7-p1"]).toEqual({
			completedAt: "2026-12-01T10:00:00.000Z",
			bestScore: 0.9,
		});
	});

	it("zavrne neznan del in neveljaven rezultat", () => {
		expect(() => completePart("ch99-p1", 1)).toThrow();
		expect(() => completePart("ch7-p1", 1.5)).toThrow();
		expect(() => completePart("ch7-p1", Number.NaN)).toThrow();
		expect(getProgress().parts).toEqual({});
	});

	it("obvesti naročnike", () => {
		const listener = vi.fn();
		const unsubscribe = subscribeProgress(listener);
		completePart("ch7-p1", 1);
		expect(listener).toHaveBeenCalledTimes(1);
		unsubscribe();
		completePart("ch7-p2", 1);
		expect(listener).toHaveBeenCalledTimes(1);
	});
});

describe("zvezdice", () => {
	it("ena zvezdica za vsak rešen del", () => {
		completePart("ch7-p1", 0.2);
		completePart("ch7-p2", 1);
		completePart("ch7-p2", 0.5);
		completePart("ch8-p4", 1);

		expect(getChapterStars("ch7")).toBe(2);
		expect(getChapterStars("ch8")).toBe(1);
		expect(getChapterStars("ch1")).toBe(0);
		expect(getChapterStars("ch99")).toBe(0);
		expect(getTotalStars()).toBe(3);
	});

	it("vse rešeno poglavje ima 4 zvezdice", () => {
		for (const id of ["ch7-p1", "ch7-p2", "ch7-p3", "ch7-p4"]) {
			completePart(id, 1);
		}
		expect(getChapterStars("ch7")).toBe(4);
	});
});

describe("izvoz, uvoz in ponastavitev", () => {
	it("izvožen napredek se da uvoziti nazaj", () => {
		completePart("ch7-p1", 0.8);
		completePart("ch8-p2", 1);
		const exported = serializeProgress();

		resetProgress();
		expect(getTotalStars()).toBe(0);
		expect(localStorage.getItem(STORAGE_KEY)).toBeNull();

		expect(importProgressText(exported)).toEqual({
			ok: true,
			partCount: 2,
		});
		expect(getTotalStars()).toBe(2);
		expect(getProgress().parts["ch7-p1"].bestScore).toBe(0.8);
	});

	it("neveljavna datoteka ne spremeni napredka", () => {
		completePart("ch7-p1", 1);
		expect(importProgressText("hello")).toEqual({
			ok: false,
			reason: "invalid-file",
		});
		expect(
			importProgressText(JSON.stringify({ version: 3, parts: {} })),
		).toEqual({
			ok: false,
			reason: "unsupported-version",
		});
		expect(isPartDone("ch7-p1")).toBe(true);
	});
});
