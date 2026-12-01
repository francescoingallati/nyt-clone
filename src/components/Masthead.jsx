import { NavLink } from 'react-router-dom';
import styles from './Masthead.module.css';

function Masthead() {
  const today = new Date().toLocaleDateString('it-IT', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <div className={styles.masthead}>
      <span className={styles.date}>{today}</span>
      <h1 className={styles.logo}>
        <NavLink to="/">The New York Times</NavLink>
      </h1>
      <div></div>
    </div>
  );
}
export default Masthead;