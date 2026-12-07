// Napredek enega dela poglavja. Del je rešen, ko ima zapis.
export interface PartProgress {
	completedAt: string; // ISO datum prve rešitve
	bestScore: number; // najboljši delež pravilnih odgovorov (0–1)
}

export type PartProgressMap = Record<string, PartProgress>;

// Oblika v localStorage (ključ destress.progress.v1).
export interface StoredProgress {
	version: 1;
	parts: PartProgressMap;
}

// Kaj je šlo narobe pri branju shranjenega napredka (za sporočilo v UI).
export type ProgressIssue = "corrupted" | "unsupported-version" | null;
