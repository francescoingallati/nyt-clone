import { useState, useEffect } from 'react';
import { getTopStories } from '../api/nytApi';
import ArticleCard from '../components/articles/ArticleCard';
import HeroArticle from '../components/articles/HeroArticle';
import Sidebar from '../components/articles/Sidebar';
import styles from './Home.module.css';

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTopStories('home')
      .then((data) => setArticles(data))
      .catch(() => setError('Impossibile caricare le notizie.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Caricamento...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className={styles.home}>
      <section>
        {articles.length > 0 && <HeroArticle article={articles[0]} />}
        {articles.slice(1).map((article) => (
          <ArticleCard key={article.uri} article={article} />
        ))}
      </section>
      <Sidebar />
    </div>
  );
}
export default Home;