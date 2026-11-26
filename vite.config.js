import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Dostupno i s mobitela u istoj Wi-Fi mreži (http://<IP računala>:5173)
  server: { host: true },
})
