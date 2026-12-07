import { useState } from "react";
import {
	DndContext,
	DragOverlay,
	MouseSensor,
	TouchSensor,
	closestCenter,
	pointerWithin,
	useDraggable,
	useDroppable,
	useSensor,
	useSensors,
	type CollisionDetection,
	type DragEndEvent,
	type DragMoveEvent,
	type DragStartEvent,
} from "@dnd-kit/core";
import { ArrowRight, Check, X } from "lucide-react";
import {
	createBuildQuestions,
	isSentenceCorrect,
	type BuildToken,
} from "../../game/build";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useGameSession } from "../../hooks/useGameSession";
import { useKeyDown } from "../../hooks/useKeyDown";
import type { ExerciseProps } from "./types";
import "./BuildExercise.css";

type Status = "arranging" | "wrong" | "correct";
type Side = "before" | "after";

// Kam bo padla vlečena beseda: v nabor, na konec pladnja ali ob drugo besedo.
type DropTarget =
	{ area: "bank" } | { area: "tray"; tokenId?: string; side?: Side };

const SENTENCE_COUNT = 3;
const TRAY_ID = "tray";
const BANK_ID = "bank";

// V pladnju izberemo besedo pod kazalcem, v praznini pa najbližjo.
const detectDrop: CollisionDetection = (args) => {
	const hits = pointerWithin(args);
	if (!hits.some((hit) => hit.id === TRAY_ID)) {
		return hits.filter((hit) => hit.id === BANK_ID);
	}

	const placed = args.droppableContainers.filter(
		({ id }) => id !== TRAY_ID && id !== BANK_ID && id !== args.active.id,
	);
	if (placed.length === 0) return hits.filter((hit) => hit.id === TRAY_ID);

	const scoped = { ...args, droppableContainers: placed };
	const direct = pointerWithin(scoped);
	return direct.length > 0 ? direct : closestCenter(scoped);
};

function getDropTarget({
	active,
	over,
}: DragMoveEvent | DragEndEvent): DropTarget | null {
	if (!over) return null;
	if (over.id === BANK_ID) return { area: "bank" };
	if (over.id === TRAY_ID) return { area: "tray" };

	const dragged = active.rect.current.translated;
	const draggedCenter = dragged ? dragged.left + dragged.width / 2 : 0;
	const overCenter = over.rect.left + over.rect.width / 2;
	return {
		area: "tray",
		tokenId: String(over.id),
		side: draggedCenter < overCenter ? "before" : "after",
	};
}

interface TokenProps {
	token: BuildToken;
	onClick: () => void;
}

function BankToken({ token, onClick }: TokenProps) {
	const { setNodeRef, listeners, isDragging } = useDraggable({
		id: token.id,
	});

	return (
		<button
			ref={setNodeRef}
			type="button"
			{...listeners}
			className={isDragging ? "sp-chip sp-chip--dragging" : "sp-chip"}
			onClick={onClick}
		>
			{token.text}
		</button>
	);
}

interface PlacedTokenProps extends TokenProps {
	dropSide?: Side;
	disabled: boolean;
}

function PlacedToken({ token, dropSide, disabled, onClick }: PlacedTokenProps) {
	const { setNodeRef: setDropRef } = useDroppable({ id: token.id });
	const {
		setNodeRef: setDragRef,
		listeners,
		isDragging,
	} = useDraggable({ id: token.id, disabled });

	const classes = ["sp-placed"];
	if (isDragging) classes.push("sp-chip--dragging");
	if (dropSide) classes.push(`sp-placed--${dropSide}`);

	return (
		<button
			ref={(node) => {
				setDropRef(node);
				setDragRef(node);
			}}
			type="button"
			{...listeners}
			className={classes.join(" ")}
			disabled={disabled}
			onClick={onClick}
		>
			{token.text}
		</button>
	);
}

interface TrayProps {
	placed: readonly BuildToken[];
	isFull: boolean;
	status: Status;
	drop: DropTarget | null;
	onRemove: (id: string) => void;
}

function Tray({ placed, isFull, status, drop, onRemove }: TrayProps) {
	const { setNodeRef } = useDroppable({ id: TRAY_ID });
	const target = drop?.area === "tray" ? drop : null;

	const classes = ["sp-tray"];
	if (placed.length === 0) classes.push("sp-tray--empty");
	if (target) classes.push("sp-tray--over");
	else if (status !== "arranging") classes.push(`sp-tray--${status}`);
	else if (isFull) classes.push("sp-tray--filled");

	return (
		<div
			ref={setNodeRef}
			className={classes.join(" ")}
			role="group"
			aria-label="Tvoja poved"
		>
			{placed.length === 0 && (
				<span className="sp-tray__placeholder">
					Sem povleci ali klikni besede
				</span>
			)}
			{placed.map((token) => (
				<PlacedToken
					key={token.id}
					token={token}
					dropSide={
						target?.tokenId === token.id ? target.side : undefined
					}
					disabled={status === "correct"}
					onClick={() => onRemove(token.id)}
				/>
			))}
		</div>
	);
}

interface BankProps {
	tokens: readonly BuildToken[];
	placedIds: readonly string[];
	onPlace: (id: string) => void;
}

function Bank({ tokens, placedIds, onPlace }: BankProps) {
	const { setNodeRef } = useDroppable({ id: BANK_ID });

	return (
		<div
			ref={setNodeRef}
			className="sp-bank"
			role="group"
			aria-label="Besede"
		>
			{tokens.map((token) =>
				placedIds.includes(token.id) ? (
					<span key={token.id} className="sp-slot" aria-hidden="true">
						{token.text}
					</span>
				) : (
					<BankToken
						key={token.id}
						token={token}
						onClick={() => onPlace(token.id)}
					/>
				),
			)}
		</div>
	);
}

function BuildExercise({
	part,
	step,
	stepCount,
	onClose,
	onFinish,
}: ExerciseProps) {
	const [questions] = useState(() =>
		createBuildQuestions(part, SENTENCE_COUNT),
	);
	const { resolvedCount, totalCount, result, dispatch } = useGameSession({
		gameType: "build",
		itemIds: questions.map((q) => q.id),
	});
	const { play: playFeedback } = useFeedbackAudio();

	const [index, setIndex] = useState(0);
	const [placedIds, setPlacedIds] = useState<readonly string[]>([]);
	const [status, setStatus] = useState<Status>("arranging");
	const [draggedId, setDraggedId] = useState<string | null>(null);
	const [drop, setDrop] = useState<DropTarget | null>(null);

	// Kratek premik ali zadržan dotik začne vlečenje, navaden klik ostane klik.
	const sensors = useSensors(
		useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
		useSensor(TouchSensor, {
			activationConstraint: { delay: 120, tolerance: 8 },
		}),
	);

	const question = questions[index];
	const { tokens } = question;
	const isLast = index === questions.length - 1;
	const isFull = placedIds.length === tokens.length;
	const canCheck = isFull && status === "arranging" && draggedId === null;
	const placed = placedIds.flatMap(
		(id) => tokens.find((token) => token.id === id) ?? [],
	);
	const dragged = tokens.find((token) => token.id === draggedId);

	function arrange(ids: readonly string[]) {
		if (status === "correct") return;
		if (ids.join() === placedIds.join()) return;
		setPlacedIds(ids);
		setStatus("arranging");
		playFeedback("tap");
	}

	function remove(id: string) {
		arrange(placedIds.filter((placedId) => placedId !== id));
	}

	function check() {
		const correct = isSentenceCorrect(question.sentence, placed);
		dispatch({ type: "answer", itemId: question.id, correct });
		setStatus(correct ? "correct" : "wrong");
		playFeedback(correct && isLast ? "complete" : correct);
	}

	function next() {
		if (isLast) {
			if (result) onFinish(result);
			return;
		}
		setIndex(index + 1);
		setPlacedIds([]);
		setStatus("arranging");
	}

	useKeyDown((event) => {
		if (event.key !== "Enter" || event.repeat) return;
		// Na gumbu za zapiranje Enter še vedno zapre vajo.
		if (
			event.target instanceof Element &&
			event.target.closest(".sp-close, a")
		)
			return;

		if (status === "correct") {
			event.preventDefault();
			next();
		} else if (canCheck) {
			event.preventDefault();
			check();
		}
	});

	function handleDragStart({ active }: DragStartEvent) {
		setDraggedId(String(active.id));
	}

	function handleDragEnd(event: DragEndEvent) {
		const target = getDropTarget(event);
		const id = String(event.active.id);
		endDrag();
		if (!target) return;
		if (target.area === "bank") {
			remove(id);
			return;
		}

		const ids = placedIds.filter((placedId) => placedId !== id);
		const position = target.tokenId
			? ids.indexOf(target.tokenId) + (target.side === "after" ? 1 : 0)
			: ids.length;
		arrange(ids.toSpliced(position, 0, id));
	}

	function endDrag() {
		setDraggedId(null);
		setDrop(null);
	}

	const percent = Math.round((resolvedCount / totalCount) * 100);

	return (
		<main className="sp-stage">
			<div className="sp-panel">
				<header className="sp-bar">
					<button
						type="button"
						className="sp-close"
						aria-label="Zapri vajo"
						onClick={onClose}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="sp-steps"
						aria-label={`Vaja ${step} od ${stepCount}`}
					>
						<span className="sp-steps-label">
							Vaja {step} od {stepCount}
						</span>
						<span className="sp-segs" aria-hidden="true">
							{Array.from({ length: stepCount }).map((_, i) => (
								<span
									key={i}
									className={
										i < step
											? "sp-seg sp-seg--on"
											: "sp-seg"
									}
								/>
							))}
						</span>
					</div>

					<span className="sp-title">{part.title}</span>
				</header>

				<div className="sp-body">
					<div className="sp-head">
						<h1 className="sp-heading">Sestavi poved</h1>
						<span className="sp-count">
							{resolvedCount} / {totalCount}
						</span>
					</div>
					<div className="sp-progress" aria-hidden="true">
						<div
							className="sp-progress__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<p className="sp-instr">
						Razvrsti besede v pravilno poved.
					</p>

					<DndContext
						sensors={sensors}
						collisionDetection={detectDrop}
						onDragStart={handleDragStart}
						onDragMove={(event) => setDrop(getDropTarget(event))}
						onDragEnd={handleDragEnd}
						onDragCancel={endDrag}
					>
						<Tray
							placed={placed}
							isFull={isFull}
							status={status}
							drop={drop}
							onRemove={remove}
						/>
						<Bank
							tokens={tokens}
							placedIds={placedIds}
							onPlace={(id) => arrange([...placedIds, id])}
						/>

						<DragOverlay dropAnimation={null}>
							{dragged && (
								<div className="sp-chip sp-chip--lifted">
									{dragged.text}
								</div>
							)}
						</DragOverlay>
					</DndContext>
				</div>

				<footer className="sp-foot">
					<span role="status">
						{status === "correct" && (
							<span className="sp-foot__done">
								<Check size={18} aria-hidden="true" />
								Pravilno
							</span>
						)}
						{status === "wrong" && (
							<span className="sp-foot__wrong">
								Ni pravilno, popravi vrstni red.
							</span>
						)}
						{status === "arranging" && (
							<span className="sp-foot__count">
								{placedIds.length} / {tokens.length} besed
							</span>
						)}
					</span>
					{status === "correct" ? (
						<button
							type="button"
							className="sp-next"
							onClick={next}
						>
							{isLast ? "Končaj" : "Naprej"}
							<ArrowRight size={16} aria-hidden="true" />
						</button>
					) : (
						<button
							type="button"
							className="sp-check"
							disabled={!canCheck}
							onClick={check}
						>
							Preveri
						</button>
					)}
				</footer>
			</div>
		</main>
	);
}

export default BuildExercise;
