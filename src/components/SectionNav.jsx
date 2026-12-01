import { NavLink } from 'react-router-dom';
import sections from '../utils/sections';

function SectionNav() {
  return (
    <nav>
      {sections.map((s) => (
        <NavLink key={s.slug} to={`/section/${s.slug}`}>
          {s.label}
        </NavLink>
      ))}
    </nav>
  );
}
export default SectionNav;