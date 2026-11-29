import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

window.HTMLElement.prototype.scrollIntoView = () => {};

async function type(command) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/terminal input/i), `${command}{Enter}`);
}

describe('portfolio terminal', () => {
  it('opens on neofetch', () => {
    render(<App />);
    expect(screen.getByText(/karthic@portfolio/)).toBeTruthy();
  });

  it('shows the project cards for "projects"', async () => {
    render(<App />);
    await type('projects');
    expect(screen.getByText('JobSeek')).toBeTruthy();
    expect(screen.getByText('Accent Detector')).toBeTruthy();
  });

  it('reports unknown commands, including names on Object.prototype', async () => {
    render(<App />);
    await type('constructor');
    expect(screen.getByText(/command not found: constructor/)).toBeTruthy();
  });

  it('clears the screen', async () => {
    render(<App />);
    await type('clear');
    expect(screen.queryByText(/karthic@portfolio/)).toBeNull();
  });
});
