export function PromptLabel() {
  return (
    <span className="prompt">
      karthic@portfolio<i>:~$</i>
    </span>
  );
}

export default function Prompt({ children }) {
  return (
    <div className="row">
      <PromptLabel />
      <span>{children}</span>
    </div>
  );
}
