import { getLessonGrade } from "../game/progression";
import { getBestGameResult } from "../game/scoring";
import type { GameResult, GameResults } from "../models/game";
import type { LessonProgress } from "../models/progress";

export interface SaveGameResult {
	bestResult: GameResult;
	lessonStars: LessonProgress["stars"];
	newlyCompleted: boolean;
}

// Združi nov rezultat igre z dosedanjim napredkom lekcije.
// Za vsako igro obdrži najboljši rezultat, zvezdice lekcije nikoli ne padejo.
export function applyGameResult(
	previous: LessonProgress | undefined,
	attempt: GameResult,
	now: Date = new Date(),
): { progress: LessonProgress; saved: SaveGameResult } {
	const bestResult = getBestGameResult(
		previous?.games?.[attempt.gameType],
		attempt,
	);
	const games: GameResults = {
		...previous?.games,
		[attempt.gameType]: bestResult,
	};
	const grade = getLessonGrade(games, previous);
	const progress: LessonProgress =
		grade.stars === 0
			? { stars: 0, games }
			: {
					stars: grade.stars,
					completedAt: previous?.completedAt ?? now.toISOString(),
					games,
				};

	return {
		progress,
		saved: {
			bestResult,
			lessonStars: grade.stars,
			newlyCompleted: grade.newlyCompleted,
		},
	};
}
