import { useState } from 'react';
import mockArticles from '../data/mockArticles';
import ArticleCard from '../components/ArticleCard';

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    const text = query.trim().toLowerCase();
    if (!text) return;
    setResults(
      mockArticles.filter((a) => a.title.toLowerCase().includes(text))
    );
  }

  return (
    <>
      <h2>Cerca</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca un articolo..."
        />
        <button type="submit">Cerca</button>
      </form>
      {results.map((article) => (
        <ArticleCard key={article.uri} article={article} />
      ))}
    </>
  );
}
export default Search;
