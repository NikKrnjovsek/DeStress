import { Navigate, Outlet, useParams } from "react-router";
import { lessons } from "../../data/lessons";
import { getLessonAvailability } from "../../game/progression";
import { useProgress } from "../../hooks/useProgress";

export default function LessonAccess() {
	const { lessonId } = useParams();
	const { lessonProgress } = useProgress();
	if (
		getLessonAvailability(lessons, lessonProgress, lessonId ?? "") ===
		"locked"
	) {
		return <Navigate to="/" replace />;
	}
	return <Outlet key={lessonId} />;
}
