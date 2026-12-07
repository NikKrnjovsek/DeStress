import { Navigate, Outlet, Route, Routes } from "react-router";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ChaptersPage from "./pages/chapters/ChaptersPage";
import ChapterPage from "./pages/chapter/ChapterPage";
import PartRunner from "./pages/exercise/PartRunner";
import SettingsPage from "./pages/settings/SettingsPage";
import { useScrollToTop } from "./hooks/useScrollToTop";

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
			</Route>
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}

function AppLayout() {
	useScrollToTop();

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
