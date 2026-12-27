import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveOptionalMedia(relPath, publicUrl) {
  const absPath = path.resolve(__dirname, relPath);
  return fs.existsSync(absPath) ? publicUrl : null;
}

const optionalGameMedia = {
  hero: resolveOptionalMedia(
    'public/media/showcase/oyun-giris-hero.jpg',
    '/media/showcase/oyun-giris-hero.jpg'
  ),
  loginPortal: resolveOptionalMedia(
    'public/media/showcase/oyun-login-portal.jpg',
    '/media/showcase/oyun-login-portal.jpg'
  ),
  characterCreate:
    resolveOptionalMedia(
      'public/media/showcase/karakter-olusturma-sahnesi.jpg',
      '/media/showcase/karakter-olusturma-sahnesi.jpg'
    ) ||
    resolveOptionalMedia(
      'public/media/characters/karakter-olusturma-sahnesi.jpg',
      '/media/characters/karakter-olusturma-sahnesi.jpg'
    ),
};

export default defineConfig({
  plugins: [react()],
  define: {
    __OPTIONAL_GAME_MEDIA__: JSON.stringify(optionalGameMedia),
  },
});
