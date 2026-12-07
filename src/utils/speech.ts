// Izgovorjava z Web Speech API: glas je v brskalniku, posnetkov ne potrebujemo.

// ended: izgovorjeno do konca
// blocked: brskalnik čaka na prvi klik uporabnika
// failed: ni podpore, ni angleškega glasu ali pa glas ne začne govoriti
export type SpeechOutcome = "ended" | "blocked" | "failed";

const LANGUAGES = ["en-gb", "en-us", "en"];
const RATE = 0.9; // malo počasneje od običajnega govora
const START_TIMEOUT_MS = 4000;

const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
// Chrome glasove naloži šele po prvem klicu, zato jih zahtevamo vnaprej.
synth?.getVoices();

// Trenutna izgovorjava. Sklic tudi prepreči, da bi jo Chrome prezgodaj
// počistil iz pomnilnika in ne bi sprožil dogodka "end".
let current: SpeechSynthesisUtterance | null = null;
let startTimer: ReturnType<typeof setTimeout> | undefined;

function findEnglishVoice(voices: readonly SpeechSynthesisVoice[]) {
	for (const language of LANGUAGES) {
		const voice = voices.find(({ lang }) =>
			// Android uporablja zapis en_GB
			lang.toLowerCase().replace("_", "-").startsWith(language),
		);
		if (voice) return voice;
	}
	return undefined;
}

export function stopSpeaking() {
	clearTimeout(startTimer);
	current = null;
	synth?.cancel();
}

// Ustavi prejšnjo izgovorjavo in prebere besedilo. Če jo prekine nova ali
// stopSpeaking(), se onDone ne pokliče.
export function speak(text: string, onDone?: (outcome: SpeechOutcome) => void) {
	stopSpeaking();

	const voices = synth?.getVoices() ?? [];
	const voice = findEnglishVoice(voices);
	// Prazen seznam pomeni, da se glasovi še nalagajo: takrat zadošča jezik.
	if (!synth || (voices.length > 0 && !voice)) {
		onDone?.("failed");
		return;
	}

	const utterance = new SpeechSynthesisUtterance(text);
	utterance.lang = voice?.lang ?? "en-GB";
	utterance.voice = voice ?? null;
	utterance.rate = RATE;

	function finish(outcome: SpeechOutcome) {
		if (current !== utterance) return;
		stopSpeaking();
		onDone?.(outcome);
	}
	utterance.onstart = () => {
		if (current === utterance) clearTimeout(startTimer);
	};
	utterance.onend = () => finish("ended");
	utterance.onerror = ({ error }) =>
		finish(error === "not-allowed" ? "blocked" : "failed");

	current = utterance;
	startTimer = setTimeout(() => finish("failed"), START_TIMEOUT_MS);
	synth.speak(utterance);
}
