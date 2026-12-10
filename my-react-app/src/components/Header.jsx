import { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/theme';
import styles from './Header.module.css';

const media = import.meta.env.BASE_URL + 'portfolio/';
const links = [['/', 'Profile'], ['/projects', 'Projects'], ['/contact', 'Contact'], ['/resources', 'Resources']];

function Brand({ light = false }) {
  return <Link to="/" aria-label="Leinard Luces profile"><img className={styles.logo} src={media + (light ? 'logo-2.png' : 'logo-1.png')} alt="" width="91" height="45" /></Link>;
}

export default function Header() {
  const { dark, dispatch } = useContext(ThemeContext);

  return (
    <header className="site-header">
      <Brand />
      <nav className="nav display" aria-label="Main navigation">
        {links.map(([path, name]) => <NavLink key={path} to={path} end>{name}</NavLink>)}
        <button type="button" className={styles.theme} aria-label="Dark mode" aria-pressed={dark}
          onClick={() => dispatch({ type: 'toggle' })}>
          <span aria-hidden="true">{dark ? '☾' : '☀'}</span>
        </button>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Brand light />
        <div className="footer-links">
          <nav className="footer-socials display" aria-label="Social links">
            <a href="https://github.com/leinardluces">
              <img src={media + 'github-logo.png'} alt="" width="15" height="15" />
              GitHub
            </a>
            <span aria-hidden="true">/</span>
            <a href="https://www.linkedin.com/in/leinard-luces-590680378/">
              <img src={media + 'linkedin-logo.png'} alt="" width="15" height="15" />
              LinkedIn
            </a>
          </nav>
          <button type="button" className="back-to-top" onClick={() => window.scrollTo(0, 0)}>
            Back To Top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
      <div className="footer-rule" aria-hidden="true" />
      <p className="copyright">© 2026 Leinard Luces.</p>
    </footer>
  );
}
