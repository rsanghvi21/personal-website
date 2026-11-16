import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// Served from the root of rahulsanghvi.me, so base stays "/".
export default defineConfig({
  base: "/",
  plugins: [react()],
})
