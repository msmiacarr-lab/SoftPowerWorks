import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        home: "index.html",
        governance: "nonprofit-board-governance/index.html",
        partnerships: "strategic-partnership-development/index.html",
      },
    },
  },
});
