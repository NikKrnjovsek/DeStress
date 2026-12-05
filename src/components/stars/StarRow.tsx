import { Star } from "lucide-react";
import "./StarRow.css";

interface StarRowProps {
	earned: number;
	total?: number;
	size?: number;
}

// Vrstica zvezdic (★★☆☆). Samo prikaz napredka.
export function StarRow({ earned, total = 4, size = 16 }: StarRowProps) {
	return (
		<span className="starrow" aria-label={`${earned} od ${total} zvezdic`}>
			{Array.from({ length: total }, (_, i) => {
				const on = i < earned;
				return (
					<Star
						key={i}
						size={size}
						fill={on ? "currentColor" : "none"}
						className={
							on
								? "starrow__star starrow__star--on"
								: "starrow__star starrow__star--off"
						}
						aria-hidden="true"
					/>
				);
			})}
		</span>
	);
}

export default StarRow;
