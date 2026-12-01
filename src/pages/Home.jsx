import mockArticles from '../data/mockArticles';
import ArticleCard from '../components/ArticleCard';


function Home() {
  return (
    <section>
      {mockArticles.map((article) => (
        <ArticleCard key={article.uri} article={article} />
      ))}
    </section>
  );
}
export default Home;