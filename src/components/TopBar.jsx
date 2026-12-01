import { NavLink } from 'react-router-dom';
import styles from './TopBar.module.css';

function TopBar() {
  return (
    <div className={styles.topbar}>
      <NavLink to="/search" className={styles.link}>🔍 Cerca</NavLink>
      <NavLink to="/saved" className={styles.link}>★ Salvati</NavLink>
    </div>
  );
}
export default TopBar;