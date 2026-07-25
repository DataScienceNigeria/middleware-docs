import { defineConfig } from 'vite'

// The docs are a self-contained client-side app rendered by the dc-runtime
// (public/support.js) from window.DOCS content (public/content-*.js).
// React 18 UMD and Prism are vendored under public/vendor – nothing is fetched
// from a CDN at runtime. Vite just serves the static files in dev and copies
// them verbatim into dist/ on build. Classic <script src="/..."> tags that
// point at public assets are left untouched by the bundler.
export default defineConfig({
  // public/ is copied to the output root as-is (default behaviour, set explicitly)
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    open: false,
  },
})
