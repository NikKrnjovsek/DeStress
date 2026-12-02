import { lessonsById } from "../data/lessons";
import type { LessonProgress, LessonProgressMap } from "../models/progress";
import { isRecord, parseLessonProgress } from "./progressValidation";

// Napredek se shrani samo v tem brskalniku.
// Komponente ne berejo localStorage neposredno, ampak le prek tega modula.
const STORAGE_KEY = "destress.progress";

interface StoredProgress {
	lessons: LessonProgressMap;
}

// Neveljavne ali neznane lekcije preskočimo, ostali napredek ostane.
export function loadProgress(): LessonProgressMap {
	const stored = readStoredProgress();
	if (!stored) return {};

	const lessons: LessonProgressMap = {};
	for (const [lessonId, progress] of Object.entries(stored.lessons)) {
		if (!lessonsById.has(lessonId)) continue;
		try {
			lessons[lessonId] = parseLessonProgress(progress);
		} catch {
			// poškodovan zapis ene lekcije ne pokvari ostalih
		}
	}
	return lessons;
}

export function saveLessonProgress(
	lessonId: string,
	progress: LessonProgress,
): LessonProgressMap {
	const lessons = { ...loadProgress(), [lessonId]: progress };
	const stored: StoredProgress = { lessons };
	localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
	return lessons;
}

function readStoredProgress(): { lessons: Record<string, unknown> } | null {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const data: unknown = JSON.parse(raw);
		return isRecord(data) && isRecord(data.lessons)
			? { lessons: data.lessons }
			: null;
	} catch {
		return null;
	}
}
