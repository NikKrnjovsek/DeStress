import { useNavigate } from "react-router";
import { Check, Volume2, X } from "lucide-react";
import "./MatchExercise.css";

// Zaslon vaje S3a – Poveži (match), C5. Samo videz + prikazna stanja.
// Brez logike: ni povezovanja s klikom, zvoka, utripa ali prehoda naprej.
// To priklopi oseba A (igre), z B-jevimi podatki.

type ItemState = "default" | "selected" | "matched" | "error";

type MatchItem = {
	id: string;
	label: string;
	state: ItemState;
};

// Prikazni podatki, placeholder!
const ENGLISH: MatchItem[] = [
	{ id: "loud", label: "loud", state: "matched" },
	{ id: "whisper", label: "whisper", state: "selected" },
	{ id: "noise", label: "noise", state: "error" },
	{ id: "echo", label: "echo", state: "matched" },
	{ id: "voice", label: "voice", state: "default" },
	{ id: "quiet", label: "quiet", state: "matched" },
	{ id: "shout", label: "shout", state: "default" },
	{ id: "sound", label: "sound", state: "default" },
];

const SLOVENE: MatchItem[] = [
	{ id: "tih", label: "tih", state: "matched" },
	{ id: "odmev", label: "odmev", state: "matched" },
	{ id: "glas", label: "glas", state: "error" },
	{ id: "zvok", label: "zvok", state: "default" },
	{ id: "glasen", label: "glasen", state: "matched" },
	{ id: "kricati", label: "kričati", state: "default" },
	{ id: "sepetati", label: "šepetati", state: "default" },
	{ id: "hrup", label: "hrup", state: "default" },
];

const MATCHED = 3;
const TOTAL = 8;
const EXERCISE_INDEX = 1;
const EXERCISE_COUNT = 3;
const EXERCISE_TITLE = "What Does it Sound Like?";

function stateClass(state: ItemState) {
	if (state === "selected") return "mi mi--selected";
	if (state === "matched") return "mi mi--matched";
	if (state === "error") return "mi mi--error";
	return "mi";
}

function StatusIcon({ state }: { state: ItemState }) {
	if (state === "matched")
		return <Check size={16} className="mi__status" aria-hidden="true" />;
	if (state === "error")
		return <X size={16} className="mi__status" aria-hidden="true" />;
	return null;
}

function MatchExercise() {
	const navigate = useNavigate();
	const percent = Math.round((MATCHED / TOTAL) * 100);

	return (
		<div className="focus">
			<div className="focus__panel">
				<header className="focus__bar">
					<button
						type="button"
						className="focus__close"
						aria-label="Zapri vajo"
						onClick={() => navigate("/")}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="focus__steps"
						aria-label={`Vaja ${EXERCISE_INDEX} od ${EXERCISE_COUNT}`}
					>
						<span className="focus__steps-label">
							Vaja {EXERCISE_INDEX} od {EXERCISE_COUNT}
						</span>
						<span className="focus__segs" aria-hidden="true">
							{Array.from({ length: EXERCISE_COUNT }).map(
								(_, i) => (
									<span
										key={i}
										className={
											i < EXERCISE_INDEX
												? "focus__seg focus__seg--on"
												: "focus__seg"
										}
									/>
								),
							)}
						</span>
					</div>

					<span className="focus__title">{EXERCISE_TITLE}</span>
				</header>

				<div className="focus__body">
					<div className="match__head">
						<h1 className="match__heading">Poveži</h1>
						<span className="match__count">
							{MATCHED} / {TOTAL}
						</span>
					</div>
					<div className="bar" aria-hidden="true">
						<div
							className="bar__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<div className="match">
						<section className="match__col" aria-label="Angleško">
							<p className="match__collabel">English</p>
							{ENGLISH.map((item) => (
								<div
									key={item.id}
									className={stateClass(item.state)}
								>
									<span className="mi__text">
										{item.label}
									</span>
									<span className="mi__icons">
										<StatusIcon state={item.state} />
										<Volume2
											size={16}
											className="mi__speak"
											aria-hidden="true"
										/>
									</span>
								</div>
							))}
						</section>

						<section className="match__col" aria-label="Slovensko">
							<p className="match__collabel">Slovensko</p>
							{SLOVENE.map((item) => (
								<div
									key={item.id}
									className={stateClass(item.state)}
								>
									<span className="mi__text">
										{item.label}
									</span>
									<span className="mi__icons">
										<StatusIcon state={item.state} />
									</span>
								</div>
							))}
						</section>
					</div>
				</div>
			</div>
		</div>
	);
}

export default MatchExercise;