export default function ProjectCard({ title, description, stack, url }) {
  return (
    <a className="card" href={url} target="_blank" rel="noopener noreferrer">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card-footer">
        <span>{stack}</span>
        <span>GitHub ↗</span>
      </div>
    </a>
  );
}
