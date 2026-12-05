import { Navigate, Outlet, Route, Routes } from "react-router";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ChaptersPage from "./pages/chapters/ChaptersPage";
import ChapterPage from "./pages/chapter/ChapterPage";
import MatchExercise from "./pages/exercise/MatchExercise";
import GapFillExercise from "./pages/exercise/GapFillExercise";

// Prenova UI (C2–C5): nova lupina + strani Poglavja in Poglavje.
// Zaenkrat samo videz s prikaznimi podatki, brez prave logike.
function App() {
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route path="/" element={<ChaptersPage />} />
				<Route path="/poglavje/:chapterId" element={<ChapterPage />} />
				{/* Zasloni vaj (C5) – znotraj lupine (glava in noga ostaneta) */}
				<Route path="/vaja/povezi" element={<MatchExercise />} />
				<Route path="/vaja/dopolni" element={<GapFillExercise />} />
			</Route>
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
