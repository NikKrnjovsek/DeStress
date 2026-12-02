import { createContext, useContext } from "react";
import type { GameResult } from "../models/game";
import type { LessonProgressMap } from "../models/progress";
import type { SaveGameResult } from "../progress/applyGameResult";

export interface ProgressContextValue {
	lessonProgress: LessonProgressMap;
	saveGame: (lessonId: string, result: GameResult) => Promise<SaveGameResult>;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress() {
	const progress = useContext(ProgressContext);
	if (!progress) throw new Error("ProgressProvider is required.");
	return progress;
}
