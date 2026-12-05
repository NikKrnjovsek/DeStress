import "./Footer.css";

// Nova noga: samo viri in licenca učbenika.
function Footer() {
	return (
		<footer className="foot">
			<div className="foot__inner">
				<p className="foot__brand">
					<strong>DeStress · 2026</strong>
					<span>Študentski projekt za učenje angleščine</span>
				</p>

				<ul className="foot__meta" aria-label="Viri">
					<li>
						<a
							href="https://eucbeniki.sio.si/ang1/index.html"
							target="_blank"
							rel="noopener noreferrer"
						>
							Angleščina 1 (i-učbenik, CC BY-NC-SA 2.5 SI)
						</a>
					</li>
					<li>Pisava: Inter</li>
					<li>Ikone: Lucide</li>
				</ul>
			</div>
		</footer>
	);
}

export default Footer;
