import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import styles from './Header.module.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact me' },
];

function Header({ onNavigate }) {
  const { state, dispatch } = useContext(ThemeContext);

  const handleClick = (event, to) => {
    event.preventDefault();
    onNavigate(to);
  };

  return (
    <header className={styles.navbar}>
      <span className={styles.brand}>Leinard Luces</span>

      <nav className={styles.links}>
        {LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={(event) => handleClick(event, to)}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {label}
          </NavLink>
        ))}

        <button
          type="button"
          className={styles.toggle}
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
        >
          <span className={styles.icon}>{state.darkMode ? '☀' : '☾'}</span>
          {state.darkMode ? 'Light' : 'Dark'}
        </button>
      </nav>
    </header>
  );
}

export default Header;
