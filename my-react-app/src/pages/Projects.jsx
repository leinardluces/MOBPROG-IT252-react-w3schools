import { useState } from 'react';
import Modal from '../components/Modal';
import withLogger from '../hoc/withLogger';
import filmReview from '../assets/film-review.jpg';

const PROJECTS = [
  { title: 'Film Review Blog', image: filmReview, tech: 'HTML, JavaScript', pending: false },
  { title: 'Personal Profile Page', image: null, tech: 'React, Sass', pending: false },
  { title: 'Taguig Scholarship Portal - ReactJS', image: null, tech: 'React', pending: true },
];

function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="page">
      <h2 className="page-heading">Projects</h2>

      <section className="project-grid">
        {PROJECTS.map((project) => (
          <article className="card project-card" key={project.title}>
            <h3 className="card-title project-title">{project.title}</h3>

            <div className="project-media">
              {project.image && (
                <img src={project.image} alt={`${project.title} preview`} />
              )}
            </div>

            <p className="project-tech">Tech: {project.tech}</p>

            {project.pending ? (
              <button type="button" className="btn btn-yellow" disabled>
                Pending
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-green"
                onClick={() => setSelected(project.title)}
              >
                View
              </button>
            )}
          </article>
        ))}
      </section>

      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        projectTitle={selected}
      />
    </main>
  );
}

export default withLogger(Projects, 'Projects');
