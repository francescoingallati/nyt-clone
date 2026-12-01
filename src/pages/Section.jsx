import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getTopStories } from '../api/nytApi';
import ArticleCard from '../components/articles/ArticleCard';
import sections from '../utils/sections';

function Section() {
  const { slug } = useParams();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const label = sections.find((s) => s.slug === slug)?.label ?? slug;

  useEffect(() => {
    setLoading(true);
    setError(null);
    getTopStories(slug)
      .then((data) => setArticles(data))
      .catch(() => setError('Sezione non trovata.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p>Caricamento...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <h2>{label}</h2>
      {articles.map((article) => (
        <ArticleCard key={article.uri} article={article} />
      ))}
    </>
  );
}
export default Section;