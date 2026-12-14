import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.ts"],
  darkMode: "class",
  theme: { extend: { fontFamily: { prompt: ["var(--font-prompt)"] } } },
  plugins: [],
};
export default config;
