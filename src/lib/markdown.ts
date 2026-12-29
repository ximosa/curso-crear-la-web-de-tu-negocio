function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInline(raw: string): string {
  let out = escapeHtml(raw);
  // Enlaces Markdown [texto](https://...)
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_m, label, url) => {
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  // URLs directas seguras
  out = out.replace(/(^|\s)(https?:\/\/[^\s<)]+)/g, (_m, prefix, url) => {
    return `${prefix}<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
  });
  // Código en línea
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Negrita y cursiva
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

/**
 * Renderizador mínimo y seguro de Markdown para las vistas imprimibles de los recursos.
 */
export function renderSimpleMarkdown(md: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let inUl = false;
  let inOl = false;
  let inTable = false;
  let tableHeaderDone = false;

  const closeLists = () => {
    if (inUl) {
      html.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      html.push('</ol>');
      inOl = false;
    }
  };

  const closeTable = () => {
    if (inTable) {
      html.push('</tbody></table>');
      inTable = false;
      tableHeaderDone = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      closeLists();
      closeTable();
      continue;
    }

    // Tabla Markdown
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      closeLists();
      const cells = trimmed.slice(1, -1).split('|').map((c) => c.trim());
      if (cells.every((c) => /^:?-+:?$/.test(c))) {
        continue;
      }
      if (!inTable) {
        html.push('<table><thead><tr>');
        cells.forEach((c) => html.push(`<th>${formatInline(c)}</th>`));
        html.push('</tr></thead><tbody>');
        inTable = true;
        tableHeaderDone = true;
      } else if (tableHeaderDone) {
        html.push('<tr>');
        cells.forEach((c) => html.push(`<td>${formatInline(c)}</td>`));
        html.push('</tr>');
      }
      continue;
    } else {
      closeTable();
    }

    // Encabezados
    if (trimmed.startsWith('### ')) {
      closeLists();
      html.push(`<h3>${formatInline(trimmed.slice(4))}</h3>`);
      continue;
    }
    if (trimmed.startsWith('## ')) {
      closeLists();
      html.push(`<h2>${formatInline(trimmed.slice(3))}</h2>`);
      continue;
    }
    if (trimmed.startsWith('# ')) {
      closeLists();
      html.push(`<h1>${formatInline(trimmed.slice(2))}</h1>`);
      continue;
    }

    // Citas
    if (trimmed.startsWith('> ')) {
      closeLists();
      html.push(`<blockquote><p>${formatInline(trimmed.slice(2))}</p></blockquote>`);
      continue;
    }

    // Listas con casilla de verificación o viñetas
    if (trimmed.startsWith('- ')) {
      if (inOl) {
        html.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        html.push('<ul>');
        inUl = true;
      }
      const item = trimmed.slice(2);
      if (item.startsWith('[ ] ')) {
        html.push(`<li class="list-none -ml-4 flex items-start gap-2"><span aria-hidden="true" class="inline-block mt-1 h-4 w-4 shrink-0 rounded border border-slate-400"></span><span>${formatInline(item.slice(4))}</span></li>`);
      } else {
        html.push(`<li>${formatInline(item)}</li>`);
      }
      continue;
    }

    // Listas numeradas
    const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (olMatch) {
      if (inUl) {
        html.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        html.push('<ol>');
        inOl = true;
      }
      html.push(`<li>${formatInline(olMatch[1])}</li>`);
      continue;
    }

    closeLists();
    html.push(`<p>${formatInline(trimmed)}</p>`);
  }

  closeLists();
  closeTable();
  return html.join('\n');
}
