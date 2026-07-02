import { PEXELS_API_KEY } from './config.js';

const cache = new Map();

// Placeholder estável (mesma imagem sempre para o mesmo cenário) para
// funcionar sem depender de nenhuma chave de API.
function fallbackUrl(scenario) {
  return `https://picsum.photos/seed/${scenario.id}/800/600`;
}

export async function getImageUrl(scenario) {
  if (cache.has(scenario.id)) return cache.get(scenario.id);

  let url = fallbackUrl(scenario);

  if (PEXELS_API_KEY) {
    try {
      const res = await fetch(
        `https://api.pexels.com/v1/search?query=${encodeURIComponent(scenario.imageQuery)}&per_page=1&orientation=landscape`,
        { headers: { Authorization: PEXELS_API_KEY } }
      );
      if (res.ok) {
        const data = await res.json();
        const photo = data.photos && data.photos[0];
        if (photo) url = photo.src.landscape || photo.src.large;
      }
    } catch (err) {
      console.warn('Falha ao buscar imagem no Pexels, usando placeholder.', err);
    }
  }

  cache.set(scenario.id, url);
  return url;
}
