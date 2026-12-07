import {
	chapters,
	chaptersById,
	partsById,
	PARTS_PER_CHAPTER,
} from "../data/chapters";
import type {
	PartProgress,
	PartProgressMap,
	ProgressIssue,
	StoredProgress,
} from "../models/progress";
import {
	isScore,
	parseStoredProgress,
	PROGRESS_VERSION,
} from "./progressValidation";

// Napredek se shrani samo v tem brskalniku.
// Komponente ne berejo localStorage neposredno, ampak le prek tega modula
// (ali prek kavlja useProgress, ki uporablja ta modul).
export const STORAGE_KEY = "destress.progress.v1";

export interface ProgressSnapshot {
	parts: PartProgressMap;
	// Ni null, če je bil shranjen napredek poškodovan ali starejše verzije
	// in smo začeli s praznim.
	issue: ProgressIssue;
}

const EMPTY: ProgressSnapshot = { parts: {}, issue: null };

// Če localStorage ni na voljo (npr. zasebni način), napredek velja za to sejo.
let memoryRaw: string | null = null;

function readRaw(): string | null {
	try {
		return localStorage.getItem(STORAGE_KEY);
	} catch {
		return memoryRaw;
	}
}

function writeRaw(raw: string | null): void {
	memoryRaw = raw;
	try {
		if (raw === null) localStorage.removeItem(STORAGE_KEY);
		else localStorage.setItem(STORAGE_KEY, raw);
	} catch {
		// ostane samo v pomnilniku
	}
}

function parseRaw(raw: string | null): ProgressSnapshot {
	if (raw === null) return EMPTY;
	let data: unknown;
	try {
		data = JSON.parse(raw);
	} catch {
		return { parts: {}, issue: "corrupted" };
	}
	const parsed = parseStoredProgress(data, (id) => partsById.has(id));
	return parsed.ok
		? { parts: parsed.parts, issue: null }
		: { parts: {}, issue: parsed.reason };
}

// useSyncExternalStore zahteva, da se ob nespremenjenih podatkih vrne isti
// objekt, zato zadnji rezultat shranimo glede na surov niz.
let cache: { raw: string | null; snapshot: ProgressSnapshot } | null = null;

export function getProgress(): ProgressSnapshot {
	const raw = readRaw();
	if (cache && cache.raw === raw) return cache.snapshot;
	const snapshot = parseRaw(raw);
	cache = { raw, snapshot };
	return snapshot;
}

const listeners = new Set<() => void>();

function notify(): void {
	for (const listener of listeners) listener();
}

// Naroči se na spremembe napredka. Dogodek storage pride, ko se napredek
// spremeni v drugem zavihku istega brskalnika.
export function subscribeProgress(listener: () => void): () => void {
	listeners.add(listener);
	const onStorage = (event: StorageEvent) => {
		if (event.key === STORAGE_KEY || event.key === null) listener();
	};
	window.addEventListener("storage", onStorage);
	return () => {
		listeners.delete(listener);
		window.removeEventListener("storage", onStorage);
	};
}

export function saveParts(parts: PartProgressMap): void {
	const stored: StoredProgress = { version: PROGRESS_VERSION, parts };
	writeRaw(JSON.stringify(stored));
	notify();
}

export interface CompletePartResult {
	newlyCompleted: boolean; // del je bil rešen prvič (+1 zvezdica)
	improved: boolean; // nov najboljši rezultat
	bestScore: number;
	previousBestScore: number | null;
}

// Zapiše rešen del. Zvezdica ostane, shrani se najboljši rezultat.
export function completePart(
	partId: string,
	score: number,
	now: Date = new Date(),
): CompletePartResult {
	if (!partsById.has(partId)) throw new Error(`Unknown part: ${partId}`);
	if (!isScore(score)) throw new Error("Score must be between 0 and 1.");

	// Vedno beremo shranjeno stanje, ker je aplikacija lahko odprta v več zavihkih.
	const { parts } = getProgress();
	const previous = parts[partId];
	const next: PartProgress = previous
		? {
				completedAt: previous.completedAt,
				bestScore: Math.max(previous.bestScore, score),
			}
		: { completedAt: now.toISOString(), bestScore: score };

	saveParts({ ...parts, [partId]: next });

	return {
		newlyCompleted: !previous,
		improved: previous !== undefined && score > previous.bestScore,
		bestScore: next.bestScore,
		previousBestScore: previous?.bestScore ?? null,
	};
}

export function isPartDone(
	partId: string,
	parts: PartProgressMap = getProgress().parts,
): boolean {
	return Object.hasOwn(parts, partId);
}

// Število zvezdic poglavja (0–4): ena za vsak rešen del.
export function getChapterStars(
	chapterId: string,
	parts: PartProgressMap = getProgress().parts,
): number {
	const chapter = chaptersById.get(chapterId);
	if (!chapter) return 0;
	const done = chapter.parts.filter((part) => isPartDone(part.id, parts));
	return Math.min(done.length, PARTS_PER_CHAPTER);
}

// Skupno število zvezdic (0–36).
export function getTotalStars(
	parts: PartProgressMap = getProgress().parts,
): number {
	return chapters.reduce(
		(sum, chapter) => sum + getChapterStars(chapter.id, parts),
		0,
	);
}

export const EXPORT_FILENAME = "destress-napredek.json";

// Napredek kot besedilo JSON (enaka oblika kot v localStorage).
export function serializeProgress(): string {
	const stored: StoredProgress = {
		version: PROGRESS_VERSION,
		parts: getProgress().parts,
	};
	return JSON.stringify(stored, null, 2);
}

// Prenese datoteko destress-napredek.json za prenos na drugo napravo.
export function exportProgress(): void {
	const blob = new Blob([serializeProgress()], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = EXPORT_FILENAME;
	document.body.append(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}

export type ImportResult =
	| { ok: true; partCount: number }
	| { ok: false; reason: "invalid-file" | "unsupported-version" };

// Preveri besedilo izvožene datoteke in z njim nadomesti trenutni napredek.
export function importProgressText(text: string): ImportResult {
	let data: unknown;
	try {
		data = JSON.parse(text);
	} catch {
		return { ok: false, reason: "invalid-file" };
	}
	const parsed = parseStoredProgress(data, (id) => partsById.has(id));
	if (!parsed.ok) {
		return {
			ok: false,
			reason:
				parsed.reason === "unsupported-version"
					? "unsupported-version"
					: "invalid-file",
		};
	}
	saveParts(parsed.parts);
	return { ok: true, partCount: Object.keys(parsed.parts).length };
}

export async function importProgress(file: Blob): Promise<ImportResult> {
	return importProgressText(await file.text());
}

// Pobriše ves napredek v tem brskalniku.
export function resetProgress(): void {
	writeRaw(null);
	notify();
}
