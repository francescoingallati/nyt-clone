import useArticles from '../../hooks/useArticles';
import styles from './Sidebar.module.css';

function Sidebar() {
  const { articles, loading, error } = useArticles('mostpopular');

  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.heading}>Più letti</h2>
      {loading && <p>Caricamento...</p>}
      {error && <p>{error}</p>}
      <ol className={styles.list}>
        {articles.map((article) => (
          <li key={article.uri}>
            <a href={article.url} target="_blank" rel="noreferrer">
              {article.title}
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
export default Sidebar;