import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 相對路徑：放在任何子資料夾都能跑。
// 直接建置到網站的 desk 資料夾；模型、環境光和音檔已經放在那裡，不用再複製。
export default defineConfig({
  base: './',
  plugins: [react()],
  publicDir: false,
  build: { outDir: '../../desk', emptyOutDir: false, chunkSizeWarningLimit: 2500 },
})
