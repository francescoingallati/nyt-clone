import axios from 'axios';
import sections from '../utils/sections';

const BASE_URL = '/data';

export async function getTopStories(section) {
  const response = await axios.get(`${BASE_URL}/${section}.json`);
  return response.data.results;
}

export async function getMostPopular() {
  const response = await axios.get(`${BASE_URL}/mostpopular.json`);
  return response.data.results;
}

const SECTIONS = ['home', ...sections.map((s) => s.slug)];

export async function searchArticles(query) {
  const responses = await Promise.all(
    SECTIONS.map((s) => axios.get(`${BASE_URL}/${s}.json`))
  );
  const all = responses.flatMap((r) => r.data.results);
  const unique = all.filter((a, i) => all.findIndex((b) => b.title === a.title) === i);
  const text = query.toLowerCase();
  return unique.filter(
    (a) => a.title.toLowerCase().includes(text) || a.abstract.toLowerCase().includes(text)
  );
}