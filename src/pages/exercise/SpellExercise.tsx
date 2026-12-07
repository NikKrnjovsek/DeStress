import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ArrowRight, Check, Lightbulb, X } from "lucide-react";
import {
	checkLetters,
	getExpectedLetters,
	getSpellTarget,
	lettersFromInput,
	pickSpellingWords,
} from "../../game/spelling";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useGameSession } from "../../hooks/useGameSession";
import { useKeyDown } from "../../hooks/useKeyDown";
import { useSpeech } from "../../hooks/useSpeech";
import type { ExerciseProps } from "./types";
import "./SpellExercise.css";

// Vaja »Zapiši«: slovenska beseda → dijak natipka angleško.
// Prva črka in dolžina sta dani. Ob napaki pravilne črke ostanejo (zelene),
// po drugi napaki lahko dijak odkrije še eno črko.

type Lock = "none" | "correct" | "hint";
type Status = "typing" | "wrong" | "solved";

const HINT_AFTER_ERRORS = 2;

function SpellExercise({
	part,
	step,
	stepCount,
	onClose,
	onFinish,
}: ExerciseProps) {
	const [words] = useState(() => pickSpellingWords(part.words));
	const { resolvedCount, totalCount, result, dispatch } = useGameSession({
		gameType: "spelling",
		itemIds: words.map((word) => word.id),
	});
	const { play: playFeedback, stop: stopFeedback } = useFeedbackAudio();
	const { speak, stop: stopSpeech } = useSpeech();
	const input = useRef<HTMLInputElement>(null);

	const [index, setIndex] = useState(0);
	const word = words[index];
	const target = getSpellTarget(word.en);
	const expected = getExpectedLetters(target);
	const isLast = index === words.length - 1;

	const [letters, setLetters] = useState<string[]>(() =>
		Array(expected.length).fill(""),
	);
	const [locks, setLocks] = useState<Lock[]>(() =>
		Array(expected.length).fill("none"),
	);
	const [errors, setErrors] = useState(0);
	const [status, setStatus] = useState<Status>("typing");
	const [lastWrong, setLastWrong] = useState("");

	const solved = status === "solved";
	const filled = letters.every((letter) => letter !== "");
	const canHint =
		!solved &&
		errors >= HINT_AFTER_ERRORS &&
		locks.some((lock) => lock === "none");

	// Skrit vnos vsebuje samo črke, ki še niso zaklenjene.
	const freeValue = letters.filter((_, i) => locks[i] === "none").join("");

	function focusInput() {
		input.current?.focus();
	}

	// Vnos je med rešeno besedo onemogočen, zato ga ob novi besedi znova izberemo.
	useEffect(() => {
		if (!solved) input.current?.focus();
	}, [index, solved]);

	function handleChange(event: ChangeEvent<HTMLInputElement>) {
		if (solved) return;
		const typed = lettersFromInput(event.target.value);
		let next = 0;
		setLetters(
			letters.map((letter, i) => {
				if (locks[i] !== "none") return letter;
				return typed[next++] ?? "";
			}),
		);
		if (status === "wrong") setStatus("typing");
	}

	function solve(finalLetters: string[]) {
		setLetters(finalLetters);
		setLocks(locks.map((lock) => (lock === "none" ? "correct" : lock)));
		setStatus("solved");
		playFeedback(isLast ? "complete" : true, () => speak(word.en));
	}

	function check() {
		if (solved || !filled) return;
		const correct = checkLetters(expected, letters);
		const allCorrect = correct.every(Boolean);
		dispatch({ type: "answer", itemId: word.id, correct: allCorrect });

		if (allCorrect) {
			solve(letters);
			return;
		}
		setLastWrong(target.prefix + spelled(letters));
		setLocks(
			locks.map((lock, i) =>
				lock === "none" && correct[i] ? "correct" : lock,
			),
		);
		setLetters(letters.map((letter, i) => (correct[i] ? letter : "")));
		setErrors(errors + 1);
		setStatus("wrong");
		playFeedback(false);
		focusInput();
	}

	function revealLetter() {
		const i = locks.findIndex((lock) => lock === "none");
		if (i === -1) return;
		const nextLetters = letters.map((letter, j) =>
			j === i ? expected[i] : letter,
		);
		const nextLocks = locks.map((lock, j) => (j === i ? "hint" : lock));
		setLetters(nextLetters);
		setLocks(nextLocks);
		if (nextLocks.every((lock) => lock !== "none")) {
			// Vse črke so odkrite ali pravilne – beseda je rešena (ne v prvem poskusu).
			dispatch({ type: "answer", itemId: word.id, correct: true });
			solve(nextLetters);
		} else {
			focusInput();
		}
	}

	function next() {
		if (isLast) {
			if (result) onFinish(result);
			return;
		}
		// Prejšnja beseda se ne sme izgovoriti ob naslednji.
		stopFeedback();
		stopSpeech();
		const nextTarget = getSpellTarget(words[index + 1].en);
		setIndex(index + 1);
		setLetters(Array(nextTarget.letterCount).fill(""));
		setLocks(Array(nextTarget.letterCount).fill("none"));
		setErrors(0);
		setStatus("typing");
		setLastWrong("");
	}

	// Sestavi besedo za prikaz (dana prva črka + natipkane črke + presledki).
	function spelled(typed: readonly string[]) {
		let n = 0;
		return target.slots
			.map((slot) =>
				slot.kind === "letter" ? typed[n++] || "_" : slot.char,
			)
			.join("");
	}

	useKeyDown((event) => {
		if (event.key !== "Enter") return;
		event.preventDefault();
		if (solved) next();
		else check();
	});

	const percent = Math.round((resolvedCount / totalCount) * 100);
	let letterIndex = 0;

	return (
		<main className="sw-stage">
			<div className="sw-panel">
				<header className="sw-bar">
					<button
						type="button"
						className="sw-close"
						aria-label="Zapri vajo"
						onClick={onClose}
					>
						<X size={22} aria-hidden="true" />
					</button>

					<div
						className="sw-steps"
						aria-label={`Vaja ${step} od ${stepCount}`}
					>
						<span className="sw-steps-label">
							Vaja {step} od {stepCount}
						</span>
						<span className="sw-segs" aria-hidden="true">
							{Array.from({ length: stepCount }).map((_, i) => (
								<span
									key={i}
									className={
										i < step
											? "sw-seg sw-seg--on"
											: "sw-seg"
									}
								/>
							))}
						</span>
					</div>

					<span className="sw-title">{part.title}</span>
				</header>

				<div className="sw-body">
					<div className="sw-head">
						<h1 className="sw-heading">Zapiši</h1>
						<span className="sw-count">
							{resolvedCount} / {totalCount}
						</span>
					</div>
					<div className="sw-progress" aria-hidden="true">
						<div
							className="sw-progress__fill"
							style={{ width: `${percent}%` }}
						/>
					</div>

					<p className="sw-instr">Zapiši besedo v angleščini.</p>
					<p className="sw-source" lang="sl">
						{word.sl}
					</p>

					<div className="sw-word" onClick={focusInput}>
						{target.prefix && (
							<span className="sw-prefix">
								{target.prefix.trim()}
							</span>
						)}
						{target.slots.map((slot, i) => {
							if (slot.kind === "fixed") {
								return (
									<span
										key={i}
										className={
											slot.char === " "
												? "sw-space"
												: "sw-fixed"
										}
									>
										{slot.char === " " ? "" : slot.char}
									</span>
								);
							}
							if (slot.kind === "given") {
								return (
									<span
										key={i}
										className="sw-cell sw-cell--given"
									>
										{slot.char}
									</span>
								);
							}
							const n = letterIndex++;
							const lock = locks[n];
							const isNext =
								!solved &&
								lock === "none" &&
								letters[n] === "" &&
								letters
									.slice(0, n)
									.every(
										(l, j) =>
											l !== "" || locks[j] !== "none",
									);
							const classes = ["sw-cell"];
							if (lock === "correct")
								classes.push("sw-cell--correct");
							else if (lock === "hint")
								classes.push("sw-cell--hint");
							else if (letters[n])
								classes.push("sw-cell--filled");
							if (isNext) classes.push("sw-cell--next");
							return (
								<span key={i} className={classes.join(" ")}>
									{letters[n]}
								</span>
							);
						})}
						<input
							ref={input}
							className="sw-input"
							value={freeValue}
							onChange={handleChange}
							autoFocus
							autoComplete="off"
							autoCorrect="off"
							autoCapitalize="none"
							spellCheck={false}
							inputMode="text"
							enterKeyHint="done"
							aria-label={`Angleška beseda za »${word.sl}«, začne se s črko ${target.slots.find((s) => s.kind === "given")?.char ?? ""}, ${target.letterCount + 1} črk`}
							disabled={solved}
						/>
					</div>

					{canHint && (
						<button
							type="button"
							className="sw-hint"
							onClick={revealLetter}
						>
							<Lightbulb size={16} aria-hidden="true" />
							Odkrij črko
						</button>
					)}
				</div>

				{solved ? (
					<footer className="sw-foot">
						<span className="sw-correct">
							<Check size={18} aria-hidden="true" />
							{target.prefix}
							{word.en.slice(target.prefix.length)}
						</span>
						<button
							type="button"
							className="sw-next"
							onClick={next}
						>
							{isLast ? "Končaj" : "Naprej"}
							<ArrowRight size={16} aria-hidden="true" />
						</button>
					</footer>
				) : (
					<footer className="sw-foot">
						<span
							className={
								status === "wrong"
									? "sw-retry"
									: "sw-foot__count"
							}
							role="status"
						>
							{status === "wrong"
								? `Ni pravilno (${lastWrong}). Zelene črke ostanejo, popravi ostale.`
								: "Enter preveri odgovor."}
						</span>
						<button
							type="button"
							className="sw-next"
							disabled={!filled}
							onClick={check}
						>
							Preveri
						</button>
					</footer>
				)}
			</div>
		</main>
	);
}

export default SpellExercise;
