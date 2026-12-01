import { useState, useEffect } from 'react';
import { getMostPopular } from '../../api/nytApi';
import styles from './Sidebar.module.css';

function Sidebar() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    getMostPopular()
      .then((data) => setArticles(data))
      .catch(() => setArticles([]));
  }, []);

  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.heading}>Più letti</h2>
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