import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.tsx";
import { applyThemeMode, getStoredThemeMode } from "./theme/themeMode";
import "./styles/theme.css";

// tema pred izrisom
applyThemeMode(getStoredThemeMode());

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</StrictMode>,
);
