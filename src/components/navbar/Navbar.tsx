import { LayoutGrid, Settings, Star } from "lucide-react";
import { EARNED_STARS, TOTAL_STARS } from "../../pages/_mock/chapters";
import "./Navbar.css";

// Nova lupina (C2): samo dve povezavi + skupni napredek. Brez logike (prikaz).
function Navbar() {
	const percent = Math.round((EARNED_STARS / TOTAL_STARS) * 100);

	return (
		<header className="nav">
			<div className="nav__inner">
				<span className="nav__brand">DeStress</span>

				<nav className="nav__links" aria-label="Glavna navigacija">
					<span className="nav__link nav__link--active">
						<LayoutGrid size={18} aria-hidden="true" />
						Poglavja
					</span>
					<span className="nav__link">
						<Settings size={18} aria-hidden="true" />
						Nastavitve
					</span>
				</nav>

				<div
					className="nav__progress"
					aria-label={`Skupni napredek: ${EARNED_STARS} od ${TOTAL_STARS} zvezdic`}
				>
					<div className="nav__bar" aria-hidden="true">
						<div
							className="nav__bar-fill"
							style={{ width: `${percent}%` }}
						/>
					</div>
					<span className="nav__count">
						{EARNED_STARS}/{TOTAL_STARS}
						<Star
							size={14}
							fill="currentColor"
							className="nav__star"
							aria-hidden="true"
						/>
					</span>
				</div>
			</div>
		</header>
	);
}

export default Navbar;
