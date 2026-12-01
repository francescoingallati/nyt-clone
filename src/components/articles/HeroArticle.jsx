import ArticleCard from './ArticleCard';
import styles from './HeroArticle.module.css';

function HeroArticle({ article }) {
  const image = article.multimedia?.[0];

  return (
    <div className={styles.hero}>
      {image && (
        <img className={styles.image} src={image.url} alt={image.caption} />
      )}
      <ArticleCard article={article} />
    </div>
  );
}
export default HeroArticle;
