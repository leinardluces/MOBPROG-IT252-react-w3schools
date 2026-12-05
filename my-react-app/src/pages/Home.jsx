import { useNavigate } from 'react-router-dom';

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'Python', 'Java', 'Figma'];

function Home() {
  const navigate = useNavigate();

  return (
    <main className="page">
      <h2 className="page-heading">About Me:</h2>

      <section className="home-grid">
        <article className="card about-card">
          <h3 className="card-title">Leinard B. Luces | 2nd Year BSIT Student</h3>
          <p className="about-text">
            I'm a second-year Information Technology student at Asia Pacific
            College who likes creating clean, friendly, and accessible websites
            with a focus on simplicity and functionality.
          </p>
        </article>

        <aside className="card skills-card">
          <h3 className="card-title">Core Skills</h3>
          <ul>
            {SKILLS.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </aside>
      </section>

      <h2 className="page-heading small">Explore More:</h2>
      <div className="explore-row">
        <button type="button" className="btn btn-blue" onClick={() => navigate('/projects')}>
          View Projects
        </button>
        <button type="button" className="btn btn-green" onClick={() => navigate('/contact')}>
          Send a Message
        </button>
      </div>
    </main>
  );
}

export default Home;
