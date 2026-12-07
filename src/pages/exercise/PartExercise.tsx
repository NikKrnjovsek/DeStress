import { Navigate, useNavigate, useParams } from "react-router";
import { getChapterOfPart, partsById } from "../../data/chapters";
import { getPartExercises } from "./exercises";

function PartExercise() {
	const { chapterId, partId = "", exercise } = useParams();
	const navigate = useNavigate();

	const part = partsById.get(partId);
	const chapter = getChapterOfPart(partId);
	const exercises = part ? getPartExercises(part) : [];
	const index = exercises.findIndex((e) => e.slug === exercise);

	if (
		!part ||
		!chapter ||
		String(chapter.number) !== chapterId ||
		index === -1
	) {
		return <Navigate to="/" replace />;
	}

	const chapterPath = `/poglavje/${chapter.number}`;
	const next = exercises[index + 1];
	const { slug, Component } = exercises[index];

	return (
		<Component
			key={`${part.id}/${slug}`}
			part={part}
			step={index + 1}
			stepCount={exercises.length}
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
