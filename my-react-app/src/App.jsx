import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import withLogger from './hoc/withLogger';
import Header, { Footer } from './components/Header';
import './styles/portfolio.css';
import './styles/variables.scss';

const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(async () => {
  const { default: ProjectsPage } = await import('./pages/Projects');
  return { default: withLogger(ProjectsPage, 'Projects') };
});
const Contact = lazy(() => import('./pages/Contact'));
const Resources = lazy(() => import('./pages/Resources'));

const titles = { '/': 'Profile', '/projects': 'Projects', '/contact': 'Contact', '/resources': 'Resources' };

function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = (titles[pathname] || 'Portfolio') + ' | Leinard Luces';
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('main-content');
        main?.setAttribute('tabindex', '-1');
        main?.focus();
      }}>Skip to content</a>
      <Header />
      <Suspense fallback={<p className="container">Loading…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default function App() {
  return <ThemeProvider><HashRouter><Layout /></HashRouter></ThemeProvider>;
}
