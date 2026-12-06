import { useNavigate } from "react-router";
import { Volume2, X } from "lucide-react";
import "./ListenExercise.css";

// Vaja S3d – Poslušaj (listening). SAMO IZGLED, s prikaznimi (placeholder) podatki.
// Eno okno v lupini (glava/noga ostaneta), kot pri Dopolni.
// Brez funkcionalnosti: ni predvajanja, preverjanja ali prehoda naprej.
// Logiko in povezavo s tokom dela (router) priklopita A in B.
//
// Wireframe prikazuje dve stanji poslušanja; tu je izrisano začetno stanje
// (slikovne možnosti, še brez odgovora). Sloge za predvajanje, pravilno/napačno
// možnost, besedilne možnosti (brez slike) in napako zvoka hrani ListenExercise.css.

const STEP = 2;
const STEP_TOTAL = 3;
const COUNT = 4;
const TOTAL = 8;

// Prikazne možnosti (placeholder) – namesto slik napisi.
const OPTIONS = [
	"[slika: kričanje]",
	"[slika: šepetanje]",
	"[slika: odmev v gorah]",
	"[slika: hrup na ulici]",
];

function ListenExercise() {
	const navigate = useNavigate();
	const percent = Math.round((COUNT / TOTAL) * 100);

	return (
		<main className="ls-stage">
			<div className="ls-panel">
				<header className="ls-bar">
					<button
						type="button"
						className="ls-close"
						aria-label="Zapri vajo"
						onClick={() => navigate("/")}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="ls-steps"
						aria-label={`Vaja ${STEP} od ${STEP_TOTAL}`}
					>
						<span className="ls-steps-label">
							Vaja {STEP} od {STEP_TOTAL}
						</span>
						<span className="ls-segs" aria-hidden="true">
							{Array.from({ length: STEP_TOTAL }).map((_, i) => (
								<span
									key={i}
									className={
										i < STEP
											? "ls-seg ls-seg--on"
											: "ls-seg"
									}
								/>
							))}
						</span>
					</div>

					<span className="ls-title">izbirna vaja</span>
				</header>

				<div className="ls-body">
					<div className="ls-head">
						<h1 className="ls-heading">Poslušaj</h1>
						<span className="ls-count">
							{COUNT} / {TOTAL}
						</span>
					</div>
					<div className="ls-progress" aria-hidden="true">
						<div
							className="ls-progress__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<button type="button" className="ls-play">
						<Volume2 size={20} aria-hidden="true" />
						Poslušaj
					</button>

					<div className="ls-options" aria-label="Možnosti">
						{OPTIONS.map((caption) => (
							<div key={caption} className="ls-opt">
								<span className="ls-thumb" aria-hidden="true" />
								<span className="ls-cap">{caption}</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</main>
	);
}

export default ListenExercise;
