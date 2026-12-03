import React from "react";

/**
 * Parses inline formatting: **bold**, *italic*, `code`, and [links](url)
 */
function renderInlineFormatting(text) {
  if (!text) return null;

  // Split on formatting patterns
  const tokens = [];
  let remaining = text;
  let keyCounter = 0;

  // Regex matching inline elements
  const inlineRegex = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)|(\[([^\]]+)\]\(([^)]+)\))/;

  while (remaining) {
    const match = remaining.match(inlineRegex);
    if (!match) {
      tokens.push(remaining);
      break;
    }

    const matchIndex = match.index;
    if (matchIndex > 0) {
      tokens.push(remaining.substring(0, matchIndex));
    }

    const fullMatch = match[0];

    // Bold: **text**
    if (match[1]) {
      tokens.push(
        <strong key={keyCounter++} className="font-semibold text-slate-900">
          {match[2]}
        </strong>
      );
    }
    // Italic: *text*
    else if (match[3]) {
      tokens.push(
        <em key={keyCounter++} className="italic text-slate-700">
          {match[4]}
        </em>
      );
    }
    // Inline code: `code`
    else if (match[5]) {
      tokens.push(
        <code
          key={keyCounter++}
          className="px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-900 text-sm font-mono"
        >
          {match[6]}
        </code>
      );
    }
    // Link: [text](url)
    else if (match[7]) {
      tokens.push(
        <a
          key={keyCounter++}
          href={match[9]}
          target={match[9].startsWith("http") ? "_blank" : "_self"}
          rel="noopener noreferrer"
          className="text-emerald-700 hover:text-emerald-900 underline underline-offset-4 font-medium transition-colors"
        >
          {match[8]}
        </a>
      );
    }

    remaining = remaining.substring(matchIndex + fullMatch.length);
  }

  return tokens;
}

/**
 * Clean zero-dependency React Markdown Renderer
 */
function MarkdownRenderer({ content }) {
  if (!content) return null;

  // Split markdown into logical blocks (paragraphs, headers, quotes, lists)
  const lines = content.split(/\r?\n/);
  const elements = [];
  let currentList = null; // { type: 'ul' | 'ol', items: [] }
  let inCodeBlock = false;
  let codeBlockContent = [];
  let codeBlockLang = "";

  const flushList = () => {
    if (currentList) {
      const ListTag = currentList.type;
      const listClass =
        currentList.type === "ol"
          ? "list-decimal ml-6 mb-6 space-y-2.5 text-slate-700 text-base sm:text-lg"
          : "list-disc ml-6 mb-6 space-y-2.5 text-slate-700 text-base sm:text-lg";

      elements.push(
        <ListTag key={`list-${elements.length}`} className={listClass}>
          {currentList.items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ListTag>
      );
      currentList = null;
    }
  };

  const flushCodeBlock = () => {
    if (inCodeBlock) {
      elements.push(
        <pre
          key={`code-${elements.length}`}
          className="p-5 my-6 rounded-2xl bg-slate-900 text-slate-100 overflow-x-auto text-sm font-mono border border-slate-800"
        >
          <code>{codeBlockContent.join("\n")}</code>
        </pre>
      );
      inCodeBlock = false;
      codeBlockContent = [];
      codeBlockLang = "";
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Fenced Code Blocks (```)
    if (trimmed.startsWith("```")) {
      flushList();
      if (inCodeBlock) {
        flushCodeBlock();
      } else {
        inCodeBlock = true;
        codeBlockLang = trimmed.slice(3).trim();
        codeBlockContent = [];
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    // Horizontal Rule
    if (/^(\*{3,}|-{3,}|_{3,})$/.test(trimmed)) {
      flushList();
      elements.push(
        <hr key={`hr-${elements.length}`} className="my-10 border-slate-200" />
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith("### ")) {
      flushList();
      elements.push(
        <h3
          key={`h3-${elements.length}`}
          className="text-2xl font-bold mt-10 mb-4 text-slate-900 tracking-tight"
        >
          {renderInlineFormatting(trimmed.substring(4))}
        </h3>
      );
      continue;
    }

    if (trimmed.startsWith("## ")) {
      flushList();
      elements.push(
        <h2
          key={`h2-${elements.length}`}
          className="text-3xl font-bold mt-12 mb-5 text-slate-900 tracking-tight"
        >
          {renderInlineFormatting(trimmed.substring(3))}
        </h2>
      );
      continue;
    }

    if (trimmed.startsWith("# ")) {
      flushList();
      elements.push(
        <h1
          key={`h1-${elements.length}`}
          className="text-4xl font-extrabold mt-14 mb-6 text-slate-900 tracking-tight"
        >
          {renderInlineFormatting(trimmed.substring(2))}
        </h1>
      );
      continue;
    }

    // Blockquote (> )
    if (trimmed.startsWith("> ")) {
      flushList();
      elements.push(
        <blockquote
          key={`quote-${elements.length}`}
          className="my-8 pl-6 py-2 border-l-4 border-emerald-500 bg-emerald-50/40 rounded-r-2xl italic text-slate-700 text-lg leading-relaxed"
        >
          {renderInlineFormatting(trimmed.substring(2))}
        </blockquote>
      );
      continue;
    }

    // Unordered List (- item or * item)
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      if (!currentList || currentList.type !== "ul") {
        flushList();
        currentList = { type: "ul", items: [] };
      }
      currentList.items.push(trimmed.substring(2));
      continue;
    }

    // Ordered List (1. item)
    const olMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (olMatch) {
      if (!currentList || currentList.type !== "ol") {
        flushList();
        currentList = { type: "ol", items: [] };
      }
      currentList.items.push(olMatch[2]);
      continue;
    }

    // Empty line separates blocks
    if (!trimmed) {
      flushList();
      continue;
    }

    // Regular Paragraph
    flushList();
    elements.push(
      <p
        key={`p-${elements.length}`}
        className="text-base sm:text-lg text-slate-600 leading-relaxed sm:leading-8 mb-6 font-normal"
      >
        {renderInlineFormatting(line)}
      </p>
    );
  }

  flushList();
  flushCodeBlock();

  return <article className="prose prose-slate max-w-none">{elements}</article>;
}

export default MarkdownRenderer;
