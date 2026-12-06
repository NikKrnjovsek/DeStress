import { useNavigate } from "react-router";
import { X } from "lucide-react";
import "./BuildExercise.css";

// Vaja S3c – Sestavi poved. SAMO IZGLED, s prikaznimi (placeholder) podatki.
// Prikazano je eno okno v lupini (glava/noga ostaneta), kot pri Dopolni.
// Brez funkcionalnosti: ni vlečenja, preverjanja, zvoka ali prehoda naprej.
// Logiko in povezavo z vajami dela (router) priklopita člana A in B.
//
// Stanja z wireframa (prazno, delno, vlečenje, polno, pravilno, napačno) so
// pripravljena v BuildExercise.css; tu je izrisano začetno stanje (prazen pladenj).

// Prikazni podatki (placeholder) – besede ene povedi.
const STEP = 3;
const STEP_TOTAL = 3;
const COUNT = 1;
const TOTAL = 4;
const PART_TITLE = "What Does it Sound Like?";
const BANK = ["sound", "Does", "happy?", "your", "always", "so", "sister"];

function BuildExercise() {
	const navigate = useNavigate();

	return (
		<main className="sp-stage">
			<div className="sp-panel">
				<header className="sp-bar">
					<button
						type="button"
						className="sp-close"
						aria-label="Zapri vajo"
						onClick={() => navigate("/")}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="sp-steps"
						aria-label={`Vaja ${STEP} od ${STEP_TOTAL}`}
					>
						<span className="sp-steps-label">
							Vaja {STEP} od {STEP_TOTAL}
						</span>
						<span className="sp-segs" aria-hidden="true">
							{Array.from({ length: STEP_TOTAL }).map((_, i) => (
								<span
									key={i}
									className={
										i < STEP
											? "sp-seg sp-seg--on"
											: "sp-seg"
									}
								/>
							))}
						</span>
					</div>

					<span className="sp-title">{PART_TITLE}</span>
				</header>

				<div className="sp-body">
					<div className="sp-head">
						<h1 className="sp-heading">Sestavi poved</h1>
						<span className="sp-count">
							{COUNT} / {TOTAL}
						</span>
					</div>
					<div className="sp-progress" aria-hidden="true">
						<div
							className="sp-progress__fill"
							style={{ width: "0%" }}
						/>
					</div>

					<p className="sp-instr">
						Razvrsti besede v pravilno poved.
					</p>

					{/* Prazen pladenj (cilj spuščanja) */}
					<div className="sp-tray sp-tray--empty">
						<span className="sp-tray__placeholder">
							Sem povleci besede
						</span>
					</div>

					{/* Nabor besed */}
					<div className="sp-bank" aria-label="Besede">
						{BANK.map((word) => (
							<span key={word} className="sp-chip">
								{word}
							</span>
						))}
					</div>
				</div>

				<footer className="sp-foot">
					<span className="sp-foot__count">
						0 / {BANK.length} besed
					</span>
					<button type="button" className="sp-check" disabled>
						Preveri
					</button>
				</footer>
			</div>
		</main>
	);
}

export default BuildExercise;
