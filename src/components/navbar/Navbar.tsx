import { NavLink } from "react-router";
import { LayoutGrid, Settings, Star } from "lucide-react";
import { useProgress } from "../../hooks/useProgress";
import "./Navbar.css";

function linkClass({ isActive }: { isActive: boolean }) {
	return isActive ? "nav__link nav__link--active" : "nav__link";
}

// Nova lupina (C2): samo dve povezavi + skupni napredek.
function Navbar() {
	const { totalStars, maxStars } = useProgress();
	const percent = Math.round((totalStars / maxStars) * 100);

	return (
		<header className="nav">
			<div className="nav__inner">
				<NavLink to="/" className="nav__brand">
					DeStress
				</NavLink>

				<nav className="nav__links" aria-label="Glavna navigacija">
					<NavLink to="/" end className={linkClass}>
						<LayoutGrid size={18} aria-hidden="true" />
						Poglavja
					</NavLink>
					<NavLink to="/nastavitve" className={linkClass}>
						<Settings size={18} aria-hidden="true" />
						Nastavitve
					</NavLink>
				</nav>

				<div
					className="nav__progress"
					aria-label={`Skupni napredek: ${totalStars} od ${maxStars} zvezdic`}
				>
					<div className="nav__bar" aria-hidden="true">
						<div
							className="nav__bar-fill"
							style={{ width: `${percent}%` }}
						/>
					</div>
					<span className="nav__count">
						{totalStars}/{maxStars}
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
