// libs
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const REMARK_PLUGINS = [remarkGfm];

const ALLOWED_ELEMENTS = [
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "strong",
  "em",
  "del",
  "ul",
  "ol",
  "li",
  "a",
  "code",
  "pre",
  "br",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td"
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
  a: ({ href, children }) =>
    href ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-blue-600 underline underline-offset-2 hover:no-underline dark:text-blue-400"
      >
        {children}
      </a>
    ) : (
      <>{children}</>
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
  ),
  table: ({ children }) => (
    <div className="max-w-full overflow-x-auto">
      <table className="w-full border-collapse text-left text-[0.9em]">
        {children}
      </table>
    </div>
  ),
  th: ({ children, style }) => (
    <th
      style={style}
      className="border-foreground/15 border-b px-2 py-1 font-semibold"
    >
      {children}
    </th>
  ),
  td: ({ children, style }) => (
    <td
      style={style}
      className="border-foreground/10 border-b px-2 py-1 align-top"
    >
      {children}
    </td>
  )
};

const AssistantMarkdown = ({ text }: { text: string }) => (
  <div className="flex min-w-0 flex-col gap-2 break-words">
    <Markdown
      remarkPlugins={REMARK_PLUGINS}
      allowedElements={ALLOWED_ELEMENTS}
      unwrapDisallowed
      components={MARKDOWN_COMPONENTS}
    >
      {text}
    </Markdown>
  </div>
);

export default AssistantMarkdown;
