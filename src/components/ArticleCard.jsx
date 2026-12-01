function ArticleCard({ article }) {
  return (
    <article>
      <span>{article.section}</span>
      <h3>{article.title}</h3>
      <p>{article.abstract}</p>
      <small>{article.byline}</small>
    </article>
  );
}
export default ArticleCard;