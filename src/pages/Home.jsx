import mockArticles from '../data/mockArticles';
import ArticleCard from '../components/ArticleCard';
import Sidebar from '../components/Sidebar';
import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.home}>
      <section>
        {mockArticles.map((article) => (
          <ArticleCard key={article.uri} article={article} />
        ))}
      </section>
      <Sidebar articles={mockArticles} />
    </div>
  );
}
export default Home;