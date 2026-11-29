import { profile } from '../data/profile';

const quickCommands = ['whoami', 'skills', 'projects', 'neofetch', 'clear'];
const contactLinks = [
  ['email', profile.links.email],
  ['linkedin', profile.links.linkedin],
  ['github', profile.links.github],
];

export default function Menu({ run }) {
  return (
    <div className="block menu">
      <h4>Available Commands:</h4>
      {quickCommands.map((name) => (
        <div key={name}>
          <button type="button" className="cmd" onClick={() => run(name)}>
            [{name}]
          </button>
        </div>
      ))}
      <h4>Contact Me:</h4>
      {contactLinks.map(([label, href]) => (
        <div key={label}>
          <a className="cmd" href={href} target="_blank" rel="noopener noreferrer">
            [{label}]
          </a>
        </div>
      ))}
    </div>
  );
}
