import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: "prompt",
    manifest: {
      name: "todo-pwa",
      short_name: "Todo_APP",
      description: "This is a Sasta Todo APP.",
      theme_color: "#ffff",
      background_color: "#ffff",
    }
  })],
})
