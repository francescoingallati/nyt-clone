import { useState, useEffect } from 'react';
import { getTopStories } from '../api/nytApi';
import ArticleCard from '../components/ArticleCard';
import Sidebar from '../components/Sidebar';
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
        {articles.map((article) => (
          <ArticleCard key={article.uri} article={article} />
        ))}
      </section>
      <Sidebar articles={articles.slice(0, 5)} />
    </div>
  );
}
export default Home;