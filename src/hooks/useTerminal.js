import { useRef, useState } from 'react';
import { find, names } from '../commands';

let nextId = 0;

function makeEntry(input, echo = true) {
  const [name = '', ...args] = input.trim().split(/\s+/);
  return { id: nextId++, input, name: name.toLowerCase(), args, echo };
}

export default function useTerminal() {
  // The page opens as if "neofetch" had just been typed
  const [entries, setEntries] = useState(() => [makeEntry('neofetch'), makeEntry('welcome', false)]);
  const history = useRef([]);
  const cursor = useRef(0);

  function run(input) {
    const entry = makeEntry(input);
    if (entry.name === 'clear') {
      setEntries([]);
      return;
    }
    if (entry.name) {
      history.current.push(input.trim());
      cursor.current = history.current.length;
      find(entry.name)?.action?.();
    }
    setEntries((all) => [...all, entry]);
  }

  function older() {
    cursor.current = Math.max(0, cursor.current - 1);
    return history.current[cursor.current] ?? '';
  }

  function newer() {
    cursor.current = Math.min(history.current.length, cursor.current + 1);
    return history.current[cursor.current] ?? '';
  }

  function complete(text) {
    const matches = names.filter((name) => text && name.startsWith(text.toLowerCase()));
    return matches.length === 1 ? matches[0] : text;
  }

  return { entries, run, older, newer, complete };
}
