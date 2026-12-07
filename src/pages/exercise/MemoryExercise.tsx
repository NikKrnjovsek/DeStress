import { useEffect, useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { createMemoryCards, type MemoryCard } from "../../game/memory";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useGameSession } from "../../hooks/useGameSession";
import { useKeyDown } from "../../hooks/useKeyDown";
import { useSpeech } from "../../hooks/useSpeech";
import type { ExerciseProps } from "./types";
import "./MemoryExercise.css";

type CardState = "down" | "open" | "matched";

const PAIR_COUNT = 6;
const MISMATCH_MS = 1000;

function cardClass(state: CardState) {
	return state === "down" ? "mg-card" : `mg-card mg-card--${state}`;
}

function cardLabel(card: MemoryCard, state: CardState, position: number) {
	if (state === "down") return `Karta ${position}, zaprta`;
	return state === "matched" ? `${card.text}, najden par` : card.text;
}

// Dijak išče pare angleška beseda – slovenski pomen.
function MemoryExercise({
	part,
	step,
	stepCount,
	onClose,
	onFinish,
}: ExerciseProps) {
	const [cards] = useState(() => createMemoryCards(part, PAIR_COUNT));
	const { resolvedCount, totalCount, isComplete, result, dispatch } =
		useGameSession({
			gameType: "memory",
			itemIds: [...new Set(cards.map((card) => card.wordId))],
		});
	const { play: playFeedback } = useFeedbackAudio();
	const { speak, stop } = useSpeech();

	const [open, setOpen] = useState<readonly MemoryCard[]>([]);
	const [matched, setMatched] = useState<readonly string[]>([]);
	const [moves, setMoves] = useState(0);

	// Odprti ostaneta samo zgrešeni karti, najden par gre takoj med rešene.
	useEffect(() => {
		if (open.length < 2) return;
		const timer = setTimeout(() => setOpen([]), MISMATCH_MS);
		return () => clearTimeout(timer);
	}, [open]);

	function finish() {
		if (result) onFinish(result);
	}

	useKeyDown((event) => {
		if (event.key !== "Enter" || event.repeat || !isComplete) return;
		// Na gumbu za zapiranje Enter še vedno zapre vajo.
		if (
			event.target instanceof Element &&
			event.target.closest(".mg-close, a")
		)
			return;
		event.preventDefault();
		finish();
	});

	function cardState(card: MemoryCard): CardState {
		if (matched.includes(card.wordId)) return "matched";
		return open.some(({ id }) => id === card.id) ? "open" : "down";
	}

	function flip(card: MemoryCard) {
		if (cardState(card) !== "down") return;
		stop();

		// Klik na novo karto takoj zapre zgrešeni par, čakanje ni potrebno.
		if (open.length !== 1) {
			setOpen([card]);
			playFeedback("tap");
			return;
		}

		const [first] = open;
		setMoves(moves + 1);

		if (first.wordId !== card.wordId) {
			setOpen([first, card]);
			dispatch({ type: "memory-mismatch" });
			playFeedback(false);
			return;
		}

		const nowMatched = [...matched, card.wordId];
		const english = card.language === "en" ? card : first;
		setMatched(nowMatched);
		setOpen([]);
		dispatch({ type: "resolve-pair", itemId: card.wordId });
		playFeedback(nowMatched.length === totalCount ? "complete" : true, () =>
			speak(english.text),
		);
	}

	const percent = Math.round((resolvedCount / totalCount) * 100);
	const stepLabel =
		stepCount > 1 ? `Vaja ${step} od ${stepCount}` : "Dodatna vaja";

	return (
		<main className="mg-stage">
			<div className="mg-panel">
				<header className="mg-bar">
					<button
						type="button"
						className="mg-close"
						aria-label="Zapri vajo"
						onClick={onClose}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div className="mg-steps">
						<span className="mg-steps-label">{stepLabel}</span>
						{stepCount > 1 && (
							<span className="mg-segs" aria-hidden="true">
								{Array.from({ length: stepCount }).map(
									(_, i) => (
										<span
											key={i}
											className={
												i < step
													? "mg-seg mg-seg--on"
													: "mg-seg"
											}
										/>
									),
								)}
							</span>
						)}
					</div>

					<span className="mg-title">{part.title}</span>
				</header>

				<div className="mg-body">
					<div className="mg-head">
						<h1 className="mg-heading">Spomin</h1>
						<span className="mg-count">
							{resolvedCount} / {totalCount}
						</span>
					</div>
					<div className="mg-progress" aria-hidden="true">
						<div
							className="mg-progress__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<div className="mg-info">
						<span>Poišči besedo in njen pomen.</span>
						<span>Število potez: {moves}</span>
					</div>

					<div className="mg-board" role="group" aria-label="Karte">
						{cards.map((card, i) => {
							const state = cardState(card);
							return (
								<button
									key={card.id}
									type="button"
									className={cardClass(state)}
									aria-label={cardLabel(card, state, i + 1)}
									aria-disabled={state !== "down"}
									onClick={() => flip(card)}
								>
									{state !== "down" && (
										<span
											className="mg-card__label"
											lang={card.language}
										>
											{card.text}
										</span>
									)}
								</button>
							);
						})}
					</div>
				</div>

				{isComplete && (
					<footer className="mg-foot">
						<span className="mg-foot__done" role="status">
							<Check size={18} aria-hidden="true" />
							Vsi pari najdeni
						</span>
						<button
							type="button"
							className="mg-next"
							onClick={finish}
						>
							Končaj
							<ArrowRight size={16} aria-hidden="true" />
						</button>
					</footer>
				)}
			</div>
		</main>
	);
}

export default MemoryExercise;
