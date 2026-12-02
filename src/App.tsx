import {
	Navigate,
	Outlet,
	Route,
	Routes,
	useNavigate,
	useParams,
} from "react-router";
import { useScrollToTop } from "./hooks/useScrollToTop";
import { useUiAudio } from "./hooks/useUiAudio";
import LessonAccess from "./components/lesson/LessonAccess";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import FillGame from "./pages/games/FillGame";
import ListeningGame from "./pages/games/ListeningGame";
import MatchGame from "./pages/games/MatchGame";
import MemoryGame from "./pages/games/MemoryGame";
import Roadmap from "./pages/home/Roadmap";
import LessonPage from "./pages/lesson/LessonPage";
import { lessons } from "./data";
import { ProgressProvider } from "./progress/ProgressProvider";
import { useProgress } from "./hooks/useProgress";

// Prijave ni: napredek se shrani v brskalniku (progress/progressStore.ts)
function App() {
	useUiAudio();
	useScrollToTop();

	return (
		<ProgressProvider>
			<AppRoutes />
		</ProgressProvider>
	);
}

function AppRoutes() {
	const navigate = useNavigate();
	const { lessonProgress } = useProgress();
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route
					path="/"
					element={
						<Roadmap
							lessons={lessons}
							progress={lessonProgress}
							onSelectLesson={(id) => navigate(`/lekcija/${id}`)}
						/>
					}
				/>
				<Route path="/lekcija/:lessonId" element={<LessonAccess />}>
					<Route index element={<LessonRoute />} />
					<Route path="igra/:gameId" element={<GameRoute />} />
				</Route>
			</Route>
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}

// Strani z navigacijo na vrhu
function AppLayout() {
	return (
		<div className="app-layout">
			<Navbar />
			<div className="app-layout__content">
				<Outlet />
			</div>
			<Footer />
		</div>
	);
}

// Lekcijo poiščemo po id-ju iz naslova, neznan id vrne na zemljevid
function LessonRoute() {
	const { lessonId } = useParams();
	const { lessonProgress } = useProgress();
	const index = lessons.findIndex((lesson) => lesson.id === lessonId);

	if (index === -1) {
		return <Navigate to="/" replace />;
	}

	return (
		<LessonPage
			key={lessonId}
			lesson={lessons[index]}
			number={index + 1}
			progress={lessonProgress[lessons[index].id]}
		/>
	);
}

function GameRoute() {
	const { lessonId, gameId } = useParams();
	const lesson = lessons.find((lesson) => lesson.id === lessonId);

	if (!lesson) {
		return <Navigate to="/" replace />;
	}

	if (gameId === "matching") {
		return <MatchGame key={lesson.id} lesson={lesson} />;
	}

	if (gameId === "grammar") {
		return <FillGame key={lesson.id} lesson={lesson} />;
	}

	if (gameId === "listening") {
		return <ListeningGame key={lesson.id} lesson={lesson} />;
	}

	if (gameId === "memory") {
		return <MemoryGame key={lesson.id} lesson={lesson} />;
	}

	return <Navigate to={`/lekcija/${lesson.id}`} replace />;
}

export default App;
