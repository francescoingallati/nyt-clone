import { useParams } from 'react-router-dom';
import mockArticles from '../data/mockArticles';
import ArticleCard from '../components/ArticleCard';

function Section() {
  const { name } = useParams();
  const articles = mockArticles.filter((a) => a.section === name);

  return (
    <>
      <h2>Sezione: {name}</h2>
      {articles.length === 0 && <p>Nessun articolo in questa sezione.</p>}
      {articles.map((article) => (
        <ArticleCard key={article.uri} article={article} />
      ))}
    </>
  );
}
export default Section;