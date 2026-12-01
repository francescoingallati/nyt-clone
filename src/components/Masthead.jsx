import { NavLink } from 'react-router-dom';

function Masthead() {
  const today = new Date().toLocaleDateString('it-IT', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <div>
      <span>{today}</span>
      <h1><NavLink to="/">The New York Times</NavLink></h1>
    </div>
  );
}
export default Masthead;