/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./catalogo.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        ink: "#102b35",
        body: "#526970",
        brand: "#079f91",
        "brand-dark": "#05685f",
        "brand-soft": "#d9f6f2",
        ocean: "#0e5f7a",
        clay: "#ff7657",
        cream: "#fbf8f1",
        mist: "#edf9f7",
        line: "#d5e8e4",
        night: "#071b22",
        cyan: "#33d6c8",
        lime: "#c9f36b",
      },
      boxShadow: {
        soft: "0 28px 80px rgba(16, 43, 53, 0.18)",
        card: "0 18px 44px rgba(16, 43, 53, 0.10)",
        catalog:
          "0 24px 70px rgba(0, 0, 0, 0.32), 0 0 0 1px rgba(134, 239, 172, 0.12), 0 0 34px rgba(10, 125, 99, 0.20)",
        glow: "0 0 0 1px rgba(255,255,255,.18), 0 28px 80px rgba(7,159,145,.24)",
        tech: "0 0 0 1px rgba(51,214,200,.18), 0 30px 90px rgba(51,214,200,.14)",
      },
    },
  },
  plugins: [],
};
