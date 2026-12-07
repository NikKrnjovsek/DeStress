import { Navigate, Outlet, Route, Routes } from "react-router";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ChaptersPage from "./pages/chapters/ChaptersPage";
import ChapterPage from "./pages/chapter/ChapterPage";
import PartExercise from "./pages/exercise/PartExercise";
import MemoryExercise from "./pages/exercise/MemoryExercise";
import PartComplete from "./pages/exercise/PartComplete";
import SettingsPage from "./pages/settings/SettingsPage";

function App() {
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route path="/" element={<ChaptersPage />} />
				<Route path="/poglavje/:chapterId" element={<ChapterPage />} />
				<Route path="/nastavitve" element={<SettingsPage />} />
				<Route
					path="/poglavje/:chapterId/del/:partId/:exercise"
					element={<PartExercise />}
				/>
				{/* Stare povezave na prikazne vaje, dokler deli niso povezani s stranjo poglavja. */}
				<Route
					path="/vaja/povezi"
					element={
						<Navigate to="/poglavje/7/del/ch7-p1/povezi" replace />
					}
				/>
				<Route
					path="/vaja/dopolni"
					element={
						<Navigate to="/poglavje/7/del/ch7-p1/dopolni" replace />
					}
				/>
				<Route
					path="/vaja/sestavi"
					element={
						<Navigate to="/poglavje/7/del/ch7-p1/sestavi" replace />
					}
				/>
				<Route
					path="/vaja/poslusaj"
					element={
						<Navigate
							to="/poglavje/7/del/ch7-p1/poslusaj"
							replace
						/>
					}
				/>
				{/* Prikazni izgled (C), zaslona še nista povezana s tokom dela. */}
				<Route path="/vaja/spomin" element={<MemoryExercise />} />
				<Route path="/vaja/opravljeno" element={<PartComplete />} />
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
