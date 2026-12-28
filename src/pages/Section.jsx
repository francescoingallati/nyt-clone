import { useParams } from 'react-router-dom';
import useArticles from '../hooks/useArticles';
import ArticleCard from '../components/articles/ArticleCard';
import sections from '../utils/sections';

function Section() {
  const { slug } = useParams();
  const section = sections.find((s) => s.slug === slug);
  const { articles, loading, error } = useArticles(section?.slug);

  if (!section) return <p>Sezione non trovata.</p>;
  if (loading) return <p>Caricamento...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <h2>{section.label}</h2>
      {articles.map((article) => (
        <ArticleCard key={article.uri} article={article} />
      ))}
    </>
  );
}
export default Section;