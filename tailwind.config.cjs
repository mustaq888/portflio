module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { primary: ["JetBrains Mono", "monospace"] },
      colors: { primary: "#1c1c22", accent: { DEFAULT: "#ff6b35", hover: "#ff875d" } },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
