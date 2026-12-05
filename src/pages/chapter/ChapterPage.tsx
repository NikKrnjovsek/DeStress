import { useNavigate, useParams } from "react-router";
import { ChevronLeft, Play, RotateCcw, Star } from "lucide-react";
import { mockChapters, PARTS_PER_CHAPTER } from "../_mock/chapters";
import { StarRow } from "../../components/stars/StarRow";
import "./ChapterPage.css";

// Stran poglavja s seznamom 4 delov (C4). Samo videz, brez prave logike.
function ChapterPage() {
	const { chapterId } = useParams();
	const navigate = useNavigate();

	const number = Number(chapterId);
	const chapter =
		mockChapters.find((c) => c.number === number) ?? mockChapters[0];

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
					<p className="chapter__desc">{chapter.description}</p>
				</div>

				<div className="chapter__stars">
					<StarRow earned={chapter.earned} size={20} />
					<span className="chapter__starcount">
						{chapter.earned}/{PARTS_PER_CHAPTER}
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
				{chapter.parts.map((title, index) => {
					const done = index < chapter.earned;
					return (
						<div key={title} className="part">
							<span className="part__num">{index + 1}</span>
							<span className="part__title">{title}</span>

							<div className="part__status">
								{done ? (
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
