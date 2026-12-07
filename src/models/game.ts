export type GameType =
	"memory" | "matching" | "grammar" | "listening" | "build" | "spelling";
export type ScoredGameType = Exclude<GameType, "memory">;

interface FinishedGame {
	totalItems: number;
	rawIncorrectSubmissions: number;
	firstAttemptErrorItems: number;
	memoryMismatches: number;
}

export type GameResult = FinishedGame &
	(
		| { gameType: "memory"; firstTryCorrect: null }
		| { gameType: ScoredGameType; firstTryCorrect: number }
	);

export interface GameSessionInput {
	gameType: GameType;
	itemIds: readonly string[];
}

export type GameSessionAction =
	| { type: "answer"; itemId: string; correct: boolean }
	| { type: "resolve-pair"; itemId: string }
	| { type: "memory-mismatch" };
