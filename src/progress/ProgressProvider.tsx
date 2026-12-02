import { useCallback, useMemo, useState, type ReactNode } from "react";
import { lessonsById } from "../data/lessons";
import { ProgressContext } from "../hooks/useProgress";
import type { GameResult } from "../models/game";
import { applyGameResult } from "./applyGameResult";
import { parseGameResult } from "./progressValidation";
import { loadProgress, saveLessonProgress } from "./progressStore";

export function ProgressProvider({ children }: { children: ReactNode }) {
	const [lessonProgress, setLessonProgress] = useState(loadProgress);

	const saveGame = useCallback(
		async (lessonId: string, result: GameResult) => {
			if (!lessonsById.has(lessonId)) throw new Error("Unknown lesson.");
			const attempt = parseGameResult(result);
			// Vedno beremo shranjeno stanje, ker je aplikacija lahko odprta v več zavihkih
			const previous = loadProgress()[lessonId];
			const { progress, saved } = applyGameResult(previous, attempt);
			setLessonProgress(saveLessonProgress(lessonId, progress));
			return saved;
		},
		[],
	);

	const value = useMemo(
		() => ({ lessonProgress, saveGame }),
		[lessonProgress, saveGame],
	);
	return <ProgressContext value={value}>{children}</ProgressContext>;
}
