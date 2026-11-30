// src/components/Header.jsx
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header>
      <h1><NavLink to="/">The New York Times</NavLink></h1>
      <nav>
        <NavLink to="/section/world">World</NavLink> |{' '}
        <NavLink to="/section/business">Business</NavLink> |{' '}
        <NavLink to="/search">Cerca</NavLink> |{' '}
        <NavLink to="/saved">Salvati</NavLink>
      </nav>
    </header>
  );
}
export default Header;