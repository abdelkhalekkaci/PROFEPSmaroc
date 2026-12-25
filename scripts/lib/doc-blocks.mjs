/**
 * Styles et blocs de contenu partagés par les pages explicatives
 * (build-doc-pages.mjs, en arabe) et les pages modèles (build-model-pages.mjs, en français).
 */
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const EXTRA_CSS = `
.dp-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.75rem;margin:1.25rem 0}
.dp-stat{background:linear-gradient(135deg,#eef2ff,#f8fafc);border:1px solid #c7d2fe;border-radius:16px;padding:1rem;text-align:center}
.dp-stat b{display:block;font-size:1.65rem;font-weight:900;color:#3347D6;line-height:1.1;font-family:'Cairo',sans-serif}
.dp-stat span{font-size:.85rem;color:#334155;font-weight:700}
.dp-steps{list-style:none;margin:1rem 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:.85rem;counter-reset:dp}
.dp-steps li{position:relative;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:1.1rem 1rem .95rem;counter-increment:dp}
.dp-steps li::before{content:counter(dp);position:absolute;top:-14px;right:14px;width:30px;height:30px;border-radius:50%;background:#3347D6;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:.9rem;box-shadow:0 4px 10px rgba(51,71,214,.3)}
.dp-steps li b{display:block;font-weight:800;color:#0f172a;margin:.35rem 0 .3rem;font-size:.98rem}
.dp-steps li p{margin:0;font-size:.88rem;color:#475569;line-height:1.65}
.dp-tl{position:relative;margin:1rem 0;padding:0 1.6rem 0 0;list-style:none}
.dp-tl::before{content:"";position:absolute;right:.45rem;top:.3rem;bottom:.3rem;width:3px;background:linear-gradient(#3347D6,#f97316);border-radius:3px}
.dp-tl li{position:relative;margin:0 0 1rem}
.dp-tl li::before{content:"";position:absolute;right:-1.45rem;top:.35rem;width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid #3347D6}
.dp-tl time{display:inline-block;font-weight:900;color:#3347D6;font-size:.86rem;background:#eef2ff;border-radius:8px;padding:.1rem .5rem;margin-bottom:.25rem}
.dp-tl b{display:block;color:#0f172a;font-weight:800}
.dp-tl p{margin:.15rem 0 0;color:#475569;font-size:.9rem;line-height:1.65}
.dp-table-wrap{overflow-x:auto;margin:1rem 0;border:1px solid #e2e8f0;border-radius:14px}
.dp-table{width:100%;border-collapse:collapse;font-size:.9rem;min-width:520px}
.dp-table th{background:#0f172a;color:#fff;font-weight:800;padding:.65rem .75rem;text-align:right}
.dp-table td{padding:.6rem .75rem;border-top:1px solid #e2e8f0;color:#1e293b;vertical-align:top}
.dp-table tr:nth-child(even) td{background:#f8fafc}
.dp-table caption{caption-side:bottom;font-size:.8rem;color:#64748b;padding:.5rem;text-align:right}
.dp-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:.85rem;margin:1rem 0}
.dp-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:1rem;border-top:4px solid #3347D6}
.dp-card:nth-child(3n+2){border-top-color:#f97316}.dp-card:nth-child(3n){border-top-color:#10b981}
.dp-card .dp-ic{font-size:1.6rem;line-height:1}
.dp-card b{display:block;font-weight:800;color:#0f172a;margin:.45rem 0 .3rem}
.dp-card p{margin:0;font-size:.88rem;color:#475569;line-height:1.65}
.dp-callout{border-radius:14px;padding:.95rem 1.1rem;margin:1rem 0;font-size:.93rem;line-height:1.75;border:1px solid #fde68a;background:#fffbeb;color:#78350f}
.dp-callout.info{border-color:#bfdbfe;background:#eff6ff;color:#1e3a8a}
.dp-callout.ok{border-color:#a7f3d0;background:#ecfdf5;color:#064e3b}
.dp-check{list-style:none;padding:0;margin:1rem 0;display:grid;gap:.5rem}
.dp-check li{position:relative;padding:.6rem 2.3rem .6rem .8rem;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;font-size:.92rem;color:#1e293b;line-height:1.65}
.dp-check li::before{content:"✓";position:absolute;right:.75rem;top:.55rem;width:22px;height:22px;border-radius:50%;background:#10b981;color:#fff;font-weight:900;font-size:.8rem;display:flex;align-items:center;justify-content:center}
.dp-dl-band{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin:2rem 0;padding:1.2rem 1.4rem;border-radius:18px;background:linear-gradient(135deg,#3347D6,#2434A8);color:#fff}
.dp-dl-band b{font-size:1.1rem;font-weight:900}
.dp-dl-band span{display:block;font-size:.85rem;opacity:.85}
.dp-dl-band a{background:#fff;color:#2434A8;font-weight:900;border-radius:12px;padding:.7rem 1.2rem;text-decoration:none;white-space:nowrap}
.dp-toc{display:flex;flex-wrap:wrap;gap:.45rem;margin:1.25rem 0 0}
.dp-toc a{font-size:.82rem;font-weight:800;color:#1e293b;background:#fff;border:1px solid #cbd5e1;border-radius:999px;padding:.35rem .8rem;text-decoration:none}
.dp-src{font-size:.8rem;color:#64748b;margin-top:.5rem}
html[data-theme="dark"] .dp-stat{background:#111827;border-color:#334155}
html[data-theme="dark"] .dp-stat span,html[data-theme="dark"] .dp-steps li p,html[data-theme="dark"] .dp-tl p,html[data-theme="dark"] .dp-card p{color:#cbd5e1}
html[data-theme="dark"] .dp-steps li,html[data-theme="dark"] .dp-card,html[data-theme="dark"] .dp-check li,html[data-theme="dark"] .dp-toc a{background:#111827;border-color:#334155;color:#e2e8f0}
html[data-theme="dark"] .dp-steps li b,html[data-theme="dark"] .dp-tl b,html[data-theme="dark"] .dp-card b{color:#f1f5f9}
html[data-theme="dark"] .dp-tl li::before{background:#0f172a}
html[data-theme="dark"] .dp-tl time{background:#1e293b;color:#a5b4fc}
html[data-theme="dark"] .dp-table td{color:#e2e8f0;border-color:#334155}
html[data-theme="dark"] .dp-table tr:nth-child(even) td{background:#111827}
html[data-theme="dark"] .dp-table-wrap{border-color:#334155}
html[data-theme="dark"] .dp-callout{background:#422006;border-color:#92400e;color:#fde68a}
html[data-theme="dark"] .dp-callout.info{background:#172554;border-color:#1e40af;color:#bfdbfe}
html[data-theme="dark"] .dp-callout.ok{background:#052e16;border-color:#166534;color:#bbf7d0}
@media print{.dp-dl-band,.arch-actions,.dp-toc{display:none}}
`;

// ---------------------------------------------------------------------------
// Blocs de contenu
// ---------------------------------------------------------------------------
export function renderBlock(b) {
  switch (b.type) {
    case 'prose': return `<div class="arch-prose">${b.html}</div>`;
    case 'stats': return `<div class="dp-stats">${b.items.map(([v, l]) => `<div class="dp-stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
    case 'steps': return `<ol class="dp-steps">${b.items.map(([t, p]) => `<li><b>${esc(t)}</b><p>${p}</p></li>`).join('')}</ol>`;
    case 'timeline': return `<ol class="dp-tl">${b.items.map(([d, t, p]) => `<li><time>${esc(d)}</time><b>${esc(t)}</b>${p ? `<p>${p}</p>` : ''}</li>`).join('')}</ol>`;
    case 'table': return `<div class="dp-table-wrap"><table class="dp-table">${b.caption ? `<caption>${esc(b.caption)}</caption>` : ''}<thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'cards': return `<div class="dp-cards">${b.items.map(([i, t, p]) => `<div class="dp-card"><span class="dp-ic" aria-hidden="true">${i}</span><b>${esc(t)}</b><p>${p}</p></div>`).join('')}</div>`;
    case 'check': return `<ul class="dp-check">${b.items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    case 'callout': return `<div class="dp-callout ${b.tone || ''}">${b.html}</div>`;
    default: throw new Error(`Bloc inconnu : ${b.type}`);
  }
}

