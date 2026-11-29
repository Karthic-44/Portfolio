import { Fragment } from 'react';
import Menu from './components/Menu';
import Neofetch from './components/Neofetch';
import Projects from './components/Projects';
import { profile, skills } from './data/profile';

const openInNewTab = (url) => () => window.open(url, '_blank', 'noopener,noreferrer');

function linkCommand(url, action) {
  return {
    action,
    render: () => (
      <p>
        Opening{' '}
        <a href={url} target="_blank" rel="noopener noreferrer">
          {url.replace(/^(https:\/\/|mailto:)/, '')}
        </a>
      </p>
    ),
  };
}

export const commands = {
  welcome: {
    render: (_args, { run }) => (
      <div className="block">
        <p>Welcome to my portfolio!</p>
        <p>
          Type <span className="hl">help</span> to see the list of available commands.
        </p>
        <Menu run={run} />
      </div>
    ),
  },
  help: { render: (_args, { run }) => <Menu run={run} /> },
  whoami: {
    render: () => (
      <div className="block">
        <h4>{profile.name}</h4>
        <p>Currently pursuing MCA at SRM, I am a AI and cyber security enthusiast. I'm focusing on AI engineer roles, with a strong interest in building AI/ML applications, along with web application security and backend development.</p>
        <p>
          I have hands-on experience testing web applications for security vulnerabilities and building backend applications with Python, FastAPI, Java and Spring Boot. I enjoy designing REST APIs and writing clean, maintainable code, and I want to use that to put AI models into real applications.
        </p>
        <p>
          Type <span className="hl">projects</span> to see what I've built.
        </p>
      </div>
    ),
  },
  skills: {
    render: () => (
      <div className="block">
        <h4>Skills:</h4>
        <dl className="skills">
          {skills.map(([area, items]) => (
            <Fragment key={area}>
              <dt>{area}</dt>
              <dd>{items}</dd>
            </Fragment>
          ))}
        </dl>
      </div>
    ),
  },
  projects: { render: () => <Projects /> },
  neofetch: { render: () => <Neofetch /> },
  email: linkCommand(profile.links.email, () => {
    window.location.href = profile.links.email;
  }),
  github: linkCommand(profile.links.github, openInNewTab(profile.links.github)),
  linkedin: linkCommand(profile.links.linkedin, openInNewTab(profile.links.linkedin)),
};

export const find = (name) => (Object.hasOwn(commands, name) ? commands[name] : null);

export const names = [...Object.keys(commands).filter((n) => n !== 'welcome'), 'clear'];
