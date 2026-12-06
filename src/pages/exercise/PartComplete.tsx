import { useNavigate } from "react-router";
import { ChevronRight, RotateCcw, Star } from "lucide-react";
import "./PartComplete.css";

// Zaslon S4 – Del rešen (povzetek dela). SAMO IZGLED, s prikaznimi podatki.
// Eno okno v lupini, kot ostali zasloni vaj.
// Brez funkcionalnosti: gumbi »Naslednji del« / »Ponovi« so neaktivni; logiko
// (zvezdice, najboljši rezultat, prehod) priklopita A in B.
//
// Wireframe prikazuje dve stanji: prvič rešen (+1 ★) in ponovitev (zvezdica
// ostane, nov najboljši rezultat). Tu je izrisano prvo stanje; slogi za
// opombo o najboljšem rezultatu so pripravljeni v PartComplete.css.

const CHAPTER = "Poglavje 2 · What Does it Sound Like?";
const CORRECT = 19;
const TOTAL = 22;
const PERCENT = 86;

function PartComplete() {
	const navigate = useNavigate();

	return (
		<main className="pc-stage">
			<div className="pc-card">
				<p className="pc-eyebrow">{CHAPTER}</p>

				<div className="pc-star" aria-hidden="true">
					<Star size={34} fill="currentColor" />
				</div>

				<h1 className="pc-title">Del rešen</h1>

				<p className="pc-reward">
					+1
					<Star
						size={16}
						fill="currentColor"
						className="pc-reward-star"
						aria-hidden="true"
					/>
				</p>

				<p className="pc-score">
					Pravilni odgovori:{" "}
					<strong>
						{CORRECT} / {TOTAL} ({PERCENT} %)
					</strong>
				</p>

				<button type="button" className="pc-primary">
					Naslednji del
					<ChevronRight size={18} aria-hidden="true" />
				</button>
				<button type="button" className="pc-secondary">
					<RotateCcw size={16} aria-hidden="true" />
					Ponovi
				</button>

				<div className="pc-links">
					<button
						type="button"
						className="pc-link"
						onClick={() => navigate("/poglavje/2")}
					>
						Nazaj na poglavje
					</button>
					<button
						type="button"
						className="pc-link"
						onClick={() => navigate("/")}
					>
						Poglavja
					</button>
				</div>
			</div>
		</main>
	);
}

export default PartComplete;
