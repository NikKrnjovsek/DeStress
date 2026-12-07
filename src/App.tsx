import { Navigate, Outlet, Route, Routes } from "react-router";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ChaptersPage from "./pages/chapters/ChaptersPage";
import ChapterPage from "./pages/chapter/ChapterPage";
import PartRunner from "./pages/exercise/PartRunner";
import PartExercise from "./pages/exercise/PartExercise";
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
				{/* Dodatna vadba (Poslušaj, Spomin), ki ne vpliva na zvezdico. */}
				<Route
					path="/poglavje/:chapterId/del/:partId/:exercise"
					element={<PartExercise />}
				/>
				{/* Stare povezave na prikazne vaje. */}
				<Route
					path="/vaja/poslusaj"
					element={
						<Navigate
							to="/poglavje/7/del/ch7-p1/poslusaj"
							replace
						/>
					}
				/>
				<Route
					path="/vaja/spomin"
					element={
						<Navigate to="/poglavje/7/del/ch7-p1/spomin" replace />
					}
				/>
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
