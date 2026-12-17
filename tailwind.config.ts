import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Taken from the nails themselves.
      colors: {
        wine: { DEFAULT: "#5e0d2f", deep: "#35061a" },
        pink: { DEFAULT: "#ff7dbb", soft: "#ffd9e8", pale: "#fff1f6" },
        lacquer: "#d81e3f",
      },
      fontFamily: { sans: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"] },
      // An almond nail, tip up.
      borderRadius: { nail: "50% 50% 44% 44% / 62% 62% 14% 14%" },
    },
  },
} satisfies Config;
