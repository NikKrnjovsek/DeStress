import type { PartProgress, PartProgressMap } from "../models/progress";

// Podatki iz localStorage (ali iz uvožene datoteke) so lahko ročno spremenjeni
// ali iz starejše verzije, zato jih pred uporabo preverimo.

export const PROGRESS_VERSION = 1;

export function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isScore(value: unknown): value is number {
	return (
		typeof value === "number" &&
		Number.isFinite(value) &&
		value >= 0 &&
		value <= 1
	);
}

function isDate(value: unknown): value is string {
	return typeof value === "string" && Number.isFinite(Date.parse(value));
}

export function parsePartProgress(value: unknown): PartProgress | null {
	if (
		!isRecord(value) ||
		!isDate(value.completedAt) ||
		!isScore(value.bestScore)
	)
		return null;
	return { completedAt: value.completedAt, bestScore: value.bestScore };
}

export type ParsedProgress =
	| { ok: true; parts: PartProgressMap }
	| { ok: false; reason: "corrupted" | "unsupported-version" };

// Preveri celoten zapis { version, parts }. Neznane ali poškodovane dele
// preskočimo, ostali napredek ostane.
export function parseStoredProgress(
	data: unknown,
	knownPart: (partId: string) => boolean,
): ParsedProgress {
	if (!isRecord(data) || !isRecord(data.parts)) {
		return { ok: false, reason: "corrupted" };
	}
	if (data.version !== PROGRESS_VERSION) {
		return { ok: false, reason: "unsupported-version" };
	}
	const parts: PartProgressMap = {};
	for (const [partId, value] of Object.entries(data.parts)) {
		if (!knownPart(partId)) continue;
		const progress = parsePartProgress(value);
		if (progress) parts[partId] = progress;
	}
	return { ok: true, parts };
}
