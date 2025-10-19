import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Export an async config so optional plugins can be imported if installed.
export default async () => {
  const plugins = [react()];

  // Attempt to load image optimizer plugin (optional)
  try {
    const { default: imagemin } = await import('vite-plugin-imagemin');
    plugins.push(
      imagemin({
        gifsicle: { optimizationLevel: 7, interlaced: false },
        optipng: { optimizationLevel: 7 },
        mozjpeg: { quality: 75 },
        svgo: { plugins: [{ name: 'removeViewBox' }] },
        // generate WebP versions
        webp: { quality: 75 },
      })
    );
    // eslint-disable-next-line no-console
    console.log('vite-plugin-imagemin loaded');
  } catch (e) {
    // plugin not installed, continue without failing
  }

  // Attempt to load bundle visualizer (optional)
  try {
    const { visualizer } = await import('rollup-plugin-visualizer');
    plugins.push(visualizer({ filename: './dist/bundle-stats.html', open: false }));
    // eslint-disable-next-line no-console
    console.log('rollup-plugin-visualizer loaded');
  } catch (e) {
    // plugin not installed, continue
  }

  return defineConfig({ plugins });
}
