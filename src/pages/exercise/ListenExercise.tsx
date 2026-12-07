import { useState } from "react";
import { ArrowRight, Check, Volume2, X } from "lucide-react";
import { createListeningQuestions } from "../../game/listening";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useGameSession } from "../../hooks/useGameSession";
import { useKeyDown } from "../../hooks/useKeyDown";
import { useSpeech } from "../../hooks/useSpeech";
import type { ExerciseProps } from "./types";
import "./ListenExercise.css";

type OptState = "default" | "correct" | "error" | "muted";

const WORD_COUNT = 5;

function optClass(state: OptState) {
	return state === "default" ? "ls-topt" : `ls-topt ls-topt--${state}`;
}

function OptIcon({ state }: { state: OptState }) {
	if (state === "correct") return <Check size={16} aria-hidden="true" />;
	if (state === "error") return <X size={16} aria-hidden="true" />;
	return null;
}

// Dijak sliši angleško besedo in izbere slovenski pomen.
function ListenExercise({
	part,
	step,
	stepCount,
	onClose,
	onFinish,
}: ExerciseProps) {
	const [questions] = useState(() =>
		createListeningQuestions(part, WORD_COUNT),
	);
	const { resolvedCount, totalCount, result, dispatch } = useGameSession({
		gameType: "listening",
		itemIds: questions.map((q) => q.word.id),
	});
	const { play: playFeedback } = useFeedbackAudio();
	const { speak, stop, isSpeaking, hasFailed } = useSpeech();

	const [index, setIndex] = useState(0);
	const [wrong, setWrong] = useState<string[]>([]);
	const [solved, setSolved] = useState(false);

	const { word, options } = questions[index];
	const isLast = index === questions.length - 1;

	function pick(id: string) {
		if (solved || wrong.includes(id)) return;

		const correct = id === word.id;
		dispatch({ type: "answer", itemId: word.id, correct });
		stop();

		if (correct) {
			setSolved(true);
			playFeedback(isLast ? "complete" : true);
		} else {
			setWrong([...wrong, id]);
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
		speak(questions[index + 1].word.en);
	}

	useKeyDown((event) => {
		if (event.key === "Enter" && solved && !event.repeat) {
			// Na gumbu za zapiranje Enter še vedno zapre vajo.
			if (
				event.target instanceof Element &&
				event.target.closest(".ls-close, a")
			)
				return;
			event.preventDefault();
			next();
			return;
		}
		const number = Number(event.key);
		if (number >= 1 && number <= options.length) {
			pick(options[number - 1].id);
		}
	});

	function optState(id: string): OptState {
		if (solved) return id === word.id ? "correct" : "muted";
		return wrong.includes(id) ? "error" : "default";
	}

	const percent = Math.round((resolvedCount / totalCount) * 100);
	const stepLabel =
		stepCount > 1 ? `Vaja ${step} od ${stepCount}` : "Dodatna vaja";

	return (
		<main className="ls-stage">
			<div className="ls-panel">
				<header className="ls-bar">
					<button
						type="button"
						className="ls-close"
						aria-label="Zapri vajo"
						onClick={onClose}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div className="ls-steps">
						<span className="ls-steps-label">{stepLabel}</span>
						{stepCount > 1 && (
							<span className="ls-segs" aria-hidden="true">
								{Array.from({ length: stepCount }).map(
									(_, i) => (
										<span
											key={i}
											className={
												i < step
													? "ls-seg ls-seg--on"
													: "ls-seg"
											}
										/>
									),
								)}
							</span>
						)}
					</div>

					<span className="ls-title">{part.title}</span>
				</header>

				<div className="ls-body">
					<div className="ls-head">
						<h1 className="ls-heading">Poslušaj</h1>
						<span className="ls-count">
							{resolvedCount} / {totalCount}
						</span>
					</div>
					<div className="ls-progress" aria-hidden="true">
						<div
							className="ls-progress__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<p className="ls-instr">
						Poslušaj besedo in izberi njen pomen.
					</p>

					<button
						type="button"
						className={
							isSpeaking ? "ls-play ls-play--playing" : "ls-play"
						}
						onClick={() => speak(word.en)}
					>
						{isSpeaking ? (
							<span className="ls-waves" aria-hidden="true">
								<span />
								<span />
								<span />
							</span>
						) : (
							<Volume2 size={20} aria-hidden="true" />
						)}
						Poslušaj
					</button>

					{/* Brez glasu se vaja nadaljuje z zapisano besedo. */}
					{hasFailed && (
						<p className="ls-error" role="alert">
							<span>
								Izgovorjava v tem brskalniku ni na voljo. Beseda
								je: <strong lang="en">{word.en}</strong>
							</span>
						</p>
					)}

					<div className="ls-text" role="group" aria-label="Možnosti">
						{options.map((option, i) => {
							const state = optState(option.id);
							return (
								<button
									key={option.id}
									type="button"
									className={optClass(state)}
									disabled={state !== "default"}
									onClick={() => pick(option.id)}
								>
									<span className="ls-topt__num">
										{i + 1}
									</span>
									<span className="ls-topt__label">
										{option.sl}
									</span>
									<OptIcon state={state} />
								</button>
							);
						})}
					</div>
				</div>

				{solved && (
					<footer className="ls-foot">
						<span className="ls-foot__correct" role="status">
							<span lang="en">{word.en}</span> = {word.sl}
						</span>
						<button
							type="button"
							className="ls-next"
							onClick={next}
						>
							{isLast ? "Končaj" : "Naprej"}
							<ArrowRight size={16} aria-hidden="true" />
						</button>
					</footer>
				)}
				{!solved && wrong.length > 0 && (
					<footer className="ls-foot">
						<span className="ls-foot__wrong" role="status">
							Ni pravilno, poslušaj še enkrat.
						</span>
					</footer>
				)}
			</div>
		</main>
	);
}

export default ListenExercise;
