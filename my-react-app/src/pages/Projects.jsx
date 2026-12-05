import { useState } from 'react';
import Modal from '../components/Modal';
import withLogger from '../hoc/withLogger';

const PROJECTS = [
  {
    title: 'The Matrix',
    done: true,
    summary:
      'The Matrix is a hospital queue management system developed for DASTRUCT using Python and Streamlit.',
    heading: 'Description',
    details:
      'This project showcases a hospital queue management system designed to organize patients based on their priority. It applies data structure concepts learned in DASTRUCT to efficiently manage patient queues through a user-friendly interface.',
    tech: 'Python, Streamlit.',
  },
  {
    title: 'Film Review Blog',
    done: true,
    summary:
      'A mobile-responsive film review blog developed for WEBPROG using HTML, CSS, and CSS Grid.',
    heading: 'Description',
    details:
      'This project showcases a film review blog where users can browse movie reviews and recommendations. It focuses on applying CSS Grid to organize content while maintaining a clean, accessible, and responsive layout across desktop and mobile devices.',
    tech: 'HTML, CSS',
  },
  {
    title: 'Taguig Scholarship Portal',
    done: false,
    summary:
      'An interactive Taguig Scholarship Portal developed by transforming our USERDES design into a functional website.',
    heading: 'Project Overview',
    details:
      'This project transforms our USERDES prototype into a component-based, interactive web application. It applies React concepts such as components, props, events, conditional rendering, and state management while maintaining a clean and responsive interface.',
    tech: 'Vite, React, Tailwind CSS.',
  },
];

function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="page">
      <h2 className="page-heading">Projects</h2>

      <section className="project-grid">
        {PROJECTS.map((project) => (
          <article
            className={`card project-card ${project.done ? 'is-done' : 'is-ongoing'}`}
            key={project.title}
          >
            <header className="project-head">
              <h3 className="card-title project-title">{project.title}</h3>
              <span className="status">{project.done ? 'Done' : 'Ongoing'}</span>
            </header>

            <p className="project-summary">{project.summary}</p>

            <button
              type="button"
              className={`btn ${project.done ? 'btn-green' : 'btn-gold'}`}
              onClick={() => setSelected(project)}
            >
              View Details
            </button>
          </article>
        ))}
      </section>

      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        projectTitle={selected?.title}
        heading={selected?.heading}
        description={selected?.details}
        tech={selected?.tech}
      />
    </main>
  );
}

export default withLogger(Projects, 'Projects');