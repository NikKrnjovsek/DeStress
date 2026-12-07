import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useGameSession } from "../../hooks/useGameSession";
import { useKeyDown } from "../../hooks/useKeyDown";
import { sample } from "../../utils/sample";
import { shuffle } from "../../utils/shuffle";
import type { ExerciseProps } from "./types";
import "./GapFillExercise.css";

const QUESTION_COUNT = 3;

type OptState = "default" | "correct" | "error" | "muted";

function optClass(state: OptState) {
	return state === "default" ? "gf-opt" : `gf-opt gf-opt--${state}`;
}

function OptIcon({ state }: { state: OptState }) {
	if (state === "correct")
		return <Check size={16} className="gf-opt__icon" aria-hidden="true" />;
	if (state === "error")
		return <X size={16} className="gf-opt__icon" aria-hidden="true" />;
	return null;
}

function GapFillExercise({
	part,
	step,
	stepCount,
	onClose,
	onFinish,
}: ExerciseProps) {
	// V podatkih je pravilna možnost pogosto prva, zato jih premešamo.
	const [questions] = useState(() =>
		sample(part.grammar, QUESTION_COUNT).map((q) => ({
			...q,
			options: shuffle(q.options),
		})),
	);
	const { resolvedCount, totalCount, result, dispatch } = useGameSession({
		gameType: "grammar",
		itemIds: questions.map((q) => q.id),
	});
	const { play: playFeedback } = useFeedbackAudio();

	const [index, setIndex] = useState(0);
	const [wrong, setWrong] = useState<string[]>([]);
	const [solved, setSolved] = useState(false);

	const question = questions[index];
	const isLast = index === questions.length - 1;
	const [before, after] = question.sentence.split("___");

	function pick(option: string) {
		if (solved || wrong.includes(option)) return;

		const correct = option === question.correctAnswer;
		dispatch({ type: "answer", itemId: question.id, correct });

		if (correct) {
			setSolved(true);
			playFeedback(isLast ? "complete" : true);
		} else {
			setWrong([...wrong, option]);
			playFeedback(false);
		}
	}

	function next() {
		if (isLast) {
			if (result) onFinish(result);
			return;
		}
		setIndex(index + 1);
		setWrong([]);
		setSolved(false);
	}

	useKeyDown((event) => {
		if (event.key === "Enter" && solved) {
			event.preventDefault();
			next();
			return;
		}
		const number = Number(event.key);
		if (number >= 1 && number <= question.options.length) {
			pick(question.options[number - 1]);
		}
	});

	function optState(option: string): OptState {
		if (solved)
			return option === question.correctAnswer ? "correct" : "muted";
		if (wrong.includes(option)) return "error";
		return "default";
	}

	const percent = Math.round((resolvedCount / totalCount) * 100);

	return (
		<main className="gf-stage">
			<div className="gf-panel">
				<header className="gf-bar">
					<button
						type="button"
						className="gf-close"
						aria-label="Zapri vajo"
						onClick={onClose}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="gf-steps"
						aria-label={`Vaja ${step} od ${stepCount}`}
					>
						<span className="gf-steps-label">
							Vaja {step} od {stepCount}
						</span>
						<span className="gf-segs" aria-hidden="true">
							{Array.from({ length: stepCount }).map((_, i) => (
								<span
									key={i}
									className={
										i < step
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
							{resolvedCount} / {totalCount}
						</span>
					</div>
					<div className="gf-progress" aria-hidden="true">
						<div
							className="gf-progress__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<p className="gf-sentence">
						{before}
						{solved ? (
							<span className="gf-fill">
								{question.correctAnswer}
							</span>
						) : (
							<span className="gf-gap">?</span>
						)}
						{after}
					</p>

					<div className="gf-options">
						{question.options.map((option, i) => {
							const state = optState(option);
							return (
								<button
									key={option}
									type="button"
									className={optClass(state)}
									disabled={state !== "default"}
									onClick={() => pick(option)}
								>
									<span className="gf-opt__num">{i + 1}</span>
									<span className="gf-opt__label">
										{option}
									</span>
									<OptIcon state={state} />
								</button>
							);
						})}
					</div>
				</div>

				{solved && (
					<footer className="gf-foot">
						<span className="gf-correct">
							<Check size={18} aria-hidden="true" />
							Pravilno
						</span>
						<button
							type="button"
							className="gf-next"
							onClick={next}
						>
							{isLast ? "Končaj" : "Naprej"}
							<ArrowRight size={16} aria-hidden="true" />
						</button>
					</footer>
				)}
				{!solved && wrong.length > 0 && (
					<footer className="gf-foot gf-foot--retry">
						<span className="gf-retry">
							Ni pravilno, poskusi znova.
						</span>
					</footer>
				)}
			</div>
		</main>
	);
}

export default GapFillExercise;
