import { Navigate, useNavigate, useParams } from "react-router";
import { ChevronLeft, Clock, Play, RotateCcw, Star } from "lucide-react";
import {
	chaptersById,
	getPartPath,
	isPartReady,
	PARTS_PER_CHAPTER,
} from "../../data/chapters";
import { useProgress } from "../../hooks/useProgress";
import { StarRow } from "../../components/stars/StarRow";
import "./ChapterPage.css";

// Stran poglavja s seznamom 4 delov (C4). Podatki iz data/chapters,
// napredek iz useProgress; Reši / Ponovi odpre reševanje dela.
function ChapterPage() {
	const { chapterId } = useParams();
	const navigate = useNavigate();
	const { isPartDone, getChapterStars } = useProgress();

	const chapter = chaptersById.get(`ch${chapterId}`);
	if (!chapter) return <Navigate to="/" replace />;

	const earned = getChapterStars(chapter.id);

	return (
		<main className="page chapter">
			<button
				type="button"
				className="back"
				onClick={() => navigate("/")}
			>
				<ChevronLeft size={18} aria-hidden="true" />
				Poglavja
			</button>

			<header className="chapter__head">
				<div className="chapter__headmain">
					<p className="chapter__eyebrow">
						Poglavje {chapter.number}
					</p>
					<h1 className="chapter__title">{chapter.title}</h1>
					<p className="chapter__sl">{chapter.titleSl}</p>
					{chapter.description && (
						<p className="chapter__desc">{chapter.description}</p>
					)}
				</div>

				<div className="chapter__stars">
					<StarRow earned={earned} size={20} />
					<span className="chapter__starcount">
						{earned}/{PARTS_PER_CHAPTER}
						<Star
							size={14}
							fill="currentColor"
							className="chapter__star"
							aria-hidden="true"
						/>
					</span>
				</div>
			</header>

			<section className="parts" aria-label="Deli poglavja">
				{chapter.parts.map((part, index) => {
					const done = isPartDone(part.id);
					const ready = isPartReady(part);
					const open = () => navigate(getPartPath(part));
					return (
						<div key={part.id} className="part">
							<span className="part__num">{index + 1}</span>
							<span className="part__title">{part.title}</span>

							<div className="part__status">
								{!ready ? (
									<button
										type="button"
										className="btn btn--secondary"
										disabled
									>
										<Clock size={16} aria-hidden="true" />
										Kmalu
									</button>
								) : done ? (
									<>
										<span className="part__done">
											<Star
												size={14}
												fill="currentColor"
												className="part__done-star"
												aria-hidden="true"
											/>
											rešeno
										</span>
										<button
											type="button"
											className="btn btn--secondary"
											onClick={open}
										>
											<RotateCcw
												size={16}
												aria-hidden="true"
											/>
											Ponovi
										</button>
									</>
								) : (
									<button
										type="button"
										className="btn btn--primary"
										onClick={open}
									>
										<Play
											size={16}
											fill="currentColor"
											aria-hidden="true"
										/>
										Reši
									</button>
								)}
							</div>
						</div>
					);
				})}
			</section>
		</main>
	);
}

export default ChapterPage;
