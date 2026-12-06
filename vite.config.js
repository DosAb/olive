import react from '@vitejs/plugin-react'
import glsl from 'vite-plugin-glsl'

const isCodeSandbox = 'SANDBOX_URL' in process.env || 'CODESANDBOX_HOST' in process.env

export default {
  plugins: [react(), glsl()],
  root: 'src/',
  publicDir: '../public/',
  // Assets are referenced from the site root (/models, /textures, /imgs),
  // so the app expects to be served from a domain root rather than a subpath.
  base: '/',
  server: {
    host: true,
    open: !isCodeSandbox,
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    sourcemap: true,
  },
}
