const tokens = /("[^"]*"|<\/?[a-z0-9]+|\/?>)/g;

// Enough highlighting for a short piece of HTML.
export function CodeBlock({ code }: { code: string }) {
  return (
    <pre
      dir="ltr"
      className="text-start font-mono text-[0.78rem] leading-6 lg:max-xl:text-[0.7rem] lg:max-xl:leading-5 break-words whitespace-pre-wrap"
    >
      <code>
        {code.split(tokens).map((part, index) => {
          const color = part.startsWith('"')
            ? "text-[#a9c1f5] light:text-[#3557a8]"
            : /^(<|\/?>)/.test(part)
              ? "text-gold-text"
              : "";
          return (
            <span key={index} className={color}>
              {part}
            </span>
          );
        })}
      </code>
    </pre>
  );
}
