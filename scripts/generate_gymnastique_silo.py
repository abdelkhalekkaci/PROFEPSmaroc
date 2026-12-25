#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generates:
1. /public/aps-gymnastique-sol-eps-maroc.html (Silo Complet Gymnastique au Sol : Intro + ATD + Studio Interactif 6 Niveaux Scolaires x 4 Niveaux de Pratique avec Visionneuse A4 Pro & Export Word/PDF + Grilles d'Observation/Jugement D+E & Évaluation /20 + Terrain/Parades/Code FIG + Articles liés)
2. Updates /public/hub-aps-sports-eps-maroc.html, /public/aps-handball-eps-maroc.html, /public/aps-basketball-eps-maroc.html, /public/aps-volleyball-eps-maroc.html, /public/aps-football-eps-maroc.html, /public/blog.html, /public/index.html, /index.html, and /public/sitemap.xml.
Strictly preserves /public/generateur.html untouched.
"""

import os
import shutil

ROOT_DIR = "/app/applet"
PUBLIC_DIR = os.path.join(ROOT_DIR, "public")


def get_unified_navbar_html(current_file: str) -> str:
    with open(os.path.join(PUBLIC_DIR, "aps-handball-eps-maroc.html"), "r", encoding="utf-8") as f:
        content = f.read()
    start_marker = "<!-- PROFEPS_UNIFIED_NAVBAR_START -->"
    end_marker = "<!-- PROFEPS_UNIFIED_NAVBAR_END -->"
    s_idx = content.find(start_marker)
    e_idx = content.find(end_marker) + len(end_marker)
    nav_block = content[s_idx:e_idx]
    nav_block = nav_block.replace('data-current-file="aps-handball-eps-maroc.html"', f'data-current-file="{current_file}"')
    return nav_block


def create_gymnastique_silo_page():
    navbar_html = get_unified_navbar_html("aps-gymnastique-sol-eps-maroc.html")

    html = f'''<!DOCTYPE html>
<html lang="fr" dir="ltr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gymnastique au Sol en EPS au Maroc (1AC à 2Bac) : ATD, Code A/B/C/D, Cycles, Fiches (Word/PDF) &amp; Grilles | ProfEPS</title>
    <meta name="description" content="Page spéciale Gymnastique au Sol EPS Maroc (OP 2009 Collège &amp; OP 2007 Lycée) : ATD complet, Code A/B/C/D, Studio des 24 Cycles et 240 Fiches (1AC à 2Bac × 4 niveaux Débutant à Élite) avec visionneuse A4 Pro, export Word/PDF, Parades et Grilles /20.">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="ProfEPS Maroc">
    <meta property="og:title" content="Gymnastique au Sol en EPS au Maroc (1AC à 2Bac) : ATD, Code A/B/C/D, Studio Cycles &amp; Fiches PDF/Word + Grilles /20">
    <meta property="og:description" content="Silo complet Gymnastique au Sol pour l'EPS au Maroc : ATD, 6 niveaux scolaires × 4 niveaux de pratique avec aperçu A4 avant téléchargement Word/PDF, techniques de parade et grilles de jugement (/20).">
    <meta property="og:url" content="https://profeps.ma/aps-gymnastique-sol-eps-maroc.html">
    <meta property="og:image" content="https://profeps.ma/images/prof_eps.png">
    <meta property="og:locale" content="fr_MA">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Gymnastique au Sol EPS Maroc : Studio Cycles &amp; Fiches (1AC-2Bac), ATD, Code A/B/C/D &amp; Grilles">
    <meta name="twitter:description" content="Tous les cycles et fiches pédagogiques de Gymnastique au Sol du 1AC au 2Bac (4 niveaux de pratique), ATD, Code A/B/C/D et grilles de jugement en Word et PDF.">
    <meta name="twitter:image" content="https://profeps.ma/images/prof_eps.png">
    <link rel="canonical" href="https://profeps.ma/aps-gymnastique-sol-eps-maroc.html">
    <link rel="alternate" hreflang="fr-MA" href="https://profeps.ma/aps-gymnastique-sol-eps-maroc.html">
    <link rel="alternate" hreflang="x-default" href="https://profeps.ma/aps-gymnastique-sol-eps-maroc.html">
    <link rel="icon" type="image/png" href="/images/prof_eps.png">

    <!-- Google tag (gtag.js) & Consent Mode v2 ProfEPS.ma -->
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){{dataLayer.push(arguments);}}
      try {{
        var saved = JSON.parse(localStorage.getItem("profeps_cookie_consent_v2") || "null");
        if (saved) {{
          gtag("consent", "default", {{
            "ad_storage": saved.ads ? "granted" : "denied",
            "ad_user_data": saved.ads ? "granted" : "denied",
            "ad_personalization": saved.ads ? "granted" : "denied",
            "analytics_storage": saved.analytics ? "granted" : "denied"
          }});
        }} else {{
          gtag("consent", "default", {{
            "ad_storage": "granted",
            "ad_user_data": "granted",
            "ad_personalization": "granted",
            "analytics_storage": "granted"
          }});
          gtag("consent", "default", {{
            "ad_storage": "denied",
            "ad_user_data": "denied",
            "ad_personalization": "denied",
            "analytics_storage": "denied",
            "region": ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IS","IE","IT","LV","LI","LT","LU","MT","NL","NO","PL","PT","RO","SK","SI","ES","SE","GB","CH"],
            "wait_for_update": 500
          }});
        }}
      }} catch (e) {{}}
    </script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-TH0Z1SGNXH"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){{dataLayer.push(arguments);}}
      gtag('js', new Date());
      gtag('config', 'G-TH0Z1SGNXH');
    </script>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8253776880916865" data-overlays="collapsed-bottom" crossorigin="anonymous"></script>
    <script src="profeps-cmp.js" defer></script>
    <link rel="stylesheet" href="/css/profeps-unifier.min.css?v=20261101">

    <script type="application/ld+json">
    {{
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Gymnastique au Sol en EPS au Maroc (1AC à 2Bac) : ATD, Code A/B/C/D, Studio des Cycles & Fiches Pédagogiques (Word/PDF) et Grilles (/20)",
      "description": "Silo disciplinaire complet dédié à la Gymnastique au Sol en EPS au Maroc (OP 2009 & OP 2007) : Analyse et Traitement Didactique (ATD), Code A/B/C/D, Studio interactif avec visionneuse A4 pro pour 6 niveaux scolaires × 4 niveaux de pratique, grilles de jugement D+E et évaluation sommative.",
      "inLanguage": "fr-MA",
      "author": {{
        "@type": "Person",
        "name": "Abdelkhalek ELBOUDANI",
        "jobTitle": "Professeur d'Éducation Physique et Sportive (EPS)",
        "url": "https://profeps.ma/a-propos.html"
      }},
      "publisher": {{
        "@id": "https://profeps.ma/#organization"
      }},
      "datePublished": "2026-11-04",
      "dateModified": "2026-11-04",
      "mainEntityOfPage": {{
        "@type": "WebPage",
        "@id": "https://profeps.ma/aps-gymnastique-sol-eps-maroc.html"
      }}
    }}
    </script>
    <script type="application/ld+json">
    {{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {{"@type": "ListItem", "position": 1, "name": "Accueil ProfEPS", "item": "https://profeps.ma/"}},
        {{"@type": "ListItem", "position": 2, "name": "Hub Central des APS & Sports", "item": "https://profeps.ma/hub-aps-sports-eps-maroc.html"}},
        {{"@type": "ListItem", "position": 3, "name": "Silo Gymnastique au Sol (Cycles, Fiches, Code A/B/C/D & Grilles)", "item": "https://profeps.ma/aps-gymnastique-sol-eps-maroc.html"}}
      ]
    }}
    </script>

    <style>
        *, *::before, *::after {{ margin: 0; padding: 0; box-sizing: border-box; }}
        :root {{
            --primary: #7c3aed;
            --primary-dark: #5b21b6;
            --secondary: #006233;
            --secondary-dark: #064e3b;
            --crimson: #991b1b;
            --accent: #b45309;
            --slate-950: #020617;
            --slate-900: #0f172a;
            --slate-800: #1e293b;
            --slate-700: #334155;
            --slate-600: #475569;
            --slate-500: #64748b;
            --slate-200: #e2e8f0;
            --slate-100: #f1f5f9;
            --slate-50: #f8fafc;
            --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            --font-display: 'Plus Jakarta Sans', var(--font-sans);
        }}
        body {{
            font-family: var(--font-sans);
            background: var(--slate-50);
            color: var(--slate-900);
            line-height: 1.65;
        }}
        a {{ text-decoration: none; color: inherit; }}

        /* HERO & INTRO */
        .silo-hero {{
            padding: 125px 1.5rem 2.25rem;
            background: linear-gradient(135deg, #f5f3ff 0%, #ffffff 50%, #f0fdf4 100%);
            border-bottom: 1px solid var(--slate-200);
        }}
        .silo-hero-inner {{
            max-width: 1220px;
            margin: 0 auto;
        }}
        .breadcrumb-bar {{
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.82rem;
            font-weight: 700;
            color: var(--slate-600);
            margin-bottom: 1rem;
        }}
        .breadcrumb-bar a {{ color: var(--primary); }}
        .breadcrumb-bar a:hover {{ text-decoration: underline; }}

        .hero-top-grid {{
            display: grid;
            grid-template-columns: 1.35fr 0.9fr;
            gap: 1.75rem;
            align-items: start;
        }}
        .silo-badge {{
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.35rem 0.9rem;
            background: #f5f3ff;
            border: 1px solid #ddd6fe;
            color: var(--primary);
            font-size: 0.78rem;
            font-weight: 800;
            border-radius: 8px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            margin-bottom: 0.85rem;
        }}
        .silo-title {{
            font-family: var(--font-display);
            font-size: clamp(1.75rem, 3.3vw, 2.55rem);
            font-weight: 900;
            color: var(--slate-900);
            line-height: 1.2;
            margin-bottom: 0.85rem;
        }}
        .silo-intro-text {{
            font-size: 0.98rem;
            color: var(--slate-700);
            margin-bottom: 1rem;
        }}
        .silo-specs-card {{
            background: #ffffff;
            border: 1px solid var(--slate-200);
            border-top: 4px solid var(--primary);
            border-radius: 14px;
            padding: 1.25rem;
            box-shadow: 0 6px 20px rgba(15,23,42,0.05);
        }}
        .silo-specs-title {{
            font-size: 0.9rem;
            font-weight: 900;
            color: var(--slate-900);
            margin-bottom: 0.75rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }}
        .specs-list {{
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.6rem;
        }}
        .spec-item {{
            background: var(--slate-50);
            border: 1px solid var(--slate-200);
            border-radius: 8px;
            padding: 0.55rem 0.7rem;
        }}
        .spec-label {{
            display: block;
            font-size: 0.7rem;
            font-weight: 800;
            text-transform: uppercase;
            color: var(--slate-500);
        }}
        .spec-val {{
            font-size: 0.84rem;
            font-weight: 800;
            color: var(--slate-900);
        }}

        /* STICKY VOLETS NAVIGATION */
        .volets-sticky-bar {{
            position: sticky;
            top: 72px;
            z-index: 40;
            background: rgba(255,255,255,0.96);
            backdrop-filter: blur(10px);
            border-bottom: 2px solid var(--slate-200);
            box-shadow: 0 4px 12px rgba(15,23,42,0.04);
        }}
        .volets-nav-inner {{
            max-width: 1220px;
            margin: 0 auto;
            padding: 0.65rem 1.5rem;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            align-items: center;
            justify-content: space-between;
        }}
        .volets-tabs {{
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }}
        .volet-tab-btn {{
            padding: 0.55rem 1rem;
            border-radius: 9px;
            border: 1px solid var(--slate-200);
            background: var(--slate-50);
            color: var(--slate-800);
            font-size: 0.84rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
        }}
        .volet-tab-btn:hover {{
            border-color: var(--primary);
            color: var(--primary);
            background: #f5f3ff;
        }}
        .volet-tab-btn.active {{
            background: var(--primary);
            color: #ffffff;
            border-color: var(--primary);
            box-shadow: 0 3px 10px rgba(124,58,237,0.25);
        }}

        /* MAIN CONTAINER & VOLETS */
        .silo-main {{
            max-width: 1220px;
            margin: 0 auto;
            padding: 2rem 1.5rem 4rem;
        }}
        .volet-panel {{
            display: none;
            animation: fadeIn 0.22s ease;
        }}
        .volet-panel.active {{
            display: block;
        }}
        @keyframes fadeIn {{
            from {{ opacity: 0; transform: translateY(4px); }}
            to {{ opacity: 1; transform: translateY(0); }}
        }}

        /* STUDIO INTERACTIF (VOLET 1) */
        .studio-shell {{
            background: #ffffff;
            border: 1px solid var(--slate-200);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 8px 28px rgba(15,23,42,0.06);
        }}
        .studio-header {{
            padding: 1.35rem 1.6rem;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            color: #ffffff;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }}
        .studio-header h2 {{
            font-family: var(--font-display);
            font-size: 1.25rem;
            font-weight: 900;
            color: #ffffff;
            margin: 0;
        }}
        .studio-header p {{
            font-size: 0.85rem;
            color: #cbd5e1;
            margin: 0.2rem 0 0;
        }}

        /* STEP 1 : 6 SCHOOL LEVELS BAR */
        .school-levels-bar {{
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 0.5rem;
            padding: 1rem 1.5rem;
            background: var(--slate-100);
            border-bottom: 1px solid var(--slate-200);
        }}
        .school-lvl-btn {{
            padding: 0.7rem 0.6rem;
            background: #ffffff;
            border: 2px solid var(--slate-200);
            border-radius: 10px;
            cursor: pointer;
            text-align: center;
            transition: all 0.18s;
        }}
        .school-lvl-btn:hover {{
            border-color: var(--primary);
        }}
        .school-lvl-btn.active {{
            background: #f5f3ff;
            border-color: var(--primary);
            box-shadow: 0 2px 8px rgba(124,58,237,0.12);
        }}
        .school-lvl-code {{
            display: block;
            font-family: var(--font-display);
            font-size: 1rem;
            font-weight: 900;
            color: var(--slate-900);
        }}
        .school-lvl-btn.active .school-lvl-code {{
            color: var(--primary);
        }}
        .school-lvl-ref {{
            display: block;
            font-size: 0.7rem;
            font-weight: 700;
            color: var(--slate-500);
        }}

        /* STEP 2 : 4 PRACTICE LEVELS BAR */
        .practice-levels-bar {{
            padding: 1rem 1.5rem;
            background: #ffffff;
            border-bottom: 1px solid var(--slate-200);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }}
        .practice-pills {{
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 0.55rem;
            flex: 1 1 640px;
        }}
        .practice-btn {{
            padding: 0.65rem 0.75rem;
            border-radius: 9px;
            border: 1.5px solid var(--slate-200);
            background: var(--slate-50);
            cursor: pointer;
            text-align: left;
            transition: all 0.18s;
        }}
        .practice-btn:hover {{
            border-color: var(--secondary);
        }}
        .practice-btn.active {{
            background: #f0fdf4;
            border-color: var(--secondary);
            box-shadow: 0 2px 8px rgba(0,98,51,0.12);
        }}
        .practice-btn-top {{
            display: block;
            font-size: 0.74rem;
            font-weight: 800;
            text-transform: uppercase;
            color: var(--secondary);
        }}
        .practice-btn-name {{
            display: block;
            font-size: 0.86rem;
            font-weight: 800;
            color: var(--slate-900);
        }}

        /* STEP 3 : DOCUMENT MODE SWITCH + EXPORT ACTION BAR */
        .studio-toolbar {{
            padding: 1rem 1.5rem;
            background: #f8fafc;
            border-bottom: 1px solid var(--slate-200);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }}
        .doc-mode-switch {{
            display: inline-flex;
            background: #e2e8f0;
            padding: 0.25rem;
            border-radius: 10px;
            gap: 0.25rem;
        }}
        .doc-mode-btn {{
            padding: 0.5rem 0.95rem;
            border-radius: 8px;
            border: none;
            background: transparent;
            color: var(--slate-700);
            font-size: 0.83rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.15s;
        }}
        .doc-mode-btn.active {{
            background: #ffffff;
            color: var(--slate-900);
            box-shadow: 0 1px 4px rgba(15,23,42,0.12);
        }}
        .export-actions-group {{
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }}
        .export-btn {{
            padding: 0.55rem 0.9rem;
            border-radius: 8px;
            font-size: 0.8rem;
            font-weight: 800;
            cursor: pointer;
            border: 1px solid transparent;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            transition: all 0.18s;
        }}
        .export-word-cycle {{
            background: #eff6ff;
            color: #1e40af;
            border-color: #bfdbfe;
        }}
        .export-word-cycle:hover {{ background: #1e40af; color: #ffffff; }}
        .export-pdf-cycle {{
            background: #f5f3ff;
            color: #7c3aed;
            border-color: #ddd6fe;
        }}
        .export-pdf-cycle:hover {{ background: #7c3aed; color: #ffffff; }}
        .export-word-fiches {{
            background: #ecfdf5;
            color: #065f46;
            border-color: #a7f3d0;
        }}
        .export-word-fiches:hover {{ background: #065f46; color: #ffffff; }}
        .export-pdf-fiches {{
            background: #0f172a;
            color: #ffffff;
            border-color: #0f172a;
        }}
        .export-pdf-fiches:hover {{ background: #334155; }}

        /* SESSION SELECTOR BAR (FOR FICHES VIEW) */
        .session-selector-bar {{
            padding: 0.75rem 1.5rem;
            background: #ffffff;
            border-bottom: 1px solid var(--slate-200);
            display: none;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.4rem;
        }}
        .session-selector-bar.visible {{
            display: flex;
        }}
        .sess-pill {{
            padding: 0.35rem 0.7rem;
            border-radius: 7px;
            border: 1px solid var(--slate-200);
            background: var(--slate-50);
            font-size: 0.78rem;
            font-weight: 800;
            color: var(--slate-700);
            cursor: pointer;
        }}
        .sess-pill:hover {{ border-color: var(--primary); color: var(--primary); }}
        .sess-pill.active {{
            background: var(--primary);
            color: #ffffff;
            border-color: var(--primary);
        }}

        /* A4 PRO DOCUMENT VIEWER */
        .a4-viewer-stage {{
            background: #cbd5e1;
            padding: 1.75rem 1.25rem;
            max-height: 820px;
            overflow-y: auto;
        }}
        .a4-sheet {{
            max-width: 920px;
            margin: 0 auto;
            background: #ffffff;
            border: 1px solid #94a3b8;
            box-shadow: 0 12px 32px rgba(15,23,42,0.18);
            padding: 2.2rem 2.4rem;
            color: #0f172a;
            font-size: 0.9rem;
            line-height: 1.55;
        }}
        .a4-official-Banner {{
            border: 2px solid #0f172a;
            padding: 0.85rem 1.1rem;
            margin-bottom: 1.25rem;
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            align-items: center;
            gap: 1rem;
            background: #f8fafc;
        }}
        .a4-banner-left, .a4-banner-right {{
            font-size: 0.75rem;
            font-weight: 700;
            color: #1e293b;
            line-height: 1.4;
        }}
        .a4-banner-right {{ text-align: right; }}
        .a4-banner-center {{
            text-align: center;
            padding: 0 1rem;
            border-left: 1px solid #cbd5e1;
            border-right: 1px solid #cbd5e1;
        }}
        .a4-doc-type {{
            font-size: 0.72rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: var(--primary);
        }}
        .a4-doc-title {{
            font-family: var(--font-display);
            font-size: 1.15rem;
            font-weight: 900;
            color: #0f172a;
            margin-top: 0.15rem;
        }}
        .a4-meta-grid {{
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            border: 1px solid #0f172a;
            margin-bottom: 1.15rem;
            background: #ffffff;
        }}
        .a4-meta-cell {{
            padding: 0.5rem 0.7rem;
            border-right: 1px solid #cbd5e1;
            font-size: 0.78rem;
        }}
        .a4-meta-cell:last-child {{ border-right: none; }}
        .a4-meta-cell strong {{
            display: block;
            font-size: 0.68rem;
            text-transform: uppercase;
            color: #475569;
        }}
        .a4-pedago-box {{
            border: 1px solid #0f172a;
            padding: 0.8rem 1rem;
            margin-bottom: 1.15rem;
            background: #faf5ff;
        }}
        .a4-pedago-box p {{
            margin-bottom: 0.35rem;
            font-size: 0.84rem;
        }}
        .a4-pedago-box p:last-child {{ margin-bottom: 0; }}
        .a4-table {{
            width: 100%;
            border-collapse: collapse;
            margin-top: 0.75rem;
            font-size: 0.82rem;
        }}
        .a4-table th {{
            background: #0f172a;
            color: #ffffff;
            padding: 0.55rem 0.65rem;
            border: 1px solid #0f172a;
            text-align: left;
            font-weight: 800;
        }}
        .a4-table td {{
            padding: 0.55rem 0.65rem;
            border: 1px solid #64748b;
            vertical-align: top;
            color: #0f172a;
        }}
        .a4-table tr:nth-child(even) td {{
            background: #f8fafc;
        }}
        .fiche-block {{
            border: 2px solid #0f172a;
            margin-bottom: 1.75rem;
            page-break-inside: avoid;
            background: #ffffff;
        }}
        .fiche-header-bar {{
            background: #0f172a;
            color: #ffffff;
            padding: 0.6rem 0.95rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: 800;
            font-size: 0.88rem;
        }}

        /* CONTENT CARDS FOR VOLETS 2, 3, 4, 5 */
        .content-panel-card {{
            background: #ffffff;
            border: 1px solid var(--slate-200);
            border-radius: 16px;
            padding: 1.75rem;
            margin-bottom: 1.5rem;
            box-shadow: 0 4px 14px rgba(15,23,42,0.04);
        }}
        .content-panel-card h2 {{
            font-family: var(--font-display);
            font-size: 1.35rem;
            font-weight: 900;
            color: var(--slate-900);
            margin-bottom: 0.75rem;
            padding-bottom: 0.5rem;
            border-bottom: 3px solid var(--primary);
        }}
        .content-panel-card h3 {{
            font-size: 1.1rem;
            font-weight: 800;
            color: var(--primary);
            margin: 1.35rem 0 0.55rem;
        }}
        .two-col-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(300px,100%), 1fr));
            gap: 1.15rem;
            margin: 1rem 0;
        }}
        .info-callout {{
            background: #f8fafc;
            border: 1px solid var(--slate-200);
            border-left: 4px solid var(--secondary);
            border-radius: 10px;
            padding: 1rem 1.15rem;
        }}
        .articles-cards-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(310px,100%), 1fr));
            gap: 1.15rem;
            margin-top: 1.25rem;
        }}
        .rel-card {{
            background: var(--slate-50);
            border: 1px solid var(--slate-200);
            border-radius: 14px;
            padding: 1.25rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            transition: all 0.2s;
        }}
        .rel-card:hover {{
            border-color: var(--primary);
            transform: translateY(-2px);
            background: #ffffff;
            box-shadow: 0 8px 20px rgba(15,23,42,0.06);
        }}
        .rel-card-kicker {{
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            color: var(--primary);
            margin-bottom: 0.35rem;
        }}
        .rel-card h3 {{
            font-size: 1rem;
            font-weight: 800;
            color: var(--slate-900);
            margin: 0 0 0.5rem;
            line-height: 1.35;
        }}
        .rel-card p {{
            font-size: 0.84rem;
            color: var(--slate-600);
            margin-bottom: 1rem;
        }}
        .rel-card-link {{
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.82rem;
            font-weight: 800;
            color: var(--secondary);
        }}

        @media (max-width: 980px) {{
            .hero-top-grid {{ grid-template-columns: 1fr; }}
            .school-levels-bar {{ grid-template-columns: repeat(3, 1fr); }}
            .practice-pills {{ grid-template-columns: repeat(2, 1fr); }}
            .a4-meta-grid {{ grid-template-columns: repeat(2, 1fr); }}
            .a4-official-Banner {{ grid-template-columns: 1fr; text-align: center; }}
            .a4-banner-right {{ text-align: center; }}
            .a4-banner-center {{ border: none; padding: 0.35rem 0; }}
        }}
        @media (max-width: 560px) {{
            .school-levels-bar {{ grid-template-columns: repeat(2, 1fr); }}
            .practice-pills {{ grid-template-columns: 1fr; }}
            .a4-sheet {{ padding: 1.15rem; }}
        }}
    </style>
</head>
<body>
{navbar_html}

    <!-- ====================================================================== -->
    <!-- TOP HERO : INTRO GYMNASTIQUE AU SOL + REPÈRES OFFICIELS FIG & OP MAROC -->
    <!-- ====================================================================== -->
    <header class="silo-hero">
        <div class="silo-hero-inner">
            <nav class="breadcrumb-bar" aria-label="Fil d'Ariane">
                <a href="/">Accueil ProfEPS</a> <span>›</span>
                <a href="hub-aps-sports-eps-maroc.html">Hub Central des APS &amp; Sports</a> <span>›</span>
                <span>Silo Gymnastique au Sol (Cycles, Fiches, Code A/B/C/D &amp; Grilles)</span>
            </nav>

            <div class="hero-top-grid">
                <div>
                    <span class="silo-badge">🤸 Silo Disciplinaire Complet · OP 2009 Collège &amp; OP 2007 Lycée · Code FIG 2026</span>
                    <h1 class="silo-title">Gymnastique au Sol en EPS au Maroc (الجمباز الأرضي) : ATD, Code A/B/C/D, Studio des Cycles &amp; Fiches (1AC → 2Bac) et Grilles (/20)</h1>
                    <p class="silo-intro-text">
                        Activité psychomotrice morphocinétique de <strong>production de formes corporelles codifiées à caractère acrobatique et esthétique destinées à être vues et jugées</strong>, la <strong>Gymnastique au Sol</strong> occupe une place centrale dans l'enseignement de l'EPS et aux épreuves du Baccalauréat au Maroc. Selon la formule didactique de Paul Goirand : <em>« Voler, tourner, se renverser sans perdre ses repères pour se recevoir équilibré devant un public »</em>.
                    </p>
                    <p class="silo-intro-text" style="margin-bottom:0;">
                        Cette page spéciale centralise l'<strong>Analyse et le Traitement Didactique (ATD)</strong>, le <strong>catalogue complet des difficultés A, B, C et D</strong>, un <strong>Studio Interactif avec Visionneuse A4 Pro</strong> permettant d'afficher et de télécharger en <strong>Word (.doc)</strong> et <strong>PDF</strong> les <strong>24 Projets de Cycles</strong> et <strong>240 Fiches Pédagogiques</strong> (du 1AC au 2Bac × 4 niveaux de pratique), ainsi que les <strong>Fiches Projet d'Enchaînement et Grilles de Jugement D+E (/20)</strong>.
                    </p>
                </div>

                <aside class="silo-specs-card" aria-label="Repères officiels Gymnastique au Sol FIG et EPS Maroc">
                    <div class="silo-specs-title">
                        <span>📏 Mémento Officiel FIG 2026 &amp; Code EPS Maroc</span>
                        <a href="reglement-gymnastique-fig-code-pointage-eps.html" style="font-size:0.75rem;color:var(--primary);text-decoration:underline;">Code FIG &amp; A/B/C/D →</a>
                    </div>
                    <div class="specs-list">
                        <div class="spec-item">
                            <span class="spec-label">Praticable FIG / EPS</span>
                            <span class="spec-val">12×12m (ou Piste 12×2m)</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Exigences Collège</span>
                            <span class="spec-val">1AC:4A1B · 2AC:3A2B · 3AC:2A3B1C</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Exigences Lycée &amp; Bac</span>
                            <span class="spec-val">TC:3B2C · 1B:2B3C1D · 2B:3C3D</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Maintiens Statiques</span>
                            <span class="spec-val">3 secondes (« 1001-1002-1003 »)</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Déductions Exécution E</span>
                            <span class="spec-val">-0,1 · -0,3 · -0,5 · Chute -1,0 pt</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Barèmes EPS Maroc</span>
                            <span class="spec-val">Collège 12+3+5 · Lycée 14+3+3</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </header>

    <!-- ====================================================================== -->
    <!-- STICKY NAVIGATION BAR FOR THE 5 VOLETS                                 -->
    <!-- ====================================================================== -->
    <div class="volets-sticky-bar" role="navigation" aria-label="Navigation des volets du Silo Gymnastique au Sol">
        <div class="volets-nav-inner">
            <div class="volets-tabs">
                <button type="button" class="volet-tab-btn active" data-volet="volet-studio" onclick="switchGymVolet('volet-studio')">
                    ⚡ 1. Studio Cycles &amp; Fiches (1AC → 2Bac)
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-atd" onclick="switchGymVolet('volet-atd')">
                    📐 2. ATD &amp; Catalogue A/B/C/D
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-grilles" onclick="switchGymVolet('volet-grilles')">
                    📊 3. Fiches Projet &amp; Grilles Jugement (/20)
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-terrain" onclick="switchGymVolet('volet-terrain')">
                    🛡️ 4. Parades, Sécurité &amp; Grands Effectifs
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-articles" onclick="switchGymVolet('volet-articles')">
                    📚 5. Articles &amp; Dossiers Gym Liés
                </button>
            </div>
            <div style="display:flex;gap:0.75rem;align-items:center;">
                <a href="aps-football-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:#b45309;">⚽ Foot/Futsal</a>
                <a href="aps-volleyball-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:#1e40af;">🏐 Volley</a>
                <a href="aps-basketball-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:#006233;">🏀 Basket</a>
                <a href="aps-handball-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:#991b1b;">🤾 Handball</a>
                <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:#7c3aed;">← Toutes les APS</a>
            </div>
        </div>
    </div>

    <!-- ====================================================================== -->
    <!-- MAIN CONTENT CONTAINER                                                 -->
    <!-- ====================================================================== -->
    <main class="silo-main">

        <!-- ================================================================== -->
        <!-- VOLET 1 : STUDIO INTERACTIF DES CYCLES & FICHES (1AC -> 2BAC)      -->
        <!-- ================================================================== -->
        <section id="volet-studio" class="volet-panel active" aria-label="Studio Interactif des Cycles et Fiches Pédagogiques Gymnastique au Sol">
            <div class="studio-shell">
                <div class="studio-header">
                    <div>
                        <h2>⚡ Studio des Cycles &amp; Fiches Pédagogiques Gymnastique au Sol (Visionneuse A4 Pro avant Téléchargement)</h2>
                        <p>Étape 1 : Choisissez le niveau scolaire (1AC à 2Bac) · Étape 2 : Choisissez le niveau de pratique (Débutant à Élite) · Étape 3 : Visionnez et téléchargez en Word (.doc) ou PDF.</p>
                    </div>
                    <span style="background:rgba(255,255,255,0.14);padding:0.4rem 0.8rem;border-radius:8px;font-size:0.78rem;font-weight:800;color:#ddd6fe;">
                        24 Projets de Cycles · 240 Fiches de Séance
                    </span>
                </div>

                <!-- STEP 1 : 6 SCHOOL LEVELS -->
                <div class="school-levels-bar" role="tablist" aria-label="Niveaux scolaires marocains">
                    <button type="button" class="school-lvl-btn active" data-level="1AC" onclick="selectGymSchoolLevel('1AC')">
                        <span class="school-lvl-code">1ère AC</span>
                        <span class="school-lvl-ref">OP 2009 · 4A + 1B</span>
                    </button>
                    <button type="button" class="school-lvl-btn" data-level="2AC" onclick="selectGymSchoolLevel('2AC')">
                        <span class="school-lvl-code">2ème AC</span>
                        <span class="school-lvl-ref">OP 2009 · 3A + 2B</span>
                    </button>
                    <button type="button" class="school-lvl-btn" data-level="3AC" onclick="selectGymSchoolLevel('3AC')">
                        <span class="school-lvl-code">3ème AC</span>
                        <span class="school-lvl-ref">OP 2009 · 2A + 3B + 1C</span>
                    </button>
                    <button type="button" class="school-lvl-btn" data-level="TC" onclick="selectGymSchoolLevel('TC')">
                        <span class="school-lvl-code">Tronc Commun</span>
                        <span class="school-lvl-ref">OP 2007 · 3B + 2C</span>
                    </button>
                    <button type="button" class="school-lvl-btn" data-level="1BAC" onclick="selectGymSchoolLevel('1BAC')">
                        <span class="school-lvl-code">1ère Bac</span>
                        <span class="school-lvl-ref">OP 2007 · 2B + 3C + 1D</span>
                    </button>
                    <button type="button" class="school-lvl-btn" data-level="2BAC" onclick="selectGymSchoolLevel('2BAC')">
                        <span class="school-lvl-code">2ème Bac</span>
                        <span class="school-lvl-ref">OP 2007 · 3C + 3D</span>
                    </button>
                </div>

                <!-- STEP 2 : 4 PRACTICE LEVELS WITHIN THE SELECTED SCHOOL LEVEL -->
                <div class="practice-levels-bar">
                    <div class="practice-pills" role="tablist" aria-label="4 niveaux de pratique en Gymnastique au Sol">
                        <button type="button" class="practice-btn active" data-practice="N1" onclick="selectGymPracticeLevel('N1')">
                            <span class="practice-btn-top">Niveau 1 · Débutant</span>
                            <span class="practice-btn-name">Refus du renversement &amp; Rotations A</span>
                        </button>
                        <button type="button" class="practice-btn" data-practice="N2" onclick="selectGymPracticeLevel('N2')">
                            <span class="practice-btn-top">Niveau 2 · Débrouillé</span>
                            <span class="practice-btn-name">Appui manuel &amp; Liaisons A + B</span>
                        </button>
                        <button type="button" class="practice-btn" data-practice="N3" onclick="selectGymPracticeLevel('N3')">
                            <span class="practice-btn-top">Niveau 3 · Confirmé</span>
                            <span class="practice-btn-name">ATR, Roue, Rondade &amp; Fluidité A/B/C</span>
                        </button>
                        <button type="button" class="practice-btn" data-practice="N4" onclick="selectGymPracticeLevel('N4')">
                            <span class="practice-btn-top">Niveau 4 · Élite / ASS</span>
                            <span class="practice-btn-name">Enchaînement C/D (Lune, Flip) &amp; Jury FIG</span>
                        </button>
                    </div>
                </div>

                <!-- STEP 3 : MODE SWITCH (CYCLE vs FICHES) + 4 DOWNLOAD BUTTONS -->
                <div class="studio-toolbar">
                    <div class="doc-mode-switch" role="tablist" aria-label="Type de document à prévisualiser">
                        <button type="button" class="doc-mode-btn active" id="btnModeCycle" onclick="selectGymDocMode('cycle')">
                            📋 Aperçu du Projet de Cycle (10 Séances)
                        </button>
                        <button type="button" class="doc-mode-btn" id="btnModeFiches" onclick="selectGymDocMode('fiches')">
                            📄 Aperçu des 10 Fiches Pédagogiques Détaillées
                        </button>
                    </div>

                    <div class="export-actions-group">
                        <button type="button" class="export-btn export-word-cycle" onclick="exportGymDoc('cycle', 'word')">
                            📥 Projet de Cycle (.DOC Word)
                        </button>
                        <button type="button" class="export-btn export-pdf-cycle" onclick="exportGymDoc('cycle', 'pdf')">
                            🖨️ Projet de Cycle (PDF A4)
                        </button>
                        <button type="button" class="export-btn export-word-fiches" onclick="exportGymDoc('fiches', 'word')">
                            📥 Fiches Pédagogiques (.DOC Word)
                        </button>
                        <button type="button" class="export-btn export-pdf-fiches" onclick="exportGymDoc('fiches', 'pdf')">
                            🖨️ Fiches Pédagogiques (PDF A4)
                        </button>
                    </div>
                </div>

                <!-- OPTIONAL SESSION FILTER WHEN IN "FICHES" MODE -->
                <div class="session-selector-bar" id="gymSessionSelectorBar">
                    <span style="font-size:0.78rem;font-weight:800;color:var(--slate-700);margin-right:0.35rem;">Afficher :</span>
                    <button type="button" class="sess-pill active" data-sess="ALL" onclick="selectGymSessionFilter('ALL')">Toutes les 10 Séances (Cahier Complet)</button>
                    <button type="button" class="sess-pill" data-sess="0" onclick="selectGymSessionFilter(0)">S1 (Diagnostique)</button>
                    <button type="button" class="sess-pill" data-sess="1" onclick="selectGymSessionFilter(1)">S2</button>
                    <button type="button" class="sess-pill" data-sess="2" onclick="selectGymSessionFilter(2)">S3</button>
                    <button type="button" class="sess-pill" data-sess="3" onclick="selectGymSessionFilter(3)">S4</button>
                    <button type="button" class="sess-pill" data-sess="4" onclick="selectGymSessionFilter(4)">S5</button>
                    <button type="button" class="sess-pill" data-sess="5" onclick="selectGymSessionFilter(5)">S6</button>
                    <button type="button" class="sess-pill" data-sess="6" onclick="selectGymSessionFilter(6)">S7</button>
                    <button type="button" class="sess-pill" data-sess="7" onclick="selectGymSessionFilter(7)">S8</button>
                    <button type="button" class="sess-pill" data-sess="8" onclick="selectGymSessionFilter(8)">S9</button>
                    <button type="button" class="sess-pill" data-sess="9" onclick="selectGymSessionFilter(9)">S10 (Sommative)</button>
                </div>

                <!-- A4 PRO PREVIEW STAGE -->
                <div class="a4-viewer-stage">
                    <div class="a4-sheet" id="gymA4PreviewSheet">
                        <!-- Populated dynamically by JavaScript on load and on tab click -->
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 2 : ATD GYMNASTIQUE AU SOL & CATALOGUE A/B/C/D               -->
        <!-- ================================================================== -->
        <section id="volet-atd" class="volet-panel" aria-label="Analyse et Traitement Didactique de la Gymnastique au Sol">
            <div class="content-panel-card">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:0.75rem;">
                    <h2 style="margin:0;border:none;padding:0;">📐 Analyse et Traitement Didactique (ATD) — Gymnastique au Sol</h2>
                    <div style="display:flex;gap:0.5rem;">
                        <button type="button" class="export-btn export-word-cycle" onclick="exportGymATD('word')">📥 Télécharger l'ATD + Code A/B/C/D (.DOC Word)</button>
                        <button type="button" class="export-btn export-pdf-cycle" onclick="exportGymATD('pdf')">🖨️ Imprimer / PDF A4</button>
                    </div>
                </div>
                <p>Synthèse scientifique et didactique de référence pour l'épreuve écrite et orale du <strong>concours CRMEF EPS</strong>, l'examen d'aptitude professionnelle et la construction de vos cahiers journaliers au Maroc (OP 2009 &amp; OP 2007).</p>

                <div id="gymATDExportableContent">
                    <h3>1. Définition &amp; Logique Interne de l'APS (Parlebas / Paul Goirand / Carrasco)</h3>
                    <div class="info-callout">
                        <p style="margin-bottom:0.5rem;"><strong>Définition didactique :</strong> La Gymnastique au Sol est une activité physique et artistique <strong>psychomotrice</strong> (sans incertitude liée à l'environnement matériel ni à un adversaire direct) de <strong>production et de reproduction de formes corporelles techniques codifiées (morphocinèse)</strong> à caractère acrobatique et esthétique, enchaînées dans un espace réglementé (praticable 12×12 m ou piste de tapis 12×2 m) pour être <strong>vues, appréciées et jugées</strong> selon un Code de Pointage de référence (Code FIG / Code Scolaire A-B-C-D).</p>
                        <p style="margin:0;"><strong>Formule synthétique de la logique interne (Paul Goirand) :</strong> <em>« Voler, tourner, se renverser sans perdre ses repères dans l'espace pour se recevoir équilibré sur ses pieds devant un public et un jury »</em>. L'élève quitte la motricité bipédique habituelle de terrien (verticale, regard horizontal, appuis plantaires) pour construire une <strong>motricité acrobatique inhabituelle</strong> (appui manuel, corps renversé à l'envers, rotation autour des axes transversal et longitudinal).</p>
                    </div>

                    <h3>2. Problèmes Fondamentaux de la Gymnastique au Sol</h3>
                    <div class="two-col-grid">
                        <div class="info-callout" style="border-left-color:var(--primary);">
                            <strong style="color:var(--primary);display:block;margin-bottom:0.3rem;">1. Gérer la contradiction Prise de Risque vs Maîtrise d'Exécution</strong>
                            Oser choisir des éléments de difficulté élevée (B, C, D) impliquant un renversement complet ou une phase d'envol tout en garantissant la correction posturale (jambes tendues, pointes tirées) et la stabilité de la réception sans chute.
                        </div>
                        <div class="info-callout" style="border-left-color:var(--secondary);">
                            <strong style="color:var(--secondary);display:block;margin-bottom:0.3rem;">2. Construire de Nouveaux Repères en Situation Inversée</strong>
                            Accepter de perdre les repères visuels terriens (tête en bas, rotation rapide) au profit de repères proprioceptifs, kinesthésiques et vestibulaires (menton poitrine en roulade, regard sur les mains à l'ATR, repérage visuel du tapis à la réception).
                        </div>
                        <div class="info-callout" style="border-left-color:var(--primary);">
                            <strong style="color:var(--primary);display:block;margin-bottom:0.3rem;">3. Créer, Transmettre et Contrôler des Rotations par le Gainage</strong>
                            Transformer une vitesse horizontale (course d'élan, sursaut) en énergie de rotation ou d'élévation grâce au blocage d'une chaîne musculaire tonique (« gainage dorso-abdomino-fessier » et ouverture/fermeture des angles tronc-jambes et bras-tronc).
                        </div>
                        <div class="info-callout" style="border-left-color:var(--secondary);">
                            <strong style="color:var(--secondary);display:block;margin-bottom:0.3rem;">4. Passer d'Éléments Juxtaposés à un Enchaînement Fluide et Jugé</strong>
                            Relier les éléments acrobatiques, gymniques (sauts, souplesses, maintiens 3s) et chorégraphiques sur un aller-retour de tapis sans temps mort, ni marche parasite, en assumant le regard du groupe et du jury.
                        </div>
                    </div>

                    <h3>3. Catalogue Officiel des Éléments par Famille et Niveau de Difficulté (Code Scolaire A / B / C / D — OP Maroc)</h3>
                    <div class="table-wrap">
                        <table class="a4-table">
                            <thead>
                                <tr>
                                    <th style="width:20%;">Famille Gymnique</th>
                                    <th style="width:20%;">Niveau A (0,5 pt)<br><span style="font-weight:600;font-size:0.74rem;">Base Collège (1AC/2AC)</span></th>
                                    <th style="width:20%;">Niveau B (1,0 pt)<br><span style="font-weight:600;font-size:0.74rem;">Collège / Tronc Commun</span></th>
                                    <th style="width:20%;">Niveau C (1,5 pt)<br><span style="font-weight:600;font-size:0.74rem;">3AC / Lycée (TC-1Bac-2Bac)</span></th>
                                    <th style="width:20%;">Niveau D (2,0 pts)<br><span style="font-weight:600;font-size:0.74rem;">1Bac / 2Bac / Élite ASS</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Famille 1 : Rotations Avant &amp; Arrière (Axe transversal)</strong></td>
                                    <td>
                                        • Roulade avant groupée départ et arrivée pieds joints<br>
                                        • Roulade arrière groupée sur plan incliné ou tapis<br>
                                        • Culbuto groupé revenu debout
                                    </td>
                                    <td>
                                        • Roulade avant jambes écartées ou jambes tendues<br>
                                        • Roulade avant sautée (franchissement d'un médecine-ball)<br>
                                        • Roulade arrière jambes écartées ou arrivée fente
                                    </td>
                                    <td>
                                        • Roulade avant plombée / sautée haute amplitude<br>
                                        • Roulade arrière jambes tendues serrées<br>
                                        • Roulade arrière piquée à l'ATR passager
                                    </td>
                                    <td>
                                        • Roulade arrière piquée à l'ATR maintenu 2s<br>
                                        • Salto avant groupé (avec tremplin et gros tapis de réception)<br>
                                        • Plongeon roulade avant par-dessus obstacle haut
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>Famille 2 : Renversements &amp; Appuis Tendus (ATR / Roue / Rondade)</strong></td>
                                    <td>
                                        • Montée en chandelle maintenue 3s (mains au dos)<br>
                                        • ATR passager contre un mur ou avec aide<br>
                                        • Demi-roue / Saut de lapin groupé
                                    </td>
                                    <td>
                                        • <strong>Roue</strong> latérale alignée (1 main - 2ème main - 1 pied - 2ème pied)<br>
                                        • <strong>ATR passager</strong> retour en fente avant maîtrisée<br>
                                        • Trépied (équilibre 3 appuis) maintenu 3s
                                    </td>
                                    <td>
                                        • <strong>ATR maintenu 3s</strong> à la verticale<br>
                                        • <strong>ATR suivi d'une roulade avant</strong> enchaînée<br>
                                        • <strong>Rondade</strong> réception pieds joints rebond vertical<br>
                                        • Roue d'une main ou Roue départ un genou
                                    </td>
                                    <td>
                                        • <strong>Lune</strong> (renversement avant par passage à l'ATR avec courbure dorsale)<br>
                                        • <strong>Rondade + Saut cambré / Flip-flap</strong><br>
                                        • ATR demi-tour (valse) ou Souplesse avant/arrière
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>Famille 3 : Maintiens, Équilibres, Force &amp; Souplesse (Tenue 3s)</strong></td>
                                    <td>
                                        • Planche faciale horizontale sur 1 pied (3s)<br>
                                        • Pont départ couché dorsal (3s)<br>
                                        • Assise en V (fessier jambes tendues 3s)
                                    </td>
                                    <td>
                                        • Planche faciale jambe arrière au-dessus de l'horizontale (3s)<br>
                                        • Planche costale (latérale) (3s)<br>
                                        • Grand écart facial ou antéro-postérieur au sol
                                    </td>
                                    <td>
                                        • <strong>Équerre jambes écartées ou groupées</strong> sur appui manuel (3s)<br>
                                        • Pont départ debout (descente en pont) ou remontée du pont<br>
                                        • Planche en Y (jambe tenue à la main 3s)
                                    </td>
                                    <td>
                                        • <strong>Équerre jambes tendues serrées</strong> (3s)<br>
                                        • Montée de l'équerre au trépied ou à l'ATR en force<br>
                                        • Souplesse arrière enchaînée depuis le pont
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>Famille 4 : Sauts Gymniques, Pirouettes &amp; Liaisons</strong></td>
                                    <td>
                                        • Saut droit avec 1/2 tour (180°) réception stabilisée<br>
                                        • Saut groupé (genoux poitrine)<br>
                                        • Pas chassés + pivot 1/2 tour sur demi-pointes
                                    </td>
                                    <td>
                                        • Saut droit avec 1 tour complet (360°)<br>
                                        • Saut de chat ou Saut de biche<br>
                                        • Saut carpé jambes écartées
                                    </td>
                                    <td>
                                        • Saut en grand écart antéro-postérieur en l'air<br>
                                        • Saut cosaque ou Saut cambré avec 1/2 tour<br>
                                        • Pivot 1 tour complet sur 1 pied demi-pointe
                                    </td>
                                    <td>
                                        • Saut droit 1 tour et demi (540°)<br>
                                        • Enchaînement de 2 sauts gymniques de forme différente sans pas intermédiaire
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3>4. Tableau de Remédiation Biomécanique des Défauts Fréquents en Gymnastique Scolaire</h3>
                    <div class="table-wrap">
                        <table class="a4-table">
                            <thead>
                                <tr>
                                    <th>Élément Gymnique</th>
                                    <th>Défaut Observé chez l'Élève</th>
                                    <th>Cause Biomécanique / Affective</th>
                                    <th>Remédiation Didactique &amp; Aménagement Matériel</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Roulade Avant</strong></td>
                                    <td>Pose le sommet du crâne au sol, tape du dos à plat ou s'aide des deux mains au sol pour se relever.</td>
                                    <td>Absence d'enroulement cervical (menton non collé au sternum) et ouverture prématurée de l'angle tronc-cuisses (dégroupé).</td>
                                    <td><strong>Consigne d'or :</strong> Coincer un foulard (ou une balle mousse) sous le menton pendant toute la roulade + départ sur plan incliné + tendre les bras loin devant pour amener les épaules au-dessus des pieds à la sortie.</td>
                                </tr>
                                <tr>
                                    <td><strong>Roulade Arrière</strong></td>
                                    <td>Bloque sur la nuque et retombe sur le côté sans passer les jambes au-dessus de la tête.</td>
                                    <td>Manque de vitesse initiale de bascule arrière et absence de pose des paumes de mains à plat près des oreilles (« mains en plateau »).</td>
                                    <td>Atelier sur plan incliné descendant + placer deux repères visuels de craie derrière les épaules pour poser les paumes à plat (pouces vers les oreilles) et pousser fort avec les bras.</td>
                                </tr>
                                <tr>
                                    <td><strong>Appui Tendu Renversé (ATR)</strong></td>
                                    <td>Corps « en banane » (dos cambré, épaules avancées) et retombe immédiatement en avant ou refuse de monter les jambes.</td>
                                    <td>Fermeture de l'angle bras-tronc, absence de rétroversion du bassin (abdominaux/fessiers relâchés) et pose des mains trop près du pied d'appel.</td>
                                    <td>Départ en <strong>fente avant</strong> (tracer une zone à 70-80 cm devant le pied d'appel pour poser les mains) + fouetté d'une jambe + gainage au sol (« cuillère / bateau ») et montée en ATR ventre face au mur.</td>
                                </tr>
                                <tr>
                                    <td><strong>Roue Latérale</strong></td>
                                    <td>Les jambes passent très bas sur le côté (« saut de lapin tourné ») et l'élève arrive perpendiculaire à sa ligne de départ.</td>
                                    <td>Pose simultanée des deux mains au lieu d'une pose alternative sur une ligne droite.</td>
                                    <td>Tracer un couloir rectiligne au sol avec 4 empreintes numérotées : <strong>« Pied 1 — Main 1 — Main 2 — Pied 2 »</strong> + placer un élastique souple à franchir avec le bassin pour obliger les jambes à passer par la verticale.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 3 : FICHES PROJET & GRILLES DE JUGEMENT D+E (/20)            -->
        <!-- ================================================================== -->
        <section id="volet-grilles" class="volet-panel" aria-label="Fiches Projet d'Enchaînement et Grilles d'Évaluation Gymnastique au Sol">
            <div class="studio-shell">
                <div class="studio-header">
                    <div>
                        <h2>📊 Fiche Projet d'Enchaînement &amp; Grilles Officielles d'Évaluation (/20 — Collège OP 2009 &amp; Lycée OP 2007)</h2>
                        <p>Sélectionnez l'une des 4 grilles prêtes à l'emploi ci-dessous pour la visualiser au format A4 officiel et la télécharger en Word (.doc) ou PDF.</p>
                    </div>
                    <div class="export-actions-group">
                        <button type="button" class="export-btn export-word-fiches" onclick="exportGymGrid('word')">📥 Télécharger la Grille (.DOC Word)</button>
                        <button type="button" class="export-btn export-pdf-fiches" onclick="exportGymGrid('pdf')">🖨️ Imprimer / PDF A4</button>
                    </div>
                </div>

                <div class="practice-levels-bar">
                    <div class="practice-pills" role="tablist" aria-label="Choix de la grille Gymnastique au Sol">
                        <button type="button" class="practice-btn active" data-grid="G1" onclick="selectGymGrid('G1')">
                            <span class="practice-btn-top">Grille 1 · Quatuor &amp; Projet</span>
                            <span class="practice-btn-name">Fiche Projet d'Enchaînement &amp; Co-Jugement D+E</span>
                        </button>
                        <button type="button" class="practice-btn" data-grid="G2" onclick="selectGymGrid('G2')">
                            <span class="practice-btn-top">Grille 2 · Collège OP 2009</span>
                            <span class="practice-btn-name">Évaluation Sommative 1AC-2AC-3AC (12+3+5 = /20)</span>
                        </button>
                        <button type="button" class="practice-btn" data-grid="G3" onclick="selectGymGrid('G3')">
                            <span class="practice-btn-top">Grille 3 · Lycée &amp; Bac OP 2007</span>
                            <span class="practice-btn-name">Évaluation Sommative TC-1Bac-2Bac (14+3+3 = /20)</span>
                        </button>
                        <button type="button" class="practice-btn" data-grid="G4" onclick="selectGymGrid('G4')">
                            <span class="practice-btn-top">Grille 4 · Élève Dispensé / Jury</span>
                            <span class="practice-btn-name">Grille Président du Jury D/E &amp; Sécurité (/20)</span>
                        </button>
                    </div>
                </div>

                <div class="a4-viewer-stage">
                    <div class="a4-sheet" id="gymGridA4Container">
                        <!-- Populated by JS -->
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 4 : PARADES, SÉCURITÉ, GRANDS EFFECTIFS & ÉCHAUFFEMENT       -->
        <!-- ================================================================== -->
        <section id="volet-terrain" class="volet-panel" aria-label="Techniques de Parade, Gestion des Grands Effectifs et Sécurité en Gymnastique au Sol">
            <div class="content-panel-card">
                <h2>🛡️ Réalité du Terrain au Maroc : Organisation avec Peu de Tapis (40+ Élèves), Mixité, Échauffement &amp; Parades</h2>
                <p>Comment enseigner la Gymnastique au Sol en toute sécurité avec une classe de <strong>40 à 44 élèves</strong> lorsque l'établissement ne dispose que de <strong>6 à 8 tapis sarneige</strong>, tout en gérant la peur du renversement et la pudeur des élèves :</p>

                <div class="two-col-grid">
                    <div class="info-callout" style="border-left-color:var(--primary);">
                        <strong style="color:var(--primary);display:block;margin-bottom:0.4rem;">🔄 1. Dispositif des 4 Ateliers par Famille en Quatuors de Rôles (40 élèves / 8 tapis)</strong>
                        <ul style="padding-left:1.2rem;font-size:0.88rem;color:#334155;">
                            <li><strong>Aménagement spatial :</strong> Regrouper les 8 tapis en <strong>4 ateliers de 2 tapis accolés</strong> (avec liaison scratch ou banc contre le mur pour éviter tout écartement des tapis) : <em>Atelier 1 (Rotations avant/arrière)</em>, <em>Atelier 2 (Renversements ATR/Roue)</em>, <em>Atelier 3 (Maintiens 3s / Souplesse / Gainage)</em>, <em>Atelier 4 (Sauts gymniques &amp; Mini-enchaînement)</em>.</li>
                            <li><strong>Fonctionnement en Quatuors autonomes :</strong> Dans chaque atelier de 10 élèves (divisés en 2 sous-groupes), chaque élève tourne toutes les 2 minutes sur <strong>4 rôles obligatoires</strong> :
                                <br>1) <strong>Le Gymnaste</strong> qui exécute son élément ;
                                <br>2) <strong>Le Pareur actif</strong> placé latéralement en posture de sécurité ;
                                <br>3) <strong>Le Juge Difficulté (Juge D)</strong> muni de la fiche illustrée A/B/C/D ;
                                <br>4) <strong>Le Juge Exécution (Juge E)</strong> qui compte à haute voix « 1001 - 1002 - 1003 » sur les maintiens et vérifie l'alignement segmentaire.
                            </li>
                        </ul>
                    </div>

                    <div class="info-callout" style="border-left-color:var(--secondary);">
                        <strong style="color:var(--secondary);display:block;margin-bottom:0.4rem;">🤝 2. Gestion de la Mixité, de la Pudeur &amp; de la Peur du Renversement</strong>
                        <ul style="padding-left:1.2rem;font-size:0.88rem;color:#334155;">
                            <li><strong>Respect de l'aisance corporelle :</strong> Permettre aux élèves de travailler par binômes affinitaires de même sexe pour les ateliers nécessitant une <strong>parade manuelle rapprochée</strong> (ATR, Roulade arrière, Lune), et conseiller une tenue sportive ajustée (rentrer le t-shirt dans le bas de survêtement lors des passages à l'ATR).</li>
                            <li><strong>Équité Filles / Garçons via les Familles :</strong> Valoriser à égalité de points (A, B, C, D) les éléments de <strong>souplesse/maintien</strong> (Grand écart, Pont, Planche Y) et les éléments de <strong>force/gainage</strong> (Équerre, Trépied, ATR en force) afin que chaque profil morphologique puisse construire un projet noté sur 20.</li>
                        </ul>
                    </div>
                </div>

                <h3>🔥 Protocole d'Échauffement Spécifique Gymnastique au Sol (12 minutes)</h3>
                <ol style="padding-left:1.5rem;font-size:0.9rem;color:#334155;">
                    <li><strong>Phase 1 — Activation Cardio-Respiratoire &amp; Déplacements Codifiés (3 min) :</strong> Course légère autour des tapis, pas chassés, sauts droits avec réception amortie stabilisée 2 secondes (« statue ») au coup de sifflet.</li>
                    <li><strong>Phase 2 — Mobilisation Articulaire Spécifique : Nuque, Épaules &amp; Poignets (5 min — OBLIGATOIRE) :</strong> Flexions/extensions douces de la nuque (jamais de circumduction brusque), rotations des épaules, mobilisation minutieuse des <strong>poignets</strong> à quatre pattes sur les tapis (paumes à plat doigts vers l'avant, vers les côtés, puis vers les genoux) et des chevilles.</li>
                    <li><strong>Phase 3 — Gainage Tonique &amp; Éducatifs d'Enroulement (4 min) :</strong> Position de « cuillère » (gainage dorsal et ventral 15s), « culbuto » groupé menton collé au sternum (5 répétitions) et quadrupédie bras tendus (« marche de l'ours ») pour préparer la ceinture scapulaire à l'appui tendu.</li>
                </ol>

                <h3>🦺 Guide Officiel de la Sécurité Active : Les Techniques de Parade en EPS</h3>
                <div class="table-wrap">
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th>Élément Acrobatique</th>
                                <th>Placement Exact du Pareur</th>
                                <th>Action Manuelle de Parade &amp; Consigne de Sécurité</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Roulade Avant (A / B)</strong></td>
                                <td>À genoux ou en fente basse, <strong>strictement de profil</strong> par rapport au sens de déplacement.</td>
                                <td><strong>Main 1 sur la nuque</strong> (pour obliger l'élève à rentrer la tête menton-poitrine et interdire la pose du sommet du crâne) + <strong>Main 2 sous la cuisse/bassin</strong> pour accompagner la rotation vers l'avant.</td>
                            </tr>
                            <tr>
                                <td><strong>Roulade Arrière (A / B / C)</strong></td>
                                <td>Debout en fente basse sur le côté du tapis, au niveau de l'endroit où l'élève posera ses épaules.</td>
                                <td>Saisir les deux côtés du <strong>bassin (crêtes iliaques)</strong> au moment où les jambes passent au-dessus de la tête et tirer légèrement vers le haut pour <strong>alléger la pression sur les vertèbres cervicales</strong>.</td>
                            </tr>
                            <tr>
                                <td><strong>Appui Tendu Renversé — ATR (B / C)</strong></td>
                                <td>Debout en fente avant, de profil au niveau de la pose des mains du gymnaste.</td>
                                <td>Arrêter et stabiliser les jambes à la verticale au niveau des <strong>cuisses / chevilles</strong>. <em>Règle d'or :</em> le pareur se place toujours du côté de la jambe de poussée pour ne pas recevoir la jambe de fouetté au visage.</td>
                            </tr>
                            <tr>
                                <td><strong>Lune / Rondade (C / D)</strong></td>
                                <td>De profil, à hauteur de la pose des mains.</td>
                                <td><strong>Main proche sous l'épaule</strong> (soutien de l'impulsion bras) + <strong>Main éloignée sous le bas du dos / bassin</strong> pour accompagner le passage par l'appui renversé jusqu'à la réception debout.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 5 : CARTES DE TOUS LES ARTICLES & DOSSIERS GYMNASTIQUE       -->
        <!-- ================================================================== -->
        <section id="volet-articles" class="volet-panel" aria-label="Articles et Dossiers Gymnastique au Sol sur ProfEPS">
            <div class="content-panel-card">
                <h2>📚 Bibliothèque Complète des Articles &amp; Dossiers Gymnastique au Sol sur ProfEPS Maroc</h2>
                <p>Consultez nos guides pédagogiques, fiches de séances et dossiers réglementaires Code de Pointage FIG 2025-2028 consacrés à la Gymnastique au Sol :</p>

                <div class="articles-cards-grid">
                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Règlement Officiel · Code FIG 2025–2028 &amp; OP</div>
                            <h3>Règlement Gymnastique au Sol (Code FIG 2026 &amp; Code Scolaire A/B/C/D EPS) : Praticable 12×12m, Déductions &amp; Jury</h3>
                            <p>Dossier complet sur la structure de la notation (Note D + Note E), les déductions (-0,1 / -0,3 / -0,5 / -1,0 pt), les 5 gestes du jury et les Q&amp;R du concours CRMEF.</p>
                        </div>
                        <a href="reglement-gymnastique-fig-code-pointage-eps.html" class="rel-card-link">Consulter le Code de Pointage FIG &amp; EPS →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Guide Didactique &amp; Séance Clé en Main</div>
                            <h3>Séance de Gymnastique au Sol en EPS : Éléments Acrobatiques de Base, Ateliers Tournants &amp; Parades</h3>
                            <p>Organisation concrète d'une séance de 60 minutes en 4 ateliers tournants, critères biomécaniques de réussite (Roulade, Chandelle, ATR, Roue) et sécurité.</p>
                        </div>
                        <a href="article-seance-gymnastique.html" class="rel-card-link">Lire le guide Séance Gymnastique →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Fiches ATD Officielles · PDF</div>
                            <h3>Analyses et Traitements Didactiques (ATD) des APS au Maroc : Gymnastique au Sol, Athlétisme &amp; Sports Co</h3>
                            <p>Retrouvez les synthèses ATD officielles (Logique interne, Problèmes fondamentaux, Principes d'action) conformes aux OP 2007 et OP 2009.</p>
                        </div>
                        <a href="ressources-atd.html" class="rel-card-link">Accéder aux Fiches ATD PDF →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Préparation Concours CRMEF · Q&amp;R</div>
                            <h3>Questions-Réponses sur l'ATD et la Didactique des APS (Gymnastique, Sports Collectifs, Athlétisme)</h3>
                            <p>Réponses structurées aux questions écrites et orales du concours CRMEF EPS sur la logique interne et le traitement didactique de la Gymnastique.</p>
                        </div>
                        <a href="qa-atd-eps.html" class="rel-card-link">Réviser les Q&amp;R ATD CRMEF →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Sécurité &amp; Législation EPS · Dahir 1942</div>
                            <h3>Accident Scolaire en EPS au Maroc : Sécurité des Tapis, Responsabilité (Art. 85 bis DOC) &amp; Rapport</h3>
                            <p>Obligations de sécurité passive et active en Gymnastique, vérification du matériel et modèles officiels de rapport d'accident scolaire (FR/AR).</p>
                        </div>
                        <a href="accident-scolaire-eps-maroc-procedure-rapport-croquis.html" class="rel-card-link">Voir le dossier Sécurité &amp; Accident EPS →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Pédagogie de Terrain · 40+ Élèves</div>
                            <h3>Gérer une Classe de 40+ Élèves et Évaluer les Élèves Dispensés en EPS au Maroc</h3>
                            <p>Dispositifs d'organisation par ateliers et grilles d'évaluation sur 20 points pour les élèves dispensés de pratique physique (Jury D/E).</p>
                        </div>
                        <a href="article-gestion-grands-effectifs-dispenses-eps-maroc.html" class="rel-card-link">Consulter le guide Grands Effectifs →</a>
                    </article>
                </div>
            </div>
        </section>

    </main>

    <!-- ====================================================================== -->
    <!-- JAVASCRIPT ENGINE : 6 SCHOOL LEVELS x 4 PRACTICE LEVELS + A4 EXPORT    -->
    <!-- ====================================================================== -->
    <script>
    (function() {{
        const SCHOOL_LEVELS = {{
            "1AC": {{
                label: "1ère Année Collège (1AC)",
                ref: "Orientations Pédagogiques Août 2009 (Collège)",
                oti: "L'élève de la 1ère année doit pouvoir acquérir une motricité correcte lui permettant de s'adapter aux exigences des situations (forme et rythme) et s'intégrer dans le groupe.",
                otc: "Rechercher le gain de l'épreuve par la présentation d'un mini-enchaînement gymnique maîtrisé de 5 éléments (4A + 1B) devant le groupe classe, tout en assurant la parade et l'observation d'un camarade.",
                bareme: "Habiletés motrices (Difficulté 6 pts + Exécution/Composition 6 pts) : 12 pts · Connaissances : 3 pts · Rôles sociaux (Parade/Jugement) : 5 pts (Total /20)",
                situationRef: "Sur une piste de tapis de 12m × 2m, présenter individuellement devant un jury d'élèves un mini-enchaînement composé de 4 éléments de difficulté A et 1 élément de difficulté B couvrant au moins 3 familles gymniques (rotation, maintien 3s, saut), avec salut initial et final."
            }},
            "2AC": {{
                label: "2ème Année Collège (2AC)",
                ref: "Orientations Pédagogiques Août 2009 (Collège)",
                oti: "L'élève de la 2ème année doit pouvoir ajuster l'énergie physique et la maîtriser et fournir l'effort et l'orienter pour effectuer des réalisations coordonnées et organisées, et communiquer avec les autres.",
                otc: "Concevoir et réaliser un enchaînement gymnique coordonné et fluide de 5 éléments (3A + 2B) sur un aller-retour de tapis, sans arrêt parasite, et participer activement au co-jugement.",
                bareme: "Habiletés motrices (Difficulté 6 pts + Exécution/Composition 6 pts) : 12 pts · Connaissances : 3 pts · Rôles sociaux (Parade/Jugement) : 5 pts (Total /20)",
                situationRef: "Sur une piste de tapis de 12m × 2m, présenter un enchaînement fluide de 5 éléments (3A + 2B) incluant obligatoirement un renversement latéral ou passager (Roue ou ATR passager), une rotation avant/arrière, un maintien tenu 3s et un saut gymnique."
            }},
            "3AC": {{
                label: "3ème Année Collège (3AC)",
                ref: "Orientations Pédagogiques Août 2009 (Collège)",
                oti: "L'élève de la 3ème année doit pouvoir ajuster les éléments de l'acte moteur et l'adapter aux différentes situations en fonction de ses exigences organisationnelles et réglementaires, et s'exercer sur la pratique des droits et devoirs pour réaliser un projet sportif individuel ou collectif.",
                otc: "Concevoir, présenter et juger un projet d'enchaînement gymnique de 6 éléments (2A + 3B + 1C) combinant prise de risque acrobatique contrôlée et correction esthétique.",
                bareme: "Habiletés motrices (Difficulté 6 pts + Exécution/Composition 6 pts) : 12 pts · Connaissances : 3 pts · Rôles sociaux (Parade/Jugement) : 5 pts (Total /20)",
                situationRef: "Enchaînement codifié de 6 éléments (2A + 3B + 1C) sur un aller-retour de tapis avec éléments de liaison chorégraphiques, passage par la verticale renversée (ATR ou Rondade) et co-jugement officiel D+E."
            }},
            "TC": {{
                label: "Tronc Commun (TC — Lycée Qualifiant)",
                ref: "Orientations Pédagogiques 2007 (Lycée Qualifiant)",
                oti: "L'élève du Tronc Commun doit pouvoir maîtriser les composantes du comportement moteur et pouvoir s'adapter aux différentes situations et faire face à leurs défis, et accepter l'intégration dans le groupe.",
                otc: "Composer et présenter un enchaînement gymnique maîtrisé de 5 éléments minimum (3B + 2C) enchaînant rotations, renversements à l'ATR/Rondade, maintiens 3s et sauts avec amplitude.",
                bareme: "Habiletés motrices (Difficulté 7 pts + Exécution/Composition 7 pts) : 14 pts · Connaissances : 3 pts · Rôles sociaux (Jury D/E & Parade) : 3 pts (Total /20)",
                situationRef: "Sur praticable ou piste de 12 à 14m, présenter un enchaînement de 5 éléments (3B + 2C) répartis sur un aller-retour complet, évalué par un jury double (Juge Difficulté D + Juge Exécution E)."
            }},
            "1BAC": {{
                label: "1ère Année Baccalauréat (1Bac)",
                ref: "Orientations Pédagogiques 2007 (Lycée Qualifiant)",
                oti: "L'élève de la 1ère année Bac doit pouvoir confronter les situations motrices et s'y adapter par l'analyse et l'évaluation et la prise d'initiative pour améliorer le rendement.",
                otc: "Concevoir et réaliser un enchaînement gymnique personnalisé de 6 éléments (2B + 3C + 1D) alliant amplitude aérienne, alignement vertical strict à l'ATR et fluidité des liaisons.",
                bareme: "Habiletés motrices (Difficulté 7 pts + Exécution/Composition 7 pts) : 14 pts · Connaissances : 3 pts · Rôles sociaux (Jury D/E & Parade) : 3 pts (Total /20)",
                situationRef: "Présentation d'un enchaînement de 6 éléments (2B + 3C + 1D) couvrant les 4 familles gymniques (rotation, renversement, maintien/force 3s, saut avec rotation), jugé selon le Code Scolaire A/B/C/D."
            }},
            "2BAC": {{
                label: "2ème Année Baccalauréat (2Bac — Examen National EPS)",
                ref: "Orientations Pédagogiques 2007 (Lycée Qualifiant — Bac Sport)",
                oti: "L'élève de la 2ème année Bac doit pouvoir analyser différentes situations et interactions motrices et s'intégrer volontairement dans la planification et la réalisation de projets individuels et collectifs.",
                otc: "Planifier, présenter et maîtriser un enchaînement gymnique complet de haut niveau (3C + 3D ou équivalent selon projet) démontrant virtuosité acrobatique, maîtrise rythmique et tenue esthétique devant le jury du Bac.",
                bareme: "Habiletés motrices (Difficulté 7 pts + Exécution/Composition 7 pts) : 14 pts · Connaissances : 3 pts · Rôles sociaux (Présidence Jury FIG & Sécurité) : 3 pts (Total /20)",
                situationRef: "Épreuve type Examen du Bac : Enchaînement de 6 éléments (3C + 3D) sur praticable ou piste croisée (Aller acrobatique + Diagonale/Retour gymnique et chorégraphique), avec fiche projet déposée au jury avant le passage."
            }}
        }};

        const PRACTICE_PROFILES = {{
            "N1": {{
                badge: "Niveau 1 — Débutant (Refus du renversement / Motricité de terrien)",
                diagnostique: "Appréhension marquée de la mise tête en bas, regard verrouillé à l'horizontale, pose du sommet du crâne en roulade avant, bras fléchis à l'appui manuel et arrêts fréquents entre les éléments.",
                objCycle: "Vaincre l'appréhension du renversement, construire l'enroulement vertébral (menton-poitrine) et la tonicité de l'appui manuel bras tendus pour enchaîner 5 éléments simples (A/B) en sécurité.",
                sessions: [
                    {{ num: 1, title: "Évaluation Diagnostique : Test des 4 Familles & Repérage Sécuritaire", obj: "Identifier le niveau initial sur les 4 familles (roulade, chandelle/appui manuel, planche, saut) et former les quatuors.", intro: "12 min : Course légère, arrêts statues 2s, mobilisation nuque/épaules/poignets et culbuto menton-sternum.", sitRef: "Passage diagnostique en 4 ateliers sécurisés (Roulade avant, Chandelle 3s, Planche faciale 3s, Saut droit 1/2 tour) + mini-enchaînement libre de 4 éléments.", cr: "Garder le menton collé à la poitrine en rotation, tendre les bras à l'appui, tenir les postures 3s.", cs: "Réaliser au moins 3 éléments de niveau A sans aide physique et remplir sa fiche diagnostique.", calme: "Étirements doux du dos et des poignets + constitution des quatuors." }},
                    {{ num: 2, title: "Famille Rotations Avant : Enroulement Cervical & Roulade Avant Groupée (A)", obj: "Passer de la pose du sommet du crâne à un enroulement progressif nuque-dos-bassin pour arriver debout pieds joints sans les mains.", intro: "12 min : Mobilisation cervicale, poignets et éducatif du « culbuto » avec foulard coincé sous le menton.", sitRef: "Atelier progressif : 1) Roulade avant sur plan incliné avec foulard sous le menton ; 2) Roulade sur tapis plat départ accroupi bras tendus devant ; 3) Parade latérale obligatoire.", cr: "Coincer le foulard sous le menton, poser la nuque (jamais le front), garder les talons près des fesses et pousser les bras loin devant à la sortie.", cs: "Réussir 3 roulades avant groupées sur 4 en se relevant debout sans poser les mains au sol.", calme: "Décompression vertébrale en boule au sol + bilan sur la règle d'or du menton." }},
                    {{ num: 3, title: "Famille Maintiens & Gainage (3 secondes) : Chandelle & Planche Faciale (A/B)", obj: "Construire le gainage tonique dorso-abdomino-fessier et tenir une posture immobile pendant 3 secondes (« 1001-1002-1003 »).", intro: "12 min : Jeu des statues en équilibre unipodal + gainage ventral/dorsal en « cuillère » par binômes.", sitRef: "Circuit de 3 postes de maintien : Poste 1 Chandelle (alignement épaules-bassin-pieds à la verticale, pointes tirées) ; Poste 2 Planche faciale sur 1 pied ; Poste 3 Assise en V.", cr: "Serrer les abdominaux et les fessiers, pointer les orteils, fixer un repère visuel fixe devant soi pendant 3 secondes.", cs: "Valider 3 éléments de maintien tenus 3 secondes complètes validées à haute voix par le juge E.", calme: "Respiration diaphragmatique et étirement des ischio-jambiers." }},
                    {{ num: 4, title: "Famille Rotations Arrière : Plan Incliné & « Mains en Plateau » (A)", obj: "Oser rouler en arrière dans l'axe en plaçant les paumes des mains à plat près des oreilles pour pousser et dégager la nuque.", intro: "12 min : Mobilisation nuque/poignets + bascules arrières sur le dos avec pose des paumes à plat derrière les épaules.", sitRef: "Atelier sur plan incliné descendant puis tapis plat : départ accroupi dos à la pente, basculer groupé, poser les paumes à plat (pouces vers les oreilles) et pousser fort pour arriver sur les pieds.", cr: "Garder le dos rond, poser les deux paumes à plat au sol avant que la nuque ne bloque, pousser symétriquement avec les bras.", cs: "Réaliser 3 roulades arrière dans l'axe (sur plan incliné ou plat) sans tomber sur le côté.", calme: "Auto-grandissement vertébral et retour au calme." }},
                    {{ num: 5, title: "Découverte du Renversement : Montée à l'Appui Manuel & Demi-Roue (A/B)", obj: "Accepter de supporter le poids de son corps sur les bras tendus (verrouillage des coudes) et élever le bassin au-dessus des épaules.", intro: "12 min : Renforcement ludique de la ceinture scapulaire (« marche de l'ours », « brouette » à deux bras tendus).", sitRef: "3 ateliers : 1) Saut de lapin par-dessus un banc mousse (mains à plat, bras verrouillés) ; 2) Montée en ATR ventre/dos à l'espalier ou au mur ; 3) Demi-roue dans un couloir tracé à la craie.", cr: "Verrouiller les coudes bras tendus, écarter les doigts au sol, regarder entre ses mains.", cs: "Soutenir le poids du corps bras tendus pendant 2 secondes sans plier les coudes sur 3 passages.", calme: "Étirement des épaules et des fléchisseurs du poignet." }},
                    {{ num: 6, title: "Famille Sauts Gymniques & Réceptions Stabilisées (A/B)", obj: "Enchaîner une impulsion verticale à deux pieds, une forme en l'air (droit 1/2 tour, groupé, chat) et une réception amortie immobile 2s.", intro: "12 min : Éducatifs de pliométrie légère (sursauts, rebonds chevilles) et réceptions « statue ».", sitRef: "Ligne de sauts sur tapis : enchaîner 2 pas d'élan + sursaut pieds joints + Saut droit 1/2 tour (180°) ou Saut groupé + réception fléchie équilibrée 2s bras à l'horizontale.", cr: "Pousser fort sur les pointes de pieds, grandir le corps en l'air, amortir pointe-talon avec flexion contrôlée des genoux.", cs: "Réussir 4 sauts sur 5 sans faire de pas supplémentaire à la réception.", calme: "Étirement des mollets et quadriceps." }},
                    {{ num: 7, title: "Liaison de 2 Éléments Acrobatiques (Rotation + Saut / Maintien + Rotation)", obj: "Supprimer les temps morts et les pas de marche entre deux éléments en utilisant l'arrivée du premier comme départ du second.", intro: "12 min : Échauffement articulaire complet + mini-duos synchronisés sur 2 éléments.", sitRef: "Travail de cellules de 2 éléments : Cellule 1 (Planche faciale 3s → Roulade avant groupée → Saut droit 1/2 tour) ; Cellule 2 (Chandelle 3s → Roulade avant ou arrière).", cr: "Enchaîner immédiatement dès le retour sur les pieds sans baisser les bras ni marcher.", cs: "Réaliser les 2 cellules de 3 éléments sans aucun arrêt parasite ni perte d'équilibre.", calme: "Analyse par le juge E des fautes de liaison." }},
                    {{ num: 8, title: "Construction du Projet Individuel de Mini-Enchaînement (5 Éléments)", obj: "Rédiger sa Fiche Projet d'Enchaînement (4A + 1B) en choisissant des éléments maîtrisés dans au moins 3 familles.", intro: "12 min : Échauffement autonome dirigé par un élève par quatuor.", sitRef: "Sur la piste de 12m × 2m, chaque élève teste son enchaînement complet (Salut initial → 5 éléments reliés → Salut final) pendant que le Juge D vérifie la conformité de la fiche.", cr: "Respecter l'ordre exact écrit sur sa fiche projet et marquer le salut initial et final.", cs: "Fiche projet complétée, validée et exécutée de bout en bout sans oubli de mémoire.", calme: "Conseils individualisés de remédiation avant la séance 9." }},
                    {{ num: 9, title: "Répétition Générale & Formation au Co-Jugement Officiel (Jury D + Jury E)", obj: "Répéter son enchaînement en conditions réelles d'examen et apprendre à noter la Difficulté (D) et l'Exécution (E).", intro: "12 min : Protocole officiel d'échauffement pré-compétition.", sitRef: "Passage à blanc devant la table du jury d'élèves : 1 Gymnaste, 1 Pareur de sécurité, 1 Juge D (validation A/B), 1 Juge E (déductions -0,1 / -0,3 / -0,5 pt).", cr: "Soigner les pointes de pieds, l'alignement des bras et les 3 secondes de maintien.", cs: "Obtenir un écart inférieur à 0,5 pt entre la note de l'élève-juge et celle de l'enseignant.", calme: "Derniers ajustements de la fiche projet." }},
                    {{ num: 10, title: "Séance 10 : Évaluation Sommative Officielle sur 20 Points (OP Maroc)", obj: "Évaluer les acquis moteurs (Difficulté + Exécution/Composition), les connaissances réglementaires et les rôles sociaux (Parade/Jugement).", intro: "12 min : Échauffement autonome complet par quatuor.", sitRef: "Passage officiel individuel devant le jury (2 essais possibles en cas d'oubli) + évaluation dans les rôles de Juge D, Juge E et Pareur.", cr: "Maîtrise complète de son projet d'enchaînement, respect du code et impartialité du jugement.", cs: "Validation de la grille officielle sommative sur 20 points.", calme: "Bilan du cycle et communication des notes commentées." }}
                ]
            }},
            "N2": {{
                badge: "Niveau 2 — Débrouillé (Appui manuel acquis & Liaisons élémentaires A + B)",
                diagnostique: "Les roulades simples (A) sont acquises mais manquent d'amplitude et de tenue de jambes ; l'élève ose se renverser latéralement (début de roue) ou passagèrement à l'ATR mais retombe vite par manque d'alignement et de gainage.",
                objCycle: "Stabiliser le passage par l'appui tendu renversé (Roue alignée, ATR passager maîtrisé, Roulade jambes écartées/tendues) et présenter un enchaînement fluide (A + B) sur un aller-retour.",
                sessions: [
                    {{ num: 1, title: "Évaluation Diagnostique & Positionnement sur le Code A / B", obj: "Évaluer la maîtrise des éléments A et le potentiel sur les éléments B (Roue, ATR passager, Roulade écart).", intro: "12 min : Course codifiée, mobilisation nuque/épaules/poignets et gainage dynamique.", sitRef: "Test diagnostique sur 5 éléments cibles (Roulade avant, Roulade arrière, Roue, ATR passager, Planche/Pont) + co-observation en binôme.", cr: "Jambes tendues, pointes tirées et réception équilibrée.", cs: "Situer son profil initial et constituer les groupes de besoin.", calme: "Bilan diagnostique et présentation des exigences A/B du niveau." }},
                    {{ num: 2, title: "Perfectionnement des Rotations (Niveau B) : Roulade Avant Écart & Roulade Sautée", obj: "Transformer la roulade avant groupée (A) en roulade avant jambes écartées tendues ou roulade avant sautée (B).", intro: "12 min : Souplesse active des adducteurs/ischio-jambiers, gainage et roulades d'échauffement.", sitRef: "Atelier 1 : Roulade avant jambes écartées (pousser les mains entre les cuisses très près du pubis, épaules en avant) ; Atelier 2 : Roulade avant sautée par-dessus un tapis roulé.", cr: "Conserver les jambes parfaitement tendues dès l'ouverture et poser les mains à plat entre les cuisses pour pousser vers l'avant.", cs: "Réussir 3 roulades de niveau B sur 4 avec arrivée équilibrée sans chute arrière.", calme: "Étirement des adducteurs et de la chaîne postérieure." }},
                    {{ num: 3, title: "Maîtrise de la Roue Latérale Alignée (Niveau B)", obj: "Réaliser une roue latérale rectiligne en passant par la verticale jambes tendues et écartées selon le rythme 1-2-3-4.", intro: "12 min : Échauffement poignets/épaules + quadrupédie latérale.", sitRef: "Couloir de craie de 30 cm de large avec 4 repères colorés (Pied 1 - Main 1 - Main 2 - Pied 2) + élastique tendu à hauteur de bassin à franchir.", cr: "Départ en fente avant bras aux oreilles, poser les mains l'une après l'autre sur la ligne, ouvrir grand les jambes tendues à la verticale.", cs: "Réussir 4 roues sur 5 dont les 4 appuis restent dans le couloir de 30 cm.", calme: "Retour au calme et auto-correction par binôme." }},
                    {{ num: 4, title: "Construction de l'ATR Passager en Fente (Niveau B)", obj: "Monter à la verticale en Appui Tendu Renversé (alignement Mains-Épaules-Bassin-Pieds) avec parade puis seul, et redescendre en fente contrôlée.", intro: "12 min : Gainage « cuillère » et ouverture de l'angle bras-tronc à l'espalier.", sitRef: "Atelier 1 : ATR ventre face au mur (alignement strict) ; Atelier 2 : Départ en fente avant, pose des mains à 70 cm, fouetté de la 1ère jambe et réunion passagère des 2 pieds à la verticale avec pareur latéral.", cr: "Garder les bras verrouillés aux oreilles, regarder ses mains et serrer les fessiers à la verticale.", cs: "Atteindre la verticale pieds joints à l'ATR passager et revenir en fente équilibrée 3 fois sur 4.", calme: "Relâchement des poignets et épaules." }},
                    {{ num: 5, title: "Rotations Arrière Niveau B : Roulade Arrière Jambes Écartées / Tendues", obj: "Enchaîner une roulade arrière avec arrivée jambes écartées tendues ou en fente grace à une poussée puissante des bras.", intro: "12 min : Mobilisation cervicale, poignets et culbutos dynamiques.", sitRef: "Départ debout jambes écartées ou serrées, flexion-bascule arrière rapide, pose des mains à plat près des oreilles et poussée vigoureuse des bras pour arriver jambes tendues écartées.", cr: "Ne pas plier les genoux à la réception et redresser le buste immédiatement.", cs: "Réussir 3 roulades arrière jambes écartées tendues sur 4 dans l'axe du tapis.", calme: "Étirements cervicaux et dorsaux doux." }},
                    {{ num: 6, title: "Maintiens, Souplesse & Sauts de Niveau B (Planche haute, Pont, Saut de Chat / 1 Tour)", obj: "Valider un élément de maintien B tenu 3 secondes et un saut gymnique B avec amplitude.", intro: "12 min : Gammes de sauts gymniques et souplesse articulaire.", sitRef: "Atelier combiné : Planche faciale jambe au-dessus de l'horizontale (3s) ou Grand écart / Pont + liaison en pas chassés + Saut de chat ou Saut droit 1 tour complet (360°).", cr: "Tenue immobile 3 secondes (« 1001-1002-1003 ») et réception de saut collée au sol.", cs: "Valider la combinaison Maintien B (3s) + Saut B sans déséquilibre.", calme: "Respiration et étirements." }},
                    {{ num: 7, title: "Organisation Spatiale de l'Enchaînement : La Logique de l'Aller-Retour", obj: "Structurer son enchaînement sur un Aller (éléments acrobatiques dynamiques) et un Retour (maintiens, sauts et rotations) grâce à un élément de changement de direction.", intro: "12 min : Échauffement complet + travail des pivots demi-tour sur demi-pointes.", sitRef: "Sur piste de 12m : Aller (ATR passager + Roulade avant écart + Saut 1/2 tour) → Changement de direction (Pivot ou Saut 1/2 tour) → Retour (Planche 3s + Roue + Roulade arrière).", cr: "Utiliser toute la longueur du tapis sans sortir des limites latérales.", cs: "Enchaîner l'Aller et le Retour avec une transition fluide et codifiée.", calme: "Régulation collective sur l'occupation de l'espace." }},
                    {{ num: 8, title: "Stabilisation de la Fiche Projet Individuelle & Esthétique Corporelle", obj: "Finaliser sa Fiche Projet d'Enchaînement conforme aux exigences du niveau et éliminer les petites fautes d'exécution (-0,1 / -0,3 pt).", intro: "12 min : Échauffement autonome par quatuor.", sitRef: "Passages filmés ou observés par le binôme Juge D / Juge E avec chasse aux « parasites » (pieds flex, genoux fléchis, tête baissée, survêtement touché).", cr: "Extension complète des segments jusqu'au bout des doigts et des orteils.", cs: "Perdre moins de 1,0 point de déduction d'exécution sur l'ensemble du passage.", calme: "Correction finale de la fiche projet." }},
                    {{ num: 9, title: "Simulation d'Examen & Co-Jugement Officiel D + E", obj: "Tester son enchaînement en condition d'examen devant le jury et maîtriser la grille de notation officielle.", intro: "12 min : Échauffement pré-compétition.", sitRef: "Chaque élève passe à tour de rôle avec annonce de sa note D prévue et calcul immédiat de la note E par le jury d'élèves.", cr: "Concentration maximale du salut initial au salut final.", cs: "Valider 100% des éléments prévus sur sa fiche projet.", calme: "Débriefing individuel avant l'évaluation sommative." }},
                    {{ num: 10, title: "Séance 10 : Évaluation Sommative Officielle sur 20 Points (OP Maroc)", obj: "Évaluer la performance gymnique (Note D + Note E), les connaissances du Code et l'investissement dans les rôles de Juge et Pareur.", intro: "12 min : Échauffement autonome par groupe.", sitRef: "Épreuve officielle de fin de cycle sur praticable/piste de 12m devant le jury mixte (Enseignant + Élèves-Juges D et E).", cr: "Fluidité, amplitude, tenue de corps et rigueur du jugement.", cs: "Validation de la note finale sur 20 points.", calme: "Bilan du cycle et retour au calme." }}
                ]
            }},
            "N3": {{
                badge: "Niveau 3 — Confirmé (ATR 3s, Rondade, ATR-Roulade & Fluidité A/B/C)",
                diagnostique: "Les éléments A et B (roulades, roue, planche) sont acquis ; l'élève cherche désormais à maintenir l'ATR 3 secondes, à enchaîner ATR + roulade avant et à transformer la roue en Rondade avec rebond explosif (niveau C).",
                objCycle: "Acquérir et stabiliser les éléments clés de niveau C (ATR maintenu 3s, ATR-roulade, Rondade, Roulade arrière piquée à l'ATR, Équerre 3s) au sein d'un enchaînement fluide et rythmé.",
                sessions: [
                    {{ num: 1, title: "Évaluation Diagnostique & Contrat de Difficulté B / C", obj: "Évaluer la maîtrise de l'alignement vertical renversé et définir le contrat d'éléments B et C pour le cycle.", intro: "12 min : Échauffement articulaire spécifique, gainage dynamique et gammes acrobatiques A/B.", sitRef: "Passage diagnostique d'un enchaînement de 5 éléments incluant ATR et Roue + atelier test sur Rondade et ATR-roulade.", cr: "Alignement vertical Mains-Épaules-Bassin-Pieds et tonicité axiale.", cs: "Établir sa fiche contrat individuelle avec au moins 2 à 3 éléments C visés.", calme: "Analyse biomécanique des critères du niveau C." }},
                    {{ num: 2, title: "De l'ATR Passager (B) à l'ATR Maintenu 3s & ATR-Roulade Avant (C)", obj: "Stabiliser l'ATR immobile pendant 3 secondes ou enchaîner l'ATR en roulade avant par flexion contrôlée des bras et rentrée de la tête.", intro: "12 min : Gainage en cuillère, ouverture bras-tronc et ATR au mur.", sitRef: "Atelier avec pareur latéral : monter à l'ATR vertical, stabiliser 2 à 3 secondes en rétroversion du bassin, puis rentrer le menton sur le sternum et fléchir les coudes pour déposer la nuque et rouler.", cr: "Atteindre la verticale complète AVANT de fléchir les bras et rentrer la tête.", cs: "Réussir 3 ATR-roulade avant (C) contrôlés sans chute lourde du dos.", calme: "Décompression cervicale et étirements des poignets." }},
                    {{ num: 3, title: "De la Roue (B) à la Rondade avec Courbure (Courbette) & Rebond (C)", obj: "Réunir les jambes à la verticale au-dessus des appuis manuels et fouetter les pieds au sol (courbette) pour rebondir haut vers l'arrière.", intro: "12 min : Éducatifs de « courbette » depuis un plinthe/contre-haut de tapis.", sitRef: "1) Courbette : départ en ATR sur un tapis surélevé, fouetter les 2 pieds joints au sol en poussant fort sur les épaules ; 2) Rondade complète avec pose des mains en T, réunion des jambes à 12h et saut d'extension vertical à l'arrivée.", cr: "Poser la 2ème main doigts tournés vers la 1ère (en T), réunir les jambes AVANT la verticale et rebondir bras aux oreilles.", cs: "Réussir 3 rondades sur 4 avec arrivée pieds joints et rebond vertical équilibré.", calme: "Analyse vidéo/visuelle de la réunion des jambes." }},
                    {{ num: 4, title: "Rotations Arrière de Niveau C : Roulade Arrière Jambes Tendues & Piquée à l'ATR", obj: "Transformer l'énergie de bascule arrière en élévation verticale du bassin par une extension explosive des bras (« piqué à l'ATR »).", intro: "12 min : Bascules dorsales dynamiques avec poussée de bras et gainage.", sitRef: "Atelier progressif avec parade double : bascule arrière rapide, fermeture tronc-jambes puis ouverture explosive hanche + poussée maximale des bras près des oreilles pour passer par l'ATR.", cr: "Synchroniser l'ouverture violente des jambes vers le plafond avec la poussée verticale des bras.", cs: "Valider 3 roulades arrière jambes tendues serrées ou piquées à l'ATR passager.", calme: "Étirements de la chaîne postérieure et de la nuque." }},
                    {{ num: 5, title: "Éléments de Force & Souplesse Niveau C : Équerre 3s, Pont Debout & Saut Grand Écart", obj: "Maîtriser un élément de maintien C (Équerre 3s ou Pont départ debout) et un saut gymnique C de grande amplitude.", intro: "12 min : Préparation musculaire abdominale/psoas et souplesse active.", sitRef: "Atelier 1 : Équerre jambes écartées ou groupées sur parallettes/tapis tenue 3s ; Atelier 2 : Descente en pont depuis la station debout (avec parade) ; Atelier 3 : Saut en grand écart en l'air ou Saut cambré 1/2 tour.", cr: "Verrouillage scapulaire en appui manuel (épaules basses) et tenue immobile 3s.", cs: "Valider 1 maintien C (3s) + 1 saut C avec amplitude maximale.", calme: "Étirement des fléchisseurs de hanche et du dos." }},
                    {{ num: 6, title: "Séries Acrobatiques : Enchaîner Rondade + Saut / Rotation Arrière", obj: "Utiliser l'énergie cinétique de la rondade pour enchaîner immédiatement un saut cambré, un saut 1/2 tour ou une roulade arrière jambes tendues.", intro: "12 min : Échauffement dynamique et séries de courbettes-rebonds.", sitRef: "Diagonale ou longueur acrobatique : Course d'élan étalonnée (3 pas) + Sursaut + Rondade + Saut d'extension cambré (ou Saut 1/2 tour + Roulade avant plombée).", cr: "Aucun temps d'arrêt entre la pose des pieds de la rondade et l'impulsion du second élément.", cs: "Réussir 3 séries acrobatiques liées sur 4 avec réception finale pilée.", calme: "Récupération active et hydratation." }},
                    {{ num: 7, title: "Composition Chorégraphique, Rythme & Occupation de l'Espace", obj: "Construire un enchaînement contrasté alternant temps forts (séries acrobatiques rapides) et temps calmes (maintiens 3s et liaisons chorégraphiques).", intro: "12 min : Travail de tenue posturale, port de tête et déplacements sur demi-pointes.", sitRef: "Travail sur la totalité de l'enchaînement (6 éléments B/C) en intégrant 2 changements de rythme et 2 liaisons gymniques (pivot 360°, pas chassés croisés).", cr: "Fluidité totale : zéro pas de marche ordinaire du salut initial au salut final.", cs: "Réaliser son enchaînement complet sans rupture de rythme.", calme: "Feedback esthétique du juge E." }},
                    {{ num: 8, title: "Affinage Technique & Chasse aux Déductions du Jury E (-0,1 / -0,3 pt)", obj: "Purifier l'exécution segmentaire (pointes de pieds, genoux tendus, alignement des bras) pour maximiser la Note E.", intro: "12 min : Échauffement autonome dirigé par les élèves.", sitRef: "Passages individuels devant un binôme de Juges E qui signalent chaque micro-faute (jambes fléchies, écart à l'ATR, réception déséquilibrée) pour correction immédiate.", cr: "Chercher la « réception pilée » (bloquée 2s pieds joints avant le salut).", cs: "Obtenir une Note E supérieure à 8,5 / 10 (ou moins de 1,0 pt de déduction).", calme: "Validation définitive de la fiche projet." }},
                    {{ num: 9, title: "Compétition Blanche & Arbitrage Officiel (Code FIG / Code EPS Maroc)", obj: "Vivre une répétition générale en conditions officielles d'examen et officier comme Président du Jury D et Juge E.", intro: "12 min : Échauffement officiel en autonomie.", sitRef: "Passage complet noté sur 20 points avec affichage de la Note D, de la Note E et de la note de rôles sociaux.", cr: "Gestion du stress, précision technique et rigueur du jugement.", cs: "Validation complète du projet d'enchaînement B/C.", calme: "Derniers conseils individuels." }},
                    {{ num: 10, title: "Séance 10 : Évaluation Sommative Officielle sur 20 Points (OP Maroc)", obj: "Évaluer la maîtrise de l'enchaînement (Difficulté + Exécution/Composition), les connaissances et le co-jugement officiel.", intro: "12 min : Échauffement autonome complet.", sitRef: "Passage sommatif officiel devant le jury + évaluation des rôles d'officiels (Juge D, Juge E, Pareur).", cr: "Exécution conforme au Code de Pointage scolaire marocain.", cs: "Attribution de la note sommative sur 20 points.", calme: "Clôture et bilan du cycle." }}
                ]
            }},
            "N4": {{
                badge: "Niveau 4 — Élite / ASS (Enchaînement C/D : Lune, Rondade-Flip, ATR 3s & Jury FIG)",
                diagnostique: "Élève doté d'une excellente maîtrise corporelle (ATR, Rondade, Roue acquis), capable d'engager des éléments aériens et de renversement de niveau C et D (Lune, Souplesse, Rondade-Flip, Salto avant avec parade/tremplin, Équerre jambes tendues).",
                objCycle: "Concevoir, maîtriser et juger un enchaînement de haut niveau scolaire (6 éléments C et D) combinant virtuosité acrobatique (séries liées), amplitude maximale et perfection d'exécution selon le Code FIG.",
                sessions: [
                    {{ num: 1, title: "Diagnostic Élite & Planification Stratégique du Code D + E", obj: "Évaluer le répertoire C/D de l'élève et optimiser le rapport Prise de risque (Note D) / Maîtrise d'exécution (Note E).", intro: "12 min : Préparation physique spécifique gymnique (gainage dynamique, pliométrie et mobilité).", sitRef: "Test des éléments C et D en ateliers sécurisés (ATR 3s, Rondade, Lune, Équerre) + calcul stratégique de la fiche projet.", cr: "Ne retenir en difficulté D que les éléments réussis au moins 3 fois sur 4 sans chute (-1,0 pt).", cs: "Fiche projet C/D établie et sécurisée.", calme: "Rappel des règles de sécurité active sur les éléments D." }},
                    {{ num: 2, title: "Renversement Avant Dynamique : La Lune (Mains-Pieds — Niveau D)", obj: "Transformer une course d'élan et un sursaut en renversement avant rapide par répulsion scapulaire (passage par l'ATR et réception debout courbure dorsale).", intro: "12 min : Échauffement poignets/épaules/dos + éducatifs de répulsion scapulaire à l'ATR.", sitRef: "Atelier Lune avec gros tapis de réception et double parade : 1) ATR avec impulsion scapulaire et réception dos plat sur gros tapis ; 2) Lune complète avec fouetté de la jambe libre et poussée explosive des épaules.", cr: "Garder les bras verrouillés aux oreilles, pousser le sol avec les épaules à la verticale et garder la tête en arrière à la réception.", cs: "Réussir 3 Lunes sur 4 avec réception debout équilibrée.", calme: "Étirement compensatoire du rachis lombaire (posture de l'enfant)." }},
                    {{ num: 3, title: "Série Acrobatique Arrière : Rondade + Saut Cambré / Flip-Flap (C/D)", obj: "Enchaîner une rondade longue et rapide avec un renversement arrière dynamique (ou saut cambré haute amplitude) avec parade.", intro: "12 min : Courbettes dynamiques et éducatifs de déséquilibre arrière sur tapis mousse.", sitRef: "Atelier sécurisé avec double parade (main au dos + main sous la cuisse) : Rondade équilibrée en léger déséquilibre arrière + impulsion jambes-bras vers l'arrière.", cr: "Ne pas casser les genoux vers l'avant en sortie de rondade, projeter les bras aux oreilles.", cs: "Réussir la série acrobatique liée avec amplitude et réception stabilisée.", calme: "Récupération et analyse biomécanique." }},
                    {{ num: 4, title: "Perfectionnement de l'ATR (Maintenu 3s, Valse 1/2 tour, Piqué Arrière — C/D)", obj: "Maîtriser la verticale renversée sous toutes ses formes : entrée piquée arrière, tenue 3 secondes et sortie contrôlée.", intro: "12 min : Gainage isométrique avancé et éducatifs d'alignement à l'ATR.", sitRef: "Travail de haute précision : Roulade arrière piquée à l'ATR maintenu 2s (D) ou ATR maintenu 3s suivi d'une valse 1/2 tour sur les mains ou d'une roulade avant jambes tendues.", cr: "Ouverture complète de l'angle bras-tronc (180°) et rétroversion pelvienne stricte.", cs: "Valider l'élément d'ATR C/D avec zéro déduction d'alignement.", calme: "Relâchement articulaire des poignets." }},
                    {{ num: 5, title: "Éléments de Force Pure & Souplesse Active (Équerre Jambes Tendues / Souplesse — C/D)", obj: "Tenir une Équerre jambes tendues serrées 3s (ou montée en force au trépied/ATR) ou réaliser une souplesse avant/arrière.", intro: "12 min : Activation du psoas, des abdominaux et mobilité rachidienne.", sitRef: "Atelier différencié Force / Souplesse selon le profil de l'élève : maintien strict de 3 secondes chronométrées par le Juge E.", cr: "Bras tendus, épaules basses, jambes parfaitement horizontales et pointes tirées.", cs: "Validation des 3 secondes sans tremblement ni flexion parasite.", calme: "Étirements PNF doux." }},
                    {{ num: 6, title: "Combinaison de Sauts Gymniques & Pirouettes (Niveau C/D)", obj: "Enchaîner deux sauts gymniques de forme différente (ex. Saut grand écart + Saut droit 1 tour 360°) avec élévation maximale.", intro: "12 min : Gammes de rebonds pliométriques et tours en l'air.", sitRef: "Diagonale chorégraphique et gymnique : liaison directe de 2 sauts gymniques C/D avec fixation finale immobile 2s.", cr: "Hauteur d'envol, précision des angles d'ouverture (180° en grand écart) et réception pilée.", cs: "Valider la série gymnique sans perte d'axe.", calme: "Étirement des membres inférieurs." }},
                    {{ num: 7, title: "Architecture de l'Enchaînement de Compétition (Aller-Diagonale-Retour)", obj: "Assembler les 6 éléments C et D en un enchaînement complet de 45 à 60 secondes optimisant l'occupation spatiale et la récupération.", intro: "12 min : Échauffement complet autonome.", sitRef: "Passage intégral : Longueur 1 (Série acrobatique D) → Maintien C/D (3s) → Longueur 2 (Série de sauts C + Renversement C/D) → Finale acrobatique + Salut.", cr: "Placer l'élément de maintien de 3 secondes au milieu de l'enchaînement pour contrôler son souffle avant la série finale.", cs: "Enchaînement complet réalisé dans le temps imparti avec fluidité.", calme: "Débriefing stratégique avec le jury." }},
                    {{ num: 8, title: "Polissage Artistique & Exigence « Zéro Déduction » (Code FIG)", obj: "Éliminer toute faute d'exécution (-0,1 / -0,3 pt) sur les réceptions, les alignements et les liaisons.", intro: "12 min : Routine personnelle de préparation mentale et physique.", sitRef: "Passages devant un jury de 4 juges E spécialisés (Juge Alignement, Juge Réception, Juge Maintien 3s, Juge Artistique/Rythme).", cr: "Réception « collée » (stuck landing) sur la dernière série acrobatique.", cs: "Obtenir une Note E supérieure à 9,0 / 10.", calme: "Visualisation mentale de l'enchaînement." }},
                    {{ num: 9, title: "Compétition Officielle Type Bac Sport / ASS & Présidence de Jury FIG", obj: "Réaliser sa performance maximale sous pression et présider une table de jugement officielle D + E.", intro: "12 min : Échauffement officiel minuté.", sitRef: "Compétition complète avec dépôt des fiches projets, appel officiel au praticable, signal vert des 30 secondes et affichage immédiat du score D + E.", cr: "Maîtrise émotionnelle et exemplarité technique.", cs: "Validation du contrat élite C/D.", calme: "Analyse des feuilles de match du jury." }},
                    {{ num: 10, title: "Séance 10 : Évaluation Sommative Officielle sur 20 Points (Bac / OP Maroc)", obj: "Valider l'excellence motrice, conceptuelle et méthodologique sur l'épreuve de Gymnastique au Sol.", intro: "12 min : Échauffement autonome.", sitRef: "Passage sommatif officiel devant le jury d'examen + évaluation de la compétence de Juge-Arbitre FIG.", cr: "Virtuosité, tenue esthétique et justesse de jugement.", cs: "Attribution de la note finale sur 20 points.", calme: "Bilan final du cycle." }}
                ]
            }}
        }};

        const GRIDS_DATA = {{
            "G1": {{
                title: "FICHE INDIVIDUELLE DE PROJET D'ENCHAÎNEMENT & CO-JUGEMENT EN QUATUOR (D + E)",
                subtitle: "Outil pédagogique d'auto-programmation et d'évaluation formative par les pairs (Gymnaste · Pareur · Juge D · Juge E)",
                html: `
                    <div class="a4-pedago-box">
                        <p><strong>Mode d'emploi sur le terrain :</strong> Dès la séance 6, chaque élève compose son enchaînement de <strong>5 à 6 éléments</strong> dans l'ordre exact de réalisation (Aller puis Retour) en respectant la formule de son niveau scolaire (ex. <strong>1AC : 4A+1B</strong> · <strong>3AC : 2A+3B+1C</strong> · <strong>2Bac : 3C+3D</strong>). Pendant son passage, le <strong>Juge D</strong> entoure les éléments réussis et le <strong>Juge E</strong> coche les déductions d'exécution.</p>
                    </div>
                    <div style="border:1px solid #0f172a;padding:0.65rem 0.9rem;margin-bottom:0.85rem;background:#f8fafc;font-size:0.82rem;display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;">
                        <div><strong>Nom &amp; Prénom du Gymnaste :</strong> .................................</div>
                        <div><strong>Classe / Niveau :</strong> ............... (Formule : ...............)</div>
                        <div><strong>Pareur de Sécurité :</strong> .......................................</div>
                    </div>
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th style="width:10%;">Ordre &amp; Sens</th>
                                <th style="width:28%;">Nom Exact de l'Élément Choisi</th>
                                <th style="width:16%;">Famille Gymnique<br>(Rotation / ATR / Maintien / Saut)</th>
                                <th style="width:10%;">Difficulté Prévue<br>(A / B / C / D)</th>
                                <th style="width:14%;">Validation Juge D<br>(Réussi ✓ / Refusé ✗)</th>
                                <th style="width:22%;">Déductions Juge E<br>(-0,1 pt / -0,3 pt / -0,5 pt / Chute -1,0 pt)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>Salut Initial</strong></td><td>Présentation face au jury, bras en V (2s)</td><td>Protocole FIG</td><td>Obligatoire</td><td>[ &nbsp; ] Oui &nbsp; [ &nbsp; ] Oubli (-0,3)</td><td>Tenue : .......................................</td></tr>
                            <tr><td><strong>Élément 1 (Aller)</strong></td><td>&nbsp;<br>&nbsp;</td><td></td><td></td><td></td><td>[ ] -0,1 &nbsp; [ ] -0,3 &nbsp; [ ] -0,5 &nbsp; [ ] -1,0</td></tr>
                            <tr><td><strong>Élément 2 (Aller)</strong></td><td>&nbsp;<br>&nbsp;</td><td></td><td></td><td></td><td>[ ] -0,1 &nbsp; [ ] -0,3 &nbsp; [ ] -0,5 &nbsp; [ ] -1,0</td></tr>
                            <tr><td><strong>Élément 3 (Milieu)</strong></td><td><em>(Ex. Maintien tenu 3s : 1001-1002-1003)</em><br>&nbsp;</td><td></td><td></td><td>[ ] 3s tenues &nbsp; [ ] &lt;3s</td><td>[ ] -0,1 &nbsp; [ ] -0,3 &nbsp; [ ] -0,5 &nbsp; [ ] -1,0</td></tr>
                            <tr><td><strong>Liaison / Pivot</strong></td><td>Changement de direction codifié (Fin de piste)</td><td>Liaison Chorégraphique</td><td>Exigence</td><td>[ &nbsp; ] Fluide &nbsp; [ &nbsp; ] Arrêt</td><td>[ ] Marche parasite (-0,3 pt)</td></tr>
                            <tr><td><strong>Élément 4 (Retour)</strong></td><td>&nbsp;<br>&nbsp;</td><td></td><td></td><td></td><td>[ ] -0,1 &nbsp; [ ] -0,3 &nbsp; [ ] -0,5 &nbsp; [ ] -1,0</td></tr>
                            <tr><td><strong>Élément 5 (Retour)</strong></td><td>&nbsp;<br>&nbsp;</td><td></td><td></td><td></td><td>[ ] -0,1 &nbsp; [ ] -0,3 &nbsp; [ ] -0,5 &nbsp; [ ] -1,0</td></tr>
                            <tr><td><strong>Élément 6 (Finale)</strong></td><td><em>(Réception pilée 2s pieds joints)</em><br>&nbsp;</td><td></td><td></td><td></td><td>[ ] -0,1 &nbsp; [ ] -0,3 &nbsp; [ ] -0,5 &nbsp; [ ] -1,0</td></tr>
                            <tr><td><strong>Salut Final</strong></td><td>Salut face au jury avant de quitter le tapis</td><td>Protocole FIG</td><td>Obligatoire</td><td>[ &nbsp; ] Oui &nbsp; [ &nbsp; ] Oubli (-0,3)</td><td>Sortie de tapis : [ ] -0,1 &nbsp; [ ] -0,3</td></tr>
                        </tbody>
                    </table>
                    <div style="margin-top:0.85rem;border:1px solid #0f172a;padding:0.7rem;background:#faf5ff;font-size:0.82rem;display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem;">
                        <div><strong>Bilan Juge D (Difficulté) :</strong><br>Total éléments validés : ....... / ....... pts<br>Signature Juge D : .......................</div>
                        <div><strong>Bilan Juge E (Exécution) :</strong><br>Total déductions : - ....... pts<br>Signature Juge E : .......................</div>
                        <div><strong>Note Finale Produit/Processus :</strong><br><strong style="font-size:1rem;color:#7c3aed;">............ / 12 pts (ou / 14 pts)</strong></div>
                    </div>
                `
            }},
            "G2": {{
                title: "GRILLE OFFICIELLE D'ÉVALUATION SOMMATIVE COLLÈGE (1AC – 2AC – 3AC) — OP 2009",
                subtitle: "Barème Officiel Collège : Habiletés Motrices (12 pts) + Connaissances Conceptuelles (3 pts) + Rôles Sociaux / Parade & Jugement (5 pts) = /20",
                html: `
                    <div class="a4-pedago-box">
                        <p><strong>Référentiel Officiel MENPS (OP Août 2009 — Collège) :</strong> La note motrice sur <strong>12 points</strong> additionne la <strong>Note de Difficulté D (sur 6 points)</strong> selon la formule du niveau scolaire (<strong>1AC : 4A+1B</strong> · <strong>2AC : 3A+2B</strong> · <strong>3AC : 2A+3B+1C</strong>) et la <strong>Note d'Exécution &amp; Composition E (sur 6 points)</strong>.</p>
                    </div>
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th style="width:24%;">Composante Évaluée</th>
                                <th style="width:36%;">Barème &amp; Indicateurs de Difficulté (D) et d'Exécution (E)</th>
                                <th style="width:28%;">Critères de Notation &amp; Déductions</th>
                                <th style="width:12%;">Note</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>1. Note de Difficulté (Jury D)<br>(sur 6 points)</strong></td>
                                <td>
                                    • <strong>1ère AC (Contrat 4A + 1B = 6 pts) :</strong> Chaque A = 1,0 pt · Le B = 2,0 pts.<br>
                                    • <strong>2ème AC (Contrat 3A + 2B = 6 pts) :</strong> Chaque A = 1,0 pt · Chaque B = 1,5 pt.<br>
                                    • <strong>3ème AC (Contrat 2A + 3B + 1C = 6 pts) :</strong> A = 0,5 pt · B = 1,0 pt · C = 2,0 pts.
                                </td>
                                <td>
                                    • Élément chuté ou réalisé avec l'aide physique du pareur = <strong>0 pt</strong> en difficulté.<br>
                                    • Maintien tenu moins de 3s = déclassé au niveau inférieur.
                                </td>
                                <td><strong>....... / 6 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>2. Note d'Exécution &amp; Composition (Jury E)<br>(sur 6 points)</strong></td>
                                <td>
                                    • <strong>Composition &amp; Espace (2 pts) :</strong> Salut initial/final (0,5 pt), présence de 3 familles minimum (0,5 pt), logique Aller-Retour sans marche parasite (1,0 pt).<br>
                                    • <strong>Capital d'Exécution Segmentaire (4 pts) :</strong> Départ à 4,0 pts diminué des fautes d'exécution.
                                </td>
                                <td>
                                    • Petite faute (pied flex, léger déséquilibre) : <strong>-0,10 pt</strong><br>
                                    • Faute moyenne (jambes fléchies/écartées) : <strong>-0,30 pt</strong><br>
                                    • Grosse faute ou arrêt complet : <strong>-0,50 pt</strong><br>
                                    • Chute au sol : <strong>-1,00 pt</strong>
                                </td>
                                <td><strong>....... / 6 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>3. Connaissances Conceptuelles &amp; Code<br>(sur 3 points)</strong></td>
                                <td>
                                    • Connaît la classification A/B/C des éléments de sa fiche projet (1 pt).<br>
                                    • Connaît les critères biomécaniques de sécurité (menton-poitrine, gainage, 3s) (1 pt).<br>
                                    • Maîtrise le barème des déductions du Jury E (1 pt).
                                </td>
                                <td>Évaluation orale rapide lors du dépôt de la fiche projet ou en table de jury.</td>
                                <td><strong>....... / 3 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>4. Compétences Comportementales &amp; Rôles Sociaux<br>(sur 5 points)</strong></td>
                                <td>
                                    • <strong>Rôle de Pareur de sécurité (2 pts) :</strong> Placement latéral vigilant, posture active.<br>
                                    • <strong>Rôle de Juge D / Juge E (2 pts) :</strong> Remplit la fiche de jugement avec justesse et compte « 1001-1002-1003 ».<br>
                                    • <strong>Respect du matériel &amp; Tenue (1 pt) :</strong> Aménagement des tapis sans interstice.
                                </td>
                                <td>Observation continue sur le cycle et lors de la séance sommative.</td>
                                <td><strong>....... / 5 pts</strong></td>
                            </tr>
                        </tbody>
                    </table>
                `
            }},
            "G3": {{
                title: "GRILLE OFFICIELLE D'ÉVALUATION SOMMATIVE LYCÉE & BAC (TC – 1BAC – 2BAC) — OP 2007",
                subtitle: "Barème Officiel Lycée Qualifiant : Habiletés Motrices (14 pts) + Connaissances (3 pts) + Rôles Sociaux / Jury FIG (3 pts) = /20",
                html: `
                    <div class="a4-pedago-box">
                        <p><strong>Référentiel Officiel MENPS (OP 2007 — Lycée Qualifiant &amp; Examen du Bac) :</strong> La note motrice sur <strong>14 points</strong> se décompose en <strong>Note de Difficulté D (sur 7 points)</strong> selon le contrat du niveau (<strong>TC : 3B+2C</strong> · <strong>1Bac : 2B+3C+1D</strong> · <strong>2Bac : 3C+3D</strong>) et <strong>Note d'Exécution, Amplitude &amp; Composition E (sur 7 points)</strong>.</p>
                    </div>
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th style="width:24%;">Rubrique Officielle OP 2007</th>
                                <th style="width:38%;">Barème &amp; Contrat de Difficulté (TC / 1Bac / 2Bac)</th>
                                <th style="width:26%;">Critères d'Exécution FIG &amp; Déductions</th>
                                <th style="width:12%;">Note</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>1. Note de Difficulté (Jury D)<br>(sur 7 points)</strong></td>
                                <td>
                                    • <strong>Tronc Commun (Contrat 3B + 2C = 7 pts) :</strong> B = 1,0 pt · C = 2,0 pts.<br>
                                    • <strong>1ère Bac (Contrat 2B + 3C + 1D = 7 pts) :</strong> B = 0,75 pt · C = 1,25 pt · D = 1,75 pt.<br>
                                    • <strong>2ème Bac (Contrat 3C + 3D = 7 pts) :</strong> C = 1,0 pt · D = 1,33 pt (ou bonification +0,5 pt pour série acrobatique liée C+C ou C+D).
                                </td>
                                <td>
                                    • Obligation de couvrir au moins <strong>3 familles gymniques différentes</strong> (-0,5 pt par famille manquante).<br>
                                    • Fiche projet obligatoire déposée au jury avant l'appel.
                                </td>
                                <td><strong>....... / 7 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>2. Note d'Exécution, Amplitude &amp; Composition (Jury E)<br>(sur 7 points)</strong></td>
                                <td>
                                    • <strong>Composition, Rythme &amp; Espace (2 pts) :</strong> Occupation Aller-Diagonale-Retour (0,75 pt), liaisons chorégraphiques sans marche (0,75 pt), salut et présence scénique (0,5 pt).<br>
                                    • <strong>Qualité Technique &amp; Amplitude (5 pts) :</strong> Capital de 5,0 pts diminué des déductions standardisées FIG.
                                </td>
                                <td>
                                    • Petite faute (alignement, pointe) : <strong>-0,10 pt</strong><br>
                                    • Faute moyenne (flexion, manque d'ouverture) : <strong>-0,30 pt</strong><br>
                                    • Grosse faute (grand pas de réception) : <strong>-0,50 pt</strong><br>
                                    • Chute ou appui des mains à la réception : <strong>-1,00 pt</strong>
                                </td>
                                <td><strong>....... / 7 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>3. Connaissances Réglementaires &amp; Biomécaniques (sur 3 points)</strong></td>
                                <td>Maîtrise du Code de Pointage (calcul D + E, valeur des éléments A/B/C/D, règles du maintien 3s et des sorties de praticable) et justification de son projet.</td>
                                <td>Validation écrite sur la fiche projet et orale à la table du jury.</td>
                                <td><strong>....... / 3 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>4. Rôles Sociaux : Jury D/E &amp; Sécurité Active (sur 3 points)</strong></td>
                                <td>Présidence de la table de jugement (Juge D ou Juge E avec décompte vocal des 3s), maîtrise des parades actives sur ATR/Lune/Rondade et autonomie d'échauffement.</td>
                                <td>Justesse de l'écart de notation (&lt; 0,5 pt avec le professeur).</td>
                                <td><strong>....... / 3 pts</strong></td>
                            </tr>
                        </tbody>
                    </table>
                `
            }},
            "G4": {{
                title: "GRILLE D'ÉVALUATION ÉLÈVE DISPENSÉ TEMPORAIRE / PRÉSIDENT DU JURY D+E & SÉCURITÉ (/20)",
                subtitle: "Évaluation officielle sur 20 points d'un élève inapte partiel ou dispensé temporaire en cycle de Gymnastique au Sol",
                html: `
                    <div class="a4-pedago-box">
                        <p><strong>Cadre Réglementaire MENPS :</strong> Un élève dispensé de pratique acrobatique en Gymnastique au Sol est évalué sur 20 points dans les fonctions officielles de <strong>Président du Jury Difficulté (D), Juge d'Exécution (E), Chronométreur des maintiens (3s) et Responsable de la Sécurité Passive des Tapis</strong>.</p>
                    </div>
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th>Domaine d'Évaluation</th>
                                <th>Indicateurs Observables en Séance</th>
                                <th>Barème</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>1. Jugement Officiel de la Difficulté (Jury D)</strong></td>
                                <td>Vérifie la conformité des fiches projets déposées, reconnaît en temps réel si l'élément réalisé correspond au niveau annoncé (A, B, C ou D) ou s'il doit être déclassé, et calcule la Note D sans erreur.</td>
                                <td><strong>....... / 6 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>2. Jugement de l'Exécution (Jury E) &amp; Chronométrage des Maintiens</strong></td>
                                <td>Compte à haute voix « 1001 - 1002 - 1003 : Validé ! » sur chaque élément statique (Planche, Chandelle, ATR, Équerre) et relève avec précision les déductions (-0,1 / -0,3 / -0,5 / -1,0 pt).</td>
                                <td><strong>....... / 6 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>3. Connaissances du Code FIG &amp; Biomécanique des Parades</strong></td>
                                <td>Connaît le catalogue des 4 familles gymniques, les critères de réussite de l'ATR, de la Roue et de la Rondade, ainsi que le placement exact du pareur sur chaque atelier.</td>
                                <td><strong>....... / 4 pts</strong></td>
                            </tr>
                            <tr>
                                <td><strong>4. Responsabilité Matérielle, Sécurité Passive &amp; Assiduité</strong></td>
                                <td>Présence en tenue, supervise l'alignement jointif des tapis sarneige avant chaque rotation d'atelier, appelle les gymnastes dans l'ordre et donne le signal vert de départ.</td>
                                <td><strong>....... / 4 pts</strong></td>
                            </tr>
                        </tbody>
                    </table>
                `
            }}
        }};

        let currentSchoolLevel = "1AC";
        let currentPracticeLevel = "N1";
        let currentDocMode = "cycle";
        let currentSessionFilter = "ALL";
        let currentGridId = "G1";

        function buildCycleHTML(lvlKey, pracKey) {{
            const lvl = SCHOOL_LEVELS[lvlKey];
            const prac = PRACTICE_PROFILES[pracKey];
            let rows = "";
            prac.sessions.forEach(s => {{
                rows += `
                    <tr>
                        <td style="font-weight:800;text-align:center;background:#f8fafc;">Séance ${{s.num}}</td>
                        <td><strong>${{s.title}}</strong><br><span style="color:#475569;font-size:0.78rem;"><strong>Objectif :</strong> ${{s.obj}}</span></td>
                        <td>${{s.sitRef}}</td>
                        <td><strong>CR :</strong> ${{s.cr}}<br><strong style="color:#006233;">CS :</strong> ${{s.cs}}</td>
                    </tr>
                `;
            }});

            return `
                <div class="a4-official-Banner">
                    <div class="a4-banner-left">
                        ROYAUME DU MAROC<br>
                        Ministère de l'Éducation Nationale,<br>du Préscolaire et des Sports (MENPS)<br>
                        <strong>Éducation Physique et Sportive (EPS)</strong>
                    </div>
                    <div class="a4-banner-center">
                        <div class="a4-doc-type">PROJET PRÉVISIONNEL DE CYCLE (10 SÉANCES)</div>
                        <div class="a4-doc-title">APS : GYMNASTIQUE AU SOL · ${{lvl.label}}</div>
                        <div style="font-size:0.76rem;font-weight:800;color:#006233;margin-top:0.2rem;">${{prac.badge}}</div>
                    </div>
                    <div class="a4-banner-right">
                        <strong>Référentiel Officiel :</strong><br>
                        ${{lvl.ref}}<br>
                        <strong>Code FIG &amp; A/B/C/D EPS</strong><br>
                        Portail : ProfEPS.ma
                    </div>
                </div>

                <div class="a4-meta-grid">
                    <div class="a4-meta-cell"><strong>APS Support</strong>Gymnastique au Sol (Individuel &amp; Quatuor)</div>
                    <div class="a4-meta-cell"><strong>Niveau Scolaire</strong>${{lvl.label}}</div>
                    <div class="a4-meta-cell"><strong>Niveau de Pratique</strong>${{pracKey}} (${{prac.badge.split('—')[1].trim()}})</div>
                    <div class="a4-meta-cell"><strong>Volume Horaire</strong>10 Séances d'1h (ou 2h)</div>
                </div>

                <div class="a4-pedago-box">
                    <p><strong>1. Objectif Terminal d'Intégration (OTI) :</strong> ${{lvl.oti}}</p>
                    <p><strong>2. Objectif Terminal du Cycle (OTC — Gymnastique au Sol) :</strong> ${{lvl.otc}}</p>
                    <p><strong>3. Comportement Initial Diagnostiqué (${{pracKey}}) :</strong> ${{prac.diagnostique}}</p>
                    <p><strong>4. Transformation Visée en Fin de Cycle :</strong> ${{prac.objCycle}}</p>
                    <p><strong>5. Situation de Référence &amp; Barème Officiel (/20) :</strong> ${{lvl.situationRef}} — <em>${{lvl.bareme}}</em></p>
                </div>

                <table class="a4-table">
                    <thead>
                        <tr>
                            <th style="width:10%;">Séance</th>
                            <th style="width:28%;">Thème &amp; Objectif Opérationnel de Séance</th>
                            <th style="width:34%;">Situation d'Apprentissage / Situation de Référence</th>
                            <th style="width:28%;">Critères de Réalisation (CR) &amp; Critères de Réussite (CS)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${{rows}}
                    </tbody>
                </table>

                <div style="margin-top:1.15rem;display:flex;justify-content:space-between;font-size:0.76rem;font-weight:700;color:#475569;border-top:1px solid #cbd5e1;padding-top:0.65rem;">
                    <span>Signature de l'Enseignant(e) d'EPS : .................................</span>
                    <span>Visa de Monsieur l'Inspecteur Pédagogique : .................................</span>
                    <span>Cachet de l'Administration : .................................</span>
                </div>
            `;
        }}

        function buildFichesHTML(lvlKey, pracKey, sessFilter) {{
            const lvl = SCHOOL_LEVELS[lvlKey];
            const prac = PRACTICE_PROFILES[pracKey];
            const sessionsToRender = (sessFilter === "ALL")
                ? prac.sessions
                : [prac.sessions[parseInt(sessFilter, 10)]];

            let fichesBlocks = "";
            sessionsToRender.forEach(s => {{
                fichesBlocks += `
                    <div class="fiche-block">
                        <div class="fiche-header-bar">
                            <span>FICHE PÉDAGOGIQUE DE SÉANCE N° ${{s.num}} / 10 — GYMNASTIQUE AU SOL (${{lvlKey}} · ${{pracKey}})</span>
                            <span>Durée : 55 à 60 min · Effectif : 36–44 élèves (4 ateliers)</span>
                        </div>
                        <div style="padding:0.9rem 1.1rem;">
                            <p style="margin-bottom:0.4rem;font-size:0.86rem;"><strong>Thème de la Séance :</strong> ${{s.title}}</p>
                            <p style="margin-bottom:0.65rem;font-size:0.84rem;color:#7c3aed;"><strong>Objectif Opérationnel :</strong> ${{s.obj}}</p>
                            <table class="a4-table" style="margin-top:0.35rem;">
                                <thead>
                                    <tr>
                                        <th style="width:16%;">Phase &amp; Durée</th>
                                        <th style="width:46%;">Contenu Didactique, Ateliers &amp; Organisation Sécuritaire</th>
                                        <th style="width:38%;">Critères de Réalisation (CR), Réussite (CS) &amp; Parade</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>1. Partie Introductive<br>(10 à 12 min)</strong></td>
                                        <td>
                                            • Prise en main : appel, vérification des tenues (bijoux retirés, cheveux attachés) et alignement jointif des tapis sans interstice.<br>
                                            • <strong>Échauffement Spécifique :</strong> ${{s.intro}}
                                        </td>
                                        <td>
                                            • Mobilisation obligatoire de la nuque, des épaules et des poignets.<br>
                                            • Gainage tonique (« cuillère ») et réceptions équilibrées.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><strong>2. Partie Fondamentale<br>(35 à 38 min)</strong></td>
                                        <td>
                                            <strong>Dispositif Pédagogique &amp; Situation d'Apprentissage :</strong><br>
                                            ${{s.sitRef}}<br><br>
                                            <strong>Variables de Régulation Didactique :</strong><br>
                                            • <em>Simplification :</em> Utiliser un plan incliné (tremplin sous tapis), abaisser la hauteur de l'obstacle ou autoriser la parade active.<br>
                                            • <em>Complexification :</em> Exiger le départ et l'arrivée pieds joints, le maintien immobile 3s ou la liaison immédiate avec un second élément.
                                        </td>
                                        <td>
                                            <strong>Critères de Réalisation (Comment faire) :</strong><br>
                                            ${{s.cr}}<br><br>
                                            <strong style="color:#006233;">Critères de Réussite (Indicateur chiffré) :</strong><br>
                                            ${{s.cs}}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><strong>3. Partie Finale<br>(8 à 10 min)</strong></td>
                                        <td>
                                            • <strong>Retour au calme :</strong> ${{s.calme}}<br>
                                            • Bilan avec les Juges D et E, rangement collectif des tapis sarneige et annonce du thème de la séance suivante.
                                        </td>
                                        <td>
                                            • Participation active aux rôles de Pareur, Juge D et Juge E.<br>
                                            • Rangement ordonné des tapis par quatuor.
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
            }});

            return `
                <div class="a4-official-Banner">
                    <div class="a4-banner-left">
                        ROYAUME DU MAROC · MENPS<br>
                        <strong>Cahier des Fiches Pédagogiques EPS</strong><br>
                        APS : Gymnastique au Sol
                    </div>
                    <div class="a4-banner-center">
                        <div class="a4-doc-type">CAHIER DES FICHES DE SÉANCES DÉTAILLÉES</div>
                        <div class="a4-doc-title">${{lvl.label}}</div>
                        <div style="font-size:0.76rem;font-weight:800;color:#006233;margin-top:0.2rem;">${{prac.badge}}</div>
                    </div>
                    <div class="a4-banner-right">
                        <strong>Référentiel :</strong> ${{lvl.ref}}<br>
                        <strong>OTC :</strong> Enchaînement A/B/C/D &amp; Jury
                    </div>
                </div>
                ${{fichesBlocks}}
            `;
        }}

        function renderGymStudio() {{
            const container = document.getElementById("gymA4PreviewSheet");
            const sessBar = document.getElementById("gymSessionSelectorBar");
            if (!container) return;

            if (currentDocMode === "cycle") {{
                if (sessBar) sessBar.classList.remove("visible");
                container.innerHTML = buildCycleHTML(currentSchoolLevel, currentPracticeLevel);
            }} else {{
                if (sessBar) sessBar.classList.add("visible");
                container.innerHTML = buildFichesHTML(currentSchoolLevel, currentPracticeLevel, currentSessionFilter);
            }}
        }}

        function renderGymGrid() {{
            const gContainer = document.getElementById("gymGridA4Container");
            if (!gContainer) return;
            const g = GRIDS_DATA[currentGridId];
            gContainer.innerHTML = `
                <div class="a4-official-Banner">
                    <div class="a4-banner-left">
                        ROYAUME DU MAROC · MENPS<br>
                        <strong>Éducation Physique et Sportive</strong><br>
                        APS : Gymnastique au Sol
                    </div>
                    <div class="a4-banner-center">
                        <div class="a4-doc-type">DOCUMENT OFFICIEL D'OBSERVATION &amp; D'ÉVALUATION</div>
                        <div class="a4-doc-title">${{g.title}}</div>
                        <div style="font-size:0.75rem;font-weight:700;color:#006233;margin-top:0.2rem;">${{g.subtitle}}</div>
                    </div>
                    <div class="a4-banner-right">
                        <strong>OP 2009 &amp; OP 2007</strong><br>
                        Code FIG 2025–2028<br>
                        ProfEPS.ma
                    </div>
                </div>
                ${{g.html}}
            `;
        }}

        window.switchGymVolet = function(voletId) {{
            document.querySelectorAll(".volet-panel").forEach(p => p.classList.remove("active"));
            document.querySelectorAll(".volet-tab-btn").forEach(b => b.classList.remove("active"));
            const target = document.getElementById(voletId);
            if (target) target.classList.add("active");
            const btn = document.querySelector(`.volet-tab-btn[data-volet="${{voletId}}"]`);
            if (btn) btn.classList.add("active");
            window.scrollTo({{ top: 240, behavior: "smooth" }});
        }};

        window.selectGymSchoolLevel = function(lvl) {{
            currentSchoolLevel = lvl;
            document.querySelectorAll(".school-lvl-btn").forEach(b => {{
                b.classList.toggle("active", b.getAttribute("data-level") === lvl);
            }});
            renderGymStudio();
        }};

        window.selectGymPracticeLevel = function(prac) {{
            currentPracticeLevel = prac;
            document.querySelectorAll("#volet-studio .practice-btn").forEach(b => {{
                b.classList.toggle("active", b.getAttribute("data-practice") === prac);
            }});
            renderGymStudio();
        }};

        window.selectGymDocMode = function(mode) {{
            currentDocMode = mode;
            document.getElementById("btnModeCycle").classList.toggle("active", mode === "cycle");
            document.getElementById("btnModeFiches").classList.toggle("active", mode === "fiches");
            renderGymStudio();
        }};

        window.selectGymSessionFilter = function(sess) {{
            currentSessionFilter = String(sess);
            document.querySelectorAll("#gymSessionSelectorBar .sess-pill").forEach(b => {{
                b.classList.toggle("active", b.getAttribute("data-sess") === String(sess));
            }});
            renderGymStudio();
        }};

        window.selectGymGrid = function(gridId) {{
            currentGridId = gridId;
            document.querySelectorAll("#volet-grilles .practice-btn").forEach(b => {{
                b.classList.toggle("active", b.getAttribute("data-grid") === gridId);
            }});
            renderGymGrid();
        }};

        function triggerWordDownload(htmlBody, filename) {{
            const fullWordHTML = `
                <html xmlns:o="urn:schemas-microsoft-com:office:office"
                      xmlns:w="urn:schemas-microsoft-com:office:word"
                      xmlns="http://www.w3.org/TR/REC-html40">
                <head>
                    <meta charset="utf-8">
                    <title>${{filename}}</title>
                    <style>
                        @page {{ size: A4 landscape; margin: 1.2cm; }}
                        body {{ font-family: Arial, sans-serif; font-size: 10pt; color: #0f172a; line-height: 1.4; }}
                        table {{ width: 100%; border-collapse: collapse; margin-top: 8px; margin-bottom: 12px; }}
                        th {{ background-color: #0f172a; color: #ffffff; border: 1px solid #0f172a; padding: 6px; font-size: 9.5pt; text-align: left; }}
                        td {{ border: 1px solid #64748b; padding: 6px; font-size: 9.5pt; vertical-align: top; }}
                        .a4-official-Banner {{ border: 2px solid #0f172a; padding: 10px; margin-bottom: 12px; background-color: #f8fafc; }}
                        .a4-pedago-box {{ border: 1px solid #0f172a; padding: 8px; margin-bottom: 10px; background-color: #faf5ff; }}
                        .fiche-block {{ border: 2px solid #0f172a; margin-bottom: 18px; page-break-inside: avoid; }}
                        .fiche-header-bar {{ background-color: #0f172a; color: #ffffff; padding: 6px 10px; font-weight: bold; }}
                    </style>
                </head>
                <body>${{htmlBody}}</body>
                </html>
            `;
            const blob = new Blob(['\\ufeff', fullWordHTML], {{ type: 'application/msword;charset=utf-8' }});
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }}

        function triggerPDFPrint(htmlBody, title) {{
            const iframe = document.createElement("iframe");
            iframe.style.position = "fixed";
            iframe.style.right = "0";
            iframe.style.bottom = "0";
            iframe.style.width = "0";
            iframe.style.height = "0";
            iframe.style.border = "0";
            document.body.appendChild(iframe);

            const doc = iframe.contentWindow.document;
            doc.open();
            doc.write(`
                <!DOCTYPE html>
                <html lang="fr">
                <head>
                    <meta charset="utf-8">
                    <title>${{title}}</title>
                    <style>
                        @page {{ size: A4 landscape; margin: 1cm; }}
                        body {{ font-family: Inter, Arial, sans-serif; font-size: 9.5pt; color: #0f172a; line-height: 1.4; margin: 0; padding: 0; }}
                        table {{ width: 100%; border-collapse: collapse; margin-top: 6px; }}
                        th {{ background: #0f172a !important; color: #ffffff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; border: 1px solid #0f172a; padding: 5px 6px; text-align: left; font-size: 9pt; }}
                        td {{ border: 1px solid #64748b; padding: 5px 6px; vertical-align: top; font-size: 9pt; }}
                        .a4-official-Banner {{ border: 2px solid #0f172a; padding: 8px 12px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; background: #f8fafc !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
                        .a4-meta-grid {{ display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid #0f172a; margin-bottom: 10px; }}
                        .a4-meta-cell {{ padding: 4px 6px; border-right: 1px solid #cbd5e1; font-size: 8.5pt; }}
                        .a4-pedago-box {{ border: 1px solid #0f172a; padding: 7px 10px; margin-bottom: 10px; background: #faf5ff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; font-size: 8.8pt; }}
                        .fiche-block {{ border: 2px solid #0f172a; margin-bottom: 14px; page-break-inside: avoid; }}
                        .fiche-header-bar {{ background: #0f172a !important; color: #ffffff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; padding: 5px 10px; font-weight: bold; display: flex; justify-content: space-between; }}
                    </style>
                </head>
                <body>${{htmlBody}}</body>
                </html>
            `);
            doc.close();
            setTimeout(() => {{
                iframe.contentWindow.focus();
                iframe.contentWindow.print();
                setTimeout(() => document.body.removeChild(iframe), 1500);
            }}, 250);
        }}

        window.exportGymDoc = function(docType, format) {{
            const htmlContent = (docType === "cycle")
                ? buildCycleHTML(currentSchoolLevel, currentPracticeLevel)
                : buildFichesHTML(currentSchoolLevel, currentPracticeLevel, "ALL");
            const baseName = (docType === "cycle")
                ? `Projet_Cycle_Gymnastique_Sol_${{currentSchoolLevel}}_${{currentPracticeLevel}}_ProfEPS`
                : `Cahier_10_Fiches_Gymnastique_Sol_${{currentSchoolLevel}}_${{currentPracticeLevel}}_ProfEPS`;

            if (format === "word") {{
                triggerWordDownload(htmlContent, baseName + ".doc");
            }} else {{
                triggerPDFPrint(htmlContent, baseName);
            }}
        }};

        window.exportGymGrid = function(format) {{
            const container = document.getElementById("gymGridA4Container");
            if (!container) return;
            const baseName = `Grille_Gymnastique_Sol_${{currentGridId}}_ProfEPS`;
            if (format === "word") {{
                triggerWordDownload(container.innerHTML, baseName + ".doc");
            }} else {{
                triggerPDFPrint(container.innerHTML, baseName);
            }}
        }};

        window.exportGymATD = function(format) {{
            const el = document.getElementById("gymATDExportableContent");
            if (!el) return;
            const header = `
                <div class="a4-official-Banner">
                    <div><strong>ROYAUME DU MAROC · MENPS</strong><br>Analyse et Traitement Didactique (ATD)</div>
                    <div><strong>APS : GYMNASTIQUE AU SOL (الجمباز الأرضي)</strong><br>Code FIG 2025-2028 &amp; Code Scolaire A/B/C/D (OP Maroc)</div>
                    <div><strong>Portail ProfEPS.ma</strong></div>
                </div>
            `;
            if (format === "word") {{
                triggerWordDownload(header + el.innerHTML, "ATD_Gymnastique_Sol_Code_ABCD_EPS_Maroc_ProfEPS.doc");
            }} else {{
                triggerPDFPrint(header + el.innerHTML, "ATD_Gymnastique_Sol_Code_ABCD_EPS_Maroc_ProfEPS");
            }}
        }};

        document.addEventListener("DOMContentLoaded", function() {{
            const params = new URLSearchParams(window.location.search);
            const lvlParam = (params.get("level") || "").toUpperCase();
            if (SCHOOL_LEVELS[lvlParam]) {{
                currentSchoolLevel = lvlParam;
                document.querySelectorAll(".school-lvl-btn").forEach(b => {{
                    b.classList.toggle("active", b.getAttribute("data-level") === lvlParam);
                }});
            }}
            if (window.location.hash) {{
                const h = window.location.hash.replace("#", "");
                if (document.getElementById(h) && document.getElementById(h).classList.contains("volet-panel")) {{
                    window.switchGymVolet(h);
                }}
            }}
            renderGymStudio();
            renderGymGrid();
        }});
    }})();
    </script>
</body>
</html>
'''

    out_path = os.path.join(PUBLIC_DIR, "aps-gymnastique-sol-eps-maroc.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"[SILO GYMNASTIQUE OK] Created {out_path}")


def update_hub_silos_blog_index_sitemap():
    # 1. Update /public/hub-aps-sports-eps-maroc.html to feature Gymnastique au Sol as an active Complete Silo
    hub_path = os.path.join(PUBLIC_DIR, "hub-aps-sports-eps-maroc.html")
    if os.path.exists(hub_path):
        with open(hub_path, "r", encoding="utf-8") as f:
            hhtml = f.read()

        if "aps-gymnastique-sol-eps-maroc.html" not in hhtml:
            gym_featured_section = '''
        <!-- SILO VEDETTE 5 : GYMNASTIQUE AU SOL (STUDIO COMPLET 1AC-2BAC) -->
        <section class="featured-silo-card" data-aps-family="gymnastique" style="border-color:#7c3aed;" aria-label="Silo Complet Gymnastique au Sol EPS Maroc">
            <div>
                <div class="featured-kicker" style="color:#7c3aed;">Silo APS Complet Disponible · Collège (OP 2009) &amp; Lycée (OP 2007) · Code FIG &amp; A/B/C/D</div>
                <h2 class="featured-title">🤸 Gymnastique au Sol en EPS au Maroc : ATD, Code A/B/C/D, Studio des 24 Cycles &amp; 240 Fiches (1AC à 2Bac) + Grilles (/20)</h2>
                <p class="featured-desc">Accédez à la page spéciale Gymnastique au Sol regroupant l'Analyse et Traitement Didactique (ATD), le catalogue complet des éléments A, B, C et D par famille, le studio interactif de visualisation A4 et téléchargement des projets de cycles et fiches de séances pour les 6 niveaux scolaires (1AC, 2AC, 3AC, TC, 1Bac, 2Bac × 4 niveaux de pratique : du refus du renversement à l'enchaînement C/D Lune, Rondade-Flip, ATR 3s), ainsi que les fiches projet et grilles de jugement D+E (/20) en Word et PDF.</p>
                <div class="featured-features">
                    <span>✓ ATD Gymnastique &amp; Catalogue Complet A / B / C / D</span>
                    <span>✓ 6 Niveaux Scolaires × 4 Niveaux (Débutant à Élite C/D)</span>
                    <span>✓ Visionneuse A4 Pro avant téléchargement Word (.doc) &amp; PDF</span>
                    <span>✓ Fiche Projet d'Enchaînement &amp; Grilles Jury D+E (/20)</span>
                </div>
                <div class="featured-actions">
                    <a href="aps-gymnastique-sol-eps-maroc.html" class="btn-primary-action" style="background:#7c3aed;">Ouvrir le Silo Complet Gymnastique au Sol (Cycles, Fiches &amp; Grilles) →</a>
                    <a href="aps-gymnastique-sol-eps-maroc.html#volet-grilles" class="btn-secondary-action">Fiche Projet &amp; Grilles (/20)</a>
                </div>
            </div>
            <div class="featured-preview-box">
                <strong style="display:block;font-size:0.88rem;color:#0f172a;margin-bottom:0.35rem;">Accès direct par Niveau Scolaire (Gymnastique au Sol) :</strong>
                <p style="font-size:0.8rem;color:#475569;margin-bottom:0.65rem;">Cliquez sur votre niveau pour ouvrir directement ses 4 niveaux de pratique (Débutant à Élite) avec aperçu A4 + export Word/PDF :</p>
                <div class="level-matrix">
                    <a href="aps-gymnastique-sol-eps-maroc.html?level=1AC#volet-studio" class="level-item">1ère AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">4A + 1B · 4 Cycles</span></a>
                    <a href="aps-gymnastique-sol-eps-maroc.html?level=2AC#volet-studio" class="level-item">2ème AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">3A + 2B · 4 Cycles</span></a>
                    <a href="aps-gymnastique-sol-eps-maroc.html?level=3AC#volet-studio" class="level-item">3ème AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">2A+3B+1C · 4 Cycles</span></a>
                    <a href="aps-gymnastique-sol-eps-maroc.html?level=TC#volet-studio" class="level-item">Tronc Commun<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">3B + 2C · 4 Cycles</span></a>
                    <a href="aps-gymnastique-sol-eps-maroc.html?level=1BAC#volet-studio" class="level-item">1ère Bac<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">2B+3C+1D · 4 Cycles</span></a>
                    <a href="aps-gymnastique-sol-eps-maroc.html?level=2BAC#volet-studio" class="level-item">2ème Bac<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">3C + 3D · 4 Cycles</span></a>
                </div>
                <div style="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;color:#7c3aed;">
                    <a href="aps-gymnastique-sol-eps-maroc.html#volet-atd">📐 Voir l'ATD &amp; Code A/B/C/D</a>
                    <a href="reglement-gymnastique-fig-code-pointage-eps.html">⚖️ Code de Pointage FIG 2026</a>
                </div>
            </div>
        </section>
'''
            hhtml = hhtml.replace(
                "<!-- GRILLE DE TOUTES LES APS PAR FAMILLE -->",
                gym_featured_section + "\n        <!-- GRILLE DE TOUTES LES APS PAR FAMILLE -->",
                1
            )

            old_gym_card = '''            <!-- 10. GYMNASTIQUE AU SOL -->
            <article class="aps-card" data-aps-family="gymnastique">
                <div>
                    <div class="aps-card-kicker">Gymnastique · Production de Formes · OP 2007/2009</div>
                    <h3 class="aps-card-title">🤸 Gymnastique au Sol (الجمباز الأرضي)</h3>
                    <p class="aps-card-desc">Classification des difficultés (A, B, C, D), familles gymniques (rotations, ATR, souplesses, attitudes), aide et parade, enchaînements Collège/Lycée et fiche de jugement sur 20.</p>
                    <ul class="aps-links-list">
                        <li><a href="article-seance-gymnastique.html"><span>📘 Guide Gymnastique au Sol en EPS : ATD &amp; Séances</span> <span>→</span></a></li>
                        <li><a href="cycle-gymnastique-college-eps-maroc.html"><span>📋 Cycle Gymnastique Collège (10 Séances OP 2009)</span> <span>→</span></a></li>
                        <li><a href="cycle-gymnastique-lycee-eps-maroc.html"><span>📋 Cycle Gymnastique Lycée (10 Séances OP 2007)</span> <span>→</span></a></li>
                        <li><a href="reglement-gymnastique-sol-code-pointage-eps-maroc.html"><span>⚖️ Code de Pointage Scolaire (A, B, C, D) &amp; Jugement</span> <span>→</span></a></li>
                    </ul>
                </div>
                <div class="aps-card-footer">
                    <a href="cycle-gymnastique-lycee-eps-maroc.html" class="aps-btn-main">Dossier &amp; Cycles Gym →</a>
                    <a href="reglement-gymnastique-sol-code-pointage-eps-maroc.html" class="aps-btn-alt">Code A/B/C/D</a>
                </div>
            </article>'''

            new_gym_card = '''            <!-- 10. GYMNASTIQUE AU SOL -->
            <article class="aps-card" data-aps-family="gymnastique" style="border-color:#7c3aed;border-width:2px;">
                <div>
                    <div class="aps-card-kicker" style="color:#7c3aed;">Gymnastique · Production de Formes · Studio Complet Actif</div>
                    <h3 class="aps-card-title">🤸 Gymnastique au Sol (الجمباز الأرضي)</h3>
                    <p class="aps-card-desc">Silo complet Gymnastique au Sol : ATD officiel, Code A/B/C/D, 24 projets de cycles et 240 fiches de séances (1AC à 2Bac × 4 niveaux), parades et grilles D+E (/20).</p>
                    <ul class="aps-links-list">
                        <li><a href="aps-gymnastique-sol-eps-maroc.html#volet-studio"><span>⚡ Studio Cycles &amp; Fiches (1AC → 2Bac · PDF/Word)</span> <span>→</span></a></li>
                        <li><a href="aps-gymnastique-sol-eps-maroc.html#volet-grilles"><span>📊 Fiche Projet &amp; Grilles Jugement D+E (/20)</span> <span>→</span></a></li>
                        <li><a href="aps-gymnastique-sol-eps-maroc.html#volet-atd"><span>📐 ATD Gymnastique &amp; Catalogue A/B/C/D</span> <span>→</span></a></li>
                        <li><a href="reglement-gymnastique-fig-code-pointage-eps.html"><span>⚖️ Code de Pointage FIG 2026 &amp; Déductions</span> <span>→</span></a></li>
                    </ul>
                </div>
                <div class="aps-card-footer">
                    <a href="aps-gymnastique-sol-eps-maroc.html" class="aps-btn-main" style="background:#7c3aed;">Ouvrir la Page Spéciale Gymnastique →</a>
                </div>
            </article>'''

            hhtml = hhtml.replace(old_gym_card, new_gym_card)
            with open(hub_path, "w", encoding="utf-8") as f:
                f.write(hhtml)
            print("[HUB APS OK] Updated /public/hub-aps-sports-eps-maroc.html with Gymnastique au Sol Complete Silo.")

    # 2. Add Gymnastique cross-link in sticky nav of Handball, Basketball, Volleyball and Football silos
    for silo_file in ["aps-handball-eps-maroc.html", "aps-basketball-eps-maroc.html", "aps-volleyball-eps-maroc.html", "aps-football-eps-maroc.html"]:
        s_path = os.path.join(PUBLIC_DIR, silo_file)
        if os.path.exists(s_path):
            with open(s_path, "r", encoding="utf-8") as f:
                s_html = f.read()
            if "aps-gymnastique-sol-eps-maroc.html" not in s_html:
                s_html = s_html.replace(
                    '<a href="hub-aps-sports-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:',
                    '<a href="aps-gymnastique-sol-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:#7c3aed;">🤸 Gym Sol</a>\n                <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:'
                )
                with open(s_path, "w", encoding="utf-8") as f:
                    f.write(s_html)

    # 3. Update /public/blog.html with the new Silo Gymnastique au Sol card
    blog_path = os.path.join(PUBLIC_DIR, "blog.html")
    if os.path.exists(blog_path):
        with open(blog_path, "r", encoding="utf-8") as f:
            bhtml = f.read()

        if "aps-gymnastique-sol-eps-maroc.html" not in bhtml:
            gym_blog_card = '''                <!-- Silo Complet Gymnastique au Sol : aps-gymnastique-sol-eps-maroc.html -->
                <article class="article-card" data-category="aps">
                    <div class="article-visual article-aps">
                        <span class="category-badge category-aps">🤸 Studio Gym au Sol · 24 Cycles &amp; 240 Fiches</span>
                        <div class="article-icon">
                            <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="4" r="2.5" stroke="#991b1b" stroke-width="2"/><path d="M5 10l7 2 7-2M12 12v4l-4 5M12 16l4 5" stroke="#006233" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                    </div>
                    <div class="article-content">
                        <h3 class="article-title">Silo Gymnastique au Sol en EPS au Maroc (1AC à 2Bac) : ATD, Code A/B/C/D, Studio Cycles &amp; Fiches (4 Niveaux · PDF/Word) + Grilles (/20)</h3>
                        <p class="article-excerpt">Page spéciale Gymnastique au Sol tout-en-un : ATD complet, catalogue A/B/C/D, visionneuse A4 pro des cycles et fiches pour les 6 niveaux scolaires (1AC à 2Bac × 4 niveaux : de la roulade à l'ATR 3s, Rondade et Lune) en Word/PDF, parades et grilles de jugement D+E (/20).</p>
                        <div class="article-footer">
                            <span class="article-date">4 Novembre 2026 · Studio PDF/Word</span>
                            <a href="aps-gymnastique-sol-eps-maroc.html" class="read-more">Ouvrir le Studio Gymnastique →</a>
                        </div>
                    </div>
                </article>'''

            marker = '<div class="articles-grid" id="articlesGrid">'
            bhtml = bhtml.replace(marker, marker + "\n" + gym_blog_card, 1)
            bhtml = bhtml.replace('<h3>Tous <span class="theme-count" id="count-all">139</span></h3>', '<h3>Tous <span class="theme-count" id="count-all">140</span></h3>')
            bhtml = bhtml.replace('<span class="articles-count" id="articlesCount">139 articles</span>', '<span class="articles-count" id="articlesCount">140 articles</span>')
            bhtml = bhtml.replace('<h3>Activités Sportives <span class="theme-count" id="count-aps">28</span></h3>', '<h3>Activités Sportives <span class="theme-count" id="count-aps">29</span></h3>')

            with open(blog_path, "w", encoding="utf-8") as f:
                f.write(bhtml)
            print("[BLOG OK] Added Silo Gymnastique au Sol card to /public/blog.html.")

    # 4. Update /public/index.html (and mirror to /index.html) so the APS Studio Banner highlights all 5 Complete Silos (Gymnastique, Foot, Volley, Basket, Handball)
    index_path = os.path.join(PUBLIC_DIR, "index.html")
    if os.path.exists(index_path):
        with open(index_path, "r", encoding="utf-8") as f:
            ihtml = f.read()

        start_tag = "<!-- PROFEPS_APS_STUDIO_HUB_BANNER_START -->"
        end_tag = "<!-- PROFEPS_APS_STUDIO_HUB_BANNER_END -->"
        if start_tag in ihtml and end_tag in ihtml:
            s_idx = ihtml.find(start_tag)
            e_idx = ihtml.find(end_tag) + len(end_tag)
            updated_banner = '''<!-- PROFEPS_APS_STUDIO_HUB_BANNER_START -->
  <section aria-label="Portail des APS : Studios Gymnastique au Sol, Football/Futsal, Volley-Ball, Basket-Ball à 5 & Handball (1AC-2Bac)" style="max-width:1140px;margin:1.75rem auto;padding:1.5rem;background:linear-gradient(135deg,#f0fdf4 0%,#ffffff 50%,#fff1f2 100%);border:2px solid #006233;border-radius:18px;box-shadow:0 8px 22px rgba(15,23,42,0.06);">
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:1rem;">
      <div>
        <span style="display:inline-block;font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#ffffff;background:#006233;padding:0.22rem 0.7rem;border-radius:999px;">🏟️ Nouveau · Studios APS par Sport (1AC → 2Bac × 4 Niveaux)</span>
        <h2 style="margin:0.35rem 0 0;font-size:1.22rem;font-weight:900;color:#0f172a;">Portail des APS : Pages Spéciales Gymnastique au Sol, Football/Futsal, Volley-Ball, Basket-Ball à 5 &amp; Handball (ATD, 24 Cycles, 240 Fiches A4 Word/PDF &amp; Grilles /20)</h2>
      </div>
      <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.84rem;font-weight:800;color:#006233;text-decoration:underline;">Ouvrir le Portail de Toutes les APS →</a>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:0.8rem;">
      <a href="aps-gymnastique-sol-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:2px solid #7c3aed;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#7c3aed;margin-bottom:0.25rem;">🤸 Nouveau · Studio Gymnastique au Sol (1AC → 2Bac)</span>
        <strong style="font-size:0.85rem;color:#0f172a;line-height:1.35;">ATD Gym, Code A/B/C/D, 24 Cycles &amp; 240 Fiches + Grilles Jury D+E (/20) en Word &amp; PDF →</strong>
      </a>
      <a href="aps-football-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:2px solid #b45309;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#b45309;margin-bottom:0.25rem;">⚽ Studio Football &amp; Futsal (1AC → 2Bac)</span>
        <strong style="font-size:0.85rem;color:#0f172a;line-height:1.35;">ATD Foot/Futsal, 24 Cycles &amp; 240 Fiches (Débutant à Système 1-2-1) + Grilles (/20) →</strong>
      </a>
      <a href="aps-volleyball-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:2px solid #1e40af;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#1e40af;margin-bottom:0.25rem;">🏐 Studio Volley-Ball (1AC → 2Bac)</span>
        <strong style="font-size:0.85rem;color:#0f172a;line-height:1.35;">ATD Volley, 24 Cycles &amp; 240 Fiches (Débutant à Chaîne R-P-A) + Grilles (/20) →</strong>
      </a>
      <a href="aps-basketball-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:2px solid #006233;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#006233;margin-bottom:0.25rem;">🏀 Studio Basket-Ball à 5 (1AC → 2Bac)</span>
        <strong style="font-size:0.85rem;color:#0f172a;line-height:1.35;">ATD Basket 5×5, 24 Cycles &amp; 240 Fiches (Débutant à Pick &amp; Roll) + Grilles (/20) →</strong>
      </a>
      <a href="aps-handball-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:2px solid #991b1b;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#991b1b;margin-bottom:0.25rem;">🤾 Studio Complet Handball (1AC → 2Bac)</span>
        <strong style="font-size:0.85rem;color:#0f172a;line-height:1.35;">ATD Handball, 24 Cycles &amp; 240 Fiches (Visionneuse A4 Pro) + Grilles (/20) →</strong>
      </a>
    </div>
  </section>
  <!-- PROFEPS_APS_STUDIO_HUB_BANNER_END -->'''
            ihtml = ihtml[:s_idx] + updated_banner + ihtml[e_idx:]
            with open(index_path, "w", encoding="utf-8") as f:
                f.write(ihtml)
            shutil.copy2(index_path, os.path.join(ROOT_DIR, "index.html"))
            print("[INDEX OK] Updated /public/index.html and mirrored to /index.html.")

    # 5. Update /public/sitemap.xml
    sitemap_path = os.path.join(PUBLIC_DIR, "sitemap.xml")
    if os.path.exists(sitemap_path):
        with open(sitemap_path, "r", encoding="utf-8") as f:
            xml = f.read()
        loc = "https://profeps.ma/aps-gymnastique-sol-eps-maroc.html"
        if loc not in xml:
            entry = f'''  <url>
    <loc>{loc}</loc>
    <lastmod>2026-11-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
  </url>'''
            xml = xml.replace("</urlset>", entry + "\n</urlset>")
            with open(sitemap_path, "w", encoding="utf-8") as f:
                f.write(xml)
            print("[SITEMAP OK] Added aps-gymnastique-sol-eps-maroc.html to /public/sitemap.xml.")


if __name__ == "__main__":
    create_gymnastique_silo_page()
    update_hub_silos_blog_index_sitemap()
    print("=== SILO COMPLET GYMNASTIQUE AU SOL GENERATED SUCCESSFULLY ===")
