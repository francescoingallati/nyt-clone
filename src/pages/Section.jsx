import { useParams } from 'react-router-dom';

function Section() {
  const { name } = useParams();
  return <h2>Sezione: {name}</h2>;
}
export default Section;