import { useNavigate } from "react-router";
import { X } from "lucide-react";
import "./MemoryExercise.css";

// Vaja S3e – Spomin (memory). SAMO IZGLED, s prikaznimi (placeholder) podatki.
// Eno okno v lupini (glava/noga ostaneta), kot pri Dopolni.
// Brez funkcionalnosti: ni obračanja kart, štetja potez ali preverjanja parov.
// Logiko in povezavo s tokom dela (router) priklopita A in B.
//
// Izrisano je stanje sredi igre (dve odprti karti + nekaj najdenih parov),
// da so vidna vsa stanja kart. Sloge hrani MemoryExercise.css.

type CardState = "down" | "open" | "matched";

interface Card {
	id: number;
	state: CardState;
	label?: string;
}

const STEP = 2;
const STEP_TOTAL = 3;
const COUNT = 3;
const TOTAL = 8;
const MOVES = 12;

// Prikazna postavitev (placeholder), 4 × 4, kot na wireframu.
const CARDS: Card[] = [
	{ id: 1, state: "matched", label: "loud" },
	{ id: 2, state: "down" },
	{ id: 3, state: "down" },
	{ id: 4, state: "open", label: "whisper" },

	{ id: 5, state: "down" },
	{ id: 6, state: "matched", label: "[slika]" },
	{ id: 7, state: "down" },
	{ id: 8, state: "down" },

	{ id: 9, state: "down" },
	{ id: 10, state: "matched", label: "echo" },
	{ id: 11, state: "open", label: "[slika]" },
	{ id: 12, state: "down" },

	{ id: 13, state: "down" },
	{ id: 14, state: "matched", label: "[slika]" },
	{ id: 15, state: "down" },
	{ id: 16, state: "down" },
];

function cardClass(state: CardState) {
	return state === "down" ? "mg-card" : `mg-card mg-card--${state}`;
}

function MemoryExercise() {
	const navigate = useNavigate();
	const percent = Math.round((COUNT / TOTAL) * 100);

	return (
		<main className="mg-stage">
			<div className="mg-panel">
				<header className="mg-bar">
					<button
						type="button"
						className="mg-close"
						aria-label="Zapri vajo"
						onClick={() => navigate("/")}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="mg-steps"
						aria-label={`Vaja ${STEP} od ${STEP_TOTAL}`}
					>
						<span className="mg-steps-label">
							Vaja {STEP} od {STEP_TOTAL}
						</span>
						<span className="mg-segs" aria-hidden="true">
							{Array.from({ length: STEP_TOTAL }).map((_, i) => (
								<span
									key={i}
									className={
										i < STEP
											? "mg-seg mg-seg--on"
											: "mg-seg"
									}
								/>
							))}
						</span>
					</div>

					<span className="mg-title">izbirna · ni ocenjena</span>
				</header>

				<div className="mg-body">
					<div className="mg-head">
						<h1 className="mg-heading">Spomin</h1>
						<span className="mg-count">
							{COUNT} / {TOTAL}
						</span>
					</div>
					<div className="mg-progress" aria-hidden="true">
						<div
							className="mg-progress__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<p className="mg-moves">Število potez: {MOVES}</p>

					<div className="mg-board" aria-label="Karte">
						{CARDS.map((card) => (
							<div
								key={card.id}
								className={cardClass(card.state)}
							>
								{card.state !== "down" && (
									<span className="mg-card__label">
										{card.label}
									</span>
								)}
							</div>
						))}
					</div>
				</div>
			</div>
		</main>
	);
}

export default MemoryExercise;
