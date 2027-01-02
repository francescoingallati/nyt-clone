import axios from 'axios';
import sections from '../utils/sections';

const BASE_URL = '/data';

export async function getTopStories(section) {
  const response = await axios.get(`${BASE_URL}/${section}.json`);
  const { results } = response.data;
  if (!Array.isArray(results)) {
    throw new Error(`Elenco articoli mancante: ${section}`);
  }
  return results;
}

export async function getMostPopular() {
  const response = await axios.get(`${BASE_URL}/mostpopular.json`);
  return response.data.results;
}

const SECTIONS = ['home', ...sections.map((s) => s.slug)];

export async function searchArticles(query) {
  const responses = await Promise.allSettled(
    SECTIONS.map((s) => getTopStories(s))
  );
  const loaded = responses
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);

  if (loaded.length === 0) throw new Error('Nessuna sezione disponibile');

  const all = loaded.flat();
  const unique = all.filter((a, i) => all.findIndex((b) => b.uri === a.uri) === i);
  const text = query.toLowerCase();
  return unique.filter(
    (a) => a.title.toLowerCase().includes(text) || a.abstract.toLowerCase().includes(text)
  );
}