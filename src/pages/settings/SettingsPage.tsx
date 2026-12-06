import { useState } from "react";
import { Download, Monitor, Moon, RotateCcw, Sun, Upload } from "lucide-react";
import {
	getStoredThemeMode,
	setThemeMode,
	type ThemeMode,
} from "../../theme/themeMode";
import "./SettingsPage.css";

// Stran »Nastavitve« (C6). Tema dela (C). Izvoz/uvoz/ponastavitev
// napredka so pripravljeni, a še brez funkcije – priklopi B!!! Ko bosta na voljo,
// se gumbom doda onClick in odstrani disabled.

const THEME_OPTIONS: {
	mode: ThemeMode;
	label: string;
	Icon: typeof Monitor;
}[] = [
		{ mode: "system", label: "Sistem", Icon: Monitor },
		{ mode: "light", label: "Svetla", Icon: Sun },
		{ mode: "dark", label: "Temna", Icon: Moon },
	];

function SettingsPage() {
	const [theme, setTheme] = useState<ThemeMode>(() => getStoredThemeMode());

	function choose(mode: ThemeMode) {
		setThemeMode(mode);
		setTheme(mode);
	}

	return (
		<main className="page settings">
			<h1 className="settings__title">Nastavitve</h1>

			<section className="settings__card">
				<h2 className="settings__card-title">Videz</h2>
				<p className="settings__card-desc">Izberi temo vmesnika.</p>

				<div className="seg" role="group" aria-label="Tema">
					{THEME_OPTIONS.map(({ mode, label, Icon }) => (
						<button
							key={mode}
							type="button"
							className={
								theme === mode
									? "seg__btn seg__btn--on"
									: "seg__btn"
							}
							aria-pressed={theme === mode}
							onClick={() => choose(mode)}
						>
							<Icon size={18} aria-hidden="true" />
							{label}
						</button>
					))}
				</div>
			</section>

			<section className="settings__card">
				<h2 className="settings__card-title">Napredek</h2>
				<p className="settings__card-desc">
					Napredek se shranjuje lokalno v tvojem brskalniku.
				</p>

				<div className="settings__actions">
					<button type="button" className="settings__btn" disabled>
						<Download size={16} aria-hidden="true" />
						Izvozi napredek
					</button>
					<button type="button" className="settings__btn" disabled>
						<Upload size={16} aria-hidden="true" />
						Uvozi napredek
					</button>
					<button
						type="button"
						className="settings__btn settings__btn--danger"
						disabled
					>
						<RotateCcw size={16} aria-hidden="true" />
						Ponastavi napredek
					</button>
				</div>

				<p className="settings__hint">
					Izvoz, uvoz in ponastavitev bodo delovali, ko bo
					priklopljena shramba napredka.
				</p>
			</section>

			<section className="settings__card">
				<h2 className="settings__card-title">Vir znanja</h2>
				<p className="settings__card-desc">
					Vsebina temelji na i-učbeniku{" "}
					<a
						className="settings__link"
						href="https://eucbeniki.sio.si/ang1/index.html"
						target="_blank"
						rel="noreferrer"
					>
						Angleščina 1 (i-učbenik, CC BY-NC-SA 2.5 SI)
					</a>
					.
				</p>
			</section>
		</main>
	);
}

export default SettingsPage;
