// Upravljanje teme (C6). Tri: sistem, svetla, temna.
// theme.css podpira:
//   - sistem  → brez atributa data-theme (velja prefers-color-scheme)
//   - svetla  → <html data-theme="light">
//   - temna   → <html data-theme="dark">
// Izbira se shrani lokalno v brskalnik in se uporabi ob zagonu (main.tsx).

export type ThemeMode = "system" | "light" | "dark";

const STORAGE_KEY = "destress.theme";

function isThemeMode(value: unknown): value is ThemeMode {
	return value === "system" || value === "light" || value === "dark";
}

export function getStoredThemeMode(): ThemeMode {
	try {
		return isThemeMode(localStorage.getItem(STORAGE_KEY))
			? (localStorage.getItem(STORAGE_KEY) as ThemeMode)
			: "system";
	} catch {
		return "system";
	}
}

export function applyThemeMode(mode: ThemeMode): void {
	const root = document.documentElement;
	if (mode === "system") {
		root.removeAttribute("data-theme");
	} else {
		root.setAttribute("data-theme", mode);
	}
}

export function setThemeMode(mode: ThemeMode): void {
	try {
		localStorage.setItem(STORAGE_KEY, mode);
	} catch {
		// Shramba morda ni na voljo (npr. zasebni način), tema velja za to sejo.
	}
	applyThemeMode(mode);
}
