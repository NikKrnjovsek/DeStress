import { useCallback, useEffect, useState } from "react";
import { speak as speakText, stopSpeaking } from "../utils/speech";

export function useSpeech() {
	const [isSpeaking, setIsSpeaking] = useState(false);
	const [hasFailed, setHasFailed] = useState(false);

	const speak = useCallback((text: string) => {
		setIsSpeaking(true);
		setHasFailed(false);
		speakText(text, (outcome) => {
			setIsSpeaking(false);
			setHasFailed(outcome === "failed");
		});
	}, []);

	const stop = useCallback(() => {
		stopSpeaking();
		setIsSpeaking(false);
	}, []);

	useEffect(() => stopSpeaking, []);

	return { speak, stop, isSpeaking, hasFailed };
}
