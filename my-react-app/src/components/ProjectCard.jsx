export default function ProjectCard({ project, onSelect }) {
  const { title, summary, image } = project;
  let screenshot = null;
  if (image) {
    screenshot = <img src={image} alt={title + ' screenshot'} />;
  }

  return (
    <article className="project-card card hoverable">
      <h2 className="display">{title}</h2>
      <div className="project-shot">
        {screenshot}
      </div>
      <div className="project-band" aria-hidden="true" />
      <p>{summary}</p>
      <button type="button" className="btn display" onClick={() => onSelect(project)} aria-label={'View details for ' + title}>View details</button>
    </article>
  );
}
