import { useNavigate } from "react-router";
import { Check, Play, Star } from "lucide-react";
import {
	chapters,
	getChapterOfPart,
	getFirstOpenPart,
	getPartPath,
	isPartReady,
	PARTS_PER_CHAPTER,
} from "../../data/chapters";
import { useProgress } from "../../hooks/useProgress";
import { StarRow } from "../../components/stars/StarRow";
import "./ChaptersPage.css";

// Začetna stran "Poglavja" (C3). Poglavja iz data/chapters, napredek iz useProgress.
function ChaptersPage() {
	const navigate = useNavigate();
	const { totalStars, maxStars, isPartDone, getChapterStars } = useProgress();
	const percent = Math.round((totalStars / maxStars) * 100);

	// Obkroženo je prvo poglavje, ki še nima vseh 4 zvezdic.
	const currentChapter = chapters.find(
		(chapter) => getChapterStars(chapter.id) < PARTS_PER_CHAPTER,
	);

	// »Nadaljuj« odpre prvi nerešen del obkroženega poglavja. Če ta del še
	// nima vsebine, odpre prvi nerešen del z vsebino kjerkoli drugje.
	const openPart =
		currentChapter?.parts.find(
			(part) => isPartReady(part) && !isPartDone(part.id),
		) ?? getFirstOpenPart(isPartDone);
	const openChapter = openPart ? getChapterOfPart(openPart.id) : undefined;

	return (
		<main className="page chapters">
			<header className="chapters__head">
				<div className="chapters__intro">
					<h1 className="chapters__title">Poglavja</h1>
					<div className="chapters__progress">
						<div className="chapters__progress-row">
							<span className="chapters__progress-label">
								Tvoj napredek
							</span>
							<span className="chapters__progress-count">
								{totalStars}/{maxStars}
								<Star
									size={14}
									fill="currentColor"
									className="chapters__star"
									aria-hidden="true"
								/>
							</span>
						</div>
						<div className="bar" aria-hidden="true">
							<div
								className="bar__fill"
								style={{ width: `${percent}%` }}
							/>
						</div>
					</div>
				</div>

				{openPart && openChapter && (
					<button
						type="button"
						className="continue"
						onClick={() => navigate(getPartPath(openPart))}
					>
						<span className="continue__icon">
							<Play
								size={18}
								fill="currentColor"
								aria-hidden="true"
							/>
						</span>
						<span className="continue__text">
							<strong>Nadaljuj</strong>
							<small>
								Poglavje {openChapter.number} · {openPart.title}
							</small>
						</span>
					</button>
				)}
			</header>

			<section className="chapters__grid" aria-label="Seznam poglavij">
				{chapters.map((chapter) => {
					const earned = getChapterStars(chapter.id);
					const done = earned === PARTS_PER_CHAPTER;
					return (
						<article
							key={chapter.number}
							className={
								chapter.id === currentChapter?.id
									? "cc cc--current"
									: "cc"
							}
							role="button"
							tabIndex={0}
							onClick={() =>
								navigate(`/poglavje/${chapter.number}`)
							}
							onKeyDown={(event) => {
								if (
									event.key === "Enter" ||
									event.key === " "
								) {
									event.preventDefault();
									navigate(`/poglavje/${chapter.number}`);
								}
							}}
						>
							<div className="cc__top">
								<span className="cc__num">
									{chapter.number}
								</span>
								{done && (
									<span className="cc__badge">
										<Check size={14} aria-hidden="true" />
										Rešeno
									</span>
								)}
							</div>

							<h2 className="cc__title">{chapter.title}</h2>
							<p className="cc__sl">{chapter.titleSl}</p>
							{chapter.description && (
								<p className="cc__desc">
									{chapter.description}
								</p>
							)}

							<div className="cc__divider" />

							<div className="cc__foot">
								<StarRow earned={earned} />
								<span className="cc__count">
									{earned}/{PARTS_PER_CHAPTER}
								</span>
							</div>
						</article>
					);
				})}
			</section>
		</main>
	);
}

export default ChaptersPage;
