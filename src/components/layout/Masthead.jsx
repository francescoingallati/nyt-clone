import { NavLink } from 'react-router-dom';
import styles from './Masthead.module.css';
import { useTheme } from '../../context/ThemeContext'

function Masthead() {
  const today = new Date().toLocaleDateString('it-IT', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.masthead}>
      <span className={styles.date}>{today}</span>
      <h1 className={styles.logo}>
        <NavLink to="/">The New York Times</NavLink>
      </h1>
      <button className={styles.toggle} onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Scuro' : '☀️ Chiaro'}
      </button>
    </div>
  );
}
export default Masthead;