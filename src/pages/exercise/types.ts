import type { Part } from "../../models/chapter";
import type { GameResult } from "../../models/game";

export interface ExerciseProps {
	part: Part;
	step: number;
	stepCount: number;
	onClose: () => void;
	// Vaja ob koncu vrne rezultat seje (useGameSession), PartRunner ga zbere.
	onFinish: (result: GameResult) => void;
}
