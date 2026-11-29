import archLogo from '../data/archLogo';
import { profile } from '../data/profile';

const infoRows = [
  ['Education', profile.education],
  ['Role', profile.role],
  ['Languages', profile.languages],
  ['Stack', profile.stack],
  ['Certs', profile.certs],
  ['GitHub', profile.links.github.split('/').pop()],
  ['Terminal', `Made by ${profile.name}`],
];

const bright = ['#ff5555', '#55ff55', '#5555ff', '#ffff55', '#ff55ff', '#55ffff', '#ffffff', '#aaaaaa'];
const dark = ['#aa0000', '#00aa00', '#0000aa', '#aaaa00', '#aa00aa', '#00aaaa', '#555555', '#333333'];

function Swatches({ colors }) {
  return (
    <div className="swatches">
      {colors.map((color) => (
        <i key={color} style={{ background: color }} />
      ))}
    </div>
  );
}

export default function Neofetch() {
  const header = `${profile.name.toLowerCase()}\n${'-'.repeat(17)}`;
  const info = infoRows.map(([key, value]) => key.padEnd(12) + value).join('\n');

  return (
    <div className="neofetch">
      <pre className="logo" aria-hidden="true">
        {archLogo.map((line, y) => (
          <div key={y}>
            {[...line].map((char, x) => (
              <span key={x} className="glyph">
                {char}
              </span>
            ))}
          </div>
        ))}
      </pre>
      <div>
        <pre>{`${header}\n${info}`}</pre>
        <Swatches colors={bright} />
        <Swatches colors={dark} />
      </div>
    </div>
  );
}
