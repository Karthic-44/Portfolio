import { useEffect, useRef, useState } from 'react';
import { find } from '../commands';
import useTerminal from '../hooks/useTerminal';
import Prompt, { PromptLabel } from './Prompt';

function NotFound({ name }) {
  return (
    <div className="block">
      <p className="error">command not found: {name}</p>
      <p>
        Type <span className="hl">help</span> to see the list of available commands.
      </p>
    </div>
  );
}

export default function Terminal() {
  const { entries, run, older, newer, complete } = useTerminal();
  const [value, setValue] = useState('');
  const inputRef = useRef(null);
  const bottomRef = useRef(null);
  const seenCount = useRef(entries.length);

  useEffect(() => {
    if (entries.length > seenCount.current) {
      bottomRef.current?.scrollIntoView({ block: 'end' });
    }
    seenCount.current = entries.length;
  }, [entries]);

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      run(value);
      setValue('');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setValue(older());
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setValue(newer());
    } else if (event.key === 'Tab') {
      event.preventDefault();
      setValue(complete(value));
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      run('clear');
    }
  }

  // Clicking empty space focuses the input, but never steals clicks on links or text selection
  function focusInput(event) {
    if (window.getSelection().toString() || event.target.closest('a, button')) return;
    inputRef.current?.focus({ preventScroll: true });
  }

  return (
    <main className="terminal" onClick={focusInput}>
      <h1 className="sr-only">Karthic, AI engineer portfolio</h1>
      {entries.map(({ id, input, name, args, echo }) => {
        const command = find(name);
        return (
          <section key={id}>
            {echo && <Prompt>{input}</Prompt>}
            {command ? command.render(args, { run }) : name && <NotFound name={name} />}
          </section>
        );
      })}
      <div className="row">
        <PromptLabel />
        <input
          ref={inputRef}
          className="input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal input"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </div>
      <div ref={bottomRef} />
    </main>
  );
}
