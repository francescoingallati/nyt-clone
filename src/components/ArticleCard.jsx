import styles from './ArticleCard.module.css';


function ArticleCard({ article }) {
  return (
    <article className={styles.card}>
      <span className={styles.section}>{article.section}</span>
      <h3 className={styles.title}>
        <a href={article.url} target="_blank" rel="noreferrer">
          {article.title}
        </a>
      </h3>
      <p className={styles.abstract}>{article.abstract}</p>
      <small className={styles.byline}>{article.byline}</small>
    </article>
  );
}
export default ArticleCard;