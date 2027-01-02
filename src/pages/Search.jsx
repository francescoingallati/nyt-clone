import { useState } from 'react';
import { searchArticles } from '../api/nytApi';
import ArticleCard from '../components/articles/ArticleCard';
import styles from './Search.module.css';

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [lastQuery, setLastQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const text = query.trim();
    if (!text) return;

    setLoading(true);
    setError(null);
    try {
      const data = await searchArticles(text);
      setResults(data);
    } catch {
      setError('Ricerca non riuscita. Riprova.');
      setResults([]);
    } finally {
      setLoading(false);
      setLastQuery(text);
    }
  }

  return (
    <>
      <h2>Cerca</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.field}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca un articolo..."
        />
        <button className={styles.button} type="submit" disabled={loading}>
          {loading ? 'Cerco...' : 'Cerca'}
        </button>
      </form>

      {error && <p>{error}</p>}
      {lastQuery && !loading && !error && results.length === 0 && (
        <p>Nessun risultato per "{lastQuery}".</p>
      )}
      {results.map((article) => (
        <ArticleCard key={article.uri} article={article} />
      ))}
    </>
  );
}
export default Search;

