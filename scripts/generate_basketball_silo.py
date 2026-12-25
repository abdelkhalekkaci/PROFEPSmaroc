#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Création de la Page Silo Complète Basket-Ball à 5 (5x5 FIBA) — ProfEPS Maroc (profeps.ma)
Fichier généré : /public/aps-basketball-eps-maroc.html
Mise à jour du maillage :
  - /public/hub-aps-sports-eps-maroc.html (Activation du Silo Complet Basket-Ball à 5)
  - /public/blog.html (Ajout de la carte Silo Basket-Ball à 5)
  - /public/index.html & /index.html (Mise à jour de la bannière Portail APS avec Handball + Basket-Ball à 5)
  - /public/sitemap.xml
CONTRAINTE STRICTE : Ne jamais toucher ni modifier generateur.html.
"""

import os
import json
import shutil

PUBLIC_DIR = "/app/applet/public"
ROOT_DIR = "/app/applet"


def extract_template_parts():
    """Extract standardized navbar and E-E-A-T/footer from an existing article in /public/."""
    ref_path = os.path.join(PUBLIC_DIR, "article-baremes-bac-sport-maroc-officiels-libres.html")
    with open(ref_path, "r", encoding="utf-8") as f:
        html = f.read()

    nav_start = html.find("<!-- PROFEPS_UNIFIED_NAVBAR_START -->")
    nav_end = html.find("<!-- PROFEPS_UNIFIED_NAVBAR_END -->") + len("<!-- PROFEPS_UNIFIED_NAVBAR_END -->")
    navbar_html = html[nav_start:nav_end]

    eeat_start = html.find("<!-- PROFEPS_EEAT_AUTHOR_START -->")
    footer_html = html[eeat_start:]

    return navbar_html, footer_html


def create_basketball_silo_page():
    filename = "aps-basketball-eps-maroc.html"
    navbar_html, footer_html = extract_template_parts()
    navbar_custom = navbar_html.replace(
        'data-current-file="article-baremes-bac-sport-maroc-officiels-libres.html"',
        f'data-current-file="{filename}"'
    )

    canonical_url = f"https://profeps.ma/{filename}"
    title = "Basket-Ball à 5 en EPS au Maroc (1AC à 2Bac) : ATD, Studio Cycles & Fiches (PDF/Word) + Grilles d'Évaluation (/20) | ProfEPS"
    meta_desc = "Silo officiel du Basket-Ball à 5 (5x5 FIBA) en EPS au Maroc (OP 2009 Collège & OP 2007 Lycée) : Analyse et Traitement Didactique (ATD), Studio interactif de projets de cycles et fiches de séances (1AC, 2AC, 3AC, TC, 1Bac, 2Bac × 4 niveaux du Débutant à l'Élite) avec visionneuse A4 avant téléchargement PDF/Word et grilles d'observation et d'évaluation /20."

    course_schema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Silo Complet Basket-Ball à 5 (5x5) EPS Maroc (1AC à 2Bac) : ATD, 24 Cycles, 240 Fiches & Grilles /20",
        "description": meta_desc,
        "provider": {"@id": "https://profeps.ma/#organization"},
        "educationalLevel": ["1AC", "2AC", "3AC", "Tronc Commun", "1ère Bac", "2ème Bac"],
        "inLanguage": "fr-MA"
    }

    breadcrumb_schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Accueil ProfEPS Maroc", "item": "https://profeps.ma/"},
            {"@type": "ListItem", "position": 2, "name": "Portail des APS & Sports EPS", "item": "https://profeps.ma/hub-aps-sports-eps-maroc.html"},
            {"@type": "ListItem", "position": 3, "name": "Basket-Ball à 5 EPS Maroc (Cycles, Fiches, ATD & Grilles)", "item": canonical_url}
        ]
    }

    html = f'''<!DOCTYPE html>
<html lang="fr" dir="ltr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="{meta_desc}">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="ProfEPS Maroc">
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{meta_desc}">
    <meta property="og:url" content="{canonical_url}">
    <meta property="og:image" content="https://profeps.ma/images/prof_eps.png">
    <meta property="og:locale" content="fr_MA">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{title}">
    <meta name="twitter:description" content="{meta_desc}">
    <meta name="twitter:image" content="https://profeps.ma/images/prof_eps.png">
    <link rel="canonical" href="{canonical_url}">
    <link rel="alternate" hreflang="fr-MA" href="{canonical_url}">
    <link rel="alternate" hreflang="x-default" href="{canonical_url}">
    <title>{title}</title>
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

    <script type="application/ld+json">{json.dumps(course_schema, ensure_ascii=False)}</script>
    <script type="application/ld+json">{json.dumps(breadcrumb_schema, ensure_ascii=False)}</script>

    <style>
        *, *::before, *::after {{ margin: 0; padding: 0; box-sizing: border-box; }}
        :root {{
            --primary: #991b1b; --primary-dark: #7f1d1d; --secondary: #006233; --secondary-dark: #064e3b;
            --text-primary: #0f172a; --text-secondary: #334155; --text-muted: #64748b;
            --bg-primary: #ffffff; --bg-secondary: #f8fafc; --border: #cbd5e1; --border-light: #e2e8f0;
            --shadow-sm: 0 1px 3px rgba(15,23,42,0.06); --shadow-md: 0 6px 20px rgba(15,23,42,0.08);
            --radius: 10px; --radius-lg: 16px;
            --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            --font-display: 'Plus Jakarta Sans', var(--font-sans);
        }}
        body {{ font-family: var(--font-sans); background: var(--bg-secondary); color: var(--text-primary); line-height: 1.65; }}
        a {{ text-decoration: none; color: inherit; }}

        /* Hero & Intro */
        .silo-hero {{ padding: 125px 1.5rem 2.25rem; background: linear-gradient(135deg, #fff8f8 0%, #f8fafc 52%, #f3faf6 100%); border-bottom: 1px solid var(--border-light); }}
        .silo-hero-inner {{ max-width: 1220px; margin: 0 auto; }}
        .silo-breadcrumb {{ font-size: 0.84rem; font-weight: 700; color: var(--text-muted); margin-bottom: 0.65rem; display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center; }}
        .silo-breadcrumb a:hover {{ color: var(--primary); text-decoration: underline; }}
        .silo-title {{ font-family: var(--font-display); font-size: clamp(1.65rem, 3.3vw, 2.35rem); font-weight: 900; color: var(--text-primary); line-height: 1.24; margin-bottom: 0.85rem; }}
        .silo-intro-box {{ background: #ffffff; border: 1px solid var(--border); border-left: 5px solid var(--primary); border-radius: 12px; padding: 1.2rem 1.4rem; margin-bottom: 1.25rem; box-shadow: var(--shadow-sm); display: grid; grid-template-columns: 1.6fr 1fr; gap: 1.25rem; align-items: center; }}
        .silo-intro-text {{ font-size: 0.94rem; color: var(--text-secondary); line-height: 1.65; }}
        .specs-strip {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.55rem; background: #f8fafc; padding: 0.85rem; border-radius: 10px; border: 1px solid var(--border-light); font-size: 0.8rem; color: var(--text-primary); }}
        .specs-strip div strong {{ display: block; color: var(--primary); font-size: 0.76rem; text-transform: uppercase; }}

        /* Sticky Main Volet Navigation */
        .volet-nav-wrapper {{ position: sticky; top: 74px; z-index: 90; background: rgba(255,255,255,0.97); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); box-shadow: 0 2px 10px rgba(15,23,42,0.04); }}
        .volet-nav {{ max-width: 1220px; margin: 0 auto; padding: 0.6rem 1.5rem; display: flex; flex-wrap: wrap; gap: 0.45rem; align-items: center; justify-content: space-between; }}
        .volet-tabs {{ display: flex; flex-wrap: wrap; gap: 0.35rem; }}
        .volet-tab-btn {{ cursor: pointer; border: 1px solid transparent; background: #f1f5f9; color: var(--text-secondary); padding: 0.58rem 1rem; border-radius: 8px; font-size: 0.85rem; font-weight: 800; transition: all 0.2s; display: inline-flex; align-items: center; gap: 0.4rem; }}
        .volet-tab-btn:hover {{ color: var(--text-primary); background: #e2e8f0; }}
        .volet-tab-btn.active {{ background: var(--primary); color: #ffffff; box-shadow: var(--shadow-sm); }}

        .silo-main {{ max-width: 1220px; margin: 0 auto; padding: 2rem 1.5rem 3.5rem; }}
        .volet-panel {{ display: none; }}
        .volet-panel.active {{ display: block; }}

        /* Studio Cycles & Fiches Control Panel */
        .studio-shell {{ background: #ffffff; border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow-md); overflow: hidden; }}
        .studio-top-bar {{ background: #0f172a; color: #ffffff; padding: 1.25rem 1.5rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; }}
        .studio-top-bar h2 {{ font-size: 1.22rem; font-weight: 900; color: #ffffff; margin: 0; }}
        .studio-top-bar p {{ font-size: 0.84rem; color: #cbd5e1; margin: 0.2rem 0 0; }}

        .studio-controls {{ padding: 1.35rem 1.5rem; background: #f8fafc; border-bottom: 1px solid var(--border); display: flex; flex-direction: column; gap: 1.15rem; }}
        .control-row {{ display: flex; flex-direction: column; gap: 0.45rem; }}
        .control-label {{ font-size: 0.78rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); }}

        /* 6 School Level Tabs (1AC -> 2Bac) */
        .school-level-tabs {{ display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.5rem; }}
        .school-tab {{ cursor: pointer; padding: 0.7rem 0.5rem; background: #ffffff; border: 2px solid var(--border); border-radius: 10px; text-align: center; transition: all 0.2s; }}
        .school-tab strong {{ display: block; font-size: 0.92rem; color: var(--text-primary); font-weight: 900; }}
        .school-tab span {{ display: block; font-size: 0.73rem; color: var(--text-muted); font-weight: 600; margin-top: 0.15rem; }}
        .school-tab:hover {{ border-color: var(--primary); }}
        .school-tab.active {{ background: #fff1f2; border-color: var(--primary); box-shadow: var(--shadow-sm); }}
        .school-tab.active strong {{ color: var(--primary); }}

        /* 4 Practice Level Tabs (N1 -> N4) */
        .practice-level-tabs {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; }}
        .practice-tab {{ cursor: pointer; padding: 0.65rem 0.75rem; background: #ffffff; border: 2px solid var(--border); border-radius: 10px; text-align: left; transition: all 0.2s; }}
        .practice-tab strong {{ display: block; font-size: 0.85rem; color: var(--text-primary); font-weight: 800; }}
        .practice-tab span {{ display: block; font-size: 0.74rem; color: var(--text-muted); margin-top: 0.15rem; line-height: 1.3; }}
        .practice-tab:hover {{ border-color: var(--secondary); }}
        .practice-tab.active {{ background: #f0fdf4; border-color: var(--secondary); box-shadow: var(--shadow-sm); }}
        .practice-tab.active strong {{ color: var(--secondary); }}

        /* View Mode & Custom Meta Inputs */
        .meta-and-view-grid {{ display: grid; grid-template-columns: 1.1fr 1.4fr; gap: 1rem; align-items: end; padding-top: 0.5rem; border-top: 1px dashed var(--border); }}
        .view-mode-group {{ display: flex; flex-wrap: wrap; gap: 0.4rem; background: #e2e8f0; padding: 0.3rem; border-radius: 9px; }}
        .view-mode-btn {{ flex: 1; cursor: pointer; border: none; background: transparent; padding: 0.5rem 0.75rem; font-size: 0.81rem; font-weight: 800; color: var(--text-secondary); border-radius: 7px; white-space: nowrap; }}
        .view-mode-btn.active {{ background: #ffffff; color: var(--text-primary); box-shadow: var(--shadow-sm); }}
        .custom-inputs-row {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }}
        .custom-inputs-row input, .seance-select {{ width: 100%; padding: 0.5rem 0.65rem; border: 1px solid var(--border); border-radius: 8px; font-size: 0.82rem; font-family: inherit; background: #ffffff; color: var(--text-primary); }}

        /* Download Action Bar (Word & PDF for Cycle + Fiches) */
        .export-action-bar {{ padding: 1rem 1.5rem; background: #fff8f8; border-bottom: 1px solid #fecdd3; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.85rem; }}
        .export-btn-group {{ display: flex; flex-wrap: wrap; gap: 0.55rem; }}
        .btn-export {{ cursor: pointer; border: none; padding: 0.62rem 1rem; border-radius: 8px; font-size: 0.82rem; font-weight: 800; display: inline-flex; align-items: center; gap: 0.45rem; transition: all 0.2s; }}
        .btn-word-cycle {{ background: #1e40af; color: #ffffff; }}
        .btn-word-cycle:hover {{ background: #1e3a8a; }}
        .btn-pdf-cycle {{ background: #991b1b; color: #ffffff; }}
        .btn-pdf-cycle:hover {{ background: #7f1d1d; }}
        .btn-word-fiches {{ background: #006233; color: #ffffff; }}
        .btn-word-fiches:hover {{ background: #064e3b; }}
        .btn-pdf-fiches {{ background: #0f172a; color: #ffffff; }}
        .btn-pdf-fiches:hover {{ background: #1e293b; }}
        .btn-copy-doc {{ background: #ffffff; color: var(--text-primary); border: 1px solid var(--border); }}
        .btn-copy-doc:hover {{ border-color: var(--primary); color: var(--primary); }}

        /* Professional A4 Document Viewer */
        .viewer-canvas {{ background: #cbd5e1; padding: 1.75rem 1.25rem; max-height: 820px; overflow-y: auto; }}
        .a4-sheet {{ background: #ffffff; max-width: 960px; margin: 0 auto; padding: 2rem 2.25rem; border-radius: 6px; box-shadow: 0 10px 30px rgba(15,23,42,0.18); color: #0f172a; font-size: 0.9rem; line-height: 1.6; }}
        .a4-header-table {{ width: 100%; border-collapse: collapse; margin-bottom: 1.15rem; border-bottom: 3px double #0f172a; padding-bottom: 0.75rem; }}
        .a4-header-table td {{ border: none !important; padding: 0.2rem 0 !important; vertical-align: top; font-size: 0.84rem; }}
        .a4-doc-title {{ text-align: center; background: #f1f5f9; border: 2px solid #0f172a; padding: 0.7rem 1rem; margin: 0.85rem 0 1.15rem; border-radius: 6px; }}
        .a4-doc-title h3 {{ font-size: 1.12rem; font-weight: 900; color: #991b1b; text-transform: uppercase; margin: 0; }}
        .a4-doc-title p {{ font-size: 0.84rem; font-weight: 700; color: #0f172a; margin: 0.2rem 0 0; }}
        .a4-meta-box {{ background: #f8fafc; border: 1px solid #94a3b8; border-radius: 6px; padding: 0.85rem 1rem; margin-bottom: 1.15rem; font-size: 0.85rem; }}
        .a4-meta-box p {{ margin-bottom: 0.35rem; }}
        .a4-meta-box p:last-child {{ margin-bottom: 0; }}
        .a4-table {{ width: 100%; border-collapse: collapse; margin: 0.85rem 0 1.25rem; font-size: 0.83rem; }}
        .a4-table th {{ background: #0f172a; color: #ffffff; font-weight: 800; padding: 0.6rem 0.7rem; border: 1px solid #0f172a; text-align: left; }}
        .a4-table td {{ padding: 0.6rem 0.7rem; border: 1px solid #64748b; vertical-align: top; color: #0f172a; }}
        .a4-table tr:nth-child(even) td {{ background: #f8fafc; }}
        .seance-fiche-block {{ border: 2px solid #0f172a; border-radius: 8px; margin-bottom: 1.5rem; page-break-inside: avoid; overflow: hidden; }}
        .seance-fiche-head {{ background: #991b1b; color: #ffffff; padding: 0.65rem 1rem; display: flex; justify-content: space-between; align-items: center; font-weight: 800; font-size: 0.9rem; }}

        /* Content Cards for Volet ATD, Grilles, Terrain & Articles */
        .content-panel-card {{ background: #ffffff; border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.75rem; margin-bottom: 1.5rem; box-shadow: var(--shadow-sm); }}
        .content-panel-card h2 {{ font-size: 1.38rem; font-weight: 900; color: var(--text-primary); margin-bottom: 0.85rem; padding-bottom: 0.5rem; border-bottom: 3px solid var(--primary); }}
        .content-panel-card h3 {{ font-size: 1.12rem; font-weight: 800; color: var(--primary); margin: 1.35rem 0 0.55rem; }}
        .atd-grid-2 {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px,100%), 1fr)); gap: 1.1rem; margin: 1rem 0; }}
        .atd-box {{ background: #f8fafc; border: 1px solid var(--border); border-left: 4px solid var(--secondary); padding: 1.15rem; border-radius: 10px; }}
        .atd-box h4 {{ font-size: 0.98rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.45rem; }}
        .atd-box ul {{ padding-left: 1.25rem; font-size: 0.88rem; color: var(--text-secondary); }}
        .atd-box li {{ margin-bottom: 0.35rem; }}

        /* Related Articles Grid */
        .articles-cards-grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px,100%), 1fr)); gap: 1.2rem; margin-top: 1.25rem; }}
        .rel-card {{ background: #ffffff; border: 1px solid var(--border); border-radius: 12px; padding: 1.3rem; display: flex; flex-direction: column; justify-content: space-between; box-shadow: var(--shadow-sm); transition: all 0.2s; }}
        .rel-card:hover {{ border-color: var(--primary); transform: translateY(-2px); }}
        .rel-card-kicker {{ font-size: 0.75rem; font-weight: 800; text-transform: uppercase; color: var(--primary); margin-bottom: 0.35rem; }}
        .rel-card h3 {{ font-size: 1.05rem; font-weight: 800; color: var(--text-primary); margin: 0 0 0.5rem; line-height: 1.35; }}
        .rel-card p {{ font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 1rem; }}
        .rel-card-link {{ font-size: 0.84rem; font-weight: 800; color: var(--primary); display: inline-flex; align-items: center; gap: 0.3rem; }}

        @media (max-width: 960px) {{
            .silo-intro-box {{ grid-template-columns: 1fr; }}
            .school-level-tabs {{ grid-template-columns: repeat(3, 1fr); }}
            .practice-level-tabs {{ grid-template-columns: repeat(2, 1fr); }}
            .meta-and-view-grid {{ grid-template-columns: 1fr; }}
            .custom-inputs-row {{ grid-template-columns: 1fr; }}
        }}
        @media (max-width: 560px) {{
            .school-level-tabs {{ grid-template-columns: repeat(2, 1fr); }}
            .practice-level-tabs {{ grid-template-columns: 1fr; }}
        }}
    </style>
</head>
<body>
{navbar_custom}

    <!-- EN-TÊTE & INTRODUCTION PÉDAGOGIQUE DU BASKET-BALL À 5 (5x5 FIBA) -->
    <header class="silo-hero">
        <div class="silo-hero-inner">
            <nav class="silo-breadcrumb" aria-label="Fil d'Ariane">
                <a href="index.html">Accueil</a> <span>›</span>
                <a href="hub-aps-sports-eps-maroc.html">Portail des APS &amp; Sports</a> <span>›</span>
                <span style="color:#991b1b;">Basket-Ball à 5 EPS Maroc (1AC à 2Bac)</span>
            </nav>
            <h1 class="silo-title">🏀 Basket-Ball à 5 en EPS au Maroc : ATD, Studio des Cycles &amp; Fiches (1AC à 2Bac) et Grilles d'Observation &amp; d'Évaluation (/20)</h1>

            <div class="silo-intro-box">
                <div class="silo-intro-text">
                    <strong style="color:#0f172a;display:block;margin-bottom:0.3rem;font-size:1rem;">Introduction Didactique &amp; Spécificité du Basket-Ball à 5 (5×5) en EPS au Maroc (OP 2009 &amp; OP 2007) :</strong>
                    Le <strong>Basket-Ball à 5 (كرة السلة 5×5)</strong> est une activité physique et sportive phare de la famille des sports collectifs de démarquage au collège et au lycée marocain. Sa logique interne repose sur une <strong>cible horizontale surélevée à 3,05 m</strong>, un espace d'interpénétration réduit (<strong>28 m × 15 m</strong>), une interdiction stricte du contact corporel (<strong>logique de non-contact</strong>) et une liaison indissociable entre progression individuelle et dribble (<strong>interdiction de marcher avec la balle</strong>). Retrouvez sur cette page spéciale : le <strong>Studio interactif des 24 Cycles &amp; 240 Fiches de séances (1AC à 2Bac × 4 niveaux de pratique) avec visionnage A4 Pro et export Word/PDF</strong>, l'<strong>ATD complet</strong>, les <strong>Grilles d'observation et d'évaluation (/20)</strong> et tous nos dossiers FIBA.
                </div>
                <div class="specs-strip">
                    <div><strong>Terrain Officiel FIBA</strong>28 m × 15 m · Cercle à 3,05 m (Ø 45 cm) · Ligne 3 pts à 6,75 m</div>
                    <div><strong>Chrono &amp; Règles Clés</strong>24s tir (14s rebond off.) · 8s zone arrière · 3s raquette · 5 fautes max</div>
                    <div><strong>Ballons Scolaires</strong>Collège : Taille 5 · Lycée Filles : Taille 6 · Lycée Garçons : Taille 7</div>
                    <div><strong>Évaluation OP</strong>Collège (143-09) : 12+3+5 (/20) · Lycée (142-10) : 14+3+3 (/20)</div>
                </div>
            </div>
        </div>
    </header>

    <!-- BARRE DE NAVIGATION INTERNE EN 5 VOLETS (UX CLAIRE & RAPIDE) -->
    <div class="volet-nav-wrapper">
        <div class="volet-nav">
            <div class="volet-tabs" role="tablist" aria-label="Sections du Silo Basket-Ball">
                <button type="button" class="volet-tab-btn active" id="tab-btn-studio" onclick="switchBasketballVolet('studio')">⚡ 1. Studio Cycles &amp; Fiches (1AC → 2Bac)</button>
                <button type="button" class="volet-tab-btn" id="tab-btn-atd" onclick="switchBasketballVolet('atd')">📐 2. ATD Basket-Ball Complet</button>
                <button type="button" class="volet-tab-btn" id="tab-btn-grilles" onclick="switchBasketballVolet('grilles')">📊 3. Grilles d'Observation &amp; Évaluation (/20)</button>
                <button type="button" class="volet-tab-btn" id="tab-btn-terrain" onclick="switchBasketballVolet('terrain')">🏟️ 4. Terrain 40+ Élèves &amp; Arbitrage FIBA</button>
                <button type="button" class="volet-tab-btn" id="tab-btn-articles" onclick="switchBasketballVolet('articles')">📚 5. Articles &amp; Dossiers Basket (7)</button>
            </div>
            <div style="display:flex;gap:0.85rem;align-items:center;">
                <a href="aps-handball-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:#006233;">🤾 Silo Handball</a>
                <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.8rem;font-weight:800;color:#991b1b;">← Toutes les APS</a>
            </div>
        </div>
    </div>

    <main class="silo-main">

        <!-- ================================================================== -->
        <!-- VOLET 1 : STUDIO INTERACTIF CYCLES & FICHES (1AC -> 2BAC × 4 NIV)  -->
        <!-- ================================================================== -->
        <section id="volet-studio" class="volet-panel active" aria-label="Studio Cycles et Fiches Basket-Ball à 5">
            <div class="studio-shell">
                <div class="studio-top-bar">
                    <div>
                        <h2>⚡ Studio Professionnel Basket-Ball à 5 : Projets de Cycles &amp; Fiches de Séances (Visionnage A4 + Export Word &amp; PDF)</h2>
                        <p>Sélectionnez votre niveau scolaire (1AC à 2Bac) puis le niveau de pratique de vos élèves (Débutant à Élite) pour visualiser et télécharger le dossier complet.</p>
                    </div>
                    <span id="studioCurrentBadge" style="background:#991b1b;color:#fff;padding:0.4rem 0.85rem;border-radius:8px;font-size:0.8rem;font-weight:800;white-space:nowrap;">1AC · Niveau 1 (Débutant)</span>
                </div>

                <div class="studio-controls">
                    <!-- ÉTAPE 1 : LES 6 NIVEAUX SCOLAIRES -->
                    <div class="control-row">
                        <span class="control-label">Étape 1 — Choisissez le Niveau Scolaire (Orientations Pédagogiques 2009 Collège &amp; 2007 Lycée) :</span>
                        <div class="school-level-tabs" role="tablist">
                            <button type="button" class="school-tab active" data-school="1AC" onclick="selectSchoolLevel('1AC')">
                                <strong>1ère AC</strong>
                                <span>Collège · OP 2009</span>
                            </button>
                            <button type="button" class="school-tab" data-school="2AC" onclick="selectSchoolLevel('2AC')">
                                <strong>2ème AC</strong>
                                <span>Collège · OP 2009</span>
                            </button>
                            <button type="button" class="school-tab" data-school="3AC" onclick="selectSchoolLevel('3AC')">
                                <strong>3ème AC</strong>
                                <span>Collège · OP 2009</span>
                            </button>
                            <button type="button" class="school-tab" data-school="TC" onclick="selectSchoolLevel('TC')">
                                <strong>Tronc Commun</strong>
                                <span>Lycée · OP 2007</span>
                            </button>
                            <button type="button" class="school-tab" data-school="1BAC" onclick="selectSchoolLevel('1BAC')">
                                <strong>1ère Bac</strong>
                                <span>Lycée · OP 2007</span>
                            </button>
                            <button type="button" class="school-tab" data-school="2BAC" onclick="selectSchoolLevel('2BAC')">
                                <strong>2ème Bac</strong>
                                <span>Bac Sport · OP 2007</span>
                            </button>
                        </div>
                    </div>

                    <!-- ÉTAPE 2 : LES 4 NIVEAUX DE PRATIQUE -->
                    <div class="control-row">
                        <span class="control-label">Étape 2 — Choisissez le Niveau de Pratique de votre Classe dans ce Niveau Scolaire :</span>
                        <div class="practice-level-tabs" role="tablist">
                            <button type="button" class="practice-tab active" data-practice="N1" onclick="selectPracticeLevel('N1')">
                                <strong>Niveau 1 · Débutant</strong>
                                <span>Sortir de la grappe, dribbler tête levée et passer vers l'avant</span>
                            </button>
                            <button type="button" class="practice-tab" data-practice="N2" onclick="selectPracticeLevel('N2')">
                                <strong>Niveau 2 · Débrouillé</strong>
                                <span>Jeu en couloirs, surnombre 2c1 / 3c2 et tir en course (Double-pas)</span>
                            </button>
                            <button type="button" class="practice-tab" data-practice="N3" onclick="selectPracticeLevel('N3')">
                                <strong>Niveau 3 · Confirmé</strong>
                                <span>Triple menace, contre-attaque 3 couloirs, passe-et-va &amp; défense 2-3</span>
                            </button>
                            <button type="button" class="practice-tab" data-practice="N4" onclick="selectPracticeLevel('N4')">
                                <strong>Niveau 4 · Élite / ASS</strong>
                                <span>Pick &amp; Roll (écran porteur), fixation-kick-out, tir en suspension &amp; FIBA</span>
                            </button>
                        </div>
                    </div>

                    <!-- ÉTAPE 3 : MODE DE VISIONNAGE & PERSONNALISATION EN-TÊTE -->
                    <div class="meta-and-view-grid">
                        <div>
                            <span class="control-label" style="display:block;margin-bottom:0.35rem;">Étape 3 — Document affiché dans la Visionneuse Pro :</span>
                            <div class="view-mode-group">
                                <button type="button" class="view-mode-btn active" id="vmode-ppc" onclick="selectViewMode('ppc')">📋 Projet de Cycle (PPC)</button>
                                <button type="button" class="view-mode-btn" id="vmode-all-fiches" onclick="selectViewMode('all_fiches')">📚 Les 10 Fiches de Séance</button>
                                <button type="button" class="view-mode-btn" id="vmode-single-fiche" onclick="selectViewMode('single_fiche')">🔍 Fiche par Séance</button>
                            </div>
                            <div id="singleSeanceSelectorWrap" style="display:none;margin-top:0.5rem;">
                                <select id="singleSeanceSelect" class="seance-select" onchange="renderStudioPreview()">
                                    <option value="0">Séance 1 — Évaluation Diagnostique (Situation de Référence 5c5)</option>
                                    <option value="1">Séance 2 — Dribble tête levée, arrêt simultané/alternatif &amp; protection</option>
                                    <option value="2">Séance 3 — Sortir de la grappe : Passes poitrine/rebond &amp; démarquage</option>
                                    <option value="3">Séance 4 — Le Tir en Course (Double-pas / Lay-up droite et gauche)</option>
                                    <option value="4">Séance 5 — Exploiter le surnombre offensif (2c1 puis 3c2 en couloirs)</option>
                                    <option value="5">Séance 6 — La Triple Menace, le Passe-et-Va et le Tir en Suspension</option>
                                    <option value="6">Séance 7 — Défense Individuelle (Axe Ballon-Panier) &amp; Rebond Défensif</option>
                                    <option value="7">Séance 8 — Transition Défense-Attaque (Contre-Attaque en &lt; 6s)</option>
                                    <option value="8">Séance 9 — Match dirigé 5c5, Défense de Zone 2-3 &amp; Arbitrage FIBA</option>
                                    <option value="9">Séance 10 — Évaluation Sommative Finale (/20)</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <span class="control-label" style="display:block;margin-bottom:0.35rem;">Personnaliser l'en-tête officiel avant export (Optionnel) :</span>
                            <div class="custom-inputs-row">
                                <input type="text" id="inpProfName" placeholder="Nom du Professeur..." oninput="renderStudioPreview()">
                                <input type="text" id="inpEtabName" placeholder="Établissement / Lycée..." oninput="renderStudioPreview()">
                                <input type="text" id="inpArefName" placeholder="AREF / Direction..." oninput="renderStudioPreview()">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- BARRE DES 4 BOUTONS DE TÉLÉCHARGEMENT (PROJET DE CYCLE WORD/PDF + FICHES PÉDAGOGIQUES WORD/PDF) -->
                <div class="export-action-bar">
                    <div class="export-btn-group">
                        <button type="button" class="btn-export btn-word-cycle" onclick="exportBasketballDoc('ppc', 'word')">📝 Projet de Cycle (.doc Word)</button>
                        <button type="button" class="btn-export btn-pdf-cycle" onclick="exportBasketballDoc('ppc', 'pdf')">📄 Projet de Cycle (PDF A4)</button>
                        <button type="button" class="btn-export btn-word-fiches" onclick="exportBasketballDoc('fiches', 'word')">📝 Fiches Pédagogiques (.doc Word)</button>
                        <button type="button" class="btn-export btn-pdf-fiches" onclick="exportBasketballDoc('fiches', 'pdf')">📄 Fiches Pédagogiques (PDF A4)</button>
                    </div>
                    <button type="button" class="btn-export btn-copy-doc" onclick="copyCurrentPreview(this)">📋 Copier l'aperçu</button>
                </div>

                <!-- VISIONNEUSE PROFESSIONNELLE A4 EN DIRECT -->
                <div class="viewer-canvas">
                    <div id="studioA4Preview" class="a4-sheet">
                        <!-- Injecté dynamiquement par JS dès le chargement -->
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 2 : ANALYSE ET TRAITEMENT DIDACTIQUE (ATD) DU BASKET-BALL    -->
        <!-- ================================================================== -->
        <section id="volet-atd" class="volet-panel" aria-label="Analyse et Traitement Didactique Basket-Ball">
            <div class="content-panel-card">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1rem;">
                    <div>
                        <span style="font-size:0.78rem;font-weight:800;color:#006233;text-transform:uppercase;">Référentiel Didactique Officiel · Concours CRMEF, CAPEP &amp; Dossier Pédagogique</span>
                        <h2 style="border:none;margin:0.2rem 0 0;padding:0;">📐 Analyse et Traitement Didactique (ATD) du Basket-Ball à 5 en EPS</h2>
                    </div>
                    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                        <button type="button" class="btn-export btn-word-cycle" onclick="exportElementAsWord('atdPrintableContent', 'ATD-Basketball-5x5-EPS-Maroc')">📝 Télécharger ATD (.doc Word)</button>
                        <button type="button" class="btn-export btn-pdf-cycle" onclick="printElementAsPdf('atdPrintableContent', 'ATD Basket-Ball 5x5 EPS Maroc')">📄 Imprimer / PDF A4</button>
                    </div>
                </div>

                <div id="atdPrintableContent">
                    <h3>1. Définition &amp; Logique Interne du Basket-Ball à 5 (5×5 FIBA)</h3>
                    <p>Le <strong>Basket-Ball</strong> est un sport collectif de démarquage et d'interpénétration à opposition codifiée, mettant aux prises deux équipes de <strong>5 joueurs sur le terrain</strong> (et jusqu'à 7 remplaçants) sur un espace rectangulaire réduit de <strong>28 m × 15 m</strong>. Le but du jeu est de faire pénétrer le ballon par le haut à travers une <strong>cible horizontale surélevée à 3,05 m du sol</strong> (anneau de 45 cm de diamètre équipé d'un filet et fixé sur un panneau) tout en empêchant l'adversaire de s'approprier la balle et de marquer. Sa logique interne se caractérise par trois contraintes fondamentales : <strong>l'interdiction formelle du contact corporel (logique de non-contact)</strong>, <strong>l'obligation de dribbler pour se déplacer avec le ballon (interdiction du marcher et de la reprise de dribble)</strong> et <strong>une pression temporelle constante (24 secondes pour tenter un tir, 8 secondes pour franchir la ligne médiane, 5 secondes balle tenue sous pression, 3 secondes dans la zone restrictive)</strong>.</p>

                    <div class="atd-grid-2">
                        <div class="atd-box">
                            <h4>🎯 Problèmes Fondamentaux du Basket-Ball en EPS</h4>
                            <ul>
                                <li><strong>Dissocier la manipulation du ballon de la prise d'information visuelle :</strong> Passer d'un regard centré sur le rebond du ballon au sol à un <strong>dribble tête levée</strong> permettant de lire le placement des partenaires et des défenseurs.</li>
                                <li><strong>Gérer l'alternative en Triple Menace (Tirer / Passer / Dribbler) :</strong> Dès la réception du ballon avec un pied de pivot fixe, choisir en moins de 2 secondes l'action la plus efficace en fonction de la distance au panier et de la position du défenseur direct.</li>
                                <li><strong>Adapter la motricité à une cible horizontale et haute (3,05 m) :</strong> Transformer une vitesse horizontale de course en impulsion verticale (<strong>double-pas / lay-up</strong>) avec un lâcher de balle doux et arqué (utilisation de la planche à 45°).</li>
                                <li><strong>Défendre avec ses appuis et non avec ses bras (Non-contact) :</strong> Cadrer l'attaquant en pas chassés sur l'axe ballon-panier sans commettre de faute personnelle (contact sur les bras ou poussée).</li>
                            </ul>
                        </div>
                        <div class="atd-box" style="border-left-color:#991b1b;">
                            <h4>🌱 Principes &amp; Règles d'Action + Enjeux de Formation (OP 2007/2009)</h4>
                            <ul>
                                <li><strong>Principes Offensifs :</strong> Conserver le ballon (protéger son dribble avec le corps, offrir des lignes de passe hors d'atteinte), progresser dans les 3 couloirs (contre-attaque), créer et exploiter le surnombre (passe-et-va, fixation-passe, écran Pick &amp; Roll), sélectionner les tirs à haut pourcentage (sous le cercle).</li>
                                <li><strong>Principes Défensifs :</strong> Repli défensif immédiat dès la perte de balle, placement sur l'axe ballon-panier (homme-à-homme avec aide ou zone 2-3), contestation légale du tir (bras verticaux) et verrouillage du rebond défensif (écran de retard / box-out).</li>
                                <li><strong>Enjeux Moteurs, Cognitifs &amp; Citoyens :</strong> Coordination oculo-manuelle et rythmicité des appuis (1-2-saut), vitesse de traitement de l'information, mixité et maîtrise de soi (aucun contact), arbitrage FIBA et tenue de la table de marque (feuille, chrono, 24s).</li>
                            </ul>
                        </div>
                    </div>

                    <h3>2. Modélisation Didactique des 4 Niveaux d'Habileté en Basket-Ball Scolaire</h3>
                    <div class="table-wrap" style="margin-top:0.75rem;">
                        <table class="a4-table">
                            <thead>
                                <tr>
                                    <th>Niveau Didactique</th>
                                    <th>Comportements Initiaux Observables (Porteur / Non-Porteur / Défense)</th>
                                    <th>Thème d'Étude Prioritaire &amp; Objectif de Transformation</th>
                                    <th>Situation de Référence Évolutive</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Niveau 1<br>Débutant (Grappe)</strong></td>
                                    <td>Regarde le ballon en dribblant (frappe avec la paume), s'arrête dès qu'un défenseur approche (reprise de dribble ou marcher), passes en cloche aléatoires, effet « grappe » autour du ballon, fautes de contact sur les bras en défense.</td>
                                    <td>Sortir de la grappe, dribbler tête levée avec les doigts ouverts, maîtriser l'arrêt (1-2 ou simultané) et enchaîner des passes poitrine/rebond vers l'avant.</td>
                                    <td>Jeu 3c3 ou 4c4 avec zones latérales protégées et bonification des paniers précédés de 3 passes sans reprise de dribble.</td>
                                </tr>
                                <tr>
                                    <td><strong>Niveau 2<br>Débrouillé (Jeu direct)</strong></td>
                                    <td>Progresse en dribble dans le couloir central mais choisit tardivement entre passer et tirer ; appels de balle uniquement vers l'avant ; tir à deux mains façon handball ou mauvais pied d'appel au double-pas.</td>
                                    <td>Occuper les 3 couloirs de jeu direct, gagner le surnombre offensif (2c1, 3c2) et maîtriser le rythme du tir en course (double-pas / lay-up droite et gauche avec la planche).</td>
                                    <td>Situation 3c2 puis 4c4 avec obligation d'occuper les 3 couloirs en montée de balle et double-pas valorisé à 3 points.</td>
                                </tr>
                                <tr>
                                    <td><strong>Niveau 3<br>Confirmé (Jeu placé)</strong></td>
                                    <td>Montée de balle rapide mais blocage face à une défense repliée dans la raquette ; tirs forcés à mi-distance sans démarquage préalable ; oubli du rebond défensif.</td>
                                    <td>Adopter la position de triple menace à chaque réception, alterner contre-attaque à 3 couloirs et jeu placé (passe-et-va, fixation-passe) et organiser une défense homme-à-homme ou zone 2-3 avec rebond.</td>
                                    <td>Match 5c5 avec bonification des paniers sur contre-attaque (&lt; 6s) ou sur passe-et-va / rebond offensif.</td>
                                </tr>
                                <tr>
                                    <td><strong>Niveau 4<br>Élite / ASS</strong></td>
                                    <td>Bonne maîtrise technique individuelle mais jeu collectif stéréotypé face à une défense organisée (aide défensive ou zone compacte).</td>
                                    <td>Exécuter et lire l'écran porteur (Pick &amp; Roll / Pop), la pénétration-fixation avec passe ressortie (kick-out à 3 pts) et adapter le système défensif (homme-à-homme avec aide ou zone 2-3 / 1-3-1).</td>
                                    <td>Match officiel 5c5 FIBA (24s, 8s, 3s) avec contrat tactique par quart-temps et analyse statistique complète.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3>3. Tableau de Remédiation Technique : Erreurs Fréquentes des Élèves &amp; Corrections Pédagogiques</h3>
                    <div class="table-wrap" style="margin-top:0.75rem;">
                        <table class="a4-table">
                            <thead>
                                <tr>
                                    <th>Fondamental Technique</th>
                                    <th>Erreur Fréquente Observée sur le Terrain</th>
                                    <th>Remédiation &amp; Consigne Pédagogique Immédiate</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Le Dribble (Contrôle &amp; Protection)</strong></td>
                                    <td>Regard rivé au sol sur le ballon, balle frappée avec la paume à hauteur de poitrine, perte de balle dès la pression défensive.</td>
                                    <td>Dribbler avec la pulpe des doigts ouverts (poignet souple), balle sous la hanche du côté extérieur au défenseur ; annoncer le nombre de doigts montrés par le professeur en face.</td>
                                </tr>
                                <tr>
                                    <td><strong>La Passe (Poitrine &amp; Rebond)</strong></td>
                                    <td>Passe en cloche molle (facilement interceptée) ou passe à rebond envoyée trop près de ses propres pieds.</td>
                                    <td>Extension complète des bras avec fouetté des poignets (pouces vers le bas en fin de geste) ; pour la passe à rebond, viser un repère au sol aux <strong>2/3 de la distance</strong> vers le receveur.</td>
                                </tr>
                                <tr>
                                    <td><strong>Le Tir en Course (Double-Pas / Lay-up)</strong></td>
                                    <td>Sauter à deux pieds ou sauter du mauvais pied (pied droit à droite), lancer la balle trop fort contre le panneau en courant trop vite.</td>
                                    <td>Scander à voix haute <strong>« Droite - Gauche - Saute haut ! »</strong> (côté droit) en posant le 1er appui dès le ramassage du ballon, monter le genou droit vers le cercle et déposer la balle dans le coin supérieur du petit rectangle de la planche.</td>
                                </tr>
                                <tr>
                                    <td><strong>Le Tir à l'Arrêt &amp; en Suspension (Shoot)</strong></td>
                                    <td>Tir poussé à deux mains depuis la poitrine sans trajectoire en cloche ni rétro-rotation (backspin).</td>
                                    <td>Méthode <strong>BEEF</strong> : <em>Balance</em> (appuis équilibrés face au cercle), <em>Eyes</em> (viser l'anneau), <em>Elbow</em> (coude à 90° sous le ballon), <em>Follow-through</em> (fouetté du poignet « main dans le bocal à biscuits »).</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 3 : GRILLES D'OBSERVATION & D'ÉVALUATION SOMMATIVE (/20)     -->
        <!-- ================================================================== -->
        <section id="volet-grilles" class="volet-panel" aria-label="Grilles d'Observation et d'Évaluation Basket-Ball">
            <div class="studio-shell">
                <div class="studio-top-bar" style="background:#006233;">
                    <div>
                        <h2>📊 Grilles Officielles d'Observation &amp; d'Évaluation Sommative Basket-Ball à 5 (/20)</h2>
                        <p>Conformes aux Notes ministérielles n° 143-09 (Collège OP 2009) et n° 142-10 (Lycée Qualifiant &amp; Bac OP 2007) — Prêtes à imprimer en A4 ou télécharger en Word.</p>
                    </div>
                </div>

                <div class="studio-controls">
                    <span class="control-label">Choisissez la Grille Basket-Ball à visualiser et télécharger :</span>
                    <div class="practice-level-tabs">
                        <button type="button" class="practice-tab active" data-grille="diag" onclick="selectBasketballGrille('diag', this)">
                            <strong>1. Fiche d'Observation Diagnostique</strong>
                            <span>Recueil statistique en binôme (Match 5c5 : BJ, PR, TT, PM, Rebonds)</span>
                        </button>
                        <button type="button" class="practice-tab" data-grille="college" onclick="selectBasketballGrille('college', this)">
                            <strong>2. Grille Sommative Collège (/20)</strong>
                            <span>1AC · 2AC · 3AC (OP 2009 &amp; Note 143-09 : 12 + 3 + 5 pts)</span>
                        </button>
                        <button type="button" class="practice-tab" data-grille="lycee" onclick="selectBasketballGrille('lycee', this)">
                            <strong>3. Grille Sommative Lycée &amp; Bac (/20)</strong>
                            <span>TC · 1Bac · 2Bac (OP 2007 &amp; Note 142-10 : 14 + 3 + 3 pts)</span>
                        </button>
                        <button type="button" class="practice-tab" data-grille="dispense" onclick="selectBasketballGrille('dispense', this)">
                            <strong>4. Grille Élève Dispensé &amp; Arbitre (/20)</strong>
                            <span>Arbitrage FIBA, Table de marque (24s/Feuille) &amp; Dossier théorique</span>
                        </button>
                    </div>
                </div>

                <div class="export-action-bar" style="background:#f0fdf4;border-color:#bbf7d0;">
                    <div class="export-btn-group">
                        <button type="button" class="btn-export btn-word-fiches" onclick="exportElementAsWord('grilleA4Preview', 'Grille-Evaluation-Basketball-5x5-EPS-Maroc')">📝 Télécharger cette Grille (.doc Word)</button>
                        <button type="button" class="btn-export btn-pdf-fiches" onclick="printElementAsPdf('grilleA4Preview', 'Grille Evaluation Basket-Ball 5x5 EPS Maroc')">📄 Imprimer / Télécharger en PDF A4</button>
                    </div>
                    <button type="button" class="btn-export btn-copy-doc" onclick="copyGrillePreview(this)">📋 Copier la grille</button>
                </div>

                <div class="viewer-canvas">
                    <div id="grilleA4Preview" class="a4-sheet">
                        <!-- Injecté dynamiquement par JS -->
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 4 : TERRAIN MAROC (40+ ÉLÈVES), ÉCHAUFFEMENT & ARBITRAGE FIBA-->
        <!-- ================================================================== -->
        <section id="volet-terrain" class="volet-panel" aria-label="Gestion Grands Effectifs et Arbitrage FIBA Basket-Ball">
            <div class="content-panel-card">
                <h2>🏟️ Gérer 40 à 44 Élèves en Basket-Ball sur un Seul Terrain (28×15 m)</h2>
                <p>Au Maroc, la majorité des plateaux sportifs scolaires disposent d'un terrain de basket-ball central (28×15 m avec 2 paniers principaux, parfois complété par 2 paniers latéraux) pour un effectif de 38 à 44 élèves. Voici les deux dispositifs d'organisation de référence pour maximiser le Temps d'Engagement Moteur (TEM) :</p>

                <div class="atd-grid-2">
                    <div class="atd-box">
                        <h4>Dispositif A : L'Organisation « 2 Demi-Terrains Indépendants + Couloir Technique » (Séances 2 à 7)</h4>
                        <ul>
                            <li><strong>Panier A (Demi-terrain 1 — 15m × 14m) :</strong> Situation de surnombre offensif (3c2 ou 4c3) pour les groupes 1, 2 et 3 (rotation toutes les 3 attaques).</li>
                            <li><strong>Panier B (Demi-terrain 2 — 15m × 14m) :</strong> Situation de jeu réduit 4c4 à thème (passe-et-va ou écran) pour les groupes 4, 5 et 6.</li>
                            <li><strong>Zone Médiane &amp; Couloirs Latéraux :</strong> Les joueurs en attente active réalisent un circuit de <em>ball-handling</em> (dribble croisé, passe à rebond à deux) ou remplissent la grille d'observation en binôme.</li>
                        </ul>
                    </div>
                    <div class="atd-box" style="border-left-color:#991b1b;">
                        <h4>Dispositif B : Le Tournoi 5×5 « Les 4 Équipes de Couleur + Table Officielle FIBA » (Séances 1, 8, 9, 10)</h4>
                        <ul>
                            <li><strong>Constitution de 6 équipes stables de 6 à 7 joueurs (Équipes A, B, C, D, E, F) :</strong></li>
                            <li><strong>Sur le terrain (5c5) :</strong> Équipe A contre Équipe B (match de 6 minutes en temps continu).</li>
                            <li><strong>À la Table de Marque &amp; Arbitrage FIBA :</strong> Équipe C fournit les <strong>2 arbitres de champ</strong> (Arbitre de tête + Arbitre suiveur), le <strong>marqueur</strong> (feuille de match), le <strong>chronométreur</strong> et l'<strong>opérateur des 24 secondes</strong>.</li>
                            <li><strong>À l'Observation Statistique :</strong> Équipe D observe en binôme les joueurs de A et B · Équipes E et F s'échauffent aux lancers francs / lay-up sur paniers latéraux avant d'entrer en jeu.</li>
                        </ul>
                    </div>
                </div>

                <h3>🔥 Protocole d'Échauffement Spécifique Basket-Ball (12 minutes)</h3>
                <ol style="padding-left:1.5rem;font-size:0.9rem;color:#334155;">
                    <li><strong>Phase 1 — Activation Cardio &amp; Appuis Spécifiques Basket (3 min) :</strong> Course autour du terrain (28×15m) alternant course avant, pas chassés défensifs en position fléchie dans la raquette, course arrière, arrêts simultanés (1 temps) et alternatifs (2 temps) au coup de sifflet.</li>
                    <li><strong>Phase 2 — Mobilisation Articulaire Ciblée (3 min) :</strong> Chevilles (prévention des entorses lors des réceptions au rebond), genoux, hanches, épaules, poignets et doigts (manipulations rapides du ballon autour de la tête, de la taille et en « huit » entre les jambes).</li>
                    <li><strong>Phase 3 — Échauffement Dynamique avec Ballon : Le « Lay-up Russe » à 2 Colonnes (6 min) :</strong> Sur chaque panier, une colonne de tireurs à droite (dribble + double-pas avec la planche) et une colonne de rebondeurs à gauche (récupération du ballon avant qu'il ne touche le sol + passe de relance rapide vers la colonne opposée).</li>
                </ol>

                <h3>⚖️ Règles Officielles FIBA 2026 Indispensables en EPS</h3>
                <div class="table-wrap">
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th>Règle Officielle FIBA</th>
                                <th>Définition &amp; Application Scolaire en EPS</th>
                                <th>Sanction / Gestuelle d'Arbitrage</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Marcher &amp; Pas Zéro (Art. 25 FIBA)</strong></td>
                                <td>À la réception en mouvement, le pied qui touche le sol au moment du contrôle de balle est le <strong>Pas 0</strong> ; le joueur a ensuite droit à <strong>2 appuis (Pas 1 et Pas 2)</strong> pour s'arrêter, passer ou tirer. À l'arrêt, interdiction de lever le pied de pivot avant d'avoir lâché la balle en dribble.</td>
                                <td>Coup de sifflet, moulinet des deux poings fermés devant la poitrine → Remise en jeu latérale pour l'adversaire.</td>
                            </tr>
                            <tr>
                                <td><strong>Double Dribble / Reprise de Dribble (Art. 24)</strong></td>
                                <td>Un joueur ne peut pas dribbler une seconde fois après avoir contrôlé le ballon à deux mains (ou laissé reposer la balle dans une main paume vers le haut), sauf si un adversaire a touché la balle entre-temps.</td>
                                <td>Mouvement alternatif de haut en bas des deux mains ouvertes → Remise en jeu adverse.</td>
                            </tr>
                            <tr>
                                <td><strong>Violations Temporelles : 3s, 5s, 8s, 24s (Art. 26 à 29)</strong></td>
                                <td>• <strong>3 secondes :</strong> Interdiction pour un attaquant de rester plus de 3s dans la raquette adverse.<br>• <strong>5 secondes :</strong> Obligation de passer/tirer/dribbler en 5s lors d'une remise en jeu ou sous pression défensive proche.<br>• <strong>8 secondes :</strong> Pour faire passer le ballon de la zone arrière à la zone avant.<br>• <strong>24 secondes :</strong> Pour tenter un tir qui touche l'anneau (remise à 14s après rebond offensif).</td>
                                <td>Perte de balle — Remise en jeu pour l'équipe adverse à hauteur de la violation.</td>
                            </tr>
                            <tr>
                                <td><strong>Retour en Zone (Art. 30 FIBA)</strong></td>
                                <td>Une équipe qui contrôle le ballon dans sa zone avant ne peut pas le faire retourner dans sa zone arrière (ligne médiane comprise).</td>
                                <td>Balancement du bras tendu index pointé de gauche à droite → Remise en jeu adverse en zone avant.</td>
                            </tr>
                            <tr>
                                <td><strong>Faute Personnelle &amp; Principe du Cylindre (Art. 33 &amp; 34)</strong></td>
                                <td>Tout contact illégal avec un adversaire (taper sur les bras du dribbleur/tireur, pousser, bloquer avec les hanches). Un joueur est exclu du match à sa <strong>5ème faute personnelle</strong> ; l'équipe est en pénalité (2 lancers francs) dès la <strong>5ème faute d'équipe par quart-temps</strong>.</td>
                                <td>Poing fermé levé → Remise en jeu (ou 2/3 Lancers Francs si la faute est commise sur un joueur en action de tir).</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 5 : CARTES DE TOUS LES ARTICLES & DOSSIERS BASKET DU SITE    -->
        <!-- ================================================================== -->
        <section id="volet-articles" class="volet-panel" aria-label="Articles et Dossiers Basket-Ball sur ProfEPS">
            <div class="content-panel-card">
                <h2>📚 Bibliothèque Complète des Articles &amp; Dossiers Basket-Ball sur ProfEPS Maroc</h2>
                <p>Accédez directement à tous nos articles pédagogiques, projets de cycles et guides réglementaires FIBA consacrés au Basket-Ball à 5 et au Basket 3×3 :</p>

                <div class="articles-cards-grid">
                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Guide Didactique Complet · Collège &amp; Lycée</div>
                            <h3>Séance de Basketball en EPS au Maroc : Guide Complet Collège et Lycée (ATD, Situations &amp; Grille)</h3>
                            <p>Dossier pédagogique de référence : hiérarchie des gestes techniques (dribble, passe, lay-up), structure d'une séance de 55 min, 3 situations progressives et remédiations.</p>
                        </div>
                        <a href="article-basketball-eps.html" class="rel-card-link">Lire le guide complet Basket-Ball EPS →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Cycle Secondaire Collégial · OP 2009</div>
                            <h3>Projet de Cycle Basketball Collège — EPS Maroc (10 Séances Détaillées &amp; Grille OP 2009)</h3>
                            <p>Progression complète en 10 séances pour 1AC, 2AC et 3AC : sortie de grappe, dribble tête levée, tir en course (double-pas) et surnombre 3c2.</p>
                        </div>
                        <a href="cycle-basketball-college-eps-maroc.html" class="rel-card-link">Voir le dossier Cycle Basket Collège →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Cycle Secondaire Qualifiant · OP 2007</div>
                            <h3>Projet de Cycle Basketball Lycée — EPS Maroc (10 Séances : Pick &amp; Roll, Contre-Attaque &amp; Zone 2-3)</h3>
                            <p>Progression qualifiante pour TC, 1ère Bac et 2ème Bac : tir en suspension, écran porteur, transition rapide et barème certificatif 14/3/3.</p>
                        </div>
                        <a href="cycle-basketball-lycee-eps-maroc.html" class="rel-card-link">Voir le dossier Cycle Basket Lycée →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Règlement Officiel &amp; Arbitrage · FIBA 2026</div>
                            <h3>Règlement Officiel Basketball (Code FIBA 2026 &amp; Gestes d'Arbitrage) : Terrain 28×15m, Pas Zéro &amp; 24s</h3>
                            <p>Toutes les règles officielles FIBA expliquées pour l'EPS et le concours CRMEF : dimensions exactes, règle du pas zéro, violations temporelles et fautes.</p>
                        </div>
                        <a href="reglement-basketball-fiba-gestes-arbitrage-eps.html" class="rel-card-link">Consulter le Règlement FIBA 2026 →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Formation des Élèves Arbitres · Visuel</div>
                            <h3>Guide Complet des Gestes d'Arbitres au Basketball (Signaux FIBA : Points, Violations &amp; Fautes)</h3>
                            <p>Support pédagogique pour former vos élèves arbitres et les élèves dispensés à la gestuelle officielle FIBA vers la table de marque.</p>
                        </div>
                        <a href="article-gestes-arbitres-basketball.html" class="rel-card-link">Voir les Gestes d'Arbitres Basket →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Format Demi-Terrain · Grands Effectifs</div>
                            <h3>Basketball 3×3 en EPS au Maroc : Règles Officielles FIBA, Organisation sur Demi-Terrain &amp; Cycle</h3>
                            <p>Comment exploiter le format olympique Basket 3×3 sur un seul panier pour faire jouer simultanément 40 élèves avec une haute densité motrice.</p>
                        </div>
                        <a href="article-basket-3x3-eps.html" class="rel-card-link">Découvrir le dossier Basket 3×3 EPS →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Règlement Spécifique 3×3 · FIBA</div>
                            <h3>Règlement Officiel Basket 3×3 FIBA en EPS : Demi-Terrain, 12 Secondes, Check-Ball &amp; Score (21 pts)</h3>
                            <p>Synthèse réglementaire du 3×3 : règle du dégagement derrière l'arc après rebond défensif, chrono de 12 secondes et barème 1 point / 2 points.</p>
                        </div>
                        <a href="reglement-basket-3x3-fiba-arbitrage-eps.html" class="rel-card-link">Voir le Règlement Basket 3×3 FIBA →</a>
                    </article>
                </div>
            </div>
        </section>

    </main>

    <!-- SCRIPT INTERACTIF DU STUDIO BASKET-BALL À 5 (6 NIVEAUX × 4 NIVEAUX DE PRATIQUE + GRILLES + EXPORT WORD/PDF) -->
    <script>
      var BB_SCHOOL_LEVELS = {{
        "1AC": {{
          label: "1ère Année Collège (1AC)",
          ref: "Orientations Pédagogiques 2009 (Cycle Secondaire Collégial) · Note n° 143-09",
          oti: "L'élève de la 1ère année collégiale doit pouvoir acquérir une motricité correcte lui permettant de s'adapter aux exigences des situations (forme et rythme) et s'intégrer dans le groupe.",
          comp: "S'approprier les règles fondamentales du Basket-Ball (non-contact, marcher, reprise de dribble), dribbler tête levée et coopérer avec ses partenaires pour faire progresser le ballon vers le panier adverse.",
          bareme: "Habiletés motrices : 12 pts (Produit 6 pts + Processus 6 pts) · Connaissances conceptuelles : 3 pts · Comportement & Rôles sociaux : 5 pts"
        }},
        "2AC": {{
          label: "2ème Année Collège (2AC)",
          ref: "Orientations Pédagogiques 2009 (Cycle Secondaire Collégial) · Note n° 143-09",
          oti: "L'élève de la 2ème année collégiale doit pouvoir ajuster l'énergie physique et la maîtriser et fournir l'effort et l'orienter pour effectuer des réalisations coordonnées et organisées, et communiquer avec les autres.",
          comp: "Rechercher le gain d'une rencontre de Basket-Ball par une montée de balle collective en couloirs (démarquage en appui/soutien) et conclure par un tir en course (double-pas) près du cercle.",
          bareme: "Habiletés motrices : 12 pts (Produit 6 pts + Processus 6 pts) · Connaissances conceptuelles : 3 pts · Comportement & Rôles sociaux : 5 pts"
        }},
        "3AC": {{
          label: "3ème Année Collège (3AC)",
          ref: "Orientations Pédagogiques 2009 (Cycle Secondaire Collégial) · Note n° 143-09",
          oti: "L'élève de la 3ème année collégiale doit pouvoir ajuster les éléments de l'acte moteur et l'adapter aux différentes situations en fonction de ses exigences organisationnelles et réglementaires, et s'exercer sur la pratique des droits et devoirs pour réaliser un projet sportif individuel ou collectif.",
          comp: "Construire et exécuter un projet collectif d'attaque (surnombre offensif, passe-et-va) et de défense individuelle (axe ballon-panier) en 5c5 tout en assumant l'arbitrage FIBA et la table de marque.",
          bareme: "Habiletés motrices : 12 pts (Produit 6 pts + Processus 6 pts) · Connaissances conceptuelles : 3 pts · Comportement & Rôles sociaux : 5 pts"
        }},
        "TC": {{
          label: "Tronc Commun (TC)",
          ref: "Orientations Pédagogiques 2007 (Cycle Secondaire Qualifiant) · Note n° 142-10",
          oti: "L'élève du Tronc Commun doit pouvoir maîtriser les composantes du comportement moteur et pouvoir s'adapter aux différentes situations et faire face à ses défis et accepter l'intégration dans le groupe.",
          comp: "Conserver collectivement le ballon et progresser rapidement dans les 3 couloirs de jeu direct pour conclure en surnombre (double-pas ou tir ouvert) face à une défense organisée.",
          bareme: "Habiletés motrices : 14 pts (Efficacité collective/individuelle 7 pts + Processus technique/tactique 7 pts) · Connaissances conceptuelles : 3 pts · Comportement : 3 pts"
        }},
        "1BAC": {{
          label: "1ère Année Baccalauréat (1Bac)",
          ref: "Orientations Pédagogiques 2007 (Cycle Secondaire Qualifiant) · Note n° 142-10",
          oti: "L'élève de la 1ère année Bac doit pouvoir confronter les situations motrices grâce à l'adéquation des différents éléments de l'acte moteur et la planification de différents types d'effort physique individuel ou collectif.",
          comp: "Alterner jeu rapide de contre-attaque et attaque placée (triple menace, passe-et-va, fixation-passe) face à une défense homme-à-homme ou de zone 2-3, et verrouiller le rebond défensif.",
          bareme: "Habiletés motrices : 14 pts (Efficacité 7 pts + Processus 7 pts) · Connaissances conceptuelles : 3 pts · Comportement : 3 pts"
        }},
        "2BAC": {{
          label: "2ème Année Baccalauréat (2Bac)",
          ref: "Orientations Pédagogiques 2007 (Examen National / Contrôle Continu Bac Sport) · Note n° 142-10",
          oti: "L'élève de la 2ème année Bac doit pouvoir analyser différentes situations et interactions motrices et s'intégrer volontairement dans la planification et la réalisation de projets individuels et collectifs.",
          comp: "Concevoir et réguler un projet tactique collectif en 5c5 (écran porteur Pick & Roll, pénétration-kick-out, défense de zone 2-3 ou homme-à-homme avec aide) pour gagner le match dans le respect intégral du code FIBA.",
          bareme: "Habiletés motrices : 14 pts (Efficacité 7 pts + Processus 7 pts) · Connaissances conceptuelles : 3 pts · Comportement : 3 pts"
        }}
      }};

      var BB_PRACTICE_LEVELS = {{
        "N1": {{
          shortName: "Niveau 1 (Débutant)",
          title: "Niveau 1 — Débutant : Sortir de la grappe, dribbler tête levée et progresser par passes vers l'avant",
          otcPrefix: "Rechercher le gain d'une rencontre en 4c4 ou 5c5 en rompant l'attroupement autour du ballon (la grappe) par un dribble contrôlé tête levée et des passes poitrine/rebond assurées vers l'avant pour amener la balle sous le panier et marquer.",
          seances: [
            ["Séance 1 — Évaluation Diagnostique (Match 5c5 / 4c4)", "Identifier le niveau initial des élèves en situation de référence (2×6 min) à l'aide de la fiche d'observation statistique en binôme.", "Terrain 28×15m · Tournoi 4 équipes · Matchs de 6 min avec arbitres et observateurs.", "Respecter les 3 règles d'or : interdiction de tout contact corporel, du marcher et de la reprise de dribble.", "Prendre l'information autour de soi dès la réception du ballon ; éviter de s'agglutiner autour du porteur.", "Indice collectif de conservation > 40% et au moins 4 tirs tentés près du cercle par match.", "Jeu en 4c4 sur demi-terrain ou terrain complet pour augmenter l'espace libre par joueur."],
            ["Séance 2 — Dribble Tête Levée, Arrêts (1 et 2 temps) & Pied de Pivot", "Passer d'un dribble regardé et frappé avec la paume à un dribble contrôlé avec les doigts tout en regardant devant soi.", "Demi-terrain · Carré de 12m × 12m · 1 ballon pour 2 élèves (Ateliers dribble + arrêt au coup de sifflet).", "Dribbler à hauteur de hanche et annoncer à haute voix le chiffre montré avec les doigts par le partenaire placé à 5m.", "Fléchir les jambes à l'arrêt (arrêt simultané 1 temps ou alternatif 2 temps), fixer le pied de pivot et protéger le ballon.", "Réaliser un parcours de 30 secondes de dribble et 4 arrêts-pivots sans regarder la balle ni commettre de marcher.", "Imposer le dribble de la main faible ou introduire un « chasseur de ballons » dans la zone."],
            ["Séance 3 — Sortir de la Grappe : Passes Poitrine / Rebond & Occupation des 3 Couloirs", "Écarter le jeu sur la largeur du terrain (15m) pour offrir au porteur deux lignes de passe claires hors de la grappe.", "Terrain divisé par des plots en 3 couloirs longitudinaux (Gauche, Centre, Droite) · Situation 3c1 puis 4c2.", "Un panier vaut 3 points si le ballon est passé par les 3 couloirs sans reprise de dribble avant le tir.", "Pour le passeur : tendre les bras et fouetter les poignets ; pour le non-porteur : occuper un couloir vide en avant du ballon.", "Amener le ballon dans la raquette adverse 4 fois sur 5 sans interception ni perte de balle.", "Interdire le dribble dans la zone centrale pour obliger la passe rapide vers les couloirs latéraux."],
            ["Séance 4 — Initiation au Tir à Courte Distance (Planche à 45°) & Rythme du Double-Pas", "Découvrir la mécanique du tir à une main avec la planche et coordonner les deux appuis réglementaires du lay-up.", "2 paniers · Ateliers à 45° droite et gauche avec deux lattes/cerceaux au sol matérialisant les appuis Droite-Gauche.", "À droite : poser pied Droit dans le 1er cerceau (ramasser la balle), pied Gauche dans le 2ème (impulsion haute) et viser le coin haut du petit carré.", "Main de tir sous le ballon, main guide sur le côté ; transformer la vitesse de course en saut vertical vers le cercle.", "Réussir 4 double-pas réglementaires (sans marcher) et toucher la cible (carré/anneau) sur 5 passages.", "Départ d'abord à 1 pas sans dribble, puis après 2 dribbles d'élan depuis la ligne des 3 points."],
            ["Séance 5 — Se Démarquer en Appui et en Soutien (Jeu en Triangle 3c1 puis 3c2)", "Se déplacer sans ballon pour sortir de l'ombre du défenseur (alignement porteur-défenseur-receveur).", "Demi-terrain · Situation 3 attaquants contre 1 puis 2 défenseurs dans un espace de 14m × 12m.", "Le porteur ne peut dribbler que 2 fois maximum : les deux partenaires doivent lui offrir un appui (devant) et un soutien (côté/arrière).", "Appeler la balle avec la main cible loin du défenseur ; utiliser la passe à rebond aux 2/3 de la distance.", "Enchaîner 4 passes consécutives et obtenir un tir seul sous le panier 3 fois sur 5.", "Passer de 3c1 à 3c2 dès que le groupe marque 3 paniers consécutifs."],
            ["Séance 6 — Progresser vers le Panier : Choisir entre Dribbler (Couloir Libre) et Passer", "Résoudre le problème fondamental : « J'avance en dribble si mon couloir est libre, je passe si un défenseur me barre la route ».", "Terrain complet en vagues de 2c1 puis 3c2 · Défenseur placé à la ligne médiane puis à la ligne des 3 points.", "Si le défenseur recule ou flotte, j'attaque le panier en dribble ; s'il monte sur moi, je m'arrête et je passe au partenaire démarqué.", "Lire la position du défenseur dès le milieu du terrain (tête levée) ; ne jamais foncer sur le défenseur (faute offensive).", "Prendre la bonne décision (sans perte de balle ni passage en force) et tirer sur 4 montées sur 5.", "Limiter la durée de l'attaque à 8 secondes pour favoriser la vitesse de décision."],
            ["Séance 7 — Défendre sans Faute de Contact : Se Placer sur l'Axe Ballon-Panier", "Comprendre et appliquer le principe du non-contact : défendre avec ses jambes (pas chassés) entre son adversaire et le cercle.", "Demi-terrain · Duels 1c1 en couloirs puis 3c3 avec règle « Panier accordé d'office en cas de faute sur les bras ».", "Le défenseur doit toujours voir à la fois son joueur et le ballon, jambes fléchies, bras écartés ou verticaux (principe du cylindre).", "Reculer d'un demi-pas face à un dribbleur rapide pour fermer l'accès à la raquette ; ne jamais tenter de frapper le ballon.", "Stopper ou obliger l'attaquant à s'arrêter hors de la raquette 3 fois sur 5 sans aucune faute personnelle.", "Réduire la largeur du couloir pour avantager le placement défensif au départ."],
            ["Séance 8 — Du Rebond Défensif à la Relance vers l'Avant", "Réagir immédiatement au tir adverse pour capter le rebond à deux mains et relancer le jeu vers un partenaire écarté.", "Demi-terrain avec relance vers la ligne médiane · 3c3 sous le panier.", "Dès que le ballon touche l'anneau : sauter à deux mains, pivoter vers l'extérieur (couloir latéral) et effectuer une première passe propre.", "Protéger le ballon au menton (coudes écartés légalement) après le rebond ; les ailiers sprintent dans les couloirs latéraux.", "Réussir 4 sorties de balle propres jusqu'à la ligne médiane en moins de 4 secondes après le rebond.", "Ajouter un défenseur qui gêne la première passe de relance."],
            ["Séance 9 — Match Dirigé 5c5 à Thème & Initiation à l'Arbitrage FIBA", "Transférer les acquis techniques et tactiques dans un match 5c5 arbitré par les élèves (marcher, reprise, sortie, faute).", "Tournoi 5c5 sur terrain complet · Matchs de 7 min · 2 arbitres-élèves + 2 marqueurs à la table.", "Panier normal = 2 pts ; Panier marqué après 3 passes sans reprise de dribble = 4 pts.", "Utiliser les gestes officiels FIBA (moulinet marcher, reprise de dribble, poing levé pour faute, 2 doigts pour 2 points).", "Moins de 3 reprises de dribble par équipe et 80% des coups de sifflet justifiés.", "Rotation toutes les 7 minutes entre joueurs, arbitres et observateurs statistiques."],
            ["Séance 10 — Évaluation Sommative Finale (/20)", "Évaluer les compétences motrices, conceptuelles et comportementales en situation réelle de compétition 5c5.", "Tournoi final par poules de niveau · Matchs de 8 min · Grille officielle OP 2009 / OP 2007.", "Application complète du règlement adapté et tenue autonome de la table de marque et de l'arbitrage.", "S'investir pleinement dans le jeu collectif (porteur, non-porteur, défenseur) et dans les rôles sociaux.", "Attribution de la note sommative sur 20 points.", "Constitution de poules homogènes pour équilibrer le rapport de force."]
          ]
        }},
        "N2": {{
          shortName: "Niveau 2 (Débrouillé)",
          title: "Niveau 2 — Débrouillé : Jeu en 3 couloirs, surnombre 2c1 / 3c2 et tir en course (Double-pas)",
          otcPrefix: "Rechercher le gain de la rencontre par une montée de balle rapide dans les trois couloirs de jeu direct pour créer un surnombre offensif (2c1, 3c2) et conclure par un tir en course (lay-up) à haut pourcentage de réussite.",
          seances: [
            ["Séance 1 — Évaluation Diagnostique (Match 5c5)", "Évaluer la capacité des élèves à occuper l'espace en montée de balle et à conclure en course lors d'un match 5c5.", "Terrain 28×15m · Tournoi 4 équipes · Fiche d'observation statistique en binôme.", "Règlement FIBA adapté (marcher, reprise, 3s dans la raquette, fautes).", "Enchaîner réception en course et passe vers l'avant ou double-pas.", "Plus de 50% des ballons amenés en zone avant aboutissent à un tir dans la raquette.", "Limiter à 3 dribbles consécutifs maximum par joueur."],
            ["Séance 2 — Dribble de Progression Rapide & Changement de Main (Cross-over)", "Progresser à pleine vitesse en dribble tout en protégeant la balle et en changeant de main pour éliminer un obstacle.", "3 couloirs sur 28m · Slalom dynamique à haute vitesse terminé par un double-pas sur chaque panier.", "Balle poussée en avant de la hanche en course ; dribble bas et croisé sous les genoux au plot de changement de direction.", "Conserver la tête levée pendant tout le changement de main ; accélérer sur les 2 premiers appuis après le cross-over.", "Franchir le terrain en moins de 6 secondes et réussir 4 double-pas sur 5.", "Remplacer le plot central par un défenseur semi-actif en zone médiane."],
            ["Séance 3 — Perfectionnement du Tir en Course (Lay-up Droite, Gauche & Pas Zéro)", "Maîtriser le double-pas des deux côtés du panier en exploitant le Pas Zéro FIBA pour gagner en vitesse et en hauteur.", "Demi-terrain · 2 colonnes à 45° (Droite et Gauche) + 1 passeur en tête de raquette.", "Recevoir la balle en course (Pas 0), enchaîner 1-2 sans dribbler, sauter haut sur une jambe et déposer avec la planche.", "Côté droit : appel pied gauche / tir main droite ; Côté gauche : appel pied droit / tir main gauche (ou main droite croisée).", "Marquer au moins 3 paniers sur 5 à droite ET 2 paniers sur 5 à gauche.", "Ajouter un défenseur qui part en poursuite à 2 mètres derrière l'attaquant."],
            ["Séance 4 — Montée de Balle à 3 Couloirs sans Dribble (La Tresse Simplifiée & Couloirs Directs)", "Faire progresser le ballon de la ligne de fond à l'autre panier en moins de 5 secondes par passes tendues en course.", "Terrain complet 28m · Vagues de 3 joueurs (1 meneur central + 2 ailiers dans les couloirs latéraux).", "Interdiction de poser un dribble entre la ligne de fond et la ligne à 3 points adverse : uniquement des passes dans la course.", "Donner la balle à hauteur de poitrine en avant du partenaire qui court ; courir le long des lignes de touche avant de couper à 45°.", "Réussir 4 montées de balle complètes sur 5 en moins de 6 secondes avec tir en course.", "Introduire un défenseur dans la raquette opposée (transformation immédiate en 3c1)."],
            ["Séance 5 — Exploiter le Surnombre Offensif 2c1 puis 3c2", "Fixer le défenseur par un engagement franc vers le cercle pour libérer le partenaire démarqué.", "Terrain complet · Aller en 2c1, Retour immédiat en 3c2 avec le joueur ayant tiré qui devient défenseur.", "Règle d'or : « J'attaque le panier en dribble jusqu'à ce que le défenseur me prenne en charge ; dès qu'il sort sur moi, je passe ».", "Interdiction de faire une passe lobée par-dessus le défenseur ; utiliser la passe à rebond ou tendue dans le timing.", "Obtenir un lay-up ouvert sans opposition directe sur 4 situations sur 5.", "Imposer un chronomètre de 7 secondes maximum pour conclure le 3c2."],
            ["Séance 6 — La Position de Triple Menace & le Départ Direct / Croisé en 1c1", "Adopter systématiquement une posture équilibrée à la réception permettant de tirer, passer ou déborder son vis-à-vis.", "Demi-terrain · Ateliers 1c1 depuis les postes d'ailiers (45°) et tête de raquette.", "À la réception : fléchir les jambes, ballon protégé à la hanche, regard vers le cercle (Triple menace).", "Si le défenseur est à plus d'un bras : je tire ; s'il me colle : je feinte le tir et je pars en dribble bas (départ direct ou croisé).", "Gagner son duel 1c1 ou obtenir un tir équilibré 3 fois sur 5.", "Ajouter un partenaire en appui pour transformer le 1c1 en 2c2 avec option passe."],
            ["Séance 7 — Initiation au Passe-et-Va (Give and Go) face à une Défense Individuelle", "Enchaîner une passe à un partenaire suivie d'un changement de rythme explosif vers le panier pour recevoir en retour.", "Demi-terrain · Situation 2c2 puis 3c3 avec bonification (+2 pts) pour tout panier marqué sur passe-et-va.", "Après ma passe, je ne reste jamais statique : je marque un temps d'arrêt puis je sprinte vers le cercle en demandant la balle.", "Pour le receveur-relais : protéger la balle par un pivot et redonner en passe à rebond dans la course du coupeur.", "Réussir 3 enchaînements de passe-et-va aboutissant à un tir sous le cercle sur 5 possessions.", "Élargir au 4c4 demi-terrain avec obligation de bouger après chaque passe."],
            ["Séance 8 — Organisation du Repli Défensif & Protection de la Raquette", "Empêcher le surnombre adverse en sprintant dès la perte de balle pour protéger l'axe central et la raquette.", "Terrain complet · Situation 4c4 en transition continue (attaque-défense-attaque).", "Dès la perte de balle : le joueur le plus proche ralentit le porteur, les 3 autres sprintent dans leur raquette.", "Se retourner face au ballon en courant ; communiquer pour répartir les attaquants (« J'ai la balle ! », « J'ai l'ailier ! »).", "Stopper la contre-attaque adverse (aucun panier encaissé en moins de 6s) sur 4 transitions sur 5.", "Accorder 3 points à la défense si elle force l'attaque à jouer placé au-delà de 8 secondes."],
            ["Séance 9 — Match 5c5 Arbitré & Tenue de la Table de Marque (Règle des 3s et 8s)", "Mettre en œuvre le jeu rapide en 3 couloirs lors d'un match 5c5 régulé par un duo d'arbitres et une table complète.", "Tournoi 5c5 · 2 arbitres FIBA + 1 marqueur + 1 chronométreur des 8s/24s.", "Application stricte des 8 secondes pour franchir la ligne médiane et des 3 secondes dans la raquette.", "Occupation permanente des 2 couloirs latéraux en transition ; arbitrage sonore et gestuel clair.", "Zéro violation des 8s et plus de 60% des tirs pris dans la zone à haut pourcentage (raquette).", "Coaching autonome de 1 minute à la mi-temps appuyé sur la fiche d'observation."],
            ["Séance 10 — Évaluation Sommative Finale (/20)", "Valider le niveau d'acquisition individuel et collectif en situation réglementaire 5c5.", "Tournoi final 5c5 par poules de niveau · Grille officielle OP 2009 / OP 2007 sur 20 points.", "Règlement officiel adapté + évaluation des rôles d'arbitre et d'observateur.", "Efficacité dans la montée de balle, le tir en course, le repli défensif et l'arbitrage.", "Notation finale sur 20 points.", "Matchs de classement équilibrés."]
          ]
        }},
        "N3": {{
          shortName: "Niveau 3 (Confirmé)",
          title: "Niveau 3 — Confirmé : Contre-attaque à 3 couloirs, tir en suspension, passe-et-va & défense de zone 2-3",
          otcPrefix: "S'intégrer dans une équipe de 5 joueurs pour alterner efficacement contre-attaque structurée à 3 couloirs et attaque placée (tir en suspension, passe-et-va, pénétration-passe) tout en défendant collectivement en homme-à-homme ou en zone 2-3.",
          seances: [
            ["Séance 1 — Évaluation Diagnostique (Match 5c5 FIBA)", "Analyser la capacité des équipes à enchaîner transition rapide et attaque placée face à une défense repliée.", "Terrain 28×15m · Matchs 5c5 (2×7 min) · Fiche d'observation technico-tactique.", "Règles FIBA complètes (pas zéro, 3s, 8s, 24s, fautes d'équipe).", "Identifier si le surnombre est jouable (< 5s) ou s'il faut installer le système placé (1-2-2 ou 1-3-1).", "Taux d'efficacité collective (Tirs ouverts / Possessions) > 55%.", "Bonifier les paniers sur contre-attaque ou après fixation-passe ressortie."],
            ["Séance 2 — Le Tir en Suspension (Jump-Shot) à Mi-Distance & Méthode BEEF", "Acquérir un tir en suspension équilibré et précis à 4-5 mètres pour sanctionner une défense reculée dans la raquette.", "Demi-terrain · 3 ateliers de tir (45° gauche, tête de raquette, 45° droite) après réception ou 1 dribble.", "Arrêt simultané équilibré (pieds largeur d'épaules), impulsion verticale, coude à 90° sous la balle et lâcher au sommet du saut.", "Maintenir le poignet cassé (« col de cygne ») après le lâcher pour donner du backspin (rétro-rotation) au ballon.", "Réussir au moins 3 tirs en suspension sur 6 depuis chacun des 3 secteurs.", "Ajouter un défenseur en contestation tardive (close-out bras haut) pour travailler le tir sous pression."],
            ["Séance 3 — Contre-Attaque Structurée à 3 Couloirs dès le Rebond Défensif", "Organiser la 1ère passe de sortie (outlet pass) vers le meneur et le remplissage immédiat des 2 couloirs latéraux.", "Terrain complet · Situation 3c0 puis 3c2 déclenchée par un tir du professeur sur le panneau.", "Rebondeur (intérieur) → Passe d'ouverture latérale au meneur → Montée au centre et passe à l'un des 2 ailiers lancés à 45°.", "Le ballon ne doit toucher le sol (dribble) que si la passe vers l'avant est fermée ; finir en moins de 5 secondes.", "Conclure 4 contre-attaques sur 5 en moins de 5 secondes avec maximum 2 dribbles.", "Faire re-rentrer un 3ème défenseur au sprint (transformation en 3c3 en transition)."],
            ["Séance 4 — Fixation en Pénétration & Passe de Décharge (Drive and Kick-out)", "Attaquer l'intervalle entre deux défenseurs en dribble pour provoquer l'aide défensive et servir le partenaire libéré.", "Demi-terrain · Situation 3c3 puis 4c4 à partir d'une structure écartée (4 joueurs autour de l'arc).", "Le porteur bat son défenseur en 1c1 vers le cercle : si l'aide défensive ferme la raquette, passe tendue vers l'ailier démarqué.", "Pour les non-porteurs : se déplacer sur la ligne à 3 pts (spot-up) pour ouvrir la ligne de vision du pénétrateur.", "Obtenir 4 tirs totalement ouverts (en course ou à mi-distance) sur 6 attaques.", "Accorder 3 points à tout panier marqué sur réception-tir (catch & shoot) après pénétration-passe."],
            ["Séance 5 — Initiation à l'Écran Porteur (Pick and Roll) en 2c2 puis 3c3", "Utiliser un écran légal posé sur le défenseur du porteur de balle pour créer un avantage numérique à 2 joueurs.", "Demi-terrain · Ateliers 2c2 (Meneur + Intérieur) en poste haut et à 45°.", "L'intérieur pose un écran statique équilibré (pieds fixes, bras croisés sur la poitrine) sur le flanc du défenseur du meneur.", "Le meneur frôle l'épaule de son poseur d'écran : s'il a le couloir, il tire ; si le 2ème défenseur sort, il passe à l'intérieur qui roule (roll) vers le cercle.", "Réussir 3 lectures justes de Pick & Roll (panier du meneur ou passe au rouleur) sur 5 essais.", "Ajouter un ailier au coin pour travailler le 3c3 sur écran porteur."],
            ["Séance 6 — Défense Homme-à-Homme : Côté Ballon (Fermé) vs Côté Aide (Ouvert / Triangle)", "Coordonner la pression individuelle sur le porteur et l'aide défensive des joueurs éloignés du ballon.", "Demi-terrain · 4c4 puis 5c5 avec travail spécifique du placement défensif à chaque passe de l'attaque.", "À 1 passe du ballon : contestation de la ligne de passe ; à 2 passes du ballon : un pied dans la raquette en triangle (Ballon - Moi - Mon joueur).", "Communiquer fort à chaque passe et effectuer l'écran de retard (box-out) dès le déclenchement du tir.", "Limiter l'équipe adverse à un seul tir par possession (0 rebond offensif concédé) sur 4 actions sur 5.", "Siffler une pénalité de +2 pts pour l'attaque si aucun défenseur côté faible n'est placé en aide dans la raquette."],
            ["Séance 7 — La Défense de Zone 2-3 : Organisation, Coulissement et Rebond", "Protéger collectivement la raquette et fermer les pénétrations par une défense de zone 2-3 synchronisée.", "Demi-terrain · 5 défenseurs en zone 2-3 (2 arrières en haut, 3 grands alignés près de la ligne de fond) contre 5 attaquants.", "Toute la zone se déplace comme un bloc solidaire en fonction de la position du ballon ; bras actifs pour couper les passes intérieures.", "Verrouiller le rebond en triangle (les 3 joueurs de la ligne basse + le gardien côté faible).", "Provoquer 3 interceptions, violations des 24s ou tirs contestés hors raquette sur 5 possessions.", "Enchaîner chaque rebond défensif de la zone 2-3 par une contre-attaque rapide des 2 joueurs hauts."],
            ["Séance 8 — Attaque de la Défense de Zone 2-3 (Jeu avec Poste Haut / Pivot Flash)", "Désorganiser une défense de zone 2-3 par une circulation rapide du ballon et la fixation en poste haut (ligne des lancers francs).", "Demi-terrain · 5 attaquants en dispositif 1-3-1 contre une défense de zone 2-3.", "Faire circuler le ballon rapidement autour de la zone, servir l'intérieur au poste haut (coude de la raquette) qui pivote face au cercle.", "Depuis le poste haut : tir à 4m, passe intérieur-intérieur (high-low) dans le dos de la zone ou passe à 45° pour un tir ouvert.", "Obtenir un tir ouvert dans le cœur de la zone ou à 45° sur 4 attaques placées sur 5.", "Laisser la défense choisir librement entre Homme-à-Homme et Zone 2-3 à chaque possession (lecture par le meneur)."],
            ["Séance 9 — Match Officiel 5c5 FIBA (2×10 min), Temps Morts & Table de Marque Complète", "Gérer un match complet en autonomie avec projet tactique d'équipe, arbitrage à 2 et table de marque officielle.", "Tournoi 5c5 · 2 arbitres FIBA en diagonale (Lead / Trail) + Feuille de marque + Chrono 24s.", "Chaque capitaine/coach d'équipe dispose d'un temps mort par mi-temps pour ajuster son système offensif et défensif.", "Respect intégral du code FIBA (pas zéro, fautes personnelles et d'équipe, lancers francs, 24s/14s).", "Exécution cohérente du projet de jeu (> 65%) et tenue irréprochable de la feuille de marque.", "Dernières 2 minutes du match jouées en situation de « Money Time » (score serré, gestion du chrono)."],
            ["Séance 10 — Évaluation Sommative Certificative (/20)", "Évaluer les élèves en situation réglementaire de compétition 5c5 selon le barème officiel OP.", "Tournoi final · Grille officielle Collège (12/3/5) ou Lycée & Bac (14/3/3).", "Application stricte du code FIBA et rotation sur les rôles d'officiels.", "Mobiliser toutes les compétences technico-tactiques, conceptuelles et citoyennes acquises.", "Attribution de la note finale sur 20 points.", "Poules homogènes de niveau."]
          ]
        }},
        "N4": {{
          shortName: "Niveau 4 (Élite / ASS)",
          title: "Niveau 4 — Élite & Sport Scolaire ASS : Systèmes Pick & Roll, Écrans non-porteurs, Zone Press & FIBA",
          otcPrefix: "Concevoir, piloter et adapter en temps réel un projet stratégique collectif en 5c5 (combinaisons Pick & Roll / Pop, écrans non-porteurs, attaque de zone 2-3/1-3-1 et défense tout-terrain / demi-terrain avec aide) pour performer en compétition ASS / FRMSS.",
          seances: [
            ["Séance 1 — Diagnostic Stratégique & Profilage par Poste (Postes 1 à 5)", "Évaluer le rendement individuel par poste spécifique (Meneur 1, Arrière 2, Ailier 3, Ailier fort 4, Pivot 5) et le collectif en 5c5 FIBA.", "Terrain 28×15m · Match officiel 5c5 · Fiche statistique avancée (Évaluation FIBA : Pts + Reb + PD + Int - BP - Tirs ratés).", "Règles FIBA 2026 intégrales avec chronomètre des 24/14 secondes.", "Optimiser la sélection de tir (> 50% à 2 pts, > 33% à 3 pts) et limiter les balles perdues (< 3 par quart-temps).", "Identification précise du cinq majeur, des rotations et des systèmes préférentiels.", "Imposer un changement défensif au signal du coach."],
            ["Séance 2 — Lecture Avancée du Pick and Roll (Drop, Switch, Trap / Show)", "Adapter la réponse du porteur et du poseur d'écran aux 3 défenses possibles sur Pick & Roll.", "Demi-terrain · 3c3 puis 5c5 à partir d'un Pick & Roll central ou latéral (Side PnR).", "Si le défenseur du pivot recule (Drop) → Tir en suspension du meneur ; s'il change (Switch) → Avantage de taille au poste bas ; s'il sort fort (Trap) → Passe rapide au Short-Roll.", "Poser l'écran au bon angle, créer l'écartement (Spacing des 3 autres joueurs au périmètre).", "Réussir la bonne lecture tactique et obtenir un tir à haute valeur attendue 4 fois sur 5.", "La défense change secrètement de couverture sur Pick & Roll à chaque possession."],
            ["Séance 3 — Les Écrans Non-Porteurs (Down-Screen, Back-Screen & Flare)", "Libérer les tireurs et les coupeurs sans ballon grâce aux écrans posés loin du porteur.", "Demi-terrain · 3c3 et 5c5 sans dribble autorisé pendant les 8 premières secondes de l'attaque placée.", "Si le défenseur suit le tireur (Curl) → Coupe vers le panier ; s'il coupe sous l'écran → Sortie au périmètre (Fade/Flare) pour un tir à 3 pts.", "Synchroniser le regard du passeur avec la sortie d'écran du tireur ; arrêt équilibré en 1-2 face au cercle.", "Obtenir un tir ouvert ou un lay-up sur écran non-porteur 4 fois sur 5.", "Enchaîner un écran non-porteur suivi immédiatement d'un main-à-main (Hand-off / DHO)."],
            ["Séance 4 — Transition Rapide « Secondary Break » (Enchaînement Contre-Attaque → Système)", "Passer sans temps mort de la contre-attaque primaire à une attaque en mouvement (Drag Screen en transition) si le surnombre initial est stoppé.", "Terrain complet 5c5 · Chronométrage : tir en < 5s (Primaire) ou Drag Screen entre la 5ème et la 10ème seconde.", "Les deux premiers intérieurs courent d'un cercle à l'autre (Rim Run), les ailiers écartent aux coins (Corners), le second intérieur pose un écran en transition (Drag) pour le meneur.", "Ne jamais s'arrêter pour attendre l'installation : punir la défense avant qu'elle ne soit totalement placée.", "Marquer ou obtenir un tir ouvert dans les 10 premières secondes des 24s sur 4 possessions sur 5.", "Bonifier de +2 points tout panier inscrit entre la 4ème et la 10ème seconde de possession."],
            ["Séance 5 — Jeu Intérieur Poste Bas (Low-Post) & Relation Intérieur-Extérieur (Inside-Out)", "Alterner le jeu de fixation au poste bas (pivot) et les tirs extérieurs à 3 points sur prise à deux défensive.", "Demi-terrain · 4c4 et 5c5 (1 intérieur au poste bas + 4 joueurs périphériques).", "Servir le pivot au poste bas : en 1c1, il joue son duel (Drop-step, Hook-shot) ; si la défense fait prise à deux, passe ressortie et extra-passe vers le tireur ouvert.", "Pour les extérieurs : couper dans le dos (Laker Cut) ou effectuer une rotation circulaire pour offrir deux lignes de passe au pivot.", "Convertir 4 fixations intérieures sur 5 en panier dans la raquette ou tir ouvert à 3 pts.", "Obliger la défense à effectuer une prise à deux aléatoire au poste bas."],
            ["Séance 6 — Systèmes Défensifs Avancés : Zone Press (1-2-1-1) & Zone 1-3-1 / 2-3", "Mettre sous pression la montée de balle adverse sur tout le terrain puis se replier en défense de zone active.", "Terrain complet 5c5 · Pressing tout-terrain 1-2-1-1 après chaque panier marqué ou lancer franc réussi.", "Orienter le dribbleur vers les lignes de touche et les coins après la ligne médiane pour déclencher la prise à deux (Trap) ; les 3 autres défenseurs coupent les lignes de passe.", "Si la presse est franchie, sprint de repli immédiat en zone 2-3 ou homme-à-homme sans laisser de lay-up.", "Provoquer au moins 3 pertes de balle ou violations des 8s sur 8 montées de balle adverses.", "Limiter le recours au pressing aux 3 dernières minutes d'un quart-temps."],
            ["Séance 7 — Gestion des Remises en Jeu Sous le Panier (BLOB) et Latérales (SLOB)", "Exécuter des combinaisons courtes (5 secondes max) sur remise en jeu ligne de fond et ligne de touche en zone avant.", "Demi-terrain · 5c5 départ remise en jeu ligne de fond (formation Box / Carré ou Line / Alignée).", "Le remetteur dispose de 5 secondes : écran croisé des intérieurs pour libérer un tir sous le cercle ou un tir en tête de raquette + sécurité en zone arrière.", "Feinter du regard avant de passer ; protéger immédiatement le repli défensif après la remise en jeu.", "Obtenir un tir ouvert dans les 3 secondes suivant la remise en jeu sur 3 tentatives sur 5.", "Tester la remise en jeu face à une défense homme-à-homme puis face à une zone 2-3."],
            ["Séance 8 — Gestion Tactique des Fins de Match (« Clutch / Money Time ») & Fautes Stratégiques", "Prendre les décisions optimales dans les 60 dernières secondes d'un match serré (± 3 points).", "Terrain complet 5c5 · Scénarios chronométrés : Équipe A mène de +2 pts à 45 secondes de la fin, balle à l'Équipe B.", "Gérer l'horloge des 24s, le choix d'un tir à 2 pts rapide vs tir à 3 pts après écran, l'usage du temps mort (avancée de la balle en zone avant dans les 2 dernières minutes FIBA) et les lancers francs sous pression.", "Sang-froid, communication instantanée avec le coach et exécution sans perte de balle.", "Respect total de la consigne stratégique dans les 4 scénarios de fin de match.", "Inverser les rôles (équipe qui mène / équipe menée de 3 pts)."],
            ["Séance 9 — Compétition Officielle ASS / FRMSS avec Arbitrage FIBA à 2 et Scouting", "Disputer une rencontre complète dans les conditions exactes du championnat scolaire FRMSS.", "Terrain 28×15m · Match officiel en 4 quart-temps de 6 min · Table de marque complète + Statistiques par joueur.", "Application intégrale du règlement FIBA 2026.", "Adapter son système offensif et défensif entre les quart-temps à partir du rapport des observateurs-scouts.", "Indice d'évaluation collective positif et arbitrage officiel sans contestation.", "Remise de la feuille de match officielle signée par les arbitres et capitaines."],
            ["Séance 10 — Évaluation Sommative & Certificative Finale (/20)", "Valider l'excellence motrice, tactique, conceptuelle et citoyenne en situation de compétition officielle.", "Tournoi final 5c5 · Grille officielle sur 20 points (OP 2007 / OP 2009).", "Règlement FIBA intégral + rotation sur l'arbitrage et la table de marque.", "Performance individuelle au service du collectif, leadership positif et maîtrise réglementaire.", "Note finale sur 20 points.", "Finale du cycle."]
          ]
        }}
      }};

      var currentSchool = "1AC";
      var currentPractice = "N1";
      var currentViewMode = "ppc";
      var currentGrilleType = "diag";

      function switchBasketballVolet(voletId) {{
        document.querySelectorAll('.volet-panel').forEach(function(p) {{ p.classList.remove('active'); }});
        document.querySelectorAll('.volet-tab-btn').forEach(function(b) {{ b.classList.remove('active'); }});
        var targetPanel = document.getElementById('volet-' + voletId);
        var targetBtn = document.getElementById('tab-btn-' + voletId);
        if (targetPanel) targetPanel.classList.add('active');
        if (targetBtn) targetBtn.classList.add('active');
      }}

      function selectSchoolLevel(lvl) {{
        currentSchool = lvl;
        document.querySelectorAll('.school-tab').forEach(function(b) {{
          b.classList.toggle('active', b.getAttribute('data-school') === lvl);
        }});
        renderStudioPreview();
      }}

      function selectPracticeLevel(plvl) {{
        currentPractice = plvl;
        document.querySelectorAll('.practice-tab[data-practice]').forEach(function(b) {{
          b.classList.toggle('active', b.getAttribute('data-practice') === plvl);
        }});
        renderStudioPreview();
      }}

      function selectViewMode(mode) {{
        currentViewMode = mode;
        document.getElementById('vmode-ppc').classList.toggle('active', mode === 'ppc');
        document.getElementById('vmode-all-fiches').classList.toggle('active', mode === 'all_fiches');
        document.getElementById('vmode-single-fiche').classList.toggle('active', mode === 'single_fiche');
        document.getElementById('singleSeanceSelectorWrap').style.display = (mode === 'single_fiche') ? 'block' : 'none';
        renderStudioPreview();
      }}

      function getHeaderMetaHtml(docTitle, docSubtitle) {{
        var prof = (document.getElementById('inpProfName').value || '..................................................').trim();
        var etab = (document.getElementById('inpEtabName').value || '..................................................').trim();
        var aref = (document.getElementById('inpArefName').value || '..................................................').trim();
        var sInfo = BB_SCHOOL_LEVELS[currentSchool];
        var pInfo = BB_PRACTICE_LEVELS[currentPractice];

        return '<table class="a4-header-table"><tr>' +
          '<td style="width:36%;"><strong>ROYAUME DU MAROC</strong><br>Ministère de l\\'Éducation Nationale, du Préscolaire et des Sports<br><strong>AREF / Direction :</strong> ' + aref + '</td>' +
          '<td style="width:28%;text-align:center;"><strong>ANNÉE SCOLAIRE : 2026 / 2027</strong><br>Matière : Éducation Physique et Sportive<br><strong>APS : BASKET-BALL À 5 (5×5 FIBA)</strong></td>' +
          '<td style="width:36%;text-align:right;"><strong>Établissement :</strong> ' + etab + '<br><strong>Professeur d\\'EPS :</strong> ' + prof + '<br><strong>Niveau :</strong> ' + sInfo.label + ' · ' + pInfo.shortName + '</td>' +
          '</tr></table>' +
          '<div class="a4-doc-title"><h3>' + docTitle + '</h3><p>' + docSubtitle + '</p></div>' +
          '<div class="a4-meta-box">' +
          '<p><strong>Référentiel Officiel :</strong> ' + sInfo.ref + '</p>' +
          '<p><strong>Objectif Terminal d\\'Intégration (OTI — ' + currentSchool + ') :</strong> ' + sInfo.oti + '</p>' +
          '<p><strong>Compétence Visée en Basket-Ball à 5 :</strong> ' + sInfo.comp + '</p>' +
          '<p><strong>Objectif Terminal du Cycle (OTC — ' + pInfo.shortName + ') :</strong> ' + pInfo.otcPrefix + '</p>' +
          '<p><strong>Modalité d\\'Évaluation Sommative (/20) :</strong> ' + sInfo.bareme + '</p>' +
          '</div>';
      }}

      function buildPpcHtml() {{
        var sInfo = BB_SCHOOL_LEVELS[currentSchool];
        var pInfo = BB_PRACTICE_LEVELS[currentPractice];
        var html = getHeaderMetaHtml(
          'PROJET PRÉVISIONNEL DE CYCLE (PPC) — BASKET-BALL À 5 (10 SÉANCES)',
          sInfo.label + ' · ' + pInfo.title
        );

        html += '<table class="a4-table"><thead><tr>' +
          '<th style="width:12%;">N° &amp; Thème de Séance</th>' +
          '<th style="width:20%;">Objectif Opérationnel de la Séance</th>' +
          '<th style="width:22%;">Situation d\\'Apprentissage &amp; Organisation</th>' +
          '<th style="width:24%;">Critères de Réalisation (Contenus d\\'Enseignement)</th>' +
          '<th style="width:22%;">Critères de Réussite &amp; Variables Didactiques</th>' +
          '</tr></thead><tbody>';

        for (var i = 0; i < pInfo.seances.length; i++) {{
          var s = pInfo.seances[i];
          html += '<tr>' +
            '<td><strong>' + s[0] + '</strong></td>' +
            '<td>' + s[1] + '</td>' +
            '<td><strong>Dispositif :</strong> ' + s[2] + '<br><strong>Consigne :</strong> ' + s[3] + '</td>' +
            '<td>' + s[4] + '</td>' +
            '<td><strong>Réussite :</strong> ' + s[5] + '<br><strong>Variable :</strong> ' + s[6] + '</td>' +
            '</tr>';
        }}
        html += '</tbody></table>';

        html += '<table style="width:100%;margin-top:1.25rem;border:none;font-size:0.84rem;"><tr>' +
          '<td style="border:none;width:33%;"><strong>Signature du Professeur d\\'EPS :</strong><br><br>........................................</td>' +
          '<td style="border:none;width:33%;text-align:center;"><strong>Visa du Coordonnateur EPS :</strong><br><br>........................................</td>' +
          '<td style="border:none;width:33%;text-align:right;"><strong>Visa de la Direction / Inspection :</strong><br><br>........................................</td>' +
          '</tr></table>';

        return html;
      }}

      function buildSingleFicheHtml(index) {{
        var sInfo = BB_SCHOOL_LEVELS[currentSchool];
        var pInfo = BB_PRACTICE_LEVELS[currentPractice];
        var s = pInfo.seances[index];

        return '<div class="seance-fiche-block">' +
          '<div class="seance-fiche-head"><span>🏀 ' + s[0] + ' — BASKET-BALL À 5 (' + sInfo.label + ' · ' + pInfo.shortName + ')</span><span>Durée : 55 à 60 min · Effectif : 36-42 élèves</span></div>' +
          '<div style="padding:1rem;">' +
          '<p style="margin-bottom:0.65rem;font-size:0.88rem;"><strong>🎯 Objectif de la Séance :</strong> ' + s[1] + '</p>' +
          '<table class="a4-table" style="margin:0;"><thead><tr>' +
          '<th style="width:16%;">Phase &amp; Durée</th>' +
          '<th style="width:28%;">But, Dispositif &amp; Aménagement Matériel</th>' +
          '<th style="width:28%;">Consignes &amp; Critères de Réalisation</th>' +
          '<th style="width:28%;">Critères de Réussite &amp; Régulation (Variables)</th>' +
          '</tr></thead><tbody>' +
          '<tr>' +
          '<td><strong>1. Prise en main &amp; Mise en train</strong><br>(10 à 12 min)</td>' +
          '<td>• Appel, vérification des tenues sportives et présentation de l\\'objectif.<br>• Échauffement progressif autour du terrain 28×15m (course, pas chassés défensifs, arrêts 1-2) + Mobilisation chevilles/genoux/poignets/doigts + <em>Ball-handling</em> et lay-up à 2 colonnes.</td>' +
          '<td>• Respecter la progressivité cardio-vasculaire.<br>• Fléchir les appuis lors des arrêts ; manipuler la balle avec la pulpe des doigts tête levée.</td>' +
          '<td>• Élévation thermique et articulaire optimale.<br>• Zéro blessure ou entorse digitale ; écoute attentive des consignes.</td>' +
          '</tr>' +
          '<tr>' +
          '<td><strong>2. Partie Fondamentale</strong><br>(35 à 40 min)</td>' +
          '<td><strong>Aménagement &amp; Tâche :</strong><br>' + s[2] + '<br><br><strong>But de la situation :</strong><br>' + s[3] + '</td>' +
          '<td><strong>Ce qu\\'il faut faire pour réussir (Contenus) :</strong><br>• ' + s[4] + '<br>• Respecter les règles FIBA ciblées (non-contact, pas zéro/marcher, reprise de dribble, occupation des couloirs).</td>' +
          '<td><strong>Critères de réussite quantitatifs :</strong><br>• ' + s[5] + '<br><br><strong>Variable didactique de régulation :</strong><br>• ' + s[6] + '</td>' +
          '</tr>' +
          '<tr>' +
          '<td><strong>3. Retour au calme &amp; Bilan</strong><br>(5 à 8 min)</td>' +
          '<td>• Rassemblement au rond central, étirements passifs courts et récupération respiratoire.<br>• Bilan participatif avec les élèves-observateurs et les arbitres FIBA.</td>' +
          '<td>• Verbaliser la règle d\\'action retenue (ex. : pourquoi et quand dribbler, passer ou tirer ; comment défendre sans faute).<br>• Ramassage et comptage des ballons et chasubles.</td>' +
          '<td>• Participation active au bilan métacognitif et présentation du thème de la séance suivante.</td>' +
          '</tr>' +
          '</tbody></table>' +
          '</div></div>';
      }}

      function buildAllFichesHtml() {{
        var sInfo = BB_SCHOOL_LEVELS[currentSchool];
        var pInfo = BB_PRACTICE_LEVELS[currentPractice];
        var html = getHeaderMetaHtml(
          'CAHIER COMPLET DES 10 FICHES DE SÉANCES — BASKET-BALL À 5',
          sInfo.label + ' · ' + pInfo.title
        );
        for (var i = 0; i < pInfo.seances.length; i++) {{
          html += buildSingleFicheHtml(i);
        }}
        return html;
      }}

      function renderStudioPreview() {{
        var sInfo = BB_SCHOOL_LEVELS[currentSchool];
        var pInfo = BB_PRACTICE_LEVELS[currentPractice];
        var badge = document.getElementById('studioCurrentBadge');
        if (badge) {{
          badge.textContent = currentSchool + ' · ' + pInfo.shortName;
        }}
        var selectEl = document.getElementById('singleSeanceSelect');
        if (selectEl) {{
          for (var i = 0; i < pInfo.seances.length; i++) {{
            if (selectEl.options[i]) {{
              selectEl.options[i].textContent = pInfo.seances[i][0];
            }}
          }}
        }}

        var container = document.getElementById('studioA4Preview');
        if (!container) return;
        if (currentViewMode === 'ppc') {{
          container.innerHTML = buildPpcHtml();
        }} else if (currentViewMode === 'all_fiches') {{
          container.innerHTML = buildAllFichesHtml();
        }} else {{
          var idx = parseInt(document.getElementById('singleSeanceSelect').value || '0', 10);
          container.innerHTML = getHeaderMetaHtml(
            'FICHE PÉDAGOGIQUE DÉTAILLÉE — ' + pInfo.seances[idx][0].toUpperCase(),
            sInfo.label + ' · ' + pInfo.shortName
          ) + buildSingleFicheHtml(idx);
        }}
      }}

      function exportBasketballDoc(docKind, format) {{
        var htmlContent = (docKind === 'ppc') ? buildPpcHtml() : buildAllFichesHtml();
        var fileBase = 'Basketball-5x5-' + currentSchool + '-' + currentPractice + '-' + (docKind === 'ppc' ? 'Projet-Cycle' : '10-Fiches-Seances');
        if (format === 'word') {{
          downloadHtmlAsWord(htmlContent, fileBase + '.doc');
        }} else {{
          openPrintWindow(htmlContent, fileBase);
        }}
      }}

      function exportElementAsWord(elementId, fileBase) {{
        var el = document.getElementById(elementId);
        if (!el) return;
        downloadHtmlAsWord(el.innerHTML, fileBase + '.doc');
      }}

      function printElementAsPdf(elementId, docTitle) {{
        var el = document.getElementById(elementId);
        if (!el) return;
        openPrintWindow(el.innerHTML, docTitle);
      }}

      function downloadHtmlAsWord(innerHtml, filename) {{
        var fullDoc = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
          '<head><meta charset="utf-8"><title>' + filename + '</title>' +
          '<style>body {{ font-family: Arial, sans-serif; font-size: 10.5pt; color: #0f172a; line-height: 1.45; }} ' +
          'table {{ width: 100%; border-collapse: collapse; margin: 10px 0; }} ' +
          'th {{ background: #0f172a; color: #ffffff; padding: 6px; border: 1px solid #000; font-size: 9.5pt; text-align: left; }} ' +
          'td {{ padding: 6px; border: 1px solid #475569; font-size: 9.5pt; vertical-align: top; }} ' +
          'h3 {{ color: #991b1b; margin: 8px 0; }} .a4-doc-title {{ text-align: center; background: #f1f5f9; border: 2px solid #000; padding: 8px; margin: 10px 0; }}</style>' +
          '</head><body>' + innerHtml + '</body></html>';
        var blob = new Blob(['\\ufeff', fullDoc], {{ type: 'application/msword;charset=utf-8' }});
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function() {{ URL.revokeObjectURL(url); }}, 1500);
      }}

      function openPrintWindow(innerHtml, title) {{
        var w = window.open('', '_blank', 'width=1020,height=800');
        if (!w) {{
          window.print();
          return;
        }}
        w.document.write('<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>' + title + '</title>');
        w.document.write('<style>@page {{ size: A4 landscape; margin: 12mm; }} body {{ font-family: Arial, sans-serif; font-size: 10pt; color: #0f172a; line-height: 1.45; }} table {{ width: 100%; border-collapse: collapse; margin: 8px 0; }} th {{ background: #0f172a !important; color: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; padding: 6px; border: 1px solid #000; text-align: left; }} td {{ padding: 6px; border: 1px solid #334155; vertical-align: top; }} .a4-doc-title {{ text-align: center; border: 2px solid #000; padding: 6px; margin: 8px 0; background: #f1f5f9; }} .a4-meta-box {{ border: 1px solid #334155; padding: 8px; margin-bottom: 10px; }} .seance-fiche-block {{ border: 2px solid #000; margin-bottom: 14px; page-break-inside: avoid; }} .seance-fiche-head {{ background: #991b1b !important; color: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; padding: 6px 10px; font-weight: bold; display: flex; justify-content: space-between; }}</style>');
        w.document.write('</head><body>' + innerHtml + '</body></html>');
        w.document.close();
        w.focus();
        setTimeout(function() {{ w.print(); }}, 350);
      }}

      function copyCurrentPreview(btn) {{
        var el = document.getElementById('studioA4Preview');
        if (!el) return;
        navigator.clipboard.writeText(el.innerText).then(function() {{
          var old = btn.innerHTML;
          btn.innerHTML = '✅ Copié !';
          setTimeout(function() {{ btn.innerHTML = old; }}, 2000);
        }});
      }}

      function copyGrillePreview(btn) {{
        var el = document.getElementById('grilleA4Preview');
        if (!el) return;
        navigator.clipboard.writeText(el.innerText).then(function() {{
          var old = btn.innerHTML;
          btn.innerHTML = '✅ Grille copiée !';
          setTimeout(function() {{ btn.innerHTML = old; }}, 2000);
        }});
      }}

      /* GRILLES D'OBSERVATION ET D'ÉVALUATION BASKET-BALL À 5 (/20) */
      var BB_GRILLES_HTML = {{
        "diag": '<div class="a4-doc-title"><h3>FICHE D\\'OBSERVATION DIAGNOSTIQUE &amp; CO-ÉVALUATION EN BINÔME — BASKET-BALL À 5</h3><p>Recueil Statistique Individuel &amp; Collectif en Situation de Référence (Match 5c5 — 2 × 6 min)</p></div>' +
          '<p style="font-size:0.85rem;margin-bottom:0.75rem;"><strong>Classe :</strong> ...................... | <strong>Date :</strong> ..../..../2026 | <strong>Élève Observateur :</strong> .......................................... | <strong>Équipe observée :</strong> ......................</p>' +
          '<table class="a4-table"><thead><tr>' +
          '<th>N° / Nom &amp; Prénom du Joueur Observé</th>' +
          '<th>Balles Jouées (BJ)</th>' +
          '<th>Passes Réussies (PR)</th>' +
          '<th>Pertes : Marcher / Reprise / Contact (BP)</th>' +
          '<th>Tirs &amp; Lay-up Cadrés (TC)</th>' +
          '<th>Paniers Marqués (PM)</th>' +
          '<th>Rebonds &amp; Interceptions (RI)</th>' +
          '<th>Indice d\\'Efficacité<br>Ie = (PR+TC+PM+RI)/BJ</th>' +
          '<th>Niveau Identifié (N1 à N4)</th>' +
          '</tr></thead><tbody>' +
          '<tr><td>1. ..................................................</td><td></td><td></td><td></td><td></td><td></td><td></td><td>....... %</td><td>[ ] N1 [ ] N2 [ ] N3 [ ] N4</td></tr>' +
          '<tr><td>2. ..................................................</td><td></td><td></td><td></td><td></td><td></td><td></td><td>....... %</td><td>[ ] N1 [ ] N2 [ ] N3 [ ] N4</td></tr>' +
          '<tr><td>3. ..................................................</td><td></td><td></td><td></td><td></td><td></td><td></td><td>....... %</td><td>[ ] N1 [ ] N2 [ ] N3 [ ] N4</td></tr>' +
          '<tr><td>4. ..................................................</td><td></td><td></td><td></td><td></td><td></td><td></td><td>....... %</td><td>[ ] N1 [ ] N2 [ ] N3 [ ] N4</td></tr>' +
          '<tr><td>5. ..................................................</td><td></td><td></td><td></td><td></td><td></td><td></td><td>....... %</td><td>[ ] N1 [ ] N2 [ ] N3 [ ] N4</td></tr>' +
          '<tr><td>6. ..................................................</td><td></td><td></td><td></td><td></td><td></td><td></td><td>....... %</td><td>[ ] N1 [ ] N2 [ ] N3 [ ] N4</td></tr>' +
          '<tr><td>7. ..................................................</td><td></td><td></td><td></td><td></td><td></td><td></td><td>....... %</td><td>[ ] N1 [ ] N2 [ ] N3 [ ] N4</td></tr>' +
          '</tbody></table>' +
          '<div class="a4-meta-box" style="margin-top:0.85rem;"><strong>Clé de détermination du Niveau de Pratique en Basket-Ball à 5 :</strong><br>' +
          '• <strong>Niveau 1 (Débutant) :</strong> Ie &lt; 40% (Jeu en grappe, dribble regardé, reprises de dribble/marcher fréquents, fautes sur les bras).<br>' +
          '• <strong>Niveau 2 (Débrouillé) :</strong> Ie entre 40% et 60% (Progression en dribble tête levée, occupation des couloirs, maîtrise du double-pas côté fort).<br>' +
          '• <strong>Niveau 3 (Confirmé) :</strong> Ie entre 60% et 75% (Triple menace, passe-et-va, contre-attaque à 3 couloirs, tir en suspension et défense zone 2-3).<br>' +
          '• <strong>Niveau 4 (Élite / ASS) :</strong> Ie &gt; 75% (Exécution et lecture du Pick &amp; Roll, pénétration-kick-out, verrouillage du rebond et maîtrise FIBA).</div>',

        "college": '<div class="a4-doc-title"><h3>GRILLE OFFICIELLE D\\'ÉVALUATION SOMMATIVE BASKET-BALL À 5 — CYCLE COLLÉGIAL (/20)</h3><p>Conforme aux Orientations Pédagogiques 2009 &amp; à la Note Ministérielle n° 143-09 (1AC · 2AC · 3AC)</p></div>' +
          '<table class="a4-table"><thead><tr>' +
          '<th style="width:24%;">Composante Évaluée</th>' +
          '<th style="width:14%;">Barème OP 2009</th>' +
          '<th style="width:42%;">Critères &amp; Indicateurs Observables en Situation de Match (5c5)</th>' +
          '<th style="width:20%;">Échelle d\\'Attribution des Points</th>' +
          '</tr></thead><tbody>' +
          '<tr><td><strong>1. Habiletés Motrices — Processus (Maîtrise technique &amp; tactique individuelle)</strong></td><td><strong>06 Points</strong><br>(/12 pts moteurs)</td><td>• <strong>Porteur de balle (3 pts) :</strong> Dribble tête levée sans reprise, arrêt équilibré (pied de pivot), passe poitrine/rebond précise, tir en course (double-pas avec la planche).<br>• <strong>Non-Porteur &amp; Défenseur (3 pts) :</strong> Démarquage dans les 3 couloirs hors de la grappe, défense sur l\\'axe ballon-panier sans faute de contact.</td><td>• Niveau 1 : 1 à 2 pts<br>• Niveau 2 : 2,5 à 3,5 pts<br>• Niveau 3 : 4 à 5 pts<br>• Niveau 4 : 5,5 à 6 pts</td></tr>' +
          '<tr><td><strong>2. Habiletés Motrices — Produit (Rendement &amp; Efficacité collective/individuelle)</strong></td><td><strong>06 Points</strong><br>(/12 pts moteurs)</td><td>• <strong>Efficacité individuelle (3 pts) :</strong> Ratio (Passes réussies + Tirs cadrés + Paniers + Rebonds) / Balles jouées.<br>• <strong>Gain des rencontres &amp; Progression collective (3 pts) :</strong> Classement de l\\'équipe et pourcentage d\\'attaques arrivant dans la raquette.</td><td>• Ie &lt; 40% : 1 à 2 pts<br>• Ie 40-60% : 2,5 à 4 pts<br>• Ie 60-75% : 4,5 à 5 pts<br>• Ie &gt; 75% : 5,5 à 6 pts</td></tr>' +
          '<tr><td><strong>3. Connaissances Conceptuelles</strong></td><td><strong>03 Points</strong></td><td>• Connaissance des règles fondamentales FIBA (marcher/pas zéro, reprise de dribble, retour en zone, 3 secondes, non-contact, valeur des paniers 1/2/3 pts) et de l\\'échauffement spécifique.</td><td>• 1 pt par réponse / règle maîtrisée en situation</td></tr>' +
          '<tr><td><strong>4. Connaissances Comportementales &amp; Rôles Sociaux</strong></td><td><strong>05 Points</strong></td><td>• Assiduité et tenue sportive (1,5 pt) · Fair-play et maîtrise de soi sans contact (1,5 pt) · Tenue efficace du rôle d\\'arbitre FIBA et de marqueur/observateur (2 pts).</td><td>• Barème progressif de 0 à 5 points</td></tr>' +
          '<tr><td colspan="3" style="text-align:right;font-weight:900;font-size:0.95rem;">NOTE SOMMATIVE TOTALE COLLÈGE (OP 2009 — NOTE 143-09) :</td><td style="font-weight:900;font-size:1rem;color:#991b1b;">......... / 20 Points</td></tr>' +
          '</tbody></table>',

        "lycee": '<div class="a4-doc-title"><h3>GRILLE OFFICIELLE D\\'ÉVALUATION SOMMATIVE BASKET-BALL À 5 — CYCLE QUALIFIANT &amp; BAC (/20)</h3><p>Conforme aux Orientations Pédagogiques 2007 &amp; à la Note Ministérielle n° 142-10 (Tronc Commun · 1ère Bac · 2ème Bac)</p></div>' +
          '<table class="a4-table"><thead><tr>' +
          '<th style="width:24%;">Composante Évaluée</th>' +
          '<th style="width:14%;">Barème OP 2007</th>' +
          '<th style="width:42%;">Critères &amp; Indicateurs Observables en Compétition 5c5 FIBA</th>' +
          '<th style="width:20%;">Échelle d\\'Attribution des Points</th>' +
          '</tr></thead><tbody>' +
          '<tr><td><strong>1. Habiletés Motrices — Processus Technico-Tactique</strong></td><td><strong>07 Points</strong><br>(/14 pts moteurs)</td><td>• <strong>Porteur de balle (2,5 pts) :</strong> Triple menace, départ en dribble de débordement, pénétration-kick-out, lecture sur Pick &amp; Roll, tir en suspension et lay-up.<br>• <strong>Non-Porteur (2,5 pts) :</strong> Passe-et-va, pose d\\'écran, occupation des 3 couloirs en contre-attaque.<br>• <strong>Défenseur (2 pts) :</strong> Cadrage 1c1, aide défensive côté faible, communication en zone 2-3 et écran de retard (box-out) au rebond.</td><td>• Niveau 1 : 1,5 à 3 pts<br>• Niveau 2 : 3,5 à 4,5 pts<br>• Niveau 3 : 5 à 6 pts<br>• Niveau 4 : 6,5 à 7 pts</td></tr>' +
          '<tr><td><strong>2. Habiletés Motrices — Produit (Efficacité Individuelle &amp; Collective)</strong></td><td><strong>07 Points</strong><br>(/14 pts moteurs)</td><td>• <strong>Indice d\\'efficacité individuelle (4 pts) :</strong> Pourcentage de réussite aux tirs (2 pts / 3 pts / LF), passes décisives, rebonds et faible taux de balles perdues.<br>• <strong>Performance collective (3 pts) :</strong> Résultat des matchs et réalisation du contrat stratégique d\\'équipe.</td><td>• Ie &lt; 45% : 2 à 3 pts<br>• Ie 45-65% : 3,5 à 5 pts<br>• Ie 65-80% : 5,5 à 6,25 pts<br>• Ie &gt; 80% : 6,5 à 7 pts</td></tr>' +
          '<tr><td><strong>3. Connaissances Conceptuelles</strong></td><td><strong>03 Points</strong></td><td>• Maîtrise du code d\\'arbitrage FIBA 2026 (pas zéro, 24s/14s, 8s, 3s, fautes personnelles et d\\'équipe), principes tactiques (Pick &amp; Roll, défense 2-3) et physiologie de l\\'effort intermittent.</td><td>• 0 à 3 points</td></tr>' +
          '<tr><td><strong>4. Connaissances Comportementales &amp; Rôles Sociaux</strong></td><td><strong>03 Points</strong></td><td>• Arbitrage officiel en duo et tenue de la table de marque (feuille + chrono 24s) (1,5 pt), esprit sportif, coaching et assiduité (1,5 pt).</td><td>• 0 à 3 points</td></tr>' +
          '<tr><td colspan="3" style="text-align:right;font-weight:900;font-size:0.95rem;">NOTE SOMMATIVE TOTALE LYCÉE QUALIFIANT &amp; BAC (OP 2007 — NOTE 142-10) :</td><td style="font-weight:900;font-size:1rem;color:#991b1b;">......... / 20 Points</td></tr>' +
          '</tbody></table>',

        "dispense": '<div class="a4-doc-title"><h3>GRILLE D\\'ÉVALUATION ALTERNATIVE BASKET-BALL À 5 — ÉLÈVE DISPENSÉ DE PRATIQUE (/20)</h3><p>Évaluation par les Rôles Sociaux (Arbitrage FIBA, Table de Marque 24s, Observation Statistique &amp; Dossier Théorique)</p></div>' +
          '<table class="a4-table"><thead><tr>' +
          '<th>Volet d\\'Évaluation Alternative</th>' +
          '<th>Barème (/20)</th>' +
          '<th>Tâches Pédagogiques et Critères d\\'Évaluation durant le Cycle de Basket-Ball</th>' +
          '</tr></thead><tbody>' +
          '<tr><td><strong>1. Compétences Méthodologiques, Arbitrage FIBA &amp; Table de Marque</strong></td><td><strong>08 Points</strong></td><td>• Diriger une rencontre scolaire en utilisant les coups de sifflet et les <strong>gestes officiels FIBA</strong> (validation 1/2/3 pts, marcher, reprise, 3s, faute personnelle) (4 pts).<br>• Tenir la table de marque officielle (feuille de match, comptage des fautes d\\'équipe, chronomètre des 24s/8s) et remplir les fiches d\\'observation statistique (4 pts).</td></tr>' +
          '<tr><td><strong>2. Connaissances Conceptuelles &amp; Règlement FIBA</strong></td><td><strong>06 Points</strong></td><td>• Dossier écrit ou interrogation orale sur : le tracé et les dimensions du terrain (28×15m, 3,05m, 6,75m, raquette), les violations temporelles (3s, 5s, 8s, 24s) et les principes d\\'échauffement et de sécurité.</td></tr>' +
          '<tr><td><strong>3. Connaissances Comportementales &amp; Assiduité</strong></td><td><strong>06 Points</strong></td><td>• Présence effective et ponctualité à toutes les séances du cycle (2 pts), aide à l\\'organisation matérielle des terrains (2 pts), impartialité et sérieux dans l\\'arbitrage (2 pts).</td></tr>' +
          '<tr><td colspan="2" style="text-align:right;font-weight:900;">NOTE FINALE ÉLÈVE DISPENSÉ :</td><td style="font-weight:900;color:#006233;">......... / 20 Points</td></tr>' +
          '</tbody></table>'
      }};

      function selectBasketballGrille(gKey, btn) {{
        currentGrilleType = gKey;
        document.querySelectorAll('.practice-tab[data-grille]').forEach(function(b) {{ b.classList.remove('active'); }});
        if (btn) btn.classList.add('active');
        var container = document.getElementById('grilleA4Preview');
        if (container) container.innerHTML = BB_GRILLES_HTML[gKey] || '';
      }}

      /* Initialisation au chargement + lecture paramètre URL ?level= */
      window.addEventListener('DOMContentLoaded', function() {{
        try {{
          var params = new URLSearchParams(window.location.search);
          var lvl = (params.get('level') || '').toUpperCase();
          if (lvl && BB_SCHOOL_LEVELS[lvl]) {{
            currentSchool = lvl;
            document.querySelectorAll('.school-tab').forEach(function(b) {{
              b.classList.toggle('active', b.getAttribute('data-school') === lvl);
            }});
          }}
          if (window.location.hash === '#volet-atd') switchBasketballVolet('atd');
          else if (window.location.hash === '#volet-grilles') switchBasketballVolet('grilles');
          else if (window.location.hash === '#volet-terrain') switchBasketballVolet('terrain');
          else if (window.location.hash === '#volet-articles') switchBasketballVolet('articles');
        }} catch(e) {{}}
        renderStudioPreview();
        selectBasketballGrille('diag', document.querySelector('.practice-tab[data-grille="diag"]'));
      }});
    </script>

{footer_html}
'''
    with open(os.path.join(PUBLIC_DIR, filename), "w", encoding="utf-8") as f:
        f.write(html)
    print(f"[SILO BASKETBALL OK] Created /public/{filename}")


def update_hub_blog_index_sitemap():
    # 1. Update /public/hub-aps-sports-eps-maroc.html to feature Basket-Ball à 5 as an active Complete Silo alongside Handball
    hub_path = os.path.join(PUBLIC_DIR, "hub-aps-sports-eps-maroc.html")
    if os.path.exists(hub_path):
        with open(hub_path, "r", encoding="utf-8") as f:
            hhtml = f.read()

        # Add Featured Silo Card for Basket-Ball à 5 right below Handball Featured Silo Card if not already present
        if "aps-basketball-eps-maroc.html" not in hhtml:
            basket_featured_section = '''
        <!-- SILO VEDETTE 2 : BASKET-BALL À 5 (STUDIO COMPLET 1AC-2BAC) -->
        <section class="featured-silo-card" data-aps-family="collectifs" style="border-color:#006233;" aria-label="Silo Complet Basket-Ball à 5 EPS Maroc">
            <div>
                <div class="featured-kicker" style="color:#991b1b;">Silo APS Complet Disponible · Collège (OP 2009) &amp; Lycée (OP 2007) · FIBA 5×5</div>
                <h2 class="featured-title">🏀 Basket-Ball à 5 en EPS au Maroc : ATD, Studio des 24 Cycles &amp; 240 Fiches (1AC à 2Bac) + Grilles d'Observation &amp; Évaluation (/20)</h2>
                <p class="featured-desc">Accédez à la page spéciale Basket-Ball à 5 (5×5 FIBA) regroupant l'Analyse et Traitement Didactique (ATD), le studio interactif de visualisation A4 et téléchargement des projets de cycles et fiches de séances pour les 6 niveaux scolaires (1AC, 2AC, 3AC, TC, 1Bac, 2Bac × 4 niveaux de pratique), ainsi que les grilles d'observation et d'évaluation (/20) en Word et PDF.</p>
                <div class="featured-features">
                    <span>✓ ATD Basket 5×5 (Logique interne, Triple menace, Remédiations)</span>
                    <span>✓ 6 Niveaux Scolaires × 4 Niveaux (Débutant à Élite Pick &amp; Roll)</span>
                    <span>✓ Visionneuse A4 Pro avant téléchargement Word (.doc) &amp; PDF</span>
                    <span>✓ Grilles d'Observation Binôme &amp; Évaluation (/20 Collège &amp; Lycée)</span>
                </div>
                <div class="featured-actions">
                    <a href="aps-basketball-eps-maroc.html" class="btn-primary-action" style="background:#006233;">Ouvrir le Silo Complet Basket-Ball à 5 (Cycles, Fiches &amp; Grilles) →</a>
                    <a href="aps-basketball-eps-maroc.html#volet-grilles" class="btn-secondary-action">Grilles d'Observation &amp; Évaluation (/20)</a>
                </div>
            </div>
            <div class="featured-preview-box">
                <strong style="display:block;font-size:0.88rem;color:#0f172a;margin-bottom:0.35rem;">Accès direct par Niveau Scolaire (Basket-Ball à 5) :</strong>
                <p style="font-size:0.8rem;color:#475569;margin-bottom:0.65rem;">Cliquez sur votre niveau pour ouvrir directement ses 4 niveaux de pratique (Débutant à Élite) avec aperçu A4 + export Word/PDF :</p>
                <div class="level-matrix">
                    <a href="aps-basketball-eps-maroc.html?level=1AC#volet-studio" class="level-item">1ère AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">4 Cycles + Fiches</span></a>
                    <a href="aps-basketball-eps-maroc.html?level=2AC#volet-studio" class="level-item">2ème AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">4 Cycles + Fiches</span></a>
                    <a href="aps-basketball-eps-maroc.html?level=3AC#volet-studio" class="level-item">3ème AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">4 Cycles + Fiches</span></a>
                    <a href="aps-basketball-eps-maroc.html?level=TC#volet-studio" class="level-item">Tronc Commun<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">4 Cycles + Fiches</span></a>
                    <a href="aps-basketball-eps-maroc.html?level=1BAC#volet-studio" class="level-item">1ère Bac<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">4 Cycles + Fiches</span></a>
                    <a href="aps-basketball-eps-maroc.html?level=2BAC#volet-studio" class="level-item">2ème Bac<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">4 Cycles + Fiches</span></a>
                </div>
                <div style="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;color:#991b1b;">
                    <a href="aps-basketball-eps-maroc.html#volet-atd">📐 Voir l'ATD Basket-Ball</a>
                    <a href="reglement-basketball-fiba-gestes-arbitrage-eps.html">⚖️ Règlement FIBA 2026 &amp; Gestes</a>
                </div>
            </div>
        </section>
'''
            hhtml = hhtml.replace(
                "<!-- GRILLE DE TOUTES LES APS PAR FAMILLE -->",
                basket_featured_section + "\n        <!-- GRILLE DE TOUTES LES APS PAR FAMILLE -->",
                1
            )

            # Update the Basket-Ball card inside #apsHubGrid
            old_basket_card = '''            <!-- 2. BASKET-BALL -->
            <article class="aps-card" data-aps-family="collectifs">
                <div>
                    <div class="aps-card-kicker">Sports Collectifs · Démarquage · FIBA</div>
                    <h3 class="aps-card-title">🏀 Basket-Ball &amp; Basket 3×3 (كرة السلة)</h3>
                    <p class="aps-card-desc">Analyse didactique (ATD), cycles Collège (OP 2009) et Lycée (OP 2007), contre-attaque, attaque de zone, règles FIBA 2026 (pas zéro, 24s) et grilles d'évaluation.</p>
                    <ul class="aps-links-list">
                        <li><a href="article-basketball-eps.html"><span>📘 Guide Complet Basket-Ball EPS : ATD &amp; Séances</span> <span>→</span></a></li>
                        <li><a href="cycle-basketball-college-eps-maroc.html"><span>📋 Cycle Basket-Ball Collège (10 Séances OP 2009)</span> <span>→</span></a></li>
                        <li><a href="cycle-basketball-lycee-eps-maroc.html"><span>📋 Cycle Basket-Ball Lycée (10 Séances OP 2007)</span> <span>→</span></a></li>
                        <li><a href="reglement-basketball-fiba-arbitrage-eps.html"><span>⚖️ Règlement FIBA 2026 &amp; Gestes d'Arbitrage</span> <span>→</span></a></li>
                    </ul>
                </div>
                <div class="aps-card-footer">
                    <a href="article-basketball-eps.html" class="aps-btn-main">Dossier &amp; Cycles Basket →</a>
                    <a href="evaluation-eps.html" class="aps-btn-alt">Grilles /20</a>
                </div>
            </article>'''

            new_basket_card = '''            <!-- 2. BASKET-BALL À 5 -->
            <article class="aps-card" data-aps-family="collectifs" style="border-color:#006233;border-width:2px;">
                <div>
                    <div class="aps-card-kicker" style="color:#006233;">Sports Collectifs · Démarquage · Studio Complet Actif</div>
                    <h3 class="aps-card-title">🏀 Basket-Ball à 5 &amp; 3×3 (كرة السلة)</h3>
                    <p class="aps-card-desc">Silo complet Basket 5×5 : ATD officiel, 24 projets de cycles et 240 fiches de séances (1AC à 2Bac × 4 niveaux), grilles d'observation et d'évaluation (/20) et code FIBA 2026.</p>
                    <ul class="aps-links-list">
                        <li><a href="aps-basketball-eps-maroc.html#volet-studio"><span>⚡ Studio Cycles &amp; Fiches (1AC → 2Bac · PDF/Word)</span> <span>→</span></a></li>
                        <li><a href="aps-basketball-eps-maroc.html#volet-grilles"><span>📊 Grilles d'Observation &amp; Évaluation (/20)</span> <span>→</span></a></li>
                        <li><a href="aps-basketball-eps-maroc.html#volet-atd"><span>📐 ATD Basket-Ball (Logique interne &amp; Remédiations)</span> <span>→</span></a></li>
                        <li><a href="reglement-basketball-fiba-gestes-arbitrage-eps.html"><span>⚖️ Règlement FIBA 2026 &amp; Gestes d'Arbitrage</span> <span>→</span></a></li>
                    </ul>
                </div>
                <div class="aps-card-footer">
                    <a href="aps-basketball-eps-maroc.html" class="aps-btn-main" style="background:#006233;">Ouvrir la Page Spéciale Basket à 5 →</a>
                </div>
            </article>'''

            hhtml = hhtml.replace(old_basket_card, new_basket_card)
            with open(hub_path, "w", encoding="utf-8") as f:
                f.write(hhtml)
            print("[HUB APS OK] Updated /public/hub-aps-sports-eps-maroc.html with Basket-Ball à 5 Complete Silo.")

    # 2. Update /public/blog.html with the new Silo Basket-Ball à 5 card
    blog_path = os.path.join(PUBLIC_DIR, "blog.html")
    if os.path.exists(blog_path):
        with open(blog_path, "r", encoding="utf-8") as f:
            bhtml = f.read()

        if "aps-basketball-eps-maroc.html" not in bhtml:
            basket_blog_card = '''                <!-- Silo Complet Basket-Ball à 5 : aps-basketball-eps-maroc.html -->
                <article class="article-card" data-category="aps">
                    <div class="article-visual article-aps">
                        <span class="category-badge category-aps">🏀 Studio Basket à 5 · 24 Cycles &amp; 240 Fiches</span>
                        <div class="article-icon">
                            <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#991b1b" stroke-width="2"/><path d="M2 12h20M12 2v20" stroke="#006233" stroke-width="2"/></svg>
                        </div>
                    </div>
                    <div class="article-content">
                        <h3 class="article-title">Silo Basket-Ball à 5 en EPS au Maroc (1AC à 2Bac) : ATD, Studio Cycles &amp; Fiches (4 Niveaux · PDF/Word) + Grilles (/20)</h3>
                        <p class="article-excerpt">Page spéciale Basket-Ball 5×5 tout-en-un : ATD complet, créateur et visionneuse A4 pro des cycles et fiches pour les 6 niveaux scolaires (1AC à 2Bac × 4 niveaux du Débutant à l'Élite Pick &amp; Roll) en Word/PDF et grilles d'observation et d'évaluation (/20).</p>
                        <div class="article-footer">
                            <span class="article-date">4 Novembre 2026 · Studio PDF/Word</span>
                            <a href="aps-basketball-eps-maroc.html" class="read-more">Ouvrir le Studio Basket à 5 →</a>
                        </div>
                    </div>
                </article>'''

            marker = '<div class="articles-grid" id="articlesGrid">'
            bhtml = bhtml.replace(marker, marker + "\n" + basket_blog_card, 1)
            bhtml = bhtml.replace('<h3>Tous <span class="theme-count" id="count-all">136</span></h3>', '<h3>Tous <span class="theme-count" id="count-all">137</span></h3>')
            bhtml = bhtml.replace('<span class="articles-count" id="articlesCount">136 articles</span>', '<span class="articles-count" id="articlesCount">137 articles</span>')
            bhtml = bhtml.replace('<h3>Activités Sportives <span class="theme-count" id="count-aps">25</span></h3>', '<h3>Activités Sportives <span class="theme-count" id="count-aps">26</span></h3>')

            with open(blog_path, "w", encoding="utf-8") as f:
                f.write(bhtml)
            print("[BLOG OK] Added Silo Basket-Ball à 5 card to /public/blog.html.")

    # 3. Update /public/index.html (and mirror to /index.html) so the APS Studio Banner highlights both Handball & Basket-Ball à 5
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
  <section aria-label="Portail des APS : Studios Handball & Basket-Ball à 5 (1AC-2Bac)" style="max-width:1140px;margin:1.75rem auto;padding:1.5rem;background:linear-gradient(135deg,#f0fdf4 0%,#ffffff 50%,#fff1f2 100%);border:2px solid #006233;border-radius:18px;box-shadow:0 8px 22px rgba(15,23,42,0.06);">
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:1rem;">
      <div>
        <span style="display:inline-block;font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#ffffff;background:#006233;padding:0.22rem 0.7rem;border-radius:999px;">🏟️ Nouveau · Studios APS par Sport (1AC → 2Bac × 4 Niveaux)</span>
        <h2 style="margin:0.35rem 0 0;font-size:1.22rem;font-weight:900;color:#0f172a;">Portail des APS : Pages Spéciales Handball &amp; Basket-Ball à 5 (ATD, 24 Cycles, 240 Fiches A4 Word/PDF &amp; Grilles /20)</h2>
      </div>
      <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.84rem;font-weight:800;color:#006233;text-decoration:underline;">Ouvrir le Portail des APS →</a>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:0.8rem;">
      <a href="aps-basketball-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:2px solid #006233;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#006233;margin-bottom:0.25rem;">🏀 Nouveau · Studio Basket-Ball à 5 (1AC → 2Bac)</span>
        <strong style="font-size:0.86rem;color:#0f172a;line-height:1.35;">ATD Basket 5×5, 24 Cycles &amp; 240 Fiches (Débutant à Élite Pick &amp; Roll) + Grilles (/20) en Word &amp; PDF →</strong>
      </a>
      <a href="aps-handball-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:2px solid #991b1b;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#991b1b;margin-bottom:0.25rem;">🤾 Studio Complet Handball (1AC → 2Bac)</span>
        <strong style="font-size:0.86rem;color:#0f172a;line-height:1.35;">ATD Handball, 24 Cycles &amp; 240 Fiches (Visionneuse A4 Pro) + Grilles (/20) en Word &amp; PDF →</strong>
      </a>
      <a href="aps-basketball-eps-maroc.html#volet-grilles" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#1d4ed8;margin-bottom:0.25rem;">📊 Grilles d'Observation &amp; Évaluation (/20)</span>
        <strong style="font-size:0.86rem;color:#0f172a;line-height:1.35;">Fiches d'Observation Binôme + Grilles Sommatives Collège (143-09), Lycée (142-10) &amp; Dispensés →</strong>
      </a>
      <a href="hub-aps-sports-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.95rem;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.72rem;font-weight:800;color:#b45309;margin-bottom:0.25rem;">🏟️ Catalogue des 11 APS Maroc</span>
        <strong style="font-size:0.86rem;color:#0f172a;line-height:1.35;">Accéder au Hub Central des APS : Sports Collectifs, Athlétisme, Gymnastique au Sol &amp; Référentiel des OTI →</strong>
      </a>
    </div>
  </section>
  <!-- PROFEPS_APS_STUDIO_HUB_BANNER_END -->'''
            ihtml = ihtml[:s_idx] + updated_banner + ihtml[e_idx:]
            with open(index_path, "w", encoding="utf-8") as f:
                f.write(ihtml)
            shutil.copy2(index_path, os.path.join(ROOT_DIR, "index.html"))
            print("[INDEX OK] Updated /public/index.html and mirrored to /index.html.")

    # 4. Update /public/sitemap.xml
    sitemap_path = os.path.join(PUBLIC_DIR, "sitemap.xml")
    if os.path.exists(sitemap_path):
        with open(sitemap_path, "r", encoding="utf-8") as f:
            xml = f.read()
        loc = "https://profeps.ma/aps-basketball-eps-maroc.html"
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
            print("[SITEMAP OK] Added aps-basketball-eps-maroc.html to /public/sitemap.xml.")


if __name__ == "__main__":
    create_basketball_silo_page()
    update_hub_blog_index_sitemap()
    print("=== SILO COMPLET BASKET-BALL À 5 GENERATED SUCCESSFULLY ===")
