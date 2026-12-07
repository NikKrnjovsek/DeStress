import { useEffect, useState } from "react";
import {
	DndContext,
	DragOverlay,
	MouseSensor,
	TouchSensor,
	pointerWithin,
	useDraggable,
	useDroppable,
	useSensor,
	useSensors,
	type DragEndEvent,
	type DragStartEvent,
} from "@dnd-kit/core";
import { Check, GripVertical, X } from "lucide-react";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useGameSession } from "../../hooks/useGameSession";
import { useKeyDown } from "../../hooks/useKeyDown";
import type { Word } from "../../models/word";
import { sample } from "../../utils/sample";
import { shuffle } from "../../utils/shuffle";
import type { ExerciseProps } from "./types";
import "./MatchExercise.css";

type Column = "en" | "sl";
type ItemState = "default" | "selected" | "error";

// Obe strani para hranita id iste besede, zato je par pravilen, ko sta enaka.
interface Pair {
	en: string;
	sl: string;
}

const WRONG_FLASH_MS = 600;
const MIN_PAIRS = 4;
const MAX_PAIRS = 6;

interface ItemProps {
	word: Word;
	state: ItemState;
	onClick: () => void;
}

function itemClass(kind: "target" | "chip", state: ItemState, isOver = false) {
	const classes = ["mi", `mi--${kind}`];
	if (isOver) classes.push("mi--over");
	else if (state !== "default") classes.push(`mi--${state}`);
	return classes.join(" ");
}

function ErrorIcon({ state }: { state: ItemState }) {
	if (state !== "error") return null;
	return <X size={16} className="mi__status" aria-hidden="true" />;
}

function EnglishTarget({ word, state, onClick }: ItemProps) {
	const { setNodeRef, isOver } = useDroppable({ id: word.id });

	return (
		<button
			ref={setNodeRef}
			type="button"
			className={itemClass("target", state, isOver)}
			aria-pressed={state === "selected"}
			onClick={onClick}
		>
			<span className="mi__text">{word.en}</span>
			<ErrorIcon state={state} />
		</button>
	);
}

function SloveneChip({ word, state, onClick }: ItemProps) {
	const { setNodeRef, attributes, listeners, isDragging } = useDraggable({
		id: word.id,
	});

	return (
		<button
			ref={setNodeRef}
			type="button"
			{...attributes}
			{...listeners}
			className={`${itemClass("chip", state)}${isDragging ? " mi--dragging" : ""}`}
			aria-pressed={state === "selected"}
			onClick={onClick}
		>
			<GripVertical size={16} className="mi__grip" aria-hidden="true" />
			<span className="mi__text">{word.sl}</span>
			<ErrorIcon state={state} />
		</button>
	);
}

function MatchExercise({
	part,
	step,
	stepCount,
	onClose,
	onFinish,
}: ExerciseProps) {
	// Vsak zagon vaje dobi drug nabor besed.
	const [words] = useState(() => sample(part.words, MIN_PAIRS, MAX_PAIRS));
	const { resolvedCount, totalCount, isComplete, result, dispatch } =
		useGameSession({
			gameType: "matching",
			itemIds: words.map((word) => word.id),
		});
	const { play: playFeedback } = useFeedbackAudio();

	const [enWords] = useState(() => shuffle(words));
	const [slWords] = useState(() => shuffle(words));
	const [selected, setSelected] = useState<Partial<Pair>>({});
	const [wrong, setWrong] = useState<Pair | null>(null);
	const [matched, setMatched] = useState<readonly Word[]>([]);
	const [dragged, setDragged] = useState<Word | null>(null);

	// Kratek premik ali zadržan dotik začne vlečenje, navaden klik ostane klik.
	const sensors = useSensors(
		useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
		useSensor(TouchSensor, {
			activationConstraint: { delay: 120, tolerance: 8 },
		}),
	);

	useEffect(() => {
		if (!wrong) return;
		const timer = setTimeout(() => setWrong(null), WRONG_FLASH_MS);
		return () => clearTimeout(timer);
	}, [wrong]);

	function finish() {
		if (result) onFinish(result);
	}

	useKeyDown((event) => {
		if (event.key === "Enter" && isComplete) {
			event.preventDefault();
			finish();
		}
	});

	const isMatched = (id: string) => matched.some((word) => word.id === id);
	const findWord = (id: string) => words.find((word) => word.id === id);

	function tryPair(en: string, sl: string) {
		const correct = en === sl;
		dispatch({ type: "answer", itemId: en, correct });
		setSelected({});

		const word = findWord(en);
		if (correct && word) {
			const nowMatched = [...matched, word];
			setMatched(nowMatched);
			playFeedback(
				nowMatched.length === words.length ? "complete" : true,
			);
		} else {
			setWrong({ en, sl });
			playFeedback(false);
		}
	}

	function handleSelect(column: Column, id: string) {
		if (wrong) return;

		if (selected[column] === id) {
			setSelected({ ...selected, [column]: undefined });
			return;
		}

		const en = column === "en" ? id : selected.en;
		const sl = column === "sl" ? id : selected.sl;
		if (en && sl) {
			tryPair(en, sl);
		} else {
			playFeedback("tap");
			setSelected({ en, sl });
		}
	}

	function handleDragStart({ active }: DragStartEvent) {
		setSelected({});
		setDragged(findWord(String(active.id)) ?? null);
	}

	function handleDragEnd({ active, over }: DragEndEvent) {
		setDragged(null);
		if (over) tryPair(String(over.id), String(active.id));
	}

	function itemState(column: Column, id: string): ItemState {
		if (wrong?.[column] === id) return "error";
		if (selected[column] === id) return "selected";
		return "default";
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

					{matched.length > 0 && (
						<section className="match__done" aria-label="Povezano">
							{matched.map((word) => (
								<div key={word.id} className="match__pair">
									<span className="match__pair-word">
										{word.sl}
									</span>
									<span className="match__pair-link">
										<Check size={14} aria-hidden="true" />
									</span>
									<span className="match__pair-word">
										{word.en}
									</span>
								</div>
							))}
						</section>
					)}

					{!isComplete && (
						<DndContext
							sensors={sensors}
							collisionDetection={pointerWithin}
							onDragStart={handleDragStart}
							onDragEnd={handleDragEnd}
							onDragCancel={() => setDragged(null)}
						>
							<div className="match">
								<section
									className="match__col"
									aria-label="Slovensko"
								>
									<p className="match__collabel">
										Slovensko
										<span className="match__hint">
											{" "}
											· povleci ali klikni
										</span>
									</p>
									{slWords
										.filter((word) => !isMatched(word.id))
										.map((word) => (
											<SloveneChip
												key={word.id}
												word={word}
												state={itemState("sl", word.id)}
												onClick={() =>
													handleSelect("sl", word.id)
												}
											/>
										))}
								</section>

								<section
									className="match__col"
									aria-label="Angleško"
								>
									<p className="match__collabel">English</p>
									{enWords
										.filter((word) => !isMatched(word.id))
										.map((word) => (
											<EnglishTarget
												key={word.id}
												word={word}
												state={itemState("en", word.id)}
												onClick={() =>
													handleSelect("en", word.id)
												}
											/>
										))}
								</section>
							</div>

							<DragOverlay dropAnimation={null}>
								{dragged && (
									<div className="mi mi--chip mi--lifted">
										<GripVertical
											size={16}
											className="mi__grip"
											aria-hidden="true"
										/>
										<span className="mi__text">
											{dragged.sl}
										</span>
									</div>
								)}
							</DragOverlay>
						</DndContext>
					)}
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
							onClick={finish}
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
