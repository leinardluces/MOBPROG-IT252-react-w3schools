import { lazy, Suspense, useCallback, useContext, useEffect, useTransition } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import './styles/global.css';
import './styles/variables.scss';

const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));

const TITLES = {
  '/': 'Home | Leinard Luces',
  '/projects': 'Projects | Leinard Luces',
  '/contact': 'Contact me | Leinard Luces',
};

function Layout() {
  const { state } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isPending, startTransition] = useTransition();

  const goTo = useCallback(
    (path) => startTransition(() => navigate(path)),
    [navigate]
  );

  useEffect(() => {
    document.title = TITLES[location.pathname] || 'Leinard Luces';
  }, [location.pathname]);

  return (
    <div className={`app${state.darkMode ? ' dark' : ''}`}>
      <Header onNavigate={goTo} />

      <div className={`page-wrap${isPending ? ' pending' : ''}`}>
        <Suspense fallback={<p className="loading">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </ThemeProvider>
  );
}