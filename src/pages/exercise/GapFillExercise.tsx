import { useNavigate } from "react-router";
import { Check, Info, X } from "lucide-react";
import "./GapFillExercise.css";

// Zaslon vaje S3b – Dopolni (gap-fill), C5. Samo videz.
// En zaslon na sredini; glava (Navbar) in noga (Footer) ostaneta iz main viewa.
// Brez logike: ni preverjanja, štetja, prehoda naprej ali razpiranja namiga.
// Stanja možnosti (izbrano/pravilno/napaka) so pripravljena v CSS; priklopi
// jih A (igre) z B-jevimi podatki. Tu je prikazano začetno stanje.

type OptState = "default" | "selected" | "correct" | "error" | "muted";

type Option = {
	id: string;
	label: string;
	state: OptState;
};

function optClass(state: OptState) {
	const base = "gf-opt";
	if (state === "selected") return `${base} gf-opt--selected`;
	if (state === "correct") return `${base} gf-opt--correct`;
	if (state === "error") return `${base} gf-opt--error`;
	if (state === "muted") return `${base} gf-opt--muted`;
	return base;
}

function OptIcon({ state }: { state: OptState }) {
	if (state === "correct")
		return <Check size={16} className="gf-opt__icon" aria-hidden="true" />;
	if (state === "error")
		return <X size={16} className="gf-opt__icon" aria-hidden="true" />;
	return null;
}

// Začetno stanje vaje (brez izbire).
const COUNT = 2;
const TOTAL = 6;
const STEP = 2;
const STEP_TOTAL = 3;

const OPTIONS: Option[] = [
	{ id: "listen", label: "listen", state: "default" },
	{ id: "listens", label: "listens", state: "default" },
	{ id: "listening", label: "listening", state: "default" },
	{ id: "is-listen", label: "is listen", state: "default" },
];

function GapFillExercise() {
	const navigate = useNavigate();
	const percent = Math.round((COUNT / TOTAL) * 100);

	return (
		<main className="gf-stage">
			<div className="gf-panel">
				<header className="gf-bar">
					<button
						type="button"
						className="gf-close"
						aria-label="Zapri vajo"
						onClick={() => navigate("/")}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="gf-steps"
						aria-label={`Vaja ${STEP} od ${STEP_TOTAL}`}
					>
						<span className="gf-steps-label">
							Vaja {STEP} od {STEP_TOTAL}
						</span>
						<span className="gf-segs" aria-hidden="true">
							{Array.from({ length: STEP_TOTAL }).map((_, i) => (
								<span
									key={i}
									className={
										i < STEP
											? "gf-seg gf-seg--on"
											: "gf-seg"
									}
								/>
							))}
						</span>
					</div>

					<span className="gf-barspacer" aria-hidden="true" />
				</header>

				<div className="gf-body">
					<div className="gf-head">
						<h1 className="gf-heading">Dopolni</h1>
						<span className="gf-count">
							{COUNT} / {TOTAL}
						</span>
					</div>
					<div className="gf-progress" aria-hidden="true">
						<div
							className="gf-progress__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<p className="gf-sentence">
						My brother <span className="gf-gap">?</span> to really
						loud music every evening.
					</p>

					<div className="gf-options">
						{OPTIONS.map((opt, i) => (
							<div key={opt.id} className={optClass(opt.state)}>
								<span className="gf-opt__num">{i + 1}</span>
								<span className="gf-opt__label">
									{opt.label}
								</span>
								<OptIcon state={opt.state} />
							</div>
						))}
					</div>

					<button type="button" className="gf-hint-btn">
						<Info size={16} aria-hidden="true" />
						Namig
					</button>
				</div>
			</div>
		</main>
	);
}

export default GapFillExercise;