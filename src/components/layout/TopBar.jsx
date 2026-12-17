import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import styles from './TopBar.module.css';

function TopBar() {
  const user = useSelector((state) => state.auth.user); 
  const dispatch = useDispatch();

  return (
    <div className={styles.topbar}>
      <NavLink to="/search" className={styles.link}>🔍 Cerca</NavLink>
      <div className={styles.right}>
        <NavLink to="/saved" className={styles.link}>★ Salvati</NavLink>
        {user ? (
          <>
            <span>Ciao {user.name}</span>
            <button className={styles.logout} onClick={() => dispatch(logout())}>
              Esci
            </button>
          </>
        ) : (
          <NavLink to="/login" className={styles.link}>Accedi</NavLink>
        )}
      </div>
    </div>
  );
}
export default TopBar;