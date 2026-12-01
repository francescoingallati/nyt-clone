import { useSelector } from 'react-redux';
import ArticleCard from '../components/articles/ArticleCard';

function Saved() {
  const saved = useSelector((state) => state.saved);

  return (
    <>
      <h2>Articoli salvati</h2>
      {saved.length === 0 ? (
        <p>Non hai ancora salvato nessun articolo. Clicca "☆ Salva" su una notizia per ritrovarla qui.</p>
      ) : (
        saved.map((article) => (
          <ArticleCard key={article.uri} article={article} />
        ))
      )}
    </>
  );
}
export default Saved;