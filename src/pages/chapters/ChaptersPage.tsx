import { useNavigate } from "react-router";
import { Check, Play, Star } from "lucide-react";
import {
	CONTINUE_LABEL,
	EARNED_STARS,
	mockChapters,
	PARTS_PER_CHAPTER,
	TOTAL_STARS,
} from "../_mock/chapters";
import { StarRow } from "../../components/stars/StarRow";
import "./ChaptersPage.css";

// Začetna stran "Poglavja" (C3). Samo videz, brez prave logike.
function ChaptersPage() {
	const navigate = useNavigate();
	const percent = Math.round((EARNED_STARS / TOTAL_STARS) * 100);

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
								{EARNED_STARS}/{TOTAL_STARS}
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

				<button type="button" className="continue">
					<span className="continue__icon">
						<Play
							size={18}
							fill="currentColor"
							aria-hidden="true"
						/>
					</span>
					<span className="continue__text">
						<strong>Nadaljuj</strong>
						<small>{CONTINUE_LABEL}</small>
					</span>
				</button>
			</header>

			<section className="chapters__grid" aria-label="Seznam poglavij">
				{mockChapters.map((chapter) => {
					const done = chapter.earned === PARTS_PER_CHAPTER;
					return (
						<article
							key={chapter.number}
							className={
								chapter.number === 2 ? "cc cc--current" : "cc"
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
							<p className="cc__desc">{chapter.description}</p>

							<div className="cc__divider" />

							<div className="cc__foot">
								<StarRow earned={chapter.earned} />
								<span className="cc__count">
									{chapter.earned}/{PARTS_PER_CHAPTER}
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
