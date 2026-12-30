import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const BUILD_DIR = path.join(ROOT, "build");
const TEMPLATE = fs.readFileSync(path.join(BUILD_DIR, "template.html"), "utf8");

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugify(text) {
  return text
    .replace(/<[^>]+>/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s/・、。：:（）()「」『』【】[\]`*]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function renderInline(raw) {
  const codeSpans = [];
  let text = raw.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeSpans.push(`<code>${escapeHtml(code)}</code>`) - 1;
    return `\u0000CODE${idx}\u0000`;
  });

  text = escapeHtml(text);

  // Links: rewrite relative .md links to .html
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    let finalHref = href;
    if (!/^(https?:|mailto:|#)/.test(href)) {
      finalHref = href.replace(/\.md(#.*)?$/, ".html$1");
    }
    const ext = /^https?:/.test(finalHref) ? ' target="_blank" rel="noopener"' : "";
    return `<a href="${finalHref}"${ext}>${label}</a>`;
  });

  // Bold & italic
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  // Restore inline code
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codeSpans[Number(i)]);
  return text;
}

function isTableSeparator(line) {
  return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(line.trim());
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Blank line
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Fenced code block
    const fenceMatch = line.match(/^```(\S*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || "";
      const body = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        body.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      if (lang === "mermaid") {
        out.push(`<div class="mermaid-wrap"><pre class="mermaid">${escapeHtml(body.join("\n"))}</pre></div>`);
      } else {
        const cls = lang ? ` class="language-${escapeHtml(lang)}"` : "";
        out.push(`<pre><code${cls}>${escapeHtml(body.join("\n"))}</code></pre>`);
      }
      continue;
    }

    // Horizontal rule
    if (/^---+\s*$/.test(line.trim())) {
      out.push("<hr />");
      i++;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawTitle = headingMatch[2].trim();
      const id = slugify(rawTitle);
      out.push(`<h${level} id="${id}">${renderInline(rawTitle)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        qLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      out.push(`<blockquote>${markdownToHtml(qLines.join("\n"))}</blockquote>`);
      continue;
    }

    // Table
    if (line.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() !== "" && lines[i].includes("|")) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = headers.map((h) => `<th>${renderInline(h)}</th>`).join("");
      const tbody = rows
        .map(
          (r) =>
            `<tr>${headers
              .map((_, idx) => `<td>${renderInline(r[idx] ?? "")}</td>`)
              .join("")}</tr>`
        )
        .join("\n");
      out.push(`<div class="table-wrap"><table><thead><tr>${thead}</tr></thead><tbody>\n${tbody}\n</tbody></table></div>`);
      continue;
    }

    // Unordered list (supports 1 level of nesting)
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && (/^[-*]\s+/.test(lines[i]) || /^\s{2,}[-*]\s+/.test(lines[i]))) {
        if (/^[-*]\s+/.test(lines[i])) {
          const text = lines[i].replace(/^[-*]\s+/, "");
          items.push({ text, children: [] });
        } else if (items.length > 0) {
          items[items.length - 1].children.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        }
        i++;
      }
      const lis = items
        .map((item) => {
          const body = renderInline(item.text).replace(
            /^\[ \]\s/,
            "☐ "
          ).replace(/^\[x\]\s/i, "☑ ");
          if (item.children.length === 0) return `<li>${body}</li>`;
          const sub = item.children
            .map((c) => `<li>${renderInline(c).replace(/^\[ \]\s/, "☐ ").replace(/^\[x\]\s/i, "☑ ")}</li>`)
            .join("");
          return `<li>${body}<ul>${sub}</ul></li>`;
        })
        .join("\n");
      out.push(`<ul>\n${lis}\n</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i++;
      }
      const lis = items.map((t) => `<li>${renderInline(t)}</li>`).join("\n");
      out.push(`<ol>\n${lis}\n</ol>`);
      continue;
    }

    // Paragraph
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^```/.test(lines[i]) &&
      !/^#{1,4}\s+/.test(lines[i]) &&
      !/^>/.test(lines[i]) &&
      !/^[-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i]) &&
      !/^---+\s*$/.test(lines[i].trim()) &&
      !(lines[i].includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${pLines.map(renderInline).join("<br />")}</p>`);
  }

  return out.join("\n");
}

function collectMarkdownFiles(dir, relPrefix = "") {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["dist", "build", "node_modules"].includes(entry.name)) {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(fullPath, relPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      results.push({ fullPath, relPath });
    }
  }
  return results;
}

function extractTitle(md, fallback) {
  const m = md.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : fallback;
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, "assets"), { recursive: true });
  fs.copyFileSync(path.join(BUILD_DIR, "print.css"), path.join(DIST, "assets", "print.css"));

  const files = collectMarkdownFiles(ROOT);
  for (const file of files) {
    const md = fs.readFileSync(file.fullPath, "utf8");
    const title = extractTitle(md, file.relPath);
    const content = markdownToHtml(md);
    const outRel = file.relPath === "README.md" ? "index.html" : file.relPath.replace(/\.md$/, ".html");
    const depth = outRel.split("/").length - 1;
    const rootPrefix = depth === 0 ? "./" : "../".repeat(depth);

    const html = TEMPLATE
      .replaceAll("{{TITLE}}", escapeHtml(title))
      .replaceAll("{{CSS_PATH}}", `${rootPrefix}assets/print.css`)
      .replaceAll("{{ROOT_PREFIX}}", rootPrefix)
      .replaceAll("{{NAV_HOME}}", outRel === "index.html" ? ' class="active"' : "")
      .replaceAll("{{NAV_CURR}}", outRel === "curriculum-and-roadmap.html" ? ' class="active"' : "")
      .replaceAll("{{NAV_GUIDE}}", outRel === "guidelines.html" ? ' class="active"' : "")
      .replaceAll("{{NAV_PROG}}", outRel === "PROGRESS.html" ? ' class="active"' : "")
      .replaceAll("{{NAV_V1C1}}", outRel === "vol01-fundamentals/ch01-computer-architecture.html" ? ' class="active"' : "")
      .replace("{{CONTENT}}", content);

    const outPath = path.join(DIST, outRel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf8");
    console.log(`Built: ${file.relPath} -> dist/${outRel}`);
  }
}

build();
