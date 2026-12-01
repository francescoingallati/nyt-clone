import axios from 'axios';

const BASE_URL = '/data';

export async function getTopStories(section) {
  const response = await axios.get(`${BASE_URL}/${section}.json`);
  return response.data.results;
}