import type { Part } from "../../models/chapter";

export interface ExerciseProps {
	part: Part;
	step: number;
	stepCount: number;
	onClose: () => void;
	onFinish: () => void;
}
