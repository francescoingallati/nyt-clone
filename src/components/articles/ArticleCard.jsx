import { useDispatch, useSelector } from 'react-redux';
import { toggleSaved } from '../../store/savedSlice';
import styles from './ArticleCard.module.css';

function ArticleCard({ article }) {
  const dispatch = useDispatch();
  const isSaved = useSelector((state) =>
    state.saved.some((a) => a.uri === article.uri)
  );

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
      <button
        className={styles.save}
        onClick={() => dispatch(toggleSaved(article))}
      >
        {isSaved ? '★ Salvato' : '☆ Salva'}
      </button>
    </article>
  );
}
export default ArticleCard;