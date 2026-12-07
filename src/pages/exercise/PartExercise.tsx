import { Navigate, useNavigate, useParams } from "react-router";
import { getChapterOfPart, getPartPath, partsById } from "../../data/chapters";
import { getExtraExercises } from "./exercises";

// Dodatna vadba (Poslušaj, Spomin): rešuje se posebej in ne vpliva na
// zvezdico. Vaje za zvezdico rešuje PartRunner.
function PartExercise() {
	const { chapterId, partId = "", exercise } = useParams();
	const navigate = useNavigate();

	const part = partsById.get(partId);
	const chapter = getChapterOfPart(partId);
	if (!part || !chapter || String(chapter.number) !== chapterId) {
		return <Navigate to="/" replace />;
	}

	const extra = getExtraExercises(part).find((e) => e.slug === exercise);
	if (!extra) return <Navigate to={getPartPath(part)} replace />;

	const chapterPath = `/poglavje/${chapter.number}`;
	const { slug, Component } = extra;
	return (
		<Component
			key={`${part.id}/${slug}`}
			part={part}
			step={1}
			stepCount={1}
			onClose={() => navigate(chapterPath)}
			onFinish={() => navigate(chapterPath)}
		/>
	);
}

export default PartExercise;
