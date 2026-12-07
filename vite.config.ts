import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	test: {
		// progressStore uporablja localStorage in window
		environment: "jsdom",
	},
});
