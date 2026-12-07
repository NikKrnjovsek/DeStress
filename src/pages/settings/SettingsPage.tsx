import { useRef, useState, type ChangeEvent } from "react";
import {
	Check,
	Download,
	Monitor,
	Moon,
	RotateCcw,
	Sun,
	Upload,
	X,
} from "lucide-react";
import { useProgress } from "../../hooks/useProgress";
import {
	exportProgress,
	importProgress,
	resetProgress,
	type ImportResult,
} from "../../progress/progressStore";
import {
	getStoredThemeMode,
	setThemeMode,
	type ThemeMode,
} from "../../theme/themeMode";
import "./SettingsPage.css";

// Stran »Nastavitve« (C6). Tema dela (C), izvoz/uvoz/ponastavitev napredka
// kličejo progressStore (B5).

const THEME_OPTIONS: {
	mode: ThemeMode;
	label: string;
	Icon: typeof Monitor;
}[] = [
	{ mode: "system", label: "Sistem", Icon: Monitor },
	{ mode: "light", label: "Svetla", Icon: Sun },
	{ mode: "dark", label: "Temna", Icon: Moon },
];

function importMessage(result: ImportResult): string {
	if (result.ok) {
		return `Napredek uvožen (rešenih delov: ${result.partCount}).`;
	}
	return result.reason === "unsupported-version"
		? "Datoteka je iz novejše ali starejše verzije aplikacije in je ni mogoče uvoziti."
		: "Datoteka ni veljaven izvoz napredka DeStress.";
}

function SettingsPage() {
	const [theme, setTheme] = useState<ThemeMode>(() => getStoredThemeMode());
	const { totalStars, issue } = useProgress();
	const fileInput = useRef<HTMLInputElement>(null);
	const [message, setMessage] = useState<string | null>(null);
	const [confirmReset, setConfirmReset] = useState(false);

	async function handleImport(event: ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0];
		event.target.value = ""; // ista datoteka se lahko izbere znova
		if (!file) return;
		setMessage(importMessage(await importProgress(file)));
	}

	function handleReset() {
		resetProgress();
		setConfirmReset(false);
		setMessage("Napredek je ponastavljen.");
	}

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
					<button
						type="button"
						className="settings__btn"
						disabled={totalStars === 0}
						onClick={() => {
							exportProgress();
							setMessage("Napredek je izvožen v datoteko.");
						}}
					>
						<Download size={16} aria-hidden="true" />
						Izvozi napredek
					</button>
					<button
						type="button"
						className="settings__btn"
						onClick={() => fileInput.current?.click()}
					>
						<Upload size={16} aria-hidden="true" />
						Uvozi napredek
					</button>
					<input
						ref={fileInput}
						type="file"
						accept="application/json,.json"
						hidden
						onChange={handleImport}
					/>
					{confirmReset ? (
						<>
							<button
								type="button"
								className="settings__btn settings__btn--danger"
								onClick={handleReset}
							>
								<Check size={16} aria-hidden="true" />
								Da, pobriši ves napredek
							</button>
							<button
								type="button"
								className="settings__btn"
								onClick={() => setConfirmReset(false)}
							>
								<X size={16} aria-hidden="true" />
								Prekliči
							</button>
						</>
					) : (
						<button
							type="button"
							className="settings__btn settings__btn--danger"
							disabled={totalStars === 0}
							onClick={() => {
								setMessage(null);
								setConfirmReset(true);
							}}
						>
							<RotateCcw size={16} aria-hidden="true" />
							Ponastavi napredek
						</button>
					)}
				</div>

				<p className="settings__hint" role="status">
					{message ??
						(issue
							? "Shranjenega napredka ni bilo mogoče prebrati, zato se začne znova."
							: "Napredek je shranjen samo v tem brskalniku. Za prenos na drugo napravo ga izvozi in uvozi.")}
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
