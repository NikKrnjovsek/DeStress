import { Navigate, Outlet, Route, Routes } from "react-router";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ChaptersPage from "./pages/chapters/ChaptersPage";
import ChapterPage from "./pages/chapter/ChapterPage";
import PartRunner from "./pages/exercise/PartRunner";
import BuildExercise from "./pages/exercise/BuildExercise";
import ListenExercise from "./pages/exercise/ListenExercise";
import MemoryExercise from "./pages/exercise/MemoryExercise";
import SettingsPage from "./pages/settings/SettingsPage";

function App() {
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route path="/" element={<ChaptersPage />} />
				<Route path="/poglavje/:chapterId" element={<ChapterPage />} />
				<Route path="/nastavitve" element={<SettingsPage />} />
				<Route
					path="/poglavje/:chapterId/del/:partId"
					element={<PartRunner />}
				/>
				{/* Prikazni izgled vaje »Sestavi poved« (C). Funkcionalnost in
				    povezavo s tokom dela je za A in B :)))). */}
				<Route path="/vaja/sestavi" element={<BuildExercise />} />
				<Route path="/vaja/poslusaj" element={<ListenExercise />} />
				<Route path="/vaja/spomin" element={<MemoryExercise />} />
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
