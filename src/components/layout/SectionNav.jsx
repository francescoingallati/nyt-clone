import { NavLink } from 'react-router-dom';
import sections from '../../utils/sections'
import styles from './SectionNav.module.css';

function SectionNav() {
  return (
    <nav className={styles.nav}>
      {sections.map((s) => (
        <NavLink
          key={s.slug}
          to={`/section/${s.slug}`}
          className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
        >
          {s.label}
        </NavLink>
      ))}
    </nav>
  );
}
export default SectionNav;