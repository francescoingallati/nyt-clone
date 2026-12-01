import { NavLink } from 'react-router-dom';
import Masthead from './Masthead';
import SectionNav from './SectionNav';

function Header() {
  return (
    <header>
      <nav>
        <NavLink to="/search">Cerca</NavLink> | <NavLink to="/saved">Salvati</NavLink>
      </nav>
      <Masthead />
      <SectionNav />
    </header>
  );
}
export default Header;