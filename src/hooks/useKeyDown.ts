import { useEffect, useEffectEvent } from "react";

export function useKeyDown(handler: (event: KeyboardEvent) => void) {
	const onKeyDown = useEffectEvent(handler);

	useEffect(() => {
		const listener = (event: KeyboardEvent) => onKeyDown(event);
		window.addEventListener("keydown", listener);
		return () => window.removeEventListener("keydown", listener);
	}, []);
}
