import { Fragment, useState, type ReactNode } from 'react';

/**
 * Lightweight inline message formatting (no external dependency):
 *   **bold**  __italic__  ~~strike~~  `code`  ||spoiler||  and auto-linked URLs.
 * Non-nested-aware, recursive scanner — picks the earliest delimiter pair and
 * recurses on the inner/after segments. `code` is rendered literally (no inner
 * parsing). Newlines are preserved by the bubble's CSS (white-space: pre-wrap).
 */

type Counter = { n: number };

const DELIMITERS: Array<{ mark: string; raw?: boolean; wrap: (inner: ReactNode, key: string) => ReactNode }> = [
  { mark: '`', raw: true, wrap: (inner, key) => <code className="md-code" key={key}>{inner}</code> },
  { mark: '**', wrap: (inner, key) => <strong key={key}>{inner}</strong> },
  { mark: '__', wrap: (inner, key) => <em key={key}>{inner}</em> },
  { mark: '~~', wrap: (inner, key) => <s key={key}>{inner}</s> },
  { mark: '||', wrap: (inner, key) => <Spoiler key={key}>{inner}</Spoiler> },
];

const URL_RE = /https?:\/\/[^\s]+/g;

function linkify(text: string, c: Counter): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  URL_RE.lastIndex = 0;
  while ((match = URL_RE.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const url = match[0];
    nodes.push(
      <a key={`k${c.n++}`} href={url} target="_blank" rel="noreferrer noopener" onClick={(e) => e.stopPropagation()}>{url}</a>,
    );
    last = match.index + url.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function parse(text: string, c: Counter): ReactNode[] {
  let best: { idx: number; end: number; delim: (typeof DELIMITERS)[number] } | null = null;
  for (const delim of DELIMITERS) {
    const start = text.indexOf(delim.mark);
    if (start === -1) continue;
    const end = text.indexOf(delim.mark, start + delim.mark.length);
    if (end === -1 || end === start + delim.mark.length) continue;
    if (!best || start < best.idx) best = { idx: start, end, delim };
  }
  if (!best) return linkify(text, c);
  const before = text.slice(0, best.idx);
  const innerText = text.slice(best.idx + best.delim.mark.length, best.end);
  const after = text.slice(best.end + best.delim.mark.length);
  const inner: ReactNode = best.delim.raw ? innerText : <Fragment key={`f${c.n++}`}>{parse(innerText, c)}</Fragment>;
  return [...linkify(before, c), best.delim.wrap(inner, `k${c.n++}`), ...parse(after, c)];
}

function Spoiler({ children }: { children: ReactNode }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <span
      className={`md-spoiler ${revealed ? 'revealed' : ''}`}
      role="button"
      tabIndex={0}
      onClick={(e) => { e.stopPropagation(); setRevealed(true); }}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setRevealed(true); }}
    >
      {children}
    </span>
  );
}

export function RichText({ text }: { text: string }) {
  return <>{parse(text, { n: 0 })}</>;
}
