import { ChevronRight, RotateCcw, Star } from "lucide-react";
import "./PartComplete.css";

// Zaslon S4 – Del rešen (povzetek dela). Izgled je C, podatke poda PartRunner.
// Dve stanji: prvič rešen (+1 ★) in ponovitev (zvezdica ostane, prikaže se
// najboljši rezultat).

interface PartCompleteProps {
	chapterNumber: number;
	partTitle: string;
	correct: number;
	total: number;
	newlyCompleted: boolean;
	improved: boolean;
	bestScore: number;
	onNext?: () => void; // ni podan, če ni naslednjega dela z vsebino
	onReplay: () => void;
	onChapter: () => void;
	onChapters: () => void;
}

function toPercent(score: number) {
	return Math.round(score * 100);
}

function PartComplete({
	chapterNumber,
	partTitle,
	correct,
	total,
	newlyCompleted,
	improved,
	bestScore,
	onNext,
	onReplay,
	onChapter,
	onChapters,
}: PartCompleteProps) {
	const percent = total === 0 ? 100 : toPercent(correct / total);

	return (
		<main className="pc-stage">
			<div className="pc-card">
				<p className="pc-eyebrow">
					Poglavje {chapterNumber} · {partTitle}
				</p>

				<div className="pc-star" aria-hidden="true">
					<Star size={34} fill="currentColor" />
				</div>

				<h1 className="pc-title">Del rešen</h1>

				{newlyCompleted && (
					<p className="pc-reward">
						+1
						<Star
							size={16}
							fill="currentColor"
							className="pc-reward-star"
							aria-hidden="true"
						/>
					</p>
				)}

				<p className="pc-score">
					Pravilni odgovori:{" "}
					<strong>
						{correct} / {total} ({percent} %)
					</strong>
				</p>

				{!newlyCompleted && (
					<p className="pc-note">
						{improved
							? "Nov najboljši rezultat! Zvezdica ostane."
							: `Zvezdica ostane. Najboljši rezultat: ${toPercent(bestScore)} %.`}
					</p>
				)}

				{onNext && (
					<button
						type="button"
						className="pc-primary"
						onClick={onNext}
					>
						Naslednji del
						<ChevronRight size={18} aria-hidden="true" />
					</button>
				)}
				<button
					type="button"
					className="pc-secondary"
					onClick={onReplay}
				>
					<RotateCcw size={16} aria-hidden="true" />
					Ponovi
				</button>

				<div className="pc-links">
					<button
						type="button"
						className="pc-link"
						onClick={onChapter}
					>
						Nazaj na poglavje
					</button>
					<button
						type="button"
						className="pc-link"
						onClick={onChapters}
					>
						Poglavja
					</button>
				</div>
			</div>
		</main>
	);
}

export default PartComplete;
