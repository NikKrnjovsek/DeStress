import Tobi, { type TobiMood } from "./Tobi";
import "./TobiBubble.css";

interface TobiBubbleProps {
	mood?: TobiMood;
	message: string;
	size?: number;
}

// Tobi in zraven oblaček s sporočilom
function TobiBubble({ mood = "happy", message, size = 96 }: TobiBubbleProps) {
	return (
		<div className="tobi-bubble">
			<Tobi mood={mood} size={size} className="tobi-bubble__character" />
			{/* Bralnik zaslona prebere novo sporočilo, ko se to spremeni */}
			<p className="tobi-bubble__message" aria-live="polite">
				{message}
			</p>
		</div>
	);
}

export default TobiBubble;
