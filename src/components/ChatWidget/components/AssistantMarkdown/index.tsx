// libs
import Markdown, { type Components } from "react-markdown";

const ALLOWED_ELEMENTS = [
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "strong",
  "em",
  "ul",
  "ol",
  "li",
  "a",
  "code",
  "pre",
  "br"
];

const Heading = ({ children }: { children?: React.ReactNode }) => (
  <p className="font-semibold">{children}</p>
);

const MARKDOWN_COMPONENTS: Components = {
  h1: Heading,
  h2: Heading,
  h3: Heading,
  h4: Heading,
  ul: ({ children }) => (
    <ul className="flex list-disc flex-col gap-1 pl-4">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="flex list-decimal flex-col gap-1 pl-4">{children}</ol>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-blue-600 underline underline-offset-2 hover:no-underline dark:text-blue-400"
    >
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="bg-background/70 rounded px-1 py-0.5 font-mono text-[0.85em]">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="bg-background/70 overflow-x-auto rounded-md p-2">
      {children}
    </pre>
  )
};

const AssistantMarkdown = ({ text }: { text: string }) => (
  <div className="flex flex-col gap-2 break-words">
    <Markdown
      allowedElements={ALLOWED_ELEMENTS}
      unwrapDisallowed
      components={MARKDOWN_COMPONENTS}
    >
      {text}
    </Markdown>
  </div>
);

export default AssistantMarkdown;
