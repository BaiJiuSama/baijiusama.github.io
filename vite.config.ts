import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 使用相对路径加载资源，同时兼容项目页和用户名.github.io 用户主页。
  base: './',
  plugins: [react()],
})
