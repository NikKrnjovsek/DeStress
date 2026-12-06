import { useEffect, useState } from "react";
import { Check, Volume2, X } from "lucide-react";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useGameSession } from "../../hooks/useGameSession";
import { useKeyDown } from "../../hooks/useKeyDown";
import type { Word } from "../../models/word";
import { shuffle } from "../../utils/shuffle";
import type { ExerciseProps } from "./types";
import "./MatchExercise.css";

type Column = "en" | "sl";
type ItemState = "default" | "selected" | "matched" | "error";

// Obe strani para hranita id iste besede, zato je par pravilen, ko sta enaka.
interface Pair {
	en: string;
	sl: string;
}

const WRONG_FLASH_MS = 600;

function stateClass(state: ItemState) {
	return state === "default" ? "mi" : `mi mi--${state}`;
}

function StatusIcon({ state }: { state: ItemState }) {
	if (state === "matched")
		return <Check size={16} className="mi__status" aria-hidden="true" />;
	if (state === "error")
		return <X size={16} className="mi__status" aria-hidden="true" />;
	return null;
}

function MatchExercise({
	part,
	step,
	stepCount,
	onClose,
	onFinish,
}: ExerciseProps) {
	const { resolvedCount, totalCount, isComplete, dispatch } = useGameSession({
		gameType: "matching",
		itemIds: part.words.map((word) => word.id),
	});
	const { play: playFeedback } = useFeedbackAudio();

	const [enWords] = useState(() => shuffle(part.words));
	const [slWords] = useState(() => shuffle(part.words));
	const [selected, setSelected] = useState<Partial<Pair>>({});
	const [wrong, setWrong] = useState<Pair | null>(null);
	const [matched, setMatched] = useState<ReadonlySet<string>>(new Set());

	useEffect(() => {
		if (!wrong) return;
		const timer = setTimeout(() => setWrong(null), WRONG_FLASH_MS);
		return () => clearTimeout(timer);
	}, [wrong]);

	useKeyDown((event) => {
		if (event.key === "Enter" && isComplete) {
			event.preventDefault();
			onFinish();
		}
	});

	function handleSelect(column: Column, id: string) {
		if (wrong || matched.has(id)) return;

		if (selected[column] === id) {
			setSelected({ ...selected, [column]: undefined });
			return;
		}

		const en = column === "en" ? id : selected.en;
		const sl = column === "sl" ? id : selected.sl;
		if (!en || !sl) {
			playFeedback("tap");
			setSelected({ en, sl });
			return;
		}

		const correct = en === sl;
		dispatch({ type: "answer", itemId: en, correct });
		setSelected({});

		if (correct) {
			const nowMatched = new Set(matched).add(en);
			setMatched(nowMatched);
			playFeedback(
				nowMatched.size === part.words.length ? "complete" : true,
			);
		} else {
			setWrong({ en, sl });
			playFeedback(false);
		}
	}

	function itemState(column: Column, id: string): ItemState {
		if (matched.has(id)) return "matched";
		if (wrong?.[column] === id) return "error";
		if (selected[column] === id) return "selected";
		return "default";
	}

	function renderItem(word: Word, column: Column) {
		const state = itemState(column, word.id);
		return (
			<button
				key={word.id}
				type="button"
				className={stateClass(state)}
				disabled={state === "matched"}
				aria-pressed={state === "selected"}
				onClick={() => handleSelect(column, word.id)}
			>
				<span className="mi__text">
					{column === "en" ? word.en : word.sl}
				</span>
				<span className="mi__icons">
					<StatusIcon state={state} />
					{column === "en" && (
						<Volume2
							size={16}
							className="mi__speak"
							aria-hidden="true"
						/>
					)}
				</span>
			</button>
		);
	}

	const percent = Math.round((resolvedCount / totalCount) * 100);

	return (
		<div className="focus">
			<div className="focus__panel">
				<header className="focus__bar">
					<button
						type="button"
						className="focus__close"
						aria-label="Zapri vajo"
						onClick={onClose}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="focus__steps"
						aria-label={`Vaja ${step} od ${stepCount}`}
					>
						<span className="focus__steps-label">
							Vaja {step} od {stepCount}
						</span>
						<span className="focus__segs" aria-hidden="true">
							{Array.from({ length: stepCount }).map((_, i) => (
								<span
									key={i}
									className={
										i < step
											? "focus__seg focus__seg--on"
											: "focus__seg"
									}
								/>
							))}
						</span>
					</div>

					<span className="focus__title">{part.title}</span>
				</header>

				<div className="focus__body">
					<div className="match__head">
						<h1 className="match__heading">Poveži</h1>
						<span className="match__count">
							{resolvedCount} / {totalCount}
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
							{enWords.map((word) => renderItem(word, "en"))}
						</section>

						<section className="match__col" aria-label="Slovensko">
							<p className="match__collabel">Slovensko</p>
							{slWords.map((word) => renderItem(word, "sl"))}
						</section>
					</div>
				</div>

				{isComplete && (
					<footer className="focus__foot">
						<span className="focus__done">
							<Check size={18} aria-hidden="true" />
							Vse povezano
						</span>
						<button
							type="button"
							className="focus__next"
							onClick={onFinish}
						>
							Naprej
						</button>
					</footer>
				)}
			</div>
		</div>
	);
}

export default MatchExercise;
