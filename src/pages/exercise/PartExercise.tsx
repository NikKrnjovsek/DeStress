import { Navigate, useNavigate, useParams } from "react-router";
import { getChapterOfPart, isPartReady, partsById } from "../../data/chapters";
import GapFillExercise from "./GapFillExercise";
import MatchExercise from "./MatchExercise";

// Vrstni red vaj v delu. Ko pride »Sestavi poved«, se doda sem.
const EXERCISES = [
	{ slug: "povezi", Component: MatchExercise },
	{ slug: "dopolni", Component: GapFillExercise },
];

function PartExercise() {
	const { chapterId, partId = "", exercise } = useParams();
	const navigate = useNavigate();

	const part = partsById.get(partId);
	const chapter = getChapterOfPart(partId);
	const index = EXERCISES.findIndex((e) => e.slug === exercise);

	if (
		!part ||
		!chapter ||
		String(chapter.number) !== chapterId ||
		!isPartReady(part) ||
		index === -1
	) {
		return <Navigate to="/" replace />;
	}

	const chapterPath = `/poglavje/${chapter.number}`;
	const next = EXERCISES[index + 1];
	const { Component } = EXERCISES[index];

	return (
		<Component
			key={`${part.id}/${index}`}
			part={part}
			step={index + 1}
			stepCount={EXERCISES.length}
			onClose={() => navigate(chapterPath)}
			onFinish={() =>
				navigate(
					next
						? `${chapterPath}/del/${part.id}/${next.slug}`
						: chapterPath,
				)
			}
		/>
	);
}

export default PartExercise;
