import styles from './Sidebar.module.css';

function Sidebar({ articles }) {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.heading}>Più letti</h2>
      <ol className={styles.list}>
        {articles.map((article) => (
          <li key={article.uri}>{article.title}</li>
        ))}
      </ol>
    </aside>
  );
}
export default Sidebar;