// ============================================================================
// API GRILLES (Observation et Évaluation) - /api/generer-grille.js
// ============================================================================
// Format: A4 PAYSAGE (297x210mm) — 50 élèves sur 1 page unique
// Référentiel unifié des 16 APS (OP 2007 Lycée & OP 2009 Collège)
// Grille ÉVALUATION : méga-en-têtes 1A/1B + pondérations + cases ☐ +w / ☐ 0 + Conc/Comp/FINALE /20
// Grille OBSERVATION : structure identique SANS poids/notes sur cases ni colonnes de notes
// ============================================================================

const { getGrilleSpec } = require('./data/references.js');

const ROW_COUNT = 50;
const PREVIEW_COUNT = 5;

function escapeHtml(str) {
    return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function fmtW(w) {
    const n = Number(w) || 0;
    return Number.isInteger(n) ? String(n) : String(n).replace(/\.0+$/, '');
}

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method not allowed' });

    try {
        const body = req.body || {};
        const typeGrille = String(body.typeGrille || 'observation').trim();
        const aps = String(body.aps || '').trim();
        const niveau = String(body.niveau || '').trim();
        const nomProf = String(body.nomProf || '').trim().slice(0, 120);
        const etablissement = String(body.etablissement || '').trim().slice(0, 140);
        const classe = String(body.classe || '').trim().slice(0, 50);
        const anneeScolaire = String(body.anneeScolaire || '').trim().slice(0, 30);

        if (!aps || !niveau) {
            return res.status(400).json({ success: false, error: 'APS et niveau requis' });
        }

        const isObs = typeGrille === 'observation';
        const spec = getGrilleSpec(aps, niveau);
        const titre = isObs ? "Grille d'Observation" : "Grille d'Évaluation";

        const COLOR_PRIMARY = '#3347D6';
        const COLOR_PRIMARY_DEEP = '#1E3A8A';
        const COLOR_PRIMARY_DARK = '#0F172A';
        const COLOR_PRIMARY_LIGHT = '#EAF0FF';
        const COLOR_SECONDARY = '#065E77';
        const COLOR_GREEN = '#065F46';
        const COLOR_GREEN_SUB = '#047857';

        // ==================== Calcul des largeurs de colonnes (%) ====================
        const nCrits = spec.isDual ? (spec.crits1A.length + spec.crits1B.length) : spec.crits1B.length;
        const wNum = '2.4%';
        const wSex = '2.6%';
        const wNom = isObs ? '17.0%' : (spec.isDual ? '14.0%' : '15.0%');
        const wPerfBrute = isObs ? '7.5%' : '6.2%';
        const wSub = '4.2%';
        const wFinal = '4.8%';

        let fixedPct = 2.4 + 2.6 + (isObs ? 17.0 : (spec.isDual ? 14.0 : 15.0));
        if (!spec.isDual) fixedPct += isObs ? 7.5 : 6.2;
        if (!isObs) {
            // 2 subtotals (1A & 1B) + Conc + Comp + FINALE
            fixedPct += (4 * 4.2) + 4.8;
        }
        const wCrit = `${((100 - fixedPct) / Math.max(1, nCrits)).toFixed(2)}%`;

        // ==================== Helpers de cellules d'en-tête & lignes ====================
        const thMegaBase = 'border:1px solid #0F172A;padding:2px 3px;font-size:6pt;line-height:1.05;color:#FFFFFF;font-weight:bold;text-align:center;vertical-align:middle;';
        const thSubBase = 'border:1px solid #0F172A;padding:1.5px 2px;font-size:5.5pt;line-height:1.05;color:#FFFFFF;text-align:center;vertical-align:middle;';
        const tdCellBase = 'border:1px solid #334155;padding:1px 2px;font-size:5.3pt;line-height:1.02;text-align:center;vertical-align:middle;';

        const buildCritHeader = (crit, weight, bgHex) => {
            const wLabel = !isObs ? ` <span style="font-weight:normal;">(/${fmtW(weight)})</span>` : '';
            const subLine = !isObs
                ? `+${fmtW(weight)}: ${escapeHtml(crit.sous[0])} | 0: ${escapeHtml(crit.sous[1])}`
                : `✓ ${escapeHtml(crit.sous[0])} | ✗ ${escapeHtml(crit.sous[1])}`;
            return `<th style="${thSubBase}width:${wCrit};background:${bgHex};">
                <div style="font-weight:bold;">${escapeHtml(crit.nom)}${wLabel}</div>
                <div style="font-size:4.6pt;font-weight:normal;border-top:1px solid rgba(255,255,255,0.3);margin-top:1px;padding-top:1px;">${subLine}</div>
            </th>`;
        };

        const buildCritCheckCell = (weight, bgHex) => {
            const inner = !isObs
                ? `☐ +${fmtW(weight)} &nbsp; ☐ 0`
                : `☐ ✓ &nbsp; ☐ ✗`;
            return `<td style="${tdCellBase}background:${bgHex};white-space:nowrap;">${inner}</td>`;
        };

        // ==================== Construction des en-têtes (2 lignes) ====================
        let headRow1 = '';
        let headRow2 = '';

        headRow1 += `<th rowspan="2" style="${thMegaBase}width:${wNum};background:${COLOR_PRIMARY_DARK};">N°</th>`;
        headRow1 += `<th rowspan="2" style="${thMegaBase}width:${wNom};background:${COLOR_PRIMARY_DARK};text-align:left;">Nom &amp; Prénom</th>`;
        headRow1 += `<th rowspan="2" style="${thMegaBase}width:${wSex};background:${COLOR_PRIMARY_DARK};">Sexe</th>`;

        if (spec.isDual) {
            const span1A = spec.crits1A.length + (isObs ? 0 : 1);
            const span1B = spec.crits1B.length + (isObs ? 0 : 1);
            const title1A = `1A. ${escapeHtml(spec.labelPerf.toUpperCase())}${!isObs ? ` (/${spec.perfMax})` : ''}`;
            const title1B = `1B. ${escapeHtml(spec.labelProc.toUpperCase())}${!isObs ? ` (/${spec.procMax})` : ''}`;

            headRow1 += `<th colspan="${span1A}" style="${thMegaBase}background:#1D4ED8;">${title1A}</th>`;
            headRow1 += `<th colspan="${span1B}" style="${thMegaBase}background:${COLOR_GREEN};">${title1B}</th>`;

            headRow2 += spec.crits1A.map((c, i) => buildCritHeader(c, spec.weights1A[i], COLOR_PRIMARY_DEEP)).join('');
            if (!isObs) {
                headRow2 += `<th style="${thSubBase}width:${wSub};background:#1D4ED8;"><b>${escapeHtml(spec.shortPerf)}<br>/${spec.perfMax}</b></th>`;
            }
            headRow2 += spec.crits1B.map((c, i) => buildCritHeader(c, spec.weights1B[i], COLOR_GREEN_SUB)).join('');
            if (!isObs) {
                headRow2 += `<th style="${thSubBase}width:${wSub};background:${COLOR_GREEN};"><b>${escapeHtml(spec.shortProc)}<br>/${spec.procMax}</b></th>`;
            }
        } else {
            const span1A = isObs ? 1 : 2;
            const span1B = spec.crits1B.length + (isObs ? 0 : 1);
            const title1A = `1A. ${escapeHtml(spec.labelPerf.toUpperCase())}${!isObs ? ` (/${spec.perfMax})` : ''}`;
            const title1B = `1B. ${escapeHtml(spec.labelProc.toUpperCase())}${!isObs ? ` (/${spec.procMax})` : ''}`;

            headRow1 += `<th colspan="${span1A}" style="${thMegaBase}background:#1D4ED8;">${title1A}</th>`;
            headRow1 += `<th colspan="${span1B}" style="${thMegaBase}background:${COLOR_GREEN};">${title1B}</th>`;

            headRow2 += `<th style="${thSubBase}width:${wPerfBrute};background:#1D4ED8;"><b>Perf. Brute</b><br>(${escapeHtml(spec.perfUnit)})</th>`;
            if (!isObs) {
                headRow2 += `<th style="${thSubBase}width:${wSub};background:${COLOR_PRIMARY_DEEP};"><b>Note 1A<br>/${spec.perfMax}</b></th>`;
            }
            headRow2 += spec.crits1B.map((c, i) => buildCritHeader(c, spec.weights1B[i], COLOR_GREEN_SUB)).join('');
            if (!isObs) {
                headRow2 += `<th style="${thSubBase}width:${wSub};background:${COLOR_GREEN};"><b>Total 1B<br>/${spec.procMax}</b></th>`;
            }
        }

        if (!isObs) {
            headRow1 += `<th rowspan="2" style="${thMegaBase}width:${wSub};background:#334155;">2. Conc.<br>/${spec.concepMax}</th>`;
            headRow1 += `<th rowspan="2" style="${thMegaBase}width:${wSub};background:#334155;">3. Comp.<br>/${spec.compMax}</th>`;
            headRow1 += `<th rowspan="2" style="${thMegaBase}width:${wFinal};background:${COLOR_PRIMARY_DARK};">FINALE<br>/20</th>`;
        }

        const totalTableCols = 3 + nCrits + (spec.isDual ? 0 : 1) + (isObs ? 0 : 5);

        // ==================== Helper de ligne élève ====================
        const renderStudentRow = (num, rowHeightPx) => {
            const zebra = num % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
            let mid = '';
            if (spec.isDual) {
                mid += spec.crits1A.map((_, idx) => buildCritCheckCell(spec.weights1A[idx], zebra)).join('');
                if (!isObs) mid += `<td style="${tdCellBase}background:#EFF6FF;"></td>`;
                mid += spec.crits1B.map((_, idx) => buildCritCheckCell(spec.weights1B[idx], zebra)).join('');
                if (!isObs) mid += `<td style="${tdCellBase}background:#ECFDF5;"></td>`;
            } else {
                mid += `<td style="${tdCellBase}background:${zebra};"></td>`;
                if (!isObs) mid += `<td style="${tdCellBase}background:#EFF6FF;"></td>`;
                mid += spec.crits1B.map((_, idx) => buildCritCheckCell(spec.weights1B[idx], zebra)).join('');
                if (!isObs) mid += `<td style="${tdCellBase}background:#ECFDF5;"></td>`;
            }
            const endCols = !isObs
                ? `<td style="${tdCellBase}background:${zebra};"></td><td style="${tdCellBase}background:${zebra};"></td><td style="${tdCellBase}background:#FFFFFF;border:1.3px solid #0F172A;"></td>`
                : '';

            return `<tr style="height:${rowHeightPx}px;">
                <td style="${tdCellBase}background:${zebra};font-weight:bold;">${num}</td>
                <td style="${tdCellBase}background:${zebra};text-align:left;"></td>
                <td style="${tdCellBase}background:${zebra};"></td>
                ${mid}
                ${endCols}
            </tr>`;
        };

        // 50 lignes pour le document Word / PDF (1 page A4 Paysage)
        let rows50 = '';
        for (let i = 1; i <= ROW_COUNT; i++) {
            rows50 += renderStudentRow(i, 11.4);
        }

        // 5 lignes pour l'aperçu web
        let previewRows = '';
        for (let i = 1; i <= PREVIEW_COUNT; i++) {
            previewRows += renderStudentRow(i, 20);
        }
        previewRows += `<tr style="height:20px;">
            <td colspan="${totalTableCols}" style="text-align:center;font-size:8pt;background:#F8FAFC;border:1px solid #334155;color:#475569;padding:4px;">... ${ROW_COUNT - PREVIEW_COUNT} lignes supplémentaires (${ROW_COUNT} élèves au total sur 1 page A4 Paysage) ...</td>
        </tr>`;

        // ==================== HTML DISPLAY (Aperçu Générateur) ====================
        const renderCritCard = (c, weight, prefix) => `
            <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:10px 14px;min-width:140px;flex:1 1 170px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong style="color:${COLOR_PRIMARY};font-size:0.86rem;">${prefix}${escapeHtml(c.nom)}</strong>
                    ${!isObs ? `<span style="font-size:0.75rem;font-weight:800;color:${COLOR_PRIMARY_DEEP};background:${COLOR_PRIMARY_LIGHT};padding:1px 6px;border-radius:5px;">/${fmtW(weight)} pt</span>` : ''}
                </div>
                <span style="font-size:0.78rem;color:#475569;">✓ ${escapeHtml(c.sous[0])} &nbsp;|&nbsp; ✗ ${escapeHtml(c.sous[1])}</span>
            </div>
        `;

        const structureCardsHtml = spec.isDual
            ? `
                <div style="margin-bottom:10px;">
                    <div style="font-size:0.8rem;font-weight:800;color:${COLOR_PRIMARY_DEEP};margin-bottom:6px;">1A. ${escapeHtml(spec.labelPerf)} (${spec.crits1A.length} critères${!isObs ? ` · /${spec.perfMax} pts` : ''})</div>
                    <div style="display:flex;flex-wrap:wrap;gap:10px;">${spec.crits1A.map((c, i) => renderCritCard(c, spec.weights1A[i], `${i + 1}. `)).join('')}</div>
                </div>
                <div>
                    <div style="font-size:0.8rem;font-weight:800;color:${COLOR_GREEN};margin-bottom:6px;">1B. ${escapeHtml(spec.labelProc)} (${spec.crits1B.length} critères${!isObs ? ` · /${spec.procMax} pts` : ''})</div>
                    <div style="display:flex;flex-wrap:wrap;gap:10px;">${spec.crits1B.map((c, i) => renderCritCard(c, spec.weights1B[i], `${i + 1}. `)).join('')}</div>
                </div>
            `
            : `
                <div>
                    <div style="font-size:0.8rem;font-weight:800;color:${COLOR_GREEN};margin-bottom:6px;">1B. ${escapeHtml(spec.labelProc)} (${spec.crits1B.length} critères${!isObs ? ` · /${spec.procMax} pts` : ''}) · 1A Perf. Brute (${escapeHtml(spec.perfUnit)})</div>
                    <div style="display:flex;flex-wrap:wrap;gap:10px;">${spec.crits1B.map((c, i) => renderCritCard(c, spec.weights1B[i], `${i + 1}. `)).join('')}</div>
                </div>
            `;

        const htmlDisplay = `
<div style="font-family:'Segoe UI',Arial,sans-serif;max-width:1050px;margin:0 auto;color:#0E1633;">
    <div style="background:linear-gradient(135deg, ${COLOR_PRIMARY} 0%, #6D4AFF 100%);color:white;padding:18px 24px;border-radius:12px;margin-bottom:18px;box-shadow:0 4px 15px rgba(51,71,214,0.2);">
        <h1 style="margin:0 0 8px 0;font-size:1.35rem;font-weight:700;color:#fff;">📋 ${titre} (50 élèves · A4 Paysage)</h1>
        <div style="display:flex;gap:18px;flex-wrap:wrap;font-size:0.88rem;opacity:0.96;color:#fff;">
            <span><strong>⚽ APS :</strong> ${escapeHtml(spec.aps)} (${escapeHtml(spec.groupeLabel)})</span>
            <span><strong>📊 Niveau :</strong> ${escapeHtml(spec.niveauDisplay)}</span>
            <span><strong>🏷️ Classe :</strong> ${escapeHtml(classe || '___')}</span>
            <span><strong>🏫 Établissement :</strong> ${escapeHtml(etablissement || '___')}</span>
        </div>
    </div>

    <div style="background:#fff;border:1px solid #E4E2DA;border-radius:12px;padding:16px 18px;margin-bottom:18px;box-shadow:0 2px 8px rgba(0,0,0,0.05);overflow-x:auto;">
        <h3 style="color:${COLOR_PRIMARY};margin:0 0 12px 0;font-size:0.98rem;">📊 Aperçu de la grille (${PREVIEW_COUNT} premières lignes sur ${ROW_COUNT} — 1 page A4 Paysage)</h3>
        <table style="width:100%;border-collapse:collapse;table-layout:fixed;">
            <thead>
                <tr>${headRow1}</tr>
                <tr>${headRow2}</tr>
            </thead>
            <tbody>
                ${previewRows}
            </tbody>
        </table>
    </div>

    <div style="background:#fff;border:1px solid #E4E2DA;border-radius:12px;padding:16px 20px;margin-bottom:18px;box-shadow:0 2px 8px rgba(0,0,0,0.05);">
        <h3 style="color:${COLOR_PRIMARY};margin:0 0 12px 0;font-size:0.98rem;">📋 Critères d'observation (${escapeHtml(spec.aps)} · ${escapeHtml(spec.niveauDisplay)})</h3>
        ${structureCardsHtml}
    </div>

    <div style="background:#fff;border:1px solid #E4E2DA;border-radius:12px;padding:16px 20px;box-shadow:0 2px 8px rgba(0,0,0,0.05);">
        <h3 style="color:${COLOR_PRIMARY};margin:0 0 10px 0;font-size:0.98rem;">📝 Informations &amp; Barème</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:0.88rem;">
            <p style="margin:4px 0;"><strong>Type :</strong> ${isObs ? "Grille d'observation (sans notes ni barème sur les cases)" : "Grille d'évaluation sommative (/20 OP)"}</p>
            <p style="margin:4px 0;"><strong>Effectif :</strong> ${ROW_COUNT} lignes élèves (1 page A4 Paysage)</p>
            <p style="margin:4px 0;"><strong>Critères :</strong> ${nCrits} critères${spec.isDual ? ` (${spec.crits1A.length} + ${spec.crits1B.length})` : ''} · ${escapeHtml(spec.baremeSummary || spec.groupeLabel)}</p>
            <p style="margin:4px 0;"><strong>Répartition OP :</strong> ${!isObs ? `Procédural /${spec.procTotal} (${spec.perfMax} + ${spec.procMax}) · Conc. /${spec.concepMax} · Comp. /${spec.compMax}` : 'Observation critériée pure (✓ / ✗ sans points)'}</p>
        </div>
    </div>
</div>`;

        // ==================== HTML WORD/PDF (A4 PAYSAGE 50 LIGNES / 1 PAGE) ====================
        const baremeHeaderLine = !isObs
            ? `Barème OP (${escapeHtml(spec.niveauDisplay)}) : Procédural /${spec.procTotal} (${escapeHtml(spec.labelPerf)} /${spec.perfMax} + ${escapeHtml(spec.labelProc)} /${spec.procMax}) · Conc. /${spec.concepMax} · Comp. /${spec.compMax}`
            : `Grille d'Observation (${escapeHtml(spec.niveauDisplay)}) : ${escapeHtml(spec.labelPerf)}${spec.isDual ? ` + ${escapeHtml(spec.labelProc)}` : ` · Perf. Brute (${escapeHtml(spec.perfUnit)})`} — Cocher ✓ ou ✗ (sans points)`;

        const footerLegend = !isObs
            ? `<b>Barème :</b> ${escapeHtml(spec.labelPerf)} (/${spec.perfMax}) + ${escapeHtml(spec.labelProc)} (/${spec.procMax}) = Procédural /${spec.procTotal} · Conc. /${spec.concepMax} · Comp. /${spec.compMax} · FINALE /20`
            : `<b>Légende Observation :</b> Cocher <b>☐ ✓</b> si critère maîtrisé (colonne gauche) ou <b>☐ ✗</b> si en cours (colonne droite). Aucune note chiffrée requise.`;

        const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8">
<title>${titre} - ${escapeHtml(spec.aps)} (${escapeHtml(spec.niveauDisplay)})</title>
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
<w:View>Print</w:View>
<w:Zoom>100</w:Zoom>
<w:DoNotOptimizeForBrowser/>
</w:WordDocument>
</xml>
<![endif]-->
<style>
@page {
    size: 297mm 210mm;
    mso-page-orientation: landscape;
    margin: 0.45cm 0.5cm 0.45cm 0.5cm;
}
@page Section1 {
    size: 297mm 210mm;
    mso-page-orientation: landscape;
    margin: 0.45cm 0.5cm 0.45cm 0.5cm;
    mso-header-margin: 0.2cm;
    mso-footer-margin: 0.2cm;
}
div.Section1 { page: Section1; }
body {
    font-family: Calibri, Arial, sans-serif;
    font-size: 5.5pt;
    margin: 0;
    padding: 0;
    color: #0E1633;
}
table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
}
tr { page-break-inside: avoid; }
@media print {
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
</style>
</head>
<body style="margin:0;padding:8px 12px;font-family:Calibri,Arial,sans-serif;font-size:5.5pt;color:#0E1633;background:#FFFFFF;">
<div class="Section1">

<table style="width:100%;border-collapse:collapse;margin-bottom:3px;">
    <tr>
        <td style="border:none;padding:0;text-align:left;font-size:10.5pt;font-weight:bold;color:#1E3A8A;">📋 ${titre.toUpperCase()} — ${escapeHtml(spec.aps.toUpperCase())} (${escapeHtml(spec.niveauDisplay)})</td>
        <td style="border:none;padding:0;text-align:right;font-size:7.5pt;font-weight:bold;color:${COLOR_SECONDARY};">${escapeHtml(spec.groupeLabel)}${spec.baremeSummary ? ` · ${escapeHtml(spec.baremeSummary)}` : ''} · Effectif : ${ROW_COUNT} élèves</td>
    </tr>
    <tr>
        <td colspan="2" style="border:1px solid #CBD5E1;background:#F8FAFC;padding:2px 6px;font-size:6.5pt;color:#0F172A;">
            <b>Professeur :</b> ${escapeHtml(nomProf || '____________________')} &nbsp;|&nbsp;
            <b>Établissement :</b> ${escapeHtml(etablissement || '______________________')} &nbsp;|&nbsp;
            <b>Classe :</b> ${escapeHtml(classe || '__________')} &nbsp;|&nbsp;
            <b>Année :</b> ${escapeHtml(anneeScolaire || '20__/20__')} &nbsp;|&nbsp;
            ${baremeHeaderLine}
        </td>
    </tr>
</table>

<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin-bottom:2px;">
    <thead>
        <tr>${headRow1}</tr>
        <tr>${headRow2}</tr>
    </thead>
    <tbody>
        ${rows50}
    </tbody>
</table>

<table style="width:100%;border-collapse:collapse;margin-top:2px;">
    <tr>
        <td style="border:none;padding:0;font-size:6pt;color:#334155;text-align:left;">${footerLegend}</td>
        <td style="border:none;padding:0;font-size:6pt;color:#475569;text-align:right;white-space:nowrap;">Document généré par ProfEPS.ma — Conforme OP Maroc · Signature : ______________</td>
    </tr>
</table>

</div>
</body>
</html>`;

        const filename = `Grille_${isObs ? 'Observation' : 'Evaluation'}_${aps.replace(/\s+/g, '_')}_${spec.niveauDisplay}.doc`;

        return res.status(200).json({
            success: true,
            html,
            htmlDisplay,
            filename,
            typeGrille: isObs ? 'observation' : 'evaluation',
            groupeAPS: spec.groupeLabel,
            rowCount: ROW_COUNT,
            orientation: 'landscape'
        });

    } catch (error) {
        console.error('Erreur generer-grille:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
};
