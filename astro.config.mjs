// Configuración de Astro: https://docs.astro.build
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sinefallaciis.com',
  // Los iPhone y iPad con iOS anterior a 16.4 no entienden «@media (width<=40rem)», que es como se compilaban los estilos: se
  // perdía todo lo adaptado al móvil. Con esto se escriben a la manera clásica (27-12-2026).
  vite: { build: { cssTarget: ['chrome100', 'safari15', 'firefox100'] } },
});
