import { useState, useEffect } from 'react';
import { getTopStories } from '../api/nytApi';

function useArticles(section) {
  const [result, setResult] = useState({ section: null, articles: [], error: null });

  useEffect(() => {
    if (!section) return;

    let ignore = false;

    getTopStories(section)
      .then((articles) => {
        if (!ignore) setResult({ section, articles, error: null });
      })
      .catch(() => {
        if (!ignore) {
          setResult({ section, articles: [], error: 'Impossibile caricare le notizie.' });
        }
      });

    return () => {
      ignore = true;
    };
  }, [section]);

  const loading = result.section !== section;

  return { articles: result.articles, loading, error: result.error };
}
export default useArticles;