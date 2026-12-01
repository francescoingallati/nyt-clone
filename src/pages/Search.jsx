import { useState } from 'react';
import mockArticles from '../data/mockArticles';
import ArticleCard from '../components/ArticleCard';
import styles from './Search.module.css';

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const text = query.trim().toLowerCase();
    if (!text) return;
    setResults(
      mockArticles.filter((a) => a.title.toLowerCase().includes(text))
    );
    setSearched(true);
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
        <button className={styles.button} type="submit">Cerca</button>
      </form>
      {searched && results.length === 0 && (
        <p>Nessun risultato per "{query}".</p>
      )}
      {results.map((article) => (
        <ArticleCard key={article.uri} article={article} />
      ))}
    </>
  );
}
export default Search;

