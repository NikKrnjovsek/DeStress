import { Navigate, Outlet, Route, Routes } from "react-router";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ChaptersPage from "./pages/chapters/ChaptersPage";
import ChapterPage from "./pages/chapter/ChapterPage";
import MatchExercise from "./pages/exercise/MatchExercise";

// Prenova UI (C2–C5): nova lupina + strani Poglavja in Poglavje.
// Zaenkrat samo videz s prikaznimi podatki, brez prave logike.
function App() {
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route path="/" element={<ChaptersPage />} />
				<Route path="/poglavje/:chapterId" element={<ChapterPage />} />
			</Route>
			{/* Zaslon vaje (C5) – brez lupine (navbar/noga) */}
			<Route path="/vaja/povezi" element={<MatchExercise />} />
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}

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

export default App;
