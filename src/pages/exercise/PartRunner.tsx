import { useState, type ReactNode } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import {
	getChapterOfPart,
	getNextReadyPart,
	getPartPath,
	isPartReady,
	partsById,
} from "../../data/chapters";
import { getPartScore, type PartScore } from "../../game/partScore";
import { isSpellable } from "../../game/spelling";
import type { Part } from "../../models/chapter";
import type { GameResult } from "../../models/game";
import {
	completePart,
	type CompletePartResult,
} from "../../progress/progressStore";
import GapFillExercise from "./GapFillExercise";
import MatchExercise from "./MatchExercise";
import PartComplete from "./PartComplete";
import SpellExercise from "./SpellExercise";
import type { ExerciseProps } from "./types";

interface ExerciseStep {
	slug: string;
	Component: (props: ExerciseProps) => ReactNode;
	// Vaja se izpusti, če del zanjo nima vsebine.
	hasContent: (part: Part) => boolean;
}

// Privzeti vrstni red vaj v delu. »Sestavi poved« (part.sentences) se doda
// sem, ko bo vaja delovala (A4).
const EXERCISES: readonly ExerciseStep[] = [
	{
		slug: "povezi",
		Component: MatchExercise,
		hasContent: (part) => part.words.length > 0,
	},
	{
		slug: "zapisi",
		Component: SpellExercise,
		hasContent: (part) => part.words.some(isSpellable),
	},
	{
		slug: "dopolni",
		Component: GapFillExercise,
		hasContent: (part) => part.grammar.length > 0,
	},
];

interface Finished {
	score: PartScore;
	saved: CompletePartResult;
}

// Reševanje enega dela: vaje zapored, na koncu se del zapiše kot rešen.
function PartRunner() {
	const { chapterId, partId = "" } = useParams();
	const part = partsById.get(partId);
	const chapter = getChapterOfPart(partId);

	if (
		!part ||
		!chapter ||
		String(chapter.number) !== chapterId ||
		!isPartReady(part)
	) {
		return <Navigate to="/" replace />;
	}

	// Nov ključ ob vsakem delu, da se stanje ne prenese med deli.
	return (
		<PartSession key={part.id} part={part} chapterNumber={chapter.number} />
	);
}

function PartSession({
	part,
	chapterNumber,
}: {
	part: Part;
	chapterNumber: number;
}) {
	const navigate = useNavigate();
	const [steps] = useState(() => EXERCISES.filter((e) => e.hasContent(part)));
	const [attempt, setAttempt] = useState(0);
	const [index, setIndex] = useState(0);
	const [results, setResults] = useState<readonly GameResult[]>([]);
	const [finished, setFinished] = useState<Finished | null>(null);

	const chapterPath = `/poglavje/${chapterNumber}`;
	const nextPart = getNextReadyPart(part.id);

	function handleFinish(result: GameResult) {
		const all = [...results, result];
		if (index + 1 < steps.length) {
			setResults(all);
			setIndex(index + 1);
			return;
		}
		const score = getPartScore(all);
		const saved = completePart(part.id, score.score);
		setResults(all);
		setFinished({ score, saved });
	}

	function replay() {
		setAttempt(attempt + 1);
		setIndex(0);
		setResults([]);
		setFinished(null);
	}

	if (finished) {
		return (
			<PartComplete
				chapterNumber={chapterNumber}
				partTitle={part.title}
				correct={finished.score.correct}
				total={finished.score.total}
				newlyCompleted={finished.saved.newlyCompleted}
				improved={finished.saved.improved}
				bestScore={finished.saved.bestScore}
				onNext={
					nextPart ? () => navigate(getPartPath(nextPart)) : undefined
				}
				onReplay={replay}
				onChapter={() => navigate(chapterPath)}
				onChapters={() => navigate("/")}
			/>
		);
	}

	const { Component } = steps[index];
	return (
		<Component
			key={`${attempt}/${index}`}
			part={part}
			step={index + 1}
			stepCount={steps.length}
			onClose={() => navigate(chapterPath)}
			onFinish={handleFinish}
		/>
	);
}

export default PartRunner;
