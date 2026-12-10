import { useContext } from 'react';
import Gallery from '../components/Gallery';
import { ThemeContext } from '../context/theme';

const media = import.meta.env.BASE_URL + 'portfolio/';

export default function Home() {
  const { dark } = useContext(ThemeContext);

  return (
    <main id="main-content">
      <section className="hero container">
        <div className="hero-text">
          <h1 className="hero-name"><img src={media + (dark ? 'darkmode-hero.png' : 'hero.png')} width="629" height="187" alt="Leinard Luces" /></h1>
          <p className="hero-intro">I’m <strong>Leinard Luces</strong>, a second-year IT student at Asia Pacific College. I enjoy designing and building simple, accessible websites.</p>
        </div>
        <div className="hero-photo">
          <img src={media + 'profile-portrait.jpg'} alt="Portrait of Leinard Luces" />
        </div>
      </section>
    <div className="stripes" aria-hidden="true"></div>

    <section className="about container">
      <div className="skills card">
        <h2 className="display">SKILLS</h2>
        <div className="skills-cols">
          <div className="skills-col">
            <h3 className="display">Technical</h3>
            <ul>
            <li>HTML &amp; CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>UI/UX Design</li>
            <li>Workflow Automation</li>
            </ul>
          </div>
          <div className="skills-col">
            <h3 className="display">Tools</h3>
            <ul>
            <li>Figma</li>
            <li>Visual Studio Code</li>
            <li>GitHub</li>
            <li>GitHub Codespaces</li>
            <li>Power Automate</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="education card">
        <h2 className="display">EDUCATION</h2>
        <dl className="school-list">
          <dt>Asia Pacific College</dt><dd>2025–Present</dd>
          <dt>Thy Covenant Montessori School</dt><dd>2023–2025</dd>
          <dt>Tibagan High School</dt><dd>2019–2023</dd>
        </dl>
      </div>
    </section>

    <div className="stripes" aria-hidden="true"></div>

    <section className="hobbies container">
      <h2 className="section-title display">HOBBIES</h2>
      <div className="hobbies-grid">
        <article className="hobby card hoverable">
          <div className="hobby-icon"><svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="10" width="14" height="11" rx="1"/><path d="m16 14 6-3v9l-6-3"/><circle cx="6" cy="5.5" r="3"/><circle cx="13" cy="5.5" r="3"/></svg></div>
          <div>
            <h3 className="display">FILMS</h3>
            <p>I Enjoy Watching Films, Particularly Psychological Thrillers, Action, Zombie, And Sci-Fi Films.</p>
          </div>
        </article>
        <article className="hobby card hoverable">
          <div className="hobby-icon"><svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg></div>
          <div>
            <h3 className="display">ANIME &amp; MANGA</h3>
            <p>I Enjoy Watching Anime And Reading Manga, Such As JJBA, Chainsaw Man, Hellsing, And Noragami.</p>
          </div>
        </article>
        <article className="hobby card hoverable">
          <div className="hobby-icon"><svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59C2.6 9.42 2 14.46 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 16h4.34a2 2 0 0 1 1.41.59L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.55-.6-6.58-.69-7.26A4 4 0 0 0 17.32 5z"/></svg></div>
          <div>
            <h3 className="display">VIDEO GAMES</h3>
            <p>I Play Video Games During My Free Time To Relax, Unwind, And Have Fun.</p>
          </div>
        </article>
        <article className="hobby card hoverable">
          <div className="hobby-icon"><svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg></div>
          <div>
            <h3 className="display">GRAPHIC DESIGN</h3>
            <p>I Do Graphic Design In My Free Time Whenever I Have Creative Ideas That I Want To Bring To Life.</p>
          </div>
        </article>
      </div>
    </section>

    <div className="stripes" aria-hidden="true"></div>

      <Gallery />
    </main>
  );
}
