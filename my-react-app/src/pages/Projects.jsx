import { useCallback, useMemo, useState, useTransition } from 'react';
import filmReview from '../assets/film-review.jpg';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import LegacyBadge from '../components/LegacyBadge';


const screenshots = import.meta.glob(
  ['../assets/matrix.png', '../assets/taguig-scholarship.png'],
  { eager: true, import: 'default', query: '?url' }
);

const PROJECTS = [
  {
    title: 'The Matrix', course: 'DASTRUCT', image: screenshots['../assets/matrix.png'],
    done: true,
    summary:
      'The Matrix Is A Hospital Queue Management System Developed For DASTRUCT Using Python And Streamlit',
    heading: 'Description',
    details:
      'This project showcases a hospital queue management system designed to organize patients based on their priority. It applies data structure concepts learned in DASTRUCT to efficiently manage patient queues through a user-friendly interface.',
    tech: 'Python, Streamlit.',
  },
  {
    title: 'Film Review Blog', course: 'WEBPROG', image: filmReview,
    done: true,
    summary:
      'A Mobile-Responsive Film Review Blog Developed For WEBPROG Using HTML, CSS, And CSS Grid.',
    heading: 'Description',
    details:
      'This project showcases a film review blog where users can browse movie reviews and recommendations. It focuses on applying CSS Grid to organize content while maintaining a clean, accessible, and responsive layout across desktop and mobile devices.',
    tech: 'HTML, CSS',
  },
  {
    title: 'Taguig Scholarship Portal', course: 'USERDES', image: screenshots['../assets/taguig-scholarship.png'],
    done: false,
    summary:
      'An Interactive Taguig Scholarship Portal Developed By Transforming Our USERDES Design Into A Functional Website.',
    heading: 'Project Overview',
    details:
      'This project transforms our USERDES prototype into a component-based, interactive web application. It applies React concepts such as components, props, events, conditional rendering, and state management while maintaining a clean and responsive interface.',
    tech: 'Vite, React, Tailwind CSS.',
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [choice, setChoice] = useState('all');
  const [filter, setFilter] = useState('all');
  const [pending, startTransition] = useTransition();
  const visible = useMemo(() => PROJECTS.filter(
    project => filter === 'all' || project.done === (filter === 'completed')
  ), [filter]);
  const close = useCallback(() => setSelected(null), []);

  function choose({ target }) {
    const { value } = target;
    setChoice(value);
    startTransition(() => setFilter(value));
  }

  return (
    <main id="main-content" className="projects container">
      <div className="projects-heading">
        <h1 className="page-title display">Projects</h1>
        <label className="project-filter">
          Project status
          <select value={choice} onChange={choose}>
            <option value="all">All projects</option>
            <option value="completed">Completed</option>
            <option value="in-progress">In progress</option>
          </select>
        </label>
      </div>
      <div className="projects-grid" aria-busy={pending}>
        {visible.map(project => (
          <ProjectCard key={project.title} project={project} onSelect={setSelected} />
        ))}
      </div>
      {selected && (
        <Modal title={selected.title} onClose={close}>
          <p>{selected.course} · <LegacyBadge label={selected.done ? 'Completed' : 'In progress'} /></p>
          {selected.image && <img className="preview-image" src={selected.image} alt={selected.title + ' screenshot'} />}
          <h3>{selected.heading}</h3>
          <p>{selected.details}</p>
          <p><strong>Tools</strong> · {selected.tech}</p>
        </Modal>
      )}
    </main>
  );
}
