/**
 * Lightweight markdown-to-HTML renderer.
 * Covers the subset used by ragKnowledge + ragEngine:
 *   **bold**, *italic*, `code`, ### headings, - lists, 1. ordered lists,
 *   --- hr, [links](url), newlines
 *
 * NOT a full spec parser — just enough for the chatbot / search responses.
 */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inlineMarkdown(line: string): string {
  let out = escapeHtml(line);
  // bold **text** or __text__
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__(.+?)__/g, "<strong>$1</strong>");
  // italic *text* or _text_ (but not inside bold)
  out = out.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, "<em>$1</em>");
  // inline code `text`
  out = out.replace(/`(.+?)`/g, '<code class="bg-gray-100 text-[13px] px-1 py-0.5 rounded">$1</code>');
  // links [text](url)
  out = out.replace(
    /\[(.+?)\]\((.+?)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#0066cc] hover:underline">$1</a>'
  );
  return out;
}

type ListKind = "ul" | "ol" | null;

export function renderSimpleMarkdown(markdown: string): string {
  const lines = markdown.split("\n");
  const htmlParts: string[] = [];
  let currentList: ListKind = null;

  function closeList() {
    if (currentList === "ul") htmlParts.push("</ul>");
    else if (currentList === "ol") htmlParts.push("</ol>");
    currentList = null;
  }

  function openList(kind: ListKind) {
    if (currentList !== kind) {
      closeList();
      if (kind === "ul")
        htmlParts.push('<ul class="list-disc list-inside space-y-0.5 ml-1">');
      else if (kind === "ol")
        htmlParts.push('<ol class="list-decimal list-inside space-y-0.5 ml-1">');
      currentList = kind;
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    // Blank line — close list if open
    if (trimmed === "") {
      closeList();
      continue;
    }

    // Horizontal rule ---
    if (/^-{3,}$/.test(trimmed)) {
      closeList();
      htmlParts.push('<hr class="border-t border-current/10 my-2" />');
      continue;
    }

    // Headings ### ## #
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      closeList();
      const level = headingMatch[1].length;
      const sizes: Record<number, string> = {
        1: "text-[16px] font-semibold mt-3 mb-1",
        2: "text-[15px] font-semibold mt-3 mb-1",
        3: "text-[14px] font-semibold mt-2 mb-1",
        4: "text-[13px] font-semibold mt-2 mb-1",
      };
      htmlParts.push(
        `<p class="${sizes[level] || sizes[3]}">${inlineMarkdown(headingMatch[2])}</p>`
      );
      continue;
    }

    // Unordered list items: - text or * text (including indented)
    const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      openList("ul");
      htmlParts.push(`<li>${inlineMarkdown(ulMatch[1])}</li>`);
      continue;
    }

    // Ordered list items: 1. text, 2. text, etc.
    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      openList("ol");
      htmlParts.push(`<li>${inlineMarkdown(olMatch[1])}</li>`);
      continue;
    }

    // Regular paragraph
    closeList();
    htmlParts.push(`<p>${inlineMarkdown(trimmed)}</p>`);
  }

  closeList();
  return htmlParts.join("\n");
}
