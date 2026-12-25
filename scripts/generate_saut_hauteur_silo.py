#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generates the Complete Silo for Saut en Hauteur (Fosbury-Flop & Ciseaux) in EPS Morocco:
1. /public/aps-saut-hauteur-fosbury-eps-maroc.html — Interactive Saut en Hauteur Silo & Studio (1AC -> 2Bac × 4 practice levels = 24 cycles & 240 session sheets with live A4 preview + Word .doc & PDF exports, Interactive J-Curve Approach + Height/Stature Index + World Athletics RT 26.8 Tie-Break Simulator, Complete ATD, 4 Evaluation Grids + Official High Jump Barèmes OP 2007/2009, Mat Safety Protocol for 40+ students, Warm-up & World Athletics RT 26-27 Rules).
2. Updates /public/hub-aps-sports-eps-maroc.html, existing APS silos, /public/blog.html, /public/index.html, /index.html, and /public/sitemap.xml.
NOTE: Does NOT touch generateur.html.
"""

import os
import re
import shutil

ROOT_DIR = "/app/applet"
PUBLIC_DIR = os.path.join(ROOT_DIR, "public")


def get_Navbar_and_Footer():
    ref_path = os.path.join(PUBLIC_DIR, "aps-saut-longueur-triple-saut-eps-maroc.html")
    with open(ref_path, "r", encoding="utf-8") as f:
        html = f.read()

    nav_start = html.find("<!-- PROFEPS_UNIFIED_NAVBAR_START -->")
    nav_end = html.find("<!-- PROFEPS_UNIFIED_NAVBAR_END -->") + len("<!-- PROFEPS_UNIFIED_NAVBAR_END -->")
    navbar = html[nav_start:nav_end]

    foot_start = html.find("<!-- PROFEPS_EEAT_AUTHOR_START -->")
    foot_end = html.find("</body>")
    footer = html[foot_start:foot_end]
    return navbar, footer


def create_saut_hauteur_silo_page():
    navbar, footer = get_Navbar_and_Footer()
    navbar_hauteur = navbar.replace(
        'data-current-file="aps-saut-longueur-triple-saut-eps-maroc.html"',
        'data-current-file="aps-saut-hauteur-fosbury-eps-maroc.html"'
    )

    html_content = f'''<!DOCTYPE html>
<html lang="fr" dir="ltr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Silo complet Saut en Hauteur (Fosbury-Flop &amp; Ciseaux) en EPS au Maroc (OP 2009 &amp; OP 2007) : Calculateur Course en J &amp; Simulateur Ex Aequo RT 26.8, ATD, 24 Cycles &amp; 240 Fiches (1AC à 2Bac × 4 niveaux) en Word/PDF et barèmes (/20).">
    <meta name="keywords" content="saut en hauteur EPS Maroc, Fosbury Flop EPS Maroc, cycle saut en hauteur 1AC 2AC 3AC TC 1Bac 2Bac, ATD saut en hauteur CRMEF, départage ex aequo saut en hauteur RT 26.8, course d'élan en J Fosbury, barème saut en hauteur Bac Sport">
    <meta name="author" content="Abdelkhalek ELBOUDANI — ProfEPS Maroc">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="ProfEPS Maroc">
    <meta property="og:title" content="Saut en Hauteur (Fosbury-Flop) en EPS au Maroc : Studio 24 Cycles &amp; 240 Fiches (1AC→2Bac), Calculateur Course en J &amp; Ex Aequo RT 26.8, ATD &amp; Barèmes | ProfEPS">
    <meta property="og:description" content="Page spéciale Saut en Hauteur (Fosbury-Flop &amp; Ciseaux) en EPS au Maroc : Calculateur Course en J &amp; Simulateur de départage des ex aequo (RT 26.8), Studio de 24 cycles et 240 fiches (1AC à 2Bac) en Word/PDF, ATD officiel et barèmes (/20).">
    <meta property="og:url" content="https://profeps.ma/aps-saut-hauteur-fosbury-eps-maroc.html">
    <meta property="og:image" content="https://profeps.ma/images/prof_eps.png">
    <meta property="og:locale" content="fr_MA">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Saut en Hauteur (Fosbury-Flop) en EPS au Maroc : Studio Cycles &amp; Fiches (1AC→2Bac), Calculateur &amp; Ex Aequo RT 26.8 | ProfEPS">
    <meta name="twitter:description" content="Silo complet Saut en Hauteur EPS Maroc : 6 niveaux scolaires × 4 niveaux de pratique, visionneuse A4 Pro, export Word/PDF, calculateur course en J &amp; ex aequo RT 26.8, ATD et barèmes officiels.">
    <meta name="twitter:image" content="https://profeps.ma/images/prof_eps.png">
    <link rel="canonical" href="https://profeps.ma/aps-saut-hauteur-fosbury-eps-maroc.html">
    <link rel="alternate" hreflang="fr-MA" href="https://profeps.ma/aps-saut-hauteur-fosbury-eps-maroc.html">
    <link rel="alternate" hreflang="x-default" href="https://profeps.ma/aps-saut-hauteur-fosbury-eps-maroc.html">
    <title>Saut en Hauteur (Fosbury-Flop) en EPS au Maroc : Studio Cycles &amp; Fiches (1AC→2Bac), Calculateur Course en J &amp; Ex Aequo RT 26.8, ATD &amp; Barèmes | ProfEPS</title>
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
      "@type": "WebPage",
      "name": "Silo Saut en Hauteur (Fosbury-Flop & Ciseaux) en EPS au Maroc : Studio 24 Cycles & 240 Fiches (1AC à 2Bac), Calculateur Course en J & Départage Ex Aequo RT 26.8, ATD & Barèmes",
      "description": "Portail didactique et pédagogique complet du Saut en Hauteur en EPS au Maroc conforme aux OP 2009 (Collège) et OP 2007 (Lycée) et aux Règles Techniques 26-27 World Athletics : studio interactif 1AC à 2Bac × 4 niveaux avec aperçu A4 et téléchargement Word/PDF, calculateur de course en J et simulateur de départage des ex aequo (RT 26.8), ATD complet et barèmes officiels.",
      "url": "https://profeps.ma/aps-saut-hauteur-fosbury-eps-maroc.html",
      "inLanguage": "fr-MA",
      "author": {{
        "@type": "Person",
        "name": "Abdelkhalek ELBOUDANI",
        "jobTitle": "Professeur d'Éducation Physique et Sportive (EPS)",
        "url": "https://profeps.ma/a-propos.html"
      }},
      "publisher": {{
        "@type": "EducationalOrganization",
        "name": "ProfEPS Maroc",
        "url": "https://profeps.ma/"
      }}
    }}
    </script>
    <script type="application/ld+json">
    {{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {{"@type": "ListItem", "position": 1, "name": "Accueil ProfEPS Maroc", "item": "https://profeps.ma/"}},
        {{"@type": "ListItem", "position": 2, "name": "Hub Central des APS & Sports", "item": "https://profeps.ma/hub-aps-sports-eps-maroc.html"}},
        {{"@type": "ListItem", "position": 3, "name": "Silo Saut en Hauteur Fosbury-Flop (Cycles 1AC-2Bac, Calculateur, ATD & Barèmes)", "item": "https://profeps.ma/aps-saut-hauteur-fosbury-eps-maroc.html"}}
      ]
    }}
    </script>

    <style>
        *, *::before, *::after {{ margin: 0; padding: 0; box-sizing: border-box; }}
        :root {{
            --primary: #2563eb;
            --primary-dark: #1d4ed8;
            --primary-light: #eff6ff;
            --secondary: #991b1b;
            --secondary-light: #fef2f2;
            --accent: #006233;
            --text-primary: #0f172a;
            --text-secondary: #334155;
            --text-muted: #64748b;
            --bg-primary: #ffffff;
            --bg-secondary: #f8fafc;
            --border: #cbd5e1;
            --border-light: #e2e8f0;
            --radius: 10px;
            --radius-lg: 16px;
            --shadow-sm: 0 2px 6px rgba(15,23,42,0.05);
            --shadow-md: 0 8px 24px rgba(15,23,42,0.08);
            --shadow-lg: 0 14px 34px rgba(15,23,42,0.12);
            --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            --font-display: 'Plus Jakarta Sans', var(--font-sans);
        }}
        body {{
            font-family: var(--font-sans);
            background: var(--bg-secondary);
            color: var(--text-primary);
            line-height: 1.6;
        }}
        a {{ text-decoration: none; color: inherit; }}

        /* HERO & INTRO */
        .silo-hero {{
            padding: 124px 1.5rem 2.25rem;
            background: linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #f0fdf4 100%);
            border-bottom: 1px solid var(--border);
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
            color: var(--text-muted);
            margin-bottom: 1rem;
        }}
        .breadcrumb-bar a {{ color: var(--primary-dark); }}
        .breadcrumb-bar a:hover {{ text-decoration: underline; }}

        .hero-top-grid {{
            display: grid;
            grid-template-columns: 1.5fr 1fr;
            gap: 1.5rem;
            align-items: start;
        }}
        .silo-badge {{
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.38rem 0.9rem;
            background: var(--primary-light);
            border: 1px solid #bfdbfe;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 800;
            color: var(--primary-dark);
            text-transform: uppercase;
            letter-spacing: 0.04em;
            margin-bottom: 0.75rem;
        }}
        .silo-title {{
            font-family: var(--font-display);
            font-size: clamp(1.65rem, 3.3vw, 2.35rem);
            font-weight: 900;
            color: var(--text-primary);
            line-height: 1.2;
            margin-bottom: 0.75rem;
        }}
        .silo-intro-text {{
            font-size: 0.96rem;
            color: var(--text-secondary);
            line-height: 1.68;
            margin-bottom: 1rem;
        }}
        .atd-summary-card {{
            background: #ffffff;
            border: 1px solid var(--border);
            border-left: 5px solid var(--primary-dark);
            border-radius: var(--radius-lg);
            padding: 1.15rem 1.25rem;
            box-shadow: var(--shadow-sm);
        }}
        .atd-summary-card h2 {{
            font-size: 0.96rem;
            font-weight: 900;
            color: var(--primary-dark);
            margin-bottom: 0.55rem;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }}
        .specs-mini-grid {{
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0.55rem;
            margin-top: 0.65rem;
        }}
        .spec-mini-item {{
            background: #f8fafc;
            border: 1px solid var(--border-light);
            border-radius: 8px;
            padding: 0.5rem 0.65rem;
            font-size: 0.78rem;
        }}
        .spec-mini-item strong {{
            display: block;
            color: var(--text-primary);
            font-weight: 800;
        }}
        .spec-mini-item span {{
            color: var(--text-secondary);
            font-weight: 600;
        }}

        /* STICKY VOLETS NAVIGATION */
        .volets-sticky-bar {{
            position: sticky;
            top: 68px;
            z-index: 40;
            background: rgba(255, 255, 255, 0.96);
            backdrop-filter: blur(10px);
            border-bottom: 2px solid var(--border);
            box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
        }}
        .volets-nav-inner {{
            max-width: 1220px;
            margin: 0 auto;
            padding: 0.6rem 1.5rem;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }}
        .volets-tabs {{
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }}
        .volet-tab-btn {{
            padding: 0.55rem 0.95rem;
            border-radius: 10px;
            border: 1px solid var(--border);
            background: #f8fafc;
            color: var(--text-secondary);
            font-size: 0.82rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.18s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }}
        .volet-tab-btn:hover {{
            border-color: var(--primary-dark);
            color: var(--primary-dark);
            background: var(--primary-light);
        }}
        .volet-tab-btn.active {{
            background: var(--primary-dark);
            color: #ffffff;
            border-color: var(--primary-dark);
            box-shadow: 0 3px 10px rgba(29, 78, 216, 0.25);
        }}

        /* MAIN CONTAINER & VOLETS */
        .silo-main {{
            max-width: 1220px;
            margin: 0 auto;
            padding: 1.75rem 1.5rem 3.5rem;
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

        /* STUDIO GENERATOR (VOLET 1) */
        .studio-shell {{
            background: #ffffff;
            border: 1px solid var(--border);
            border-radius: 18px;
            box-shadow: var(--shadow-md);
            overflow: hidden;
        }}
        .studio-header {{
            padding: 1.25rem 1.5rem;
            background: linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 55%, #0f172a 100%);
            color: #ffffff;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }}
        .studio-header h2 {{
            font-family: var(--font-display);
            font-size: 1.22rem;
            font-weight: 900;
            color: #ffffff;
            margin-bottom: 0.2rem;
        }}
        .studio-header p {{
            font-size: 0.83rem;
            color: #dbeafe;
        }}

        /* Step 1: 6 School Levels Tabs */
        .school-levels-bar {{
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 0.5rem;
            padding: 1rem 1.25rem;
            background: #f1f5f9;
            border-bottom: 1px solid var(--border);
        }}
        .school-level-tab {{
            padding: 0.65rem 0.5rem;
            border-radius: 10px;
            border: 2px solid transparent;
            background: #ffffff;
            cursor: pointer;
            text-align: center;
            transition: all 0.16s ease;
            box-shadow: 0 1px 3px rgba(15,23,42,0.05);
        }}
        .school-level-tab:hover {{
            border-color: #cbd5e1;
            transform: translateY(-1px);
        }}
        .school-level-tab.active {{
            border-color: var(--primary-dark);
            background: var(--primary-light);
        }}
        .school-level-tab .lvl-code {{
            display: block;
            font-size: 0.95rem;
            font-weight: 900;
            color: var(--text-primary);
        }}
        .school-level-tab.active .lvl-code {{
            color: var(--primary-dark);
        }}
        .school-level-tab .lvl-tag {{
            display: block;
            font-size: 0.69rem;
            font-weight: 700;
            color: var(--text-muted);
            margin-top: 0.1rem;
        }}

        /* Step 2: 4 Practice Levels Bar */
        .practice-levels-bar {{
            padding: 0.9rem 1.25rem;
            background: #ffffff;
            border-bottom: 1px solid var(--border-light);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
        }}
        .practice-label {{
            font-size: 0.8rem;
            font-weight: 800;
            color: var(--text-secondary);
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }}
        .practice-pills {{
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 0.5rem;
            flex: 1;
            min-width: 280px;
        }}
        .practice-pill {{
            padding: 0.55rem 0.7rem;
            border-radius: 9px;
            border: 1px solid var(--border);
            background: #f8fafc;
            cursor: pointer;
            text-align: left;
            transition: all 0.16s ease;
        }}
        .practice-pill:hover {{
            border-color: var(--accent);
            background: #f0fdf4;
        }}
        .practice-pill.active {{
            background: var(--accent);
            color: #ffffff;
            border-color: var(--accent);
        }}
        .practice-pill strong {{
            display: block;
            font-size: 0.8rem;
            font-weight: 800;
        }}
        .practice-pill span {{
            display: block;
            font-size: 0.69rem;
            opacity: 0.88;
            margin-top: 0.08rem;
        }}

        /* Step 3: Document Mode + Session Selector + Action Buttons */
        .studio-controls-bar {{
            padding: 0.95rem 1.25rem;
            background: #f8fafc;
            border-bottom: 1px solid var(--border);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.85rem;
        }}
        .doc-mode-switch {{
            display: inline-flex;
            background: #e2e8f0;
            padding: 0.25rem;
            border-radius: 10px;
            gap: 0.25rem;
        }}
        .doc-mode-btn {{
            padding: 0.48rem 0.9rem;
            border-radius: 8px;
            border: none;
            background: transparent;
            font-size: 0.81rem;
            font-weight: 800;
            color: var(--text-secondary);
            cursor: pointer;
        }}
        .doc-mode-btn.active {{
            background: #ffffff;
            color: var(--text-primary);
            box-shadow: 0 1px 4px rgba(15,23,42,0.1);
        }}

        .session-selector-wrap {{
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.35rem;
        }}
        .session-num-btn {{
            width: 34px;
            height: 32px;
            border-radius: 7px;
            border: 1px solid var(--border);
            background: #ffffff;
            font-size: 0.77rem;
            font-weight: 800;
            color: var(--text-secondary);
            cursor: pointer;
            transition: all 0.14s;
        }}
        .session-num-btn:hover {{
            border-color: var(--primary-dark);
            color: var(--primary-dark);
        }}
        .session-num-btn.active {{
            background: var(--primary-dark);
            color: #ffffff;
            border-color: var(--primary-dark);
        }}

        .export-actions-group {{
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }}
        .export-btn {{
            padding: 0.52rem 0.85rem;
            border-radius: 8px;
            font-size: 0.78rem;
            font-weight: 800;
            border: none;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            transition: transform 0.12s ease, opacity 0.12s ease;
        }}
        .export-btn:hover {{ transform: translateY(-1px); opacity: 0.95; }}
        .export-word-cycle {{ background: #1d4ed8; color: #ffffff; }}
        .export-pdf-cycle {{ background: #991b1b; color: #ffffff; }}
        .export-word-fiche {{ background: #0f766e; color: #ffffff; }}
        .export-pdf-fiche {{ background: #006233; color: #ffffff; }}

        /* Step 4: Pro A4 Document Viewer */
        .a4-viewer-outer {{
            padding: 1.5rem;
            background: #cbd5e1;
            max-height: 820px;
            overflow-y: auto;
        }}
        .a4-sheet {{
            max-width: 980px;
            margin: 0 auto;
            background: #ffffff;
            border: 1px solid #94a3b8;
            border-radius: 6px;
            padding: 1.75rem 2rem;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.18);
            color: #0f172a;
            font-size: 0.86rem;
        }}
        .a4-header-banner {{
            border: 2px solid #0f172a;
            padding: 0.75rem 1rem;
            margin-bottom: 1rem;
            background: #f8fafc;
        }}
        .a4-header-top {{
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.75rem;
            font-weight: 800;
            color: #334155;
            border-bottom: 1px solid #cbd5e1;
            padding-bottom: 0.4rem;
            margin-bottom: 0.5rem;
            text-transform: uppercase;
        }}
        .a4-doc-title {{
            font-family: var(--font-display);
            font-size: 1.15rem;
            font-weight: 900;
            color: #1d4ed8;
            text-align: center;
            margin: 0.25rem 0;
            text-transform: uppercase;
        }}
        .a4-meta-table, .a4-table {{
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 0.9rem;
            font-size: 0.82rem;
        }}
        .a4-meta-table th, .a4-meta-table td,
        .a4-table th, .a4-table td {{
            border: 1px solid #334155;
            padding: 0.5rem 0.65rem;
            vertical-align: top;
            text-align: left;
        }}
        .a4-meta-table th {{
            background: #f1f5f9;
            font-weight: 800;
            width: 18%;
            color: #0f172a;
        }}
        .a4-table thead th {{
            background: #0f172a;
            color: #ffffff;
            font-weight: 800;
            font-size: 0.79rem;
            text-transform: uppercase;
        }}
        .a4-table tbody tr:nth-child(even) td {{
            background: #f8fafc;
        }}
        .a4-oti-box {{
            border: 1.5px solid #006233;
            background: #f0fdf4;
            padding: 0.65rem 0.85rem;
            border-radius: 6px;
            margin-bottom: 0.9rem;
            font-size: 0.82rem;
        }}
        .a4-oti-box strong {{ color: #006233; }}

        /* CALCULATOR WIDGET (VOLET 2) */
        .calc-widget-shell {{
            background: #ffffff;
            border: 2px solid var(--primary-dark);
            border-radius: 18px;
            box-shadow: var(--shadow-md);
            overflow: hidden;
            margin-bottom: 1.5rem;
        }}
        .calc-widget-header {{
            padding: 1.15rem 1.5rem;
            background: linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 55%, #0f172a 100%);
            color: #ffffff;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
        }}
        .calc-widget-header h2 {{
            font-family: var(--font-display);
            font-size: 1.2rem;
            font-weight: 900;
            color: #ffffff;
            margin: 0;
        }}
        .calc-controls-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(210px,100%), 1fr));
            gap: 1rem;
            padding: 1.25rem 1.5rem;
            background: #eff6ff;
            border-bottom: 1px solid #bfdbfe;
        }}
        .calc-input-group label {{
            display: block;
            font-size: 0.79rem;
            font-weight: 800;
            color: #1e3a8a;
            margin-bottom: 0.35rem;
            text-transform: uppercase;
        }}
        .calc-input-group input, .calc-input-group select {{
            width: 100%;
            padding: 0.6rem 0.75rem;
            border: 1.5px solid #cbd5e1;
            border-radius: 8px;
            font-size: 0.92rem;
            font-weight: 800;
            color: #0f172a;
            background: #ffffff;
        }}
        .calc-kpi-strip {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(165px,100%), 1fr));
            gap: 0.75rem;
            padding: 1.1rem 1.5rem;
            background: #f8fafc;
            border-bottom: 1px solid var(--border);
        }}
        .calc-kpi-box {{
            background: #ffffff;
            border: 1px solid var(--border);
            border-top: 4px solid var(--primary-dark);
            border-radius: 10px;
            padding: 0.75rem 0.85rem;
            text-align: center;
        }}
        .calc-kpi-box .kpi-val {{
            display: block;
            font-family: var(--font-display);
            font-size: 1.32rem;
            font-weight: 900;
            color: var(--text-primary);
        }}
        .calc-kpi-box .kpi-lbl {{
            display: block;
            font-size: 0.74rem;
            font-weight: 700;
            color: var(--text-muted);
            margin-top: 0.15rem;
        }}

        /* CONTENT CARDS FOR ATD, GRIDS, TERRAIN, ARTICLES */
        .content-panel-card {{
            background: #ffffff;
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 1.65rem;
            box-shadow: var(--shadow-sm);
            margin-bottom: 1.5rem;
        }}
        .content-panel-card h2 {{
            font-family: var(--font-display);
            font-size: 1.32rem;
            font-weight: 900;
            color: var(--text-primary);
            margin-bottom: 0.75rem;
            padding-bottom: 0.5rem;
            border-bottom: 3px solid var(--primary-dark);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }}
        .content-panel-card h3 {{
            font-size: 1.05rem;
            font-weight: 800;
            color: var(--primary-dark);
            margin: 1.25rem 0 0.5rem;
        }}
        .two-col-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(300px,100%), 1fr));
            gap: 1rem;
            margin: 1rem 0;
        }}
        .info-callout {{
            background: #f8fafc;
            border: 1px solid var(--border);
            border-left: 4px solid var(--primary-dark);
            border-radius: 10px;
            padding: 1rem 1.15rem;
            font-size: 0.88rem;
        }}
        .table-wrap {{
            overflow-x: auto;
            margin: 1rem 0;
        }}

        /* GRIDS SUB-TABS */
        .sub-tabs-bar {{
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1.25rem;
        }}
        .sub-tab-btn {{
            padding: 0.55rem 1rem;
            border-radius: 9px;
            border: 1px solid var(--border);
            background: #f8fafc;
            font-size: 0.82rem;
            font-weight: 800;
            color: var(--text-secondary);
            cursor: pointer;
        }}
        .sub-tab-btn.active {{
            background: #0f172a;
            color: #ffffff;
            border-color: #0f172a;
        }}

        /* RELATED ARTICLES CARDS */
        .articles-cards-grid {{
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(290px,100%), 1fr));
            gap: 1.1rem;
            margin-top: 1rem;
        }}
        .rel-card {{
            background: #ffffff;
            border: 1px solid var(--border);
            border-radius: 14px;
            padding: 1.15rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.75rem;
            transition: all 0.18s ease;
        }}
        .rel-card:hover {{
            border-color: var(--primary-dark);
            transform: translateY(-2px);
            box-shadow: var(--shadow-md);
        }}
        .rel-card-kicker {{
            font-size: 0.72rem;
            font-weight: 800;
            color: var(--primary-dark);
            text-transform: uppercase;
        }}
        .rel-card h3 {{
            margin: 0.25rem 0;
            font-size: 0.98rem;
            font-weight: 800;
            color: var(--text-primary);
            line-height: 1.35;
        }}
        .rel-card p {{
            font-size: 0.83rem;
            color: var(--text-secondary);
        }}
        .rel-card-link {{
            font-size: 0.82rem;
            font-weight: 800;
            color: var(--accent);
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
        }}

        @media (max-width: 960px) {{
            .hero-top-grid {{ grid-template-columns: 1fr; }}
            .school-levels-bar {{ grid-template-columns: repeat(3, 1fr); }}
            .practice-pills {{ grid-template-columns: repeat(2, 1fr); }}
            .a4-sheet {{ padding: 1rem; }}
        }}
        @media (max-width: 560px) {{
            .school-levels-bar {{ grid-template-columns: repeat(2, 1fr); }}
            .practice-pills {{ grid-template-columns: 1fr; }}
        }}
    </style>
</head>
<body>
{navbar_hauteur}

    <!-- ====================================================================== -->
    <!-- HERO & INTRO : SAUT EN HAUTEUR (FOSBURY-FLOP) + REPÈRES OFFICIELS      -->
    <!-- ====================================================================== -->
    <header class="silo-hero">
        <div class="silo-hero-inner">
            <nav class="breadcrumb-bar" aria-label="Fil d'Ariane">
                <a href="/">Accueil ProfEPS</a> <span>›</span>
                <a href="hub-aps-sports-eps-maroc.html">Hub Central des APS &amp; Sports</a> <span>›</span>
                <span>Silo Saut en Hauteur Fosbury-Flop (1AC → 2Bac)</span>
            </nav>

            <div class="hero-top-grid">
                <div>
                    <span class="silo-badge">🆙 Silo APS Complet · Saut en Hauteur (Fosbury-Flop &amp; Ciseaux) · OP 2007/2009 &amp; RT 26-27</span>
                    <h1 class="silo-title">Saut en Hauteur (Fosbury-Flop) en EPS au Maroc : Studio Cycles &amp; Fiches (1AC → 2Bac), Calculateur Course en J &amp; Départage Ex Aequo RT 26.8, ATD &amp; Barèmes</h1>
                    <p class="silo-intro-text">
                        Le <strong>Saut en Hauteur</strong> (<em>High Jump</em> / <strong>القفز العلوي</strong>) consiste à franchir une barre horizontale de $4{{,}}00\\text{{ m}}$ placée de plus en plus haut, en prenant <strong>obligatoirement appel sur UN SEUL PIED (RT 27.1)</strong>. En technique moderne <strong>Fosbury-Flop</strong>, l'élève combine une <strong>course d'élan en « J » (4 foulées droites + 4 foulées en courbe)</strong> qui incline le corps vers l'intérieur du virage, une <strong>impulsion verticale sur le pied éloigné de la barre</strong> avec montée croisée du genou libre, et un <strong>franchissement dorsal en esquive cambrée (pont)</strong> suivi du rappel des jambes.
                    </p>
                    <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
                        <button type="button" class="export-btn export-word-cycle" onclick="switchVolet('volet-studio')">⚡ Studio 24 Cycles &amp; 240 Fiches</button>
                        <button type="button" class="export-btn export-pdf-fiche" onclick="switchVolet('volet-calculateur-hauteur')">🧮 Calculateur Course en J &amp; Ex Aequo RT 26.8</button>
                        <button type="button" class="export-btn export-word-fiche" onclick="switchVolet('volet-grilles')">📊 Barèmes Hauteur &amp; Feuille (O/X/-)</button>
                        <button type="button" class="export-btn export-pdf-cycle" onclick="switchVolet('volet-atd')">📐 ATD Saut en Hauteur (Word/PDF)</button>
                    </div>
                </div>

                <aside class="atd-summary-card" aria-label="Repères officiels Saut en Hauteur Fosbury-Flop EPS Maroc">
                    <h2>📌 Repères Officiels Saut en Hauteur (RT 26-27 &amp; OP Maroc)</h2>
                    <p style="font-size:0.81rem;color:var(--text-secondary);">Normes biomécaniques, réglementaires et barémiques pour vos séances d'EPS, le Bac Sport et le concours CRMEF :</p>
                    <div class="specs-mini-grid">
                        <div class="spec-mini-item">
                            <strong>📏 Barre &amp; Tapis (RT 27.4)</strong>
                            <span>Barre 4,00m (±2cm, max 2kg) · Tapis ≥ 5×3×0,70m</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>👟 Règle d'Or de l'Appel (RT 27.1)</strong>
                            <span>Appel sur 1 SEUL PIED : pied ÉLOIGNÉ de la barre !</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>↪️ Course d'Élan en « J »</strong>
                            <span>4 foulées droites + 4 en courbe (Rayon 6–9m)</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>❌ Élimination &amp; Impasse (RT 26.2)</strong>
                            <span>3 échecs consécutifs (XXX) quelle que soit la barre</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>⚖️ Départage Ex Aequo (RT 26.8)</strong>
                            <span>1) Moins d'essais dernière barre · 2) Moins de « X »</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>📊 Barèmes 20/20 (2Bac)</strong>
                            <span>Garçons ≥ 1,65 m · Filles ≥ 1,35 m</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </header>

    <!-- ====================================================================== -->
    <!-- BARRE DE NAVIGATION STICKY DES 6 VOLETS DU SILO SAUT EN HAUTEUR        -->
    <!-- ====================================================================== -->
    <div class="volets-sticky-bar" role="tablist" aria-label="Navigation des volets du Silo Saut en Hauteur">
        <div class="volets-nav-inner">
            <div class="volets-tabs">
                <button type="button" class="volet-tab-btn active" data-volet="volet-studio" onclick="switchVolet('volet-studio')">
                    ⚡ 1. Studio Cycles &amp; Fiches (1AC → 2Bac)
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-calculateur-hauteur" onclick="switchVolet('volet-calculateur-hauteur')">
                    🧮 2. Calculateur Course en J &amp; Ex Aequo RT 26.8
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-atd" onclick="switchVolet('volet-atd')">
                    📐 3. ATD Fosbury-Flop &amp; Ciseaux
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-grilles" onclick="switchVolet('volet-grilles')">
                    📊 4. Barèmes &amp; Feuille Concours (/20)
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-terrain" onclick="switchVolet('volet-terrain')">
                    🛡️ 5. Sécurité Tapis (40 élèves) &amp; RT 26-27
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-articles" onclick="switchVolet('volet-articles')">
                    📚 6. Articles Sauts Liés
                </button>
            </div>
            <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
                <a href="aps-saut-longueur-triple-saut-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#b45309;">🦘 Longueur/TS</a>
                <a href="aps-lancer-poids-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#475569;">🏋️ Poids</a>
                <a href="aps-course-duree-demi-fond-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#0f766e;">🏃 Durée/VMA</a>
                <a href="aps-course-vitesse-relais-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#dc2626;">⚡ Vitesse</a>
                <a href="aps-gymnastique-sol-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#7c3aed;">🤸 Gym</a>
                <a href="aps-football-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#b45309;">⚽ Foot</a>
                <a href="aps-volleyball-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#1e40af;">🏐 Volley</a>
                <a href="aps-basketball-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#006233;">🏀 Basket</a>
                <a href="aps-handball-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:#991b1b;">🤾 Hand</a>
                <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.77rem;font-weight:800;color:var(--text-primary);">← Hub APS</a>
            </div>
        </div>
    </div>

    <main class="silo-main">
        <!-- ================================================================== -->
        <!-- VOLET 1 : STUDIO INTERACTIF CYCLES & FICHES SAUT EN HAUTEUR        -->
        <!-- ================================================================== -->
        <section id="volet-studio" class="volet-panel active" aria-label="Studio interactif des cycles et fiches pédagogiques Saut en Hauteur">
            <div class="studio-shell">
                <div class="studio-header">
                    <div>
                        <h2>⚡ Studio Saut en Hauteur (Fosbury-Flop &amp; Ciseaux) : 6 Niveaux Scolaires × 4 Niveaux de Pratique (Visionneuse A4 Pro)</h2>
                        <p>Choisissez la classe (1AC à 2Bac), le niveau moteur de vos élèves (Débutant à Élite/ASS) et prévisualisez le Projet de Cycle ou chacune des 10 Séances avant téléchargement en Word (.doc) ou PDF A4.</p>
                    </div>
                    <div style="font-size:0.78rem;font-weight:800;background:rgba(255,255,255,0.14);padding:0.45rem 0.8rem;border-radius:8px;">
                        24 Projets de Cycles · 240 Fiches de Séances
                    </div>
                </div>

                <!-- STEP 1 : 6 SCHOOL LEVELS -->
                <div class="school-levels-bar" role="tablist" aria-label="Sélection du niveau scolaire">
                    <button type="button" class="school-level-tab active" data-level="1AC" onclick="selectSchoolLevel('1AC')">
                        <span class="lvl-code">1ère AC</span>
                        <span class="lvl-tag">Appel 1 pied éloigné &amp; Ciseaux</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="2AC" onclick="selectSchoolLevel('2AC')">
                        <span class="lvl-code">2ème AC</span>
                        <span class="lvl-tag">Élan Oblique/Courbe &amp; Rotation</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="3AC" onclick="selectSchoolLevel('3AC')">
                        <span class="lvl-code">3ème AC</span>
                        <span class="lvl-tag">Course en J &amp; Initiation Fosbury</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="TC" onclick="selectSchoolLevel('TC')">
                        <span class="lvl-code">Tronc Commun</span>
                        <span class="lvl-tag">Élan en J (4+4) &amp; Rotation Dos</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="1BAC" onclick="selectSchoolLevel('1BAC')">
                        <span class="lvl-code">1ère Bac</span>
                        <span class="lvl-tag">Esquive Cambrée &amp; Rappel Jambes</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="2BAC" onclick="selectSchoolLevel('2BAC')">
                        <span class="lvl-code">2ème Bac</span>
                        <span class="lvl-tag">Concours Fosbury &amp; RT 26.8</span>
                    </button>
                </div>

                <!-- STEP 2 : 4 PRACTICE LEVELS -->
                <div class="practice-levels-bar">
                    <span class="practice-label">Niveau de pratique de la classe :</span>
                    <div class="practice-pills" role="tablist" aria-label="Sélection du niveau de pratique">
                        <button type="button" class="practice-pill active" data-practice="N1" onclick="selectPracticeLevel('N1')">
                            <strong>Niveau 1 · Débutant</strong>
                            <span>Course de face, mauvais pied, peur du dos</span>
                        </button>
                        <button type="button" class="practice-pill" data-practice="N2" onclick="selectPracticeLevel('N2')">
                            <strong>Niveau 2 · Débrouillé</strong>
                            <span>Coupe le virage, plonge sur la barre (s'assoit)</span>
                        </button>
                        <button type="button" class="practice-pill" data-practice="N3" onclick="selectPracticeLevel('N3')">
                            <strong>Niveau 3 · Confirmé</strong>
                            <span>Course en J étalonnée, montée verticale &amp; pont</span>
                        </button>
                        <button type="button" class="practice-pill" data-practice="N4" onclick="selectPracticeLevel('N4')">
                            <strong>Niveau 4 · Élite / ASS</strong>
                            <span>Inclinaison centrifuge, esquive &amp; stratégie O/X/-</span>
                        </button>
                    </div>
                </div>

                <!-- STEP 3 : DOCUMENT MODE, SESSION PICKER & 4 EXPORT BUTTONS -->
                <div class="studio-controls-bar">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;">
                        <div class="doc-mode-switch" role="tablist">
                            <button type="button" class="doc-mode-btn active" id="btnModeCycle" onclick="selectDocMode('cycle')">📋 Projet de Cycle (10 Séances)</button>
                            <button type="button" class="doc-mode-btn" id="btnModeFiche" onclick="selectDocMode('fiche')">📝 Fiche de Séance Détaillée</button>
                        </div>

                        <div class="session-selector-wrap" id="sessionSelectorWrap">
                            <span style="font-size:0.76rem;font-weight:800;color:var(--text-muted);margin-right:0.2rem;">Séance :</span>
                            <button type="button" class="session-num-btn active" data-s="1" onclick="selectSessionNumber(1)">S1</button>
                            <button type="button" class="session-num-btn" data-s="2" onclick="selectSessionNumber(2)">S2</button>
                            <button type="button" class="session-num-btn" data-s="3" onclick="selectSessionNumber(3)">S3</button>
                            <button type="button" class="session-num-btn" data-s="4" onclick="selectSessionNumber(4)">S4</button>
                            <button type="button" class="session-num-btn" data-s="5" onclick="selectSessionNumber(5)">S5</button>
                            <button type="button" class="session-num-btn" data-s="6" onclick="selectSessionNumber(6)">S6</button>
                            <button type="button" class="session-num-btn" data-s="7" onclick="selectSessionNumber(7)">S7</button>
                            <button type="button" class="session-num-btn" data-s="8" onclick="selectSessionNumber(8)">S8</button>
                            <button type="button" class="session-num-btn" data-s="9" onclick="selectSessionNumber(9)">S9</button>
                            <button type="button" class="session-num-btn" data-s="10" onclick="selectSessionNumber(10)">S10</button>
                        </div>
                    </div>

                    <div class="export-actions-group">
                        <button type="button" class="export-btn export-word-cycle" onclick="exportStudioDocument('cycle', 'word')">📄 Projet de Cycle (.DOC Word)</button>
                        <button type="button" class="export-btn export-pdf-cycle" onclick="exportStudioDocument('cycle', 'pdf')">🖨️ Projet de Cycle (PDF A4)</button>
                        <button type="button" class="export-btn export-word-fiche" onclick="exportStudioDocument('fiche', 'word')">📝 Fiche de Séance (.DOC Word)</button>
                        <button type="button" class="export-btn export-pdf-fiche" onclick="exportStudioDocument('fiche', 'pdf')">🖨️ Fiche de Séance (PDF A4)</button>
                    </div>
                </div>

                <!-- STEP 4 : LIVE A4 PREVIEWER -->
                <div class="a4-viewer-outer">
                    <div id="studioA4Sheet" class="a4-sheet">
                        <!-- Populated dynamically by JavaScript -->
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 2 : CALCULATEUR COURSE EN J & SIMULATEUR EX AEQUO RT 26.8    -->
        <!-- ================================================================== -->
        <section id="volet-calculateur-hauteur" class="volet-panel" aria-label="Calculateur de tracé de la course en J Fosbury et simulateur officiel de départage des ex aequo RT 26.8">
            <div class="calc-widget-shell">
                <div class="calc-widget-header">
                    <div>
                        <h2>🧮 Calculateur Interactif : Étalonnage de la Course en « J » (Fosbury-Flop), Indice Taille/Hauteur &amp; Départage des Ex Aequo (RT 26.8)</h2>
                        <p style="font-size:0.83rem;color:#dbeafe;margin-top:0.2rem;">Déterminez le côté de départ obligatoire selon le pied d'appel, les coordonnées exactes de la marque en « J » (4+4 foulées), l'indice d'efficacité biomécanique et départagez automatiquement deux athlètes ex aequo selon la Règle Technique 26.8.</p>
                    </div>
                    <div style="display:flex;gap:0.5rem;">
                        <button type="button" class="export-btn" style="background:#ffffff;color:#1d4ed8;" onclick="exportHauteurCalcTable('word')">📥 Table Course en J &amp; RT 26.8 (.DOC Word)</button>
                        <button type="button" class="export-btn" style="background:#0f172a;color:#ffffff;" onclick="exportHauteurCalcTable('pdf')">🖨️ Imprimer / PDF A4</button>
                    </div>
                </div>

                <!-- CONTROLS PART 1 : J-CURVE & BARÈME -->
                <div class="calc-controls-grid">
                    <div class="calc-input-group">
                        <label for="hjPiedAppel">1. Pied d'Appel Fort de l'Élève</label>
                        <select id="hjPiedAppel" onchange="updateHauteurCalculator()">
                            <option value="GAUCHE" selected>Pied d'Appel GAUCHE (Droitier classique)</option>
                            <option value="DROIT">Pied d'Appel DROIT (Gaucher d'appel)</option>
                        </select>
                        <span style="font-size:0.72rem;color:#1e3a8a;font-weight:700;">Règle d'or : Appel sur le pied ÉLOIGNÉ de la barre !</span>
                    </div>
                    <div class="calc-input-group">
                        <label for="hjCategory">2. Catégorie &amp; Barème EPS Maroc</label>
                        <select id="hjCategory" onchange="updateHauteurCalculator()">
                            <option value="BAC_G" selected>2Bac Garçons (Barème 20/20 = 1,65 m)</option>
                            <option value="BAC_F">2Bac Filles (Barème 20/20 = 1,35 m)</option>
                            <option value="COL_G">Collège 3AC Garçons (20/20 = 1,45 m)</option>
                            <option value="COL_F">Collège 3AC Filles (20/20 = 1,22 m)</option>
                        </select>
                    </div>
                    <div class="calc-input-group">
                        <label for="hjTaille">3. Taille de l'Élève (en cm)</label>
                        <input type="number" id="hjTaille" value="174" min="135" max="205" step="1" oninput="updateHauteurCalculator()">
                        <span style="font-size:0.72rem;color:#1e3a8a;font-weight:700;">Calcule le différentiel (Hauteur − Taille) &amp; le rayon du J</span>
                    </div>
                    <div class="calc-input-group">
                        <label for="hjPerf">4. Hauteur Franchie (en m)</label>
                        <input type="number" id="hjPerf" value="1.55" min="0.90" max="2.45" step="0.02" oninput="updateHauteurCalculator()">
                        <div style="display:flex;gap:0.25rem;margin-top:0.35rem;flex-wrap:wrap;">
                            <button type="button" style="padding:0.2rem 0.45rem;font-size:0.71rem;font-weight:800;border:1px solid #1d4ed8;border-radius:5px;background:#fff;cursor:pointer;" onclick="setHjPreset('BAC_G', 1.65)">Bac G 1,65m</button>
                            <button type="button" style="padding:0.2rem 0.45rem;font-size:0.71rem;font-weight:800;border:1px solid #1d4ed8;border-radius:5px;background:#fff;cursor:pointer;" onclick="setHjPreset('BAC_F', 1.35)">Bac F 1,35m</button>
                            <button type="button" style="padding:0.2rem 0.45rem;font-size:0.71rem;font-weight:800;border:1px solid #006233;border-radius:5px;background:#f0fdf4;color:#006233;cursor:pointer;" onclick="setHjPreset('COL_G', 1.40)">3AC G 1,40m</button>
                            <button type="button" style="padding:0.2rem 0.45rem;font-size:0.71rem;font-weight:800;border:1px solid #006233;border-radius:5px;background:#f0fdf4;color:#006233;cursor:pointer;" onclick="setHjPreset('COL_F', 1.20)">3AC F 1,20m</button>
                        </div>
                    </div>
                </div>

                <!-- LIVE KPI RESULTS -->
                <div class="calc-kpi-strip" id="hjLiveKpis">
                    <!-- Populated dynamically by JS -->
                </div>

                <!-- CONTROLS PART 2 : INTERACTIVE TIE-BREAK SIMULATOR (RT 26.8) -->
                <div style="padding:1.15rem 1.5rem;background:#f8fafc;border-bottom:1px solid var(--border);">
                    <h3 style="margin:0 0 0.6rem;font-size:0.98rem;font-weight:900;color:#991b1b;">⚖️ Simulateur Officiel de Départage des Ex Aequo (World Athletics RT 26.8 — Spécial QCM CRMEF &amp; Jury EPS)</h3>
                    <p style="font-size:0.82rem;color:#334155;margin-bottom:0.75rem;">Deux athlètes A et B terminent le concours avec exactement la <strong>même meilleure hauteur franchie</strong> (ex. 1,60 m) et échouent 3 fois (`XXX`) à la barre supérieure. Choisissez comment chacun a franchi cette dernière hauteur et leur nombre d'échecs antérieurs pour voir le verdict officiel RT 26.8 :</p>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:0.85rem;align-items:end;">
                        <div class="calc-input-group">
                            <label for="tieAthA_last">Athlète A — Dernière hauteur franchie au :</label>
                            <select id="tieAthA_last" onchange="updateHauteurCalculator()">
                                <option value="1">1er essai (« O »)</option>
                                <option value="2" selected>2e essai (« XO »)</option>
                                <option value="3">3e essai (« XXO »)</option>
                            </select>
                        </div>
                        <div class="calc-input-group">
                            <label for="tieAthA_prevX">Athlète A — Échecs « X » aux barres précédentes :</label>
                            <select id="tieAthA_prevX" onchange="updateHauteurCalculator()">
                                <option value="0" selected>0 échec antérieur</option>
                                <option value="1">1 échec antérieur</option>
                                <option value="2">2 échecs antérieurs</option>
                                <option value="3">3 échecs antérieurs</option>
                            </select>
                        </div>
                        <div class="calc-input-group">
                            <label for="tieAthB_last">Athlète B — Dernière hauteur franchie au :</label>
                            <select id="tieAthB_last" onchange="updateHauteurCalculator()">
                                <option value="1" selected>1er essai (« O »)</option>
                                <option value="2">2e essai (« XO »)</option>
                                <option value="3">3e essai (« XXO »)</option>
                            </select>
                        </div>
                        <div class="calc-input-group">
                            <label for="tieAthB_prevX">Athlète B — Échecs « X » aux barres précédentes :</label>
                            <select id="tieAthB_prevX" onchange="updateHauteurCalculator()">
                                <option value="0">0 échec antérieur</option>
                                <option value="1" selected>1 échec antérieur</option>
                                <option value="2">2 échecs antérieurs</option>
                                <option value="3">3 échecs antérieurs</option>
                            </select>
                        </div>
                    </div>
                    <div id="tieBreakResultBanner" style="margin-top:0.85rem;padding:0.9rem 1.1rem;background:#ffffff;border:2px solid #006233;border-radius:10px;font-size:0.86rem;color:#0f172a;">
                        <!-- Populated by JS -->
                    </div>
                </div>

                <!-- PRINTABLE J-CURVE & RT 26.8 TABLE -->
                <div style="padding:1.25rem 1.5rem;background:#ffffff;" id="hjPrintableTableWrapper">
                    <h3 style="margin:0 0 0.5rem;font-size:1.02rem;font-weight:900;color:#0f172a;">📋 Repères Géométriques de la Course en « J » (Fosbury-Flop) &amp; Cas Classiques de Départage RT 26.8</h3>
                    <div class="table-wrap" id="hjTablesContainer">
                        <!-- Populated by JS -->
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 3 : ATD SAUT EN HAUTEUR (FOSBURY-FLOP & CISEAUX)             -->
        <!-- ================================================================== -->
        <section id="volet-atd" class="volet-panel" aria-label="Analyse et Traitement Didactique du Saut en Hauteur Fosbury-Flop et Ciseaux">
            <div class="content-panel-card">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:0.75rem;">
                    <h2 style="margin:0;border:none;padding:0;">📐 Analyse et Traitement Didactique (ATD) — Saut en Hauteur (Fosbury-Flop &amp; Ciseaux)</h2>
                    <div style="display:flex;gap:0.5rem;">
                        <button type="button" class="export-btn export-word-cycle" onclick="exportHauteurATD('word')">📥 Télécharger l'ATD Saut en Hauteur (.DOC Word)</button>
                        <button type="button" class="export-btn export-pdf-cycle" onclick="exportHauteurATD('pdf')">🖨️ Imprimer / PDF A4</button>
                    </div>
                </div>
                <p>Synthèse scientifique, biomécanique et didactique complète pour l'épreuve écrite et orale du <strong>concours CRMEF EPS</strong>, l'examen d'aptitude professionnelle et vos cahiers journaliers (OP 2009 &amp; OP 2007).</p>

                <div id="hauteurATDExportableContent">
                    <h3>1. Définition &amp; Logique Interne de l'APS (Saut en Hauteur)</h3>
                    <div class="info-callout">
                        <p style="margin-bottom:0.5rem;"><strong>Définition didactique :</strong> Le Saut en Hauteur est une activité athlétique psychomotrice codifiée consistant à <strong>transformer une vitesse horizontale acquise sur une course d'élan (en forme de « J » en Fosbury-Flop) en une vitesse verticale maximale lors d'une impulsion obligatoire sur UN SEUL PIED (RT 27.1)</strong>, afin de projeter son corps au-dessus d'une barre horizontale de $4{{,}}00\\text{{ m}}$ sans la faire tomber des taquets.</p>
                        <p style="margin:0;"><strong>Révolution biomécanique du Fosbury-Flop (Dick Fosbury, JO Mexico 1968) :</strong> Alors qu'en technique <em>Ciseaux</em> le centre de gravité du sauteur doit passer $15\\text{{ à }}25\\text{{ cm}}$ AU-DESSUS de la barre, l'<strong>esquive cambrée dorsale (en pont) du Fosbury-Flop</strong> permet à chaque segment (tête/épaules, puis bassin, puis jambes) d'enrouler successivement la barre tandis que le <strong>centre de gravité passe au ras, voire légèrement EN DESSOUS de la barre</strong> !</p>
                    </div>

                    <h3>2. Les 4 Phases Biomécaniques du Saut en Hauteur en Technique Fosbury-Flop</h3>
                    <div class="table-wrap">
                        <table class="a4-table">
                            <thead>
                                <tr>
                                    <th style="width:18%;">Phase du Saut</th>
                                    <th style="width:32%;">Organisation Technique &amp; Motrice</th>
                                    <th style="width:28%;">Rôle Biomécanique Fondamental</th>
                                    <th style="width:22%;">Repères Pédagogiques Terrain</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>1. Course d'Élan en « J »<br>(8 à 10 foulées = 4 + 4)</strong></td>
                                    <td><strong>Partie rectiligne (4 à 5 foulées)</strong> perpendiculaire au tapis pour créer la vitesse + <strong>Partie curviligne (3 à 4 foulées en arc de cercle de rayon $6\\text{{ à }}9\\text{{ m}}$)</strong> où le sauteur s'incline vers l'intérieur du virage (à l'opposé de la barre).</td>
                                    <td>L'inclinaison centripète dans le virage abaisse le centre de gravité sans fléchir excessivement les genoux et prépare le <strong>moment cinétique de bascule vers la barre</strong>.</td>
                                    <td>« Courir sur la ligne blanche de l'arc de cercle en penchant les épaules vers le centre du cercle ».</td>
                                </tr>
                                <tr>
                                    <td><strong>2. Impulsion sur le Pied Éloigné<br>(Mise en action verticale)</strong></td>
                                    <td>Pose rapide et active du <strong>pied d'appel ÉLOIGNÉ de la barre</strong> (à $70\\text{{–}}90\\text{{ cm}}$ devant la barre et $80\\text{{ cm}}$ à l'intérieur du poteau proche). Redressement vertical explosif pendant que le <strong>genou libre monte haut en croisant vers l'épaule opposée</strong>. Angle d'envol : <strong>$50^\\circ\\text{{ à }}60^\\circ$</strong>.</td>
                                    <td>Créer simultanément : 1) la <strong>vitesse verticale maximale ($V_z$)</strong> ; 2) la <strong>rotation longitudinale</strong> (action du genou libre qui tourne le dos face à la barre) ; 3) la <strong>rotation transversale</strong> (passage d'incliné à vertical).</td>
                                    <td>« Sauter VERS LE HAUT comme pour toucher le plafond avec la tête AVANT de cambrer le dos ! ».</td>
                                </tr>
                                <tr>
                                    <td><strong>3. Franchissement Dorsal<br>(Esquive Cambrée &amp; Rappel)</strong></td>
                                    <td>1) Montée verticale dos à la barre ; 2) Au sommet de la parabole : engagement des épaules vers le tapis, tête légèrement renversée et montée du bassin en <strong>pont dorsal (arche)</strong> au-dessus de la barre ; 3) Dès que le bassin a franchi la barre : <strong>abaissement du menton sur la poitrine et fouetté (extension) des jambes vers le ciel</strong>.</td>
                                    <td>Enrouler la barre segment par segment (tête/épaules → bassin → cuisses/mollets) par conservation du moment cinétique aérien (action-réaction).</td>
                                    <td>« Faire le pont au-dessus de la barre, puis regarder son nombril en tendant les jambes vers le ciel ».</td>
                                </tr>
                                <tr>
                                    <td><strong>4. Réception Sécurisée<br>(Sur le Matelas ≥ 60 cm)</strong></td>
                                    <td>Atterrissage sur le <strong>haut du dos et la ligne des épaules</strong> (jamais sur la nuque seule !), jambes dégroupées et bras écartés pour amortir sur le gros tapis de réception.</td>
                                    <td>Dissiper l'énergie cinétique de chute sur une grande surface dorsale sans hyperflexion cervicale.</td>
                                    <td>« Atterrir à plat sur les omoplates en gardant les genoux écartés (ne pas se recevoir les genoux dans le nez) ».</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3>3. Tableau de Remédiation des 5 Défauts Majeurs en Saut en Hauteur Scolaire</h3>
                    <div class="table-wrap">
                        <table class="a4-table">
                            <thead>
                                <tr>
                                    <th>Profil d'Élève</th>
                                    <th>Défaut Observé devant la Barre</th>
                                    <th>Cause Biomécanique / Psychologique</th>
                                    <th>Situation de Remédiation Ciblée</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Défaut N°1<br>« L'Inversion du Pied d'Appel »</strong></td>
                                    <td>Part à droite et prend son appel sur le pied DROIT (pied proche de la barre) : se retrouve face à la barre et tombe sur le ventre ou le côté !</td>
                                    <td>Confusion entre le côté de départ et le pied d'appel.</td>
                                    <td><strong>Règle Visuelle Infaillible :</strong> « Ton pied d'appel est TOUJOURS celui qui est à l'extérieur du virage (Pied Gauche = Départ à Droite ; Pied Droit = Départ à Gauche) ».</td>
                                </tr>
                                <tr>
                                    <td><strong>Défaut N°2<br>« Le Coupage du Virage en Ligne Droite »</strong></td>
                                    <td>Au lieu de suivre l'arc du « J », l'élève court tout droit en diagonale vers le milieu de la barre et longe la barre en s'écrasant.</td>
                                    <td>Absence d'inclinaison centripète : il arrive déjà penché vers la barre avant même de sauter.</td>
                                    <td><strong>Couloir de Plots Courbe :</strong> matérialiser un couloir courbe étroit avec 5 coupelles au sol ; interdire de sortir du couloir courbe sur les 4 derniers appuis.</td>
                                </tr>
                                <tr>
                                    <td><strong>Défaut N°3<br>« Le Plongeon Précoce dans la Barre »</strong></td>
                                    <td>Jette la tête et les épaules en arrière vers le tapis DÈS l'impulsion au sol : fait tomber la barre en montant avec le dos !</td>
                                    <td>Veut franchir la barre avant d'être monté verticalement (confond monter et se coucher).</td>
                                    <td><strong>Repère Haut Suspendu (Ballon à $2{{,}}30\\text{{ m}}$) :</strong> suspendre un objet au-dessus du point d'appel que l'élève doit frapper avec la tête ou la main libre AVANT de tourner le dos à l'élastique.</td>
                                </tr>
                                <tr>
                                    <td><strong>Défaut N°4<br>« La Position Assise sur la Barre »</strong></td>
                                    <td>Les épaules passent, mais les fesses restent basses (hanches fléchies en position assise) et écrasent la barre.</td>
                                    <td>Regard fixé sur la barre (menton collé à la poitrine trop tôt) et absence de poussée des hanches vers le ciel.</td>
                                    <td><strong>Éducatif du Pont Dorsal sur Tremplin / Plinth :</strong> départ debout dos au tapis sur un plinth bas → sauter verticalement et pousser le nombril vers le ciel en regardant derrière soi.</td>
                                </tr>
                                <tr>
                                    <td><strong>Défaut N°5<br>« La Chute de la Barre par les Mollets »</strong></td>
                                    <td>Les épaules et le bassin franchissent la barre, mais les jambes restent pendantes et les mollets/talons font tomber la barre en fin de saut.</td>
                                    <td>Absence du réflexe de décambrage (« rappel des jambes ») après le passage du bassin.</td>
                                    <td><strong>Consigne « Menton-Poitrine &amp; Coup de Pied au Ciel » :</strong> dès que les fesses passent l'élastique, rentrer le menton et tendre brusquement les deux jambes en L.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 4 : BARÈMES OFFICIELS SAUT EN HAUTEUR & 4 GRILLES (/20)      -->
        <!-- ================================================================== -->
        <section id="volet-grilles" class="volet-panel" aria-label="Barèmes officiels Saut en Hauteur et grilles d'évaluation sur 20">
            <div class="content-panel-card">
                <h2>📊 Barèmes Officiels Chiffrés (Saut en Hauteur Garçons &amp; Filles + Indice Taille) &amp; 4 Grilles (/20)</h2>
                <p>Sélectionnez la grille d'évaluation souhaitée (Feuille Officielle de Concours `O / X / -` avec Départage RT 26.8, Collège OP 2009, Lycée/Bac OP 2007 ou Élève Dispensé / Chef Juge à la Barre) pour la visualiser en format A4 et la télécharger en <strong>Word (.doc)</strong> ou <strong>PDF A4</strong>.</p>

                <div class="sub-tabs-bar" role="tablist">
                    <button type="button" class="sub-tab-btn active" data-grid="recueil" onclick="selectEvaluationGrid('recueil')">
                        📋 1. Feuille Officielle Concours (O / X / -) &amp; Classement RT 26.8
                    </button>
                    <button type="button" class="sub-tab-btn" data-grid="college" onclick="selectEvaluationGrid('college')">
                        🏫 2. Grille Sommative Collège (1AC–3AC · 12+3+5)
                    </button>
                    <button type="button" class="sub-tab-btn" data-grid="lycee" onclick="selectEvaluationGrid('lycee')">
                        🎓 3. Grille Sommative Lycée &amp; Bac (TC–2Bac · 14+3+3)
                    </button>
                    <button type="button" class="sub-tab-btn" data-grid="dispense" onclick="selectEvaluationGrid('dispense')">
                        🚩 4. Grille Élève Dispensé / Juge Barre &amp; Secrétaire RT 26.8 (/20)
                    </button>
                </div>

                <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-bottom:1rem;">
                    <button type="button" class="export-btn export-word-cycle" onclick="exportEvaluationGrid('word')">📥 Télécharger cette Grille (.DOC Word)</button>
                    <button type="button" class="export-btn export-pdf-cycle" onclick="exportEvaluationGrid('pdf')">🖨️ Imprimer / Exporter en PDF A4</button>
                </div>

                <div class="a4-viewer-outer" style="max-height:none;">
                    <div id="gridPreviewContainer" class="a4-sheet">
                        <!-- Populated by JS -->
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 5 : SÉCURITÉ TAPIS (40 ÉLÈVES), ÉCHAUFFEMENT & RT 26-27      -->
        <!-- ================================================================== -->
        <section id="volet-terrain" class="volet-panel" aria-label="Sécurité du saut en hauteur au Maroc, organisation pour 40 élèves et règlement World Athletics">
            <div class="content-panel-card">
                <h2>🛡️ Sécurité Impérative (Matelas Fosbury vs Ciseaux), Gestion de 40+ Élèves &amp; Règlement RT 26-27</h2>
                <p>En EPS au Maroc, le choix de la technique enseignée (<strong>Fosbury-Flop</strong> vs <strong>Ciseaux</strong>) est <strong>conditionné par la sécurité passive de l'aire de réception</strong>. Voici la règle d'or exigée par l'Inspection Pédagogique et les jurys du concours CRMEF :</p>

                <div class="two-col-grid">
                    <div class="info-callout" style="border-left-color:#dc2626;background:#fef2f2;">
                        <strong style="color:#991b1b;display:block;margin-bottom:0.35rem;">🚨 Règle d'Or de Sécurité Passive : Matelas Épais (≥ 50–60 cm) Obligatoire pour le Fosbury !</strong>
                        <ul>
                            <li><strong>Cas 1 — Établissement équipé d'un tapis de chute épais ($\ge 50\text{{–}}70\text{{ cm}}$) :</strong> Enseignement du <strong>Fosbury-Flop</strong> en sanglant solidement les blocs de mousse entre eux (aucun trou entre deux tapis !) et en plaçant des tapis fins de protection autour des montants métalliques.</li>
                            <li><strong>Cas 2 — Établissement sans gros matelas (uniquement tapis fins de gym ou fosse de sable) :</strong> <strong>INTERDICTION ABSOLUE du Fosbury-Flop</strong> (risque majeur de traumatisme cervical/rachidien) ! On enseigne alors le <strong>Saut en Ciseaux</strong> (réception debout équilibrée sur les pieds) en travaillant tout autant la course en courbe et l'impulsion sur le pied éloigné.</li>
                        </ul>
                    </div>
                    <div class="info-callout" style="border-left-color:var(--accent);background:#f0fdf4;">
                        <strong style="color:var(--accent);display:block;margin-bottom:0.35rem;">🏟️ Organisation de 40+ Élèves : Double Atelier (Gauche / Droite) &amp; Élastique Bicolore</strong>
                        <ul>
                            <li><strong>Atelier 1 (Demi-tapis Gauche) :</strong> Élèves prenant appel du <strong>pied DROIT</strong> (course en « J » partant à gauche).</li>
                            <li><strong>Atelier 2 (Demi-tapis Droit) :</strong> Élèves prenant appel du <strong>pied GAUCHE</strong> (course en « J » partant à droite), avec passage alterné commandé par le juge.</li>
                            <li><strong>Élastique oblique :</strong> Tendre un élastique en pente ($1{{,}}10\text{{ m}}$ d'un côté à $1{{,}}45\text{{ m}}$ de l'autre) permet à chaque élève de choisir sa hauteur cible sans perdre de temps à monter/descendre la barre !</li>
                        </ul>
                    </div>
                </div>

                <h3>🔥 Routine d'Échauffement Spécifique Saut en Hauteur (12 Minutes)</h3>
                <div class="table-wrap">
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th style="width:18%;">Phase &amp; Durée</th>
                                <th style="width:46%;">Exercices &amp; Activation en Courbe / Mobilité Rachidienne</th>
                                <th style="width:36%;">Objectif Biomécanique &amp; Préventif</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>1. Activation Cardio &amp; Course en Courbe<br>(4 min)</strong></td>
                                <td>Footing en slalom et en huit (« 8 ») autour de grands cercles de plots (rayon $7\text{{ m}}$) en s'inclinant volontairement vers l'intérieur du virage + mobilisation chevilles, genoux, hanches.</td>
                                <td>Échauffer les stabilisateurs latéraux de la cheville (fibulaires) fortement sollicités lors de l'appui en courbe.</td>
                            </tr>
                            <tr>
                                <td><strong>2. Mobilité Rachidienne &amp; Ceinture Pelvienne<br>(4 min)</strong></td>
                                <td>Assouplissements dynamiques de la colonne thoracique et lombaire (dos rond / dos creux, pont fessier au sol sur tapis, rotations cervicales douces), ouvertures de hanches.</td>
                                <td>Préparer le rachis à l'esquive cambrée (pont dorsal) et à la réception sur les omoplates.</td>
                            </tr>
                            <tr>
                                <td><strong>3. Gammes d'Impulsion en Courbe<br>(4 min)</strong></td>
                                <td>Sur un cercle de $8\text{{ m}}$ de rayon : 4 foulées courbes + impulsion verticale sur le pied extérieur tous les 3 pas en montant le genou intérieur croisé et en pivotant d'un demi-tour en l'air.</td>
                                <td>Activer la coordination <strong>Inclinaison centripète → Griffé actif → Montée du genou libre croisé</strong>.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h3>⚖️ Règles Techniques World Athletics 2025/2026 (RT 26 &amp; RT 27) — Points Clés &amp; Pièges CRMEF</h3>
                <div class="table-wrap">
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th style="width:24%;">Règle World Athletics</th>
                                <th style="width:42%;">Texte Réglementaire Exact (RT 26 &amp; RT 27)</th>
                                <th style="width:34%;">Application EPS Maroc &amp; Concours CRMEF</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>RT 27.1 — Appel Obligatoire sur UN SEUL PIED</strong></td>
                                <td>L'athlète doit prendre son appel sur un seul pied. Tout saut effectué avec une impulsion à deux pieds est immédiatement sanctionné d'un échec (`X` — Drapeau Rouge).</td>
                                <td>En Fosbury comme en Ciseaux, l'appel se prend sur le <strong>pied éloigné de la barre</strong>.</td>
                            </tr>
                            <tr>
                                <td><strong>RT 27.2 — Les 3 Causes d'Échec (`X`)</strong></td>
                                <td>1) La barre ne reste pas sur les taquets du fait de l'action du sauteur ; 2) L'athlète touche le sol ou le tapis <strong>au-delà du plan vertical</strong> du bord proche de la barre sans avoir franchi la barre ; 3) Appel à deux pieds.</td>
                                <td>Si un coup de vent fait tomber la barre après que l'athlète l'a franchie sans la toucher, le chef juge valide l'essai (Drapeau Blanc).</td>
                            </tr>
                            <tr>
                                <td><strong>RT 26.2 — 3 Échecs Consécutifs &amp; Impasse (`-`)</strong></td>
                                <td>Élimination après <strong>3 échecs consécutifs</strong>, quelle que soit la hauteur. Après 1 échec (`X`) ou 2 échecs (`XX`), le sauteur peut faire impasse (`-`) et reporter ses essais restants (2 ou 1 seul) à la hauteur supérieure.</td>
                                <td>Question QCM CRMEF : <em>« Un athlète fait `X -` à 1m60, combien d'essais a-t-il à 1m65 ? »</em> → <strong>2 essais seulement !</strong></td>
                            </tr>
                            <tr>
                                <td><strong>RT 26.4 — Montée de la Barre (+2 cm min)</strong></td>
                                <td>La barre doit monter d'au moins **$2\text{{ cm}}$** après chaque tour (et exactement $+3\text{{ cm}}$ en Épreuves Combinées), sauf lorsqu'il ne reste plus qu'un seul athlète en compétition qui a déjà gagné le concours.</td>
                                <td>La hauteur se mesure toujours au <strong>bord supérieur de la barre en son milieu</strong> (point le plus bas).</td>
                            </tr>
                            <tr>
                                <td><strong>RT 26.8 — Départage des Ex Aequo</strong></td>
                                <td><strong>1er critère :</strong> Moins d'essais à la hauteur où l'égalité s'est produite (`O` bat `XO`).<br><strong>2e critère :</strong> Moins d'échecs (`X`) sur tout le concours jusqu'à la dernière hauteur franchie incluse.</td>
                                <td>Ne jamais compter les échecs tentés à la hauteur supérieure non franchie (où tout le monde a fait `XXX`) !</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 6 : BIBLIOTHÈQUE DES ARTICLES SAUTS & ATHLÉTISME LIÉS        -->
        <!-- ================================================================== -->
        <section id="volet-articles" class="volet-panel" aria-label="Articles et règlements Saut en Hauteur et Athlétisme liés">
            <div class="content-panel-card">
                <h2>📚 Bibliothèque des Articles, Règlements Saut en Hauteur / Perche &amp; Dossiers Liés</h2>
                <p>Consultez nos dossiers réglementaires et didactiques complets autour du Saut en Hauteur, du Saut à la Perche et de l'Athlétisme scolaire :</p>

                <div class="articles-cards-grid">
                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Règlement Officiel · RT 26, 27 &amp; 28</div>
                            <h3>⚖️ Règlement Officiel du Saut en Hauteur (Fosbury, Ciseaux) &amp; du Saut à la Perche (World Athletics 2026) : Barre 4m, 3 Échecs &amp; Ex Aequo</h3>
                            <p>Dossier complet illustré avec schéma vectoriel coté du sautoir, feuille de concours commentée, gestes des juges et questions-pièges CRMEF.</p>
                        </div>
                        <a href="reglement-saut-hauteur-perche-athletisme-eps.html" class="rel-card-link">Lire le règlement Hauteur &amp; Perche →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Silo Complet · Sauts Horizontaux</div>
                            <h3>🦘 Silo Saut en Longueur &amp; Triple Saut en EPS au Maroc : Calculateur d'Élan &amp; Ratio 35-30-35%, 24 Cycles &amp; 240 Fiches (Word/PDF)</h3>
                            <p>Accédez au studio complet des sauts horizontaux (Longueur &amp; Triple Saut) avec étalonnage de la course d'élan et barèmes officiels.</p>
                        </div>
                        <a href="aps-saut-longueur-triple-saut-eps-maroc.html" class="rel-card-link">Ouvrir le Silo Longueur &amp; Triple Saut →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Barèmes Officiels · OP 2007 &amp; Bac Libre</div>
                            <h3>📊 Barèmes du Bac Sport au Maroc (Officiels &amp; Candidats Libres) : Athlétisme (Courses, Sauts, Lancers), Gymnastique &amp; Sports Collectifs</h3>
                            <p>Toutes les tables de notation sur 20 et sur 14 points (7 Produit + 7 Processus) pour les épreuves athlétiques au Maroc.</p>
                        </div>
                        <a href="article-baremes-bac-sport-maroc-officiels-libres.html" class="rel-card-link">Consulter les barèmes officiels →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Fiches Pédagogiques · Athlétisme</div>
                            <h3>📘 Comment Construire une Fiche de Séance d'Athlétisme en EPS : Critères de Réalisation, Critères de Réussite &amp; Variables Didactiques</h3>
                            <p>Méthodologie pas à pas pour concevoir vos fiches de préparation de séance en sauts, courses et lancers.</p>
                        </div>
                        <a href="article-fiche-seance-athletisme-eps.html" class="rel-card-link">Voir les fiches séances Athlétisme →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Fiches ATD · Concours CRMEF</div>
                            <h3>📐 Ressources ATD Toutes APS (Athlétisme, Gymnastique &amp; Sports Collectifs) — Spécial Écrit &amp; Oral CRMEF</h3>
                            <p>Synthèses didactiques complètes conformes aux Orientations Pédagogiques 2007 (Lycée) et 2009 (Collège).</p>
                        </div>
                        <a href="ressources-atd.html" class="rel-card-link">Accéder aux ressources ATD →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Évaluation EPS · OP 2007 &amp; 2009</div>
                            <h3>📋 Guide de l'Évaluation en EPS au Maroc : Pondération 12/3/5 (Collège) et 14/3/3 (Lycée), Produit vs Processus</h3>
                            <p>Comprendre la notation combinant la hauteur franchie (Produit) et l'efficacité technique de la course en « J » et du franchissement (Processus).</p>
                        </div>
                        <a href="evaluation-eps.html" class="rel-card-link">Ouvrir le dossier Évaluation EPS →</a>
                    </article>
                </div>
            </div>
        </section>
    </main>

    <!-- ====================================================================== -->
    <!-- JAVASCRIPT ENGINE : STUDIO 24 CYCLES / 240 FICHES + CALCULATEUR RT26.8 -->
    <!-- ====================================================================== -->
    <script>
    (function() {{
        // 1. SCHOOL LEVELS METADATA (OP 2009 Collège & OP 2007 Lycée)
        var SCHOOL_LEVELS = {{
            "1AC": {{
                label: "1ère Année Collège (1AC)",
                op: "Orientations Pédagogiques 2009 (Collège)",
                ponderation: "Motricité : 12 pts (6 Produit + 6 Processus) · Connaissances : 3 pts · Attitudes & Sécurité : 5 pts (/20)",
                epreuve: "Saut en Hauteur (Technique Ciseaux Sécurisée & Découverte de l'Élan Courbe)",
                oti: "L'élève de 1ère AC doit pouvoir acquérir une motricité correcte lui permettant de s'adapter aux exigences des milieux stables (sautoir en hauteur).",
                otc: "Enchaîner une course d'élan oblique/courbe de 6 à 8 foulées avec une impulsion franche sur un seul pied (pied éloigné de l'élastique) pour franchir en ciseaux (ou sur gros tapis) une hauteur adaptée et réceptionner en équilibre."
            }},
            "2AC": {{
                label: "2ème Année Collège (2AC)",
                op: "Orientations Pédagogiques 2009 (Collège)",
                ponderation: "Motricité : 12 pts (6 Produit + 6 Processus) · Connaissances : 3 pts · Attitudes & Sécurité : 5 pts (/20)",
                epreuve: "Saut en Hauteur (Course en Courbe & Rotation Dorsale / Ciseaux Haut)",
                oti: "L'élève de 2ème AC doit pouvoir ajuster son énergie physique et la maîtriser pour fournir l'effort adapté et produire la meilleure performance possible.",
                otc: "Franchir une barre/élastique après une course d'élan en « J » de 6 à 8 foulées sans ralentir dans le virage, en montant haut le genou libre à l'impulsion pour orienter son corps au-dessus de l'obstacle."
            }},
            "3AC": {{
                label: "3ème Année Collège (3AC)",
                op: "Orientations Pédagogiques 2009 (Collège)",
                ponderation: "Motricité : 12 pts (6 Produit + 6 Processus) · Connaissances : 3 pts · Attitudes & Sécurité : 5 pts (/20)",
                epreuve: "Saut en Hauteur (Fosbury-Flop sur Gros Matelas ou Ciseaux Étalonné)",
                oti: "L'élève de 3ème AC doit pouvoir mobiliser ses ressources bioénergétiques et biomécaniques pour réaliser une performance optimale mesurable dans le cadre d'un concours codifié.",
                otc: "Enchaîner une course d'élan étalonnée en « J » (4 foulées droites + 4 foulées en courbe) avec une impulsion verticale sur le pied éloigné et un franchissement dorsal (Fosbury-Flop) en élevant le bassin au-dessus de la barre."
            }},
            "TC": {{
                label: "Tronc Commun (TC)",
                op: "Orientations Pédagogiques 2007 (Lycée Qualifiant)",
                ponderation: "Habiletés Motrices : 14 pts (7 Produit + 7 Processus) · Connaissances : 3 pts · Comportement : 3 pts (/20)",
                epreuve: "Saut en Hauteur (Fosbury-Flop : Course en J & Impulsion Verticale)",
                oti: "L'élève du Tronc Commun doit pouvoir maîtriser les composantes biomécaniques de la course en courbe et de la liaison course-impulsion pour transformer sa vitesse horizontale en hauteur.",
                otc: "Réaliser un saut en hauteur en Fosbury-Flop après 8 foulées d'élan en « J » (4+4), en conservant l'inclinaison centripète dans le virage et en montant verticalement dos à la barre avant de s'allonger sur le tapis."
            }},
            "1BAC": {{
                label: "1ère Année Baccalauréat (1Bac)",
                op: "Orientations Pédagogiques 2007 (Lycée Qualifiant)",
                ponderation: "Habiletés Motrices : 14 pts (7 Produit + 7 Processus) · Connaissances : 3 pts · Comportement : 3 pts (/20)",
                epreuve: "Saut en Hauteur (Fosbury-Flop : Esquive Cambrée & Rappel des Jambes)",
                oti: "L'élève de 1ère Bac doit pouvoir optimiser son rendement moteur en coordonnant vitesse angulaire en courbe, montée croisée du genou libre et enroulement dorsal autour de la barre.",
                otc: "Exécuter un saut en Fosbury-Flop avec une course en « J » accélérée, un griffé actif à 70–90 cm de la barre, une esquive cambrée (pont dorsal) au sommet de la trajectoire et un rappel vif des jambes."
            }},
            "2BAC": {{
                label: "2ème Année Baccalauréat (2Bac & Bac Sport)",
                op: "Orientations Pédagogiques 2007 (Examen National Bac Sport)",
                ponderation: "Habiletés Motrices : 14 pts (7 Produit + 7 Processus) · Connaissances : 3 pts · Comportement : 3 pts (/20)",
                epreuve: "Concours Officiel Saut en Hauteur (Fosbury-Flop · Règlement RT 26-27)",
                oti: "L'élève de 2ème Bac doit pouvoir concevoir et réaliser un projet individuel de performance dans un concours officiel à barres montantes en gérant ses essais et ses impasses.",
                otc: "Réaliser sa performance maximale en Fosbury-Flop (barème 20/20 = 1,65m G / 1,35m F) dans un concours réglementaire (3 échecs consécutifs max) en optimisant sa course en « J », son impulsion verticale et son enroulement dorsal."
            }}
        }};

        // 2. PRACTICE LEVELS METADATA (4 Levels)
        var PRACTICE_LEVELS = {{
            "N1": {{
                title: "Niveau 1 — Débutant (Course de face / Mauvais pied d'appel / Peur du dos)",
                diag: "Les élèves courent face au milieu de la barre, piétinent, sautent parfois à 2 pieds (Essai Nul RT 27.1) ou attaquent avec le pied proche de la barre (se retrouvant le ventre face à la barre) et appréhendent la chute sur le dos.",
                obj: "Identifier son pied d'appel fort et son côté de départ obligatoire (Pied Gauche = Départ à Droite ; Pied Droit = Départ à Gauche), courir sur un arc de cercle tracé au sol et apprivoiser la réception dorsale sur le gros tapis.",
                org: "Élastique souple bicolore (zéro risque de douleur) · Arc de cercle tracé à la craie · Éducatifs de chute dorsale depuis un plinth bas."
            }},
            "N2": {{
                title: "Niveau 2 — Débrouillé (Coupe le virage / Plonge dans la barre / Assis)",
                diag: "Les élèves partent du bon côté et prennent appel sur 1 pied, mais coupent le virage en ligne droite, jettent les épaules vers le tapis dès l'impulsion (faisant tomber la barre en montant) et restent « assis » au-dessus de la barre.",
                obj: "Maintenir la course sur la courbe du « J » (inclinaison vers l'intérieur), sauter verticalement VERS LE HAUT avant de tourner le dos, et monter le bassin en pont dorsal au-dessus de l'élastique.",
                org: "Couloir courbe matérialisé par des coupelles · Repère haut suspendu (ballon à 2,30 m) à toucher de la tête/main avant de franchir."
            }},
            "N3": {{
                title: "Niveau 3 — Confirmé (Course en J 4+4 étalonnée, Pont dorsal & Rappel)",
                diag: "Les élèves réalisent une course en « J » fluide (4 foulées droites + 4 courbes) et cambrent le dos, mais laissent parfois traîner les mollets sur la barre en fin de saut faute de décambrage rapide.",
                obj: "Optimiser l'impulsion à 70–90 cm devant la barre avec montée croisée du genou libre, et synchroniser le « menton-poitrine + fouetté des jambes vers le ciel » dès que le bassin a franchi la barre.",
                org: "Barre officielle de 4,00 m + élastique de doublage · Marques individuelles en « J » étalonnées au décamètre."
            }},
            "N4": {{
                title: "Niveau 4 — Élite / ASS (Vitesse angulaire maximale, Enroulement & Stratégie O/X/-)",
                diag: "Élèves performants franchissant une hauteur proche ou supérieure à leur propre taille (ou visant le 18–20/20), cherchant à optimiser la vitesse dans les 3 derniers appuis et la stratégie de concours.",
                obj: "Accélérer la fréquence des 3 derniers appuis en courbe sans perdre l'inclinaison centripète, réussir un enroulement dorsal complet et gérer tactiquement sa hauteur d'entrée et ses impasses (RT 26.2 & 26.8).",
                org: "Conditions officielles World Athletics (RT 26 & 27) · Feuille de concours officielle (O / X / -) · Jury complet d'élèves."
            }}
        }};

        // 3. 10 SESSIONS STRUCTURE GENERATOR
        var SESSION_TEMPLATES = [
            {{
                num: 1,
                title: "Séance 1 — Évaluation Diagnostique, Détermination du Pied d'Appel & Sécurité du Tapis",
                theme: "Identifier le pied d'appel fort → fixer le côté de départ obligatoire + Règles de sécurité et d'appel à 1 pied (RT 27.1)",
                echauffement: "Footing en slalom et en « 8 » autour de plots + mobilisation chevilles, genoux, hanches et rachis + sauts verticaux sur 1 pied.",
                fondamentale: "Atelier 1 (Test du Pied d'Appel & Côté) : chaque élève franchit un élastique bas (90 cm) en ciseaux des deux côtés pour identifier son pied d'appel naturel. Règle d'or gravée : Appel Pied GAUCHE = Départ à DROITE ; Appel Pied DROIT = Départ à GAUCHE. Atelier 2 : Petit concours diagnostique à barres montantes (de 5 cm en 5 cm) pour constituer les groupes de niveau.",
                critRealisation: "Prendre obligatoirement appel sur UN SEUL PIED (le pied éloigné de l'élastique) et réceptionner au centre du matelas de réception sanglé.",
                critReussite: "100% des élèves connaissent leur côté de départ officiel, respectent l'impulsion sur 1 pied et valident une première hauteur de référence.",
                bilan: "Retour au calme, étirements et explication de la sécurité du matelas et du code de notation « O » (Réussi), « X » (Échec), « - » (Impasse)."
            }},
            {{
                num: 2,
                title: "Séance 2 — Construire la Course en Courbe & l'Inclinaison Centripète (Ne plus couper le virage)",
                theme: "Utiliser la force centrifuge du virage pour s'incliner à l'opposé de la barre avant l'impulsion",
                echauffement: "Activation cardio + courses sur cercles de 6 m et 8 m de rayon en penchant le corps vers le centre du cercle.",
                fondamentale: "Situation du « Couloir Courbe Balisé » : tracer à la craie devant chaque côté du tapis un arc de cercle de 5 foulées encadré par des coupelles plates. L'élève court dans ce couloir courbe et prend son impulsion sur le pied extérieur pour monter s'asseoir ou se coucher sur le gros tapis (élastique tendu avec 2 cônes délimitant la zone centrale).",
                critRealisation: "Courir vite dans le couloir courbe sans marcher sur les coupelles, pencher les épaules vers l'intérieur du virage et poser le pied d'appel dans l'axe de la course (et non parallèle à la barre).",
                critReussite: "Réaliser 4 passages sur 5 en respectant intégralement le couloir courbe et en atterrissant au centre du tapis.",
                bilan: "Feedback sur la sensation d'être « redressé automatiquement » vers la barre grâce au virage."
            }},
            {{
                num: 3,
                title: "Séance 3 — Étalonnage de la Course d'Élan en « J » (4 Foulées Droites + 4 Foulées Courbes)",
                theme: "Fixer les 2 marques repères du « J » (départ et entrée de virage) pour un point d'appel constant",
                echauffement: "Échauffement complet + gammes de foulées bondissantes en ligne droite puis en courbe.",
                fondamentale: "À l'aide du Calculateur de Course en « J » ProfEPS, chaque élève étalonne ses 2 marques : 1) Le point d'appel idéal est marqué à la craie (à 80 cm devant la barre et 80 cm à l'intérieur du poteau proche) ; 2) L'élève compte 4 foulées en courbe jusqu'à la « marque de virage » (à ~3,50 m latéralement du poteau), puis 4 foulées rectilignes perpendiculaires jusqu'à sa « marque de départ ». Test sur 6 passages.",
                critRealisation: "Accélérer franchement sur les 4 foulées droites, entrer dans le virage à la marque intermédiaire sans ralentir et attaquer le point d'appel à la 8e foulée.",
                critReussite: "Poser le pied d'appel dans un cercle de 30 cm autour du point d'appel idéal sur au moins 4 essais sur 5.",
                bilan: "Inscription par chaque élève des coordonnées exactes de sa marque en « J » sur sa fiche individuelle."
            }},
            {{
                num: 4,
                title: "Séance 4 — L'Impulsion Verticale & la Rotation Longitudinale (Action du Genou Libre Croisé)",
                theme: "Monter verticalement VERS LE HAUT avant de franchir et tourner le dos à la barre",
                echauffement: "Mise en train + exercices de « 1-2-3-Genou Croisé ! » sur arc de cercle avec demi-tour en l'air.",
                fondamentale: "Situation du « Ballon Suspendu au Zénith » : suspendre un ballon léger (ou foulard au bout d'une perche) à 2,20 m–2,50 m de haut juste au-dessus du point d'appel. Sur 6 à 8 foulées en « J », l'élève doit frapper le sol avec son pied éloigné, projeter son genou libre HAUT ET CROISÉ vers l'épaule opposée pour toucher le ballon avec la tête avant de retomber sur le dos sur le tapis.",
                critRealisation: "Ne jamais plonger les épaules vers le tapis au moment de l'appel ; grandir verticalement (Pied d'appel – Bassin – Épaules alignés) et monter le genou libre au-dessus de l'horizontale.",
                critReussite: "Toucher ou frôler le repère haut avant de franchir l'élastique (sans jamais toucher l'élastique en montant) sur 4 essais sur 5.",
                bilan: "Analyse comparée entre l'élève qui « plonge dans la barre » et l'élève qui « monte puis tourne »."
            }},
            {{
                num: 5,
                title: "Séance 5 — Le Franchissement Dorsal : Construire l'Esquive Cambrée (Le Pont au-dessus de la Barre)",
                theme: "Élever le bassin au sommet de la parabole pour enrouler la barre avec le dos",
                echauffement: "Échauffement spécifique + mobilité rachidienne (ponts fessiers au sol, extensions dorsales).",
                fondamentale: "Atelier 1 (Éducatif sur Plinth / Tremplin) : départ debout dos au gros tapis sur un plinth bas (30 cm) devant un élastique haut → sauter verticalement à 2 pieds, renverser légèrement la tête vers le tapis et pousser le nombril vers le ciel (pont dorsal) pour franchir l'élastique. Atelier 2 : Transfert immédiat sur course d'élan en « J » complète (1 pied d'appel).",
                critRealisation: "Éloigner le menton de la poitrine pendant le passage des épaules au-dessus de la barre et contracter les fessiers pour faire monter le bassin plus haut que la barre.",
                critReussite: "Franchir un élastique placé à (Taille − 25 cm) avec une arche dorsale nette (zéro position assise) sur 3 essais sur 4.",
                bilan: "Explication biomécanique de l'abaissement relatif du centre de gravité grâce au pont dorsal du Fosbury."
            }},
            {{
                num: 6,
                title: "Séance 6 — Le Décambrage (Rappel des Jambes) & la Réception Sécurisée sur les Épaules",
                theme: "Éviter de faire tomber la barre avec les mollets en fin d'enroulement",
                echauffement: "Activation cardio + roulades arrière sur tapis et éducatifs de chandelle / fermeture jambes-tronc.",
                fondamentale: "Situation du « Coup de Pied au Ciel » : dès que les épaules et le bassin ont franchi le plan de l'élastique, l'observateur crie « TOP ! ». À ce signal précis, le sauteur doit ramener le menton sur la poitrine et fouetter simultanément les deux jambes tendues vers le ciel (position en « L ») avant d'atterrir à plat sur le haut du dos.",
                critRealisation: "Attendre que le bassin soit passé AU-DESSUS de la barre avant de décambrer (si on rentre le menton trop tôt, les fesses tombent sur la barre !).",
                critReussite: "0 chute d'élastique causée par les mollets ou les talons sur 5 sauts consécutifs à hauteur de travail.",
                bilan: "Régulation sur le timing exact de l'action-réaction « Cambrer (bassin) → Décambrer (jambes) »."
            }},
            {{
                num: 7,
                title: "Séance 7 — Rythme Accéléré des 3 Derniers Appuis en Courbe (« 1… 2-3 ! ») & Griffé Actif",
                theme: "Augmenter la vitesse d'approche sans s'écraser sur le dernier appui",
                echauffement: "Échauffement complet + gammes de griffés actifs en courbe et rebonds pliométriques.",
                fondamentale: "Travail sur la liaison course-impulsion à haute vitesse : l'élève parcourt ses 4 foulées droites en amplitude, puis accélère la fréquence de ses 4 foulées en courbe (« lent-lent… vite-vite-HAUT ! ») en attaquant le dernier appui par le talon-plante (griffé rapide) avec les deux bras préparés vers l'arrière qui jaillissent vers le haut.",
                critRealisation: "Abaisser légèrement le centre de gravité sur l'avant-dernière foulée sans ralentir, et synchroniser le double blocage (bras + genou libre) vers le haut.",
                critReussite: "Franchir une barre rigide (doublée d'un élastique) à +5 cm au-dessus de son record de la séance 1.",
                bilan: "Vérification de la distance du point d'appel : plus l'élève court vite, plus son point d'appel recule légèrement (de 70 cm à 95 cm de la barre)."
            }},
            {{
                num: 8,
                title: "Séance 8 — Stratégie de Concours : Hauteur d'Entrée, Règle des 3 Échecs Consécutifs & Impasse (« - »)",
                theme: "Gérer son énergie et ses essais dans un concours officiel à barres montantes (RT 26.2)",
                echauffement: "Échauffement spécifique autonome (12 min) + 2 courses d'étalonnage en « J ».",
                fondamentale: "Mini-concours tactique par groupes de 8 élèves avec montée de la barre de 3 cm en 3 cm : chaque élève doit planifier sa « hauteur d'entrée en concours » (environ 12 à 15 cm sous son record personnel) et utiliser intelligemment l'impasse (« - ») pour économiser ses forces sans jamais cumuler 3 échecs consécutifs (« XXX »).",
                critRealisation: "Assurer un « O » dès le 1er essai aux deux premières hauteurs pour prendre l'avantage au départage des ex aequo (RT 26.8).",
                critReussite: "Franchir au moins 3 barres successives au 1er essai (« O ») et maîtriser le règlement de l'impasse (ex. après « X - », il ne reste que 2 essais à la barre suivante).",
                bilan: "Exercice pratique de classement d'une feuille de concours avec égalités sur le terrain."
            }},
            {{
                num: 9,
                title: "Séance 9 — Concours Blanc Officiel (RT 26-27) & Formation du Jury (Juge Barre, Temps & Secrétaire)",
                theme: "Simulation complète de l'épreuve sommative avec feuille de concours officielle et départage RT 26.8",
                echauffement: "Échauffement autonome dirigé par les chefs de groupe (12 min) + 2 essais de réglage.",
                fondamentale: "Concours officiel complet : rotation sur les 4 rôles d'officiels : 1) Chef Juge à la Barre (vérifie l'appel sur 1 pied, le plan vertical sous la barre et lève le Drapeau Blanc « O » ou Rouge « X ») ; 2) Juge aux Montants (replace la barre avec 1 cm d'espace aux montants et monte de +3 cm) ; 3) Juge Chronométreur (60 s par essai, Drapeau Jaune à 15 s) ; 4) Secrétaire Officiel (tient la grille O / X / - et applique les 3 critères RT 26.8).",
                critRealisation: "Gérer le temps d'attente entre deux barres en restant chaud (survêtement, mobilisations actives) et réussir sa hauteur cible.",
                critReussite: "Feuille de concours tenue avec 0 erreur d'arbitrage et validation d'une hauteur proche du barème cible.",
                bilan: "Correction collective du classement final et conseils individualisés avant la séance sommative."
            }},
            {{
                num: 10,
                title: "Séance 10 — Évaluation Sommative Officielle (/20 — OP 2009 Collège & OP 2007 Lycée/Bac)",
                theme: "Concours officiel à barres montantes + Évaluation du processus Fosbury-Flop, des connaissances et du jugement",
                echauffement: "Échauffement standardisé autonome (12 min) + vérification de la marque en « J » et 2 sauts d'échauffement.",
                fondamentale: "Concours sommatif officiel par poules de niveau : la dernière hauteur franchie donne la note Produit (/6 au Collège, /7 au Lycée/Bac), complétée par la grille d'observation du Processus moteur (/6 ou /7 : course en « J », impulsion verticale pied éloigné, esquive cambrée + rappel des jambes), le contrôle des connaissances RT 26-27 (/3) et l'arbitrage/sécurité (/5 ou /3).",
                critRealisation: "Enchaîner une course en « J » accélérée, une impulsion verticale explosive et un franchissement dorsal complet.",
                critReussite: "Validation de la compétence attendue du niveau scolaire et attribution de la note finale sur 20.",
                bilan: "Proclamation du classement officiel (avec départage RT 26.8), bilan du cycle et rangement des tapis."
            }}
        ];

        // Current Studio State
        var currentState = {{
            level: "1AC",
            practice: "N1",
            mode: "cycle",
            sessionNum: 1,
            gridType: "recueil"
        }};

        // Read URL parameter ?level= if provided
        try {{
            var params = new URLSearchParams(window.location.search);
            var lvlParam = (params.get("level") || "").toUpperCase();
            if (SCHOOL_LEVELS[lvlParam]) {{
                currentState.level = lvlParam;
            }}
        }} catch (e) {{}}

        // Expose Global Navigation Functions
        window.switchVolet = function(voletId) {{
            document.querySelectorAll(".volet-tab-btn").forEach(function(btn) {{
                btn.classList.toggle("active", btn.getAttribute("data-volet") === voletId);
            }});
            document.querySelectorAll(".volet-panel").forEach(function(panel) {{
                panel.classList.toggle("active", panel.id === voletId);
            }});
            if (window.location.hash !== "#" + voletId) {{
                history.replaceState(null, null, "#" + voletId);
            }}
        }};

        window.selectSchoolLevel = function(lvl) {{
            if (!SCHOOL_LEVELS[lvl]) return;
            currentState.level = lvl;
            document.querySelectorAll(".school-level-tab").forEach(function(b) {{
                b.classList.toggle("active", b.getAttribute("data-level") === lvl);
            }});
            renderStudioA4();
        }};

        window.selectPracticeLevel = function(prac) {{
            if (!PRACTICE_LEVELS[prac]) return;
            currentState.practice = prac;
            document.querySelectorAll(".practice-pill").forEach(function(b) {{
                b.classList.toggle("active", b.getAttribute("data-practice") === prac);
            }});
            renderStudioA4();
        }};

        window.selectDocMode = function(mode) {{
            currentState.mode = mode;
            document.getElementById("btnModeCycle").classList.toggle("active", mode === "cycle");
            document.getElementById("btnModeFiche").classList.toggle("active", mode === "fiche");
            renderStudioA4();
        }};

        window.selectSessionNumber = function(num) {{
            currentState.sessionNum = num;
            currentState.mode = "fiche";
            document.getElementById("btnModeCycle").classList.remove("active");
            document.getElementById("btnModeFiche").classList.add("active");
            document.querySelectorAll(".session-num-btn").forEach(function(b) {{
                b.classList.toggle("active", parseInt(b.getAttribute("data-s"), 10) === num);
            }});
            renderStudioA4();
        }};

        function renderStudioA4() {{
            var container = document.getElementById("studioA4Sheet");
            if (!container) return;
            var s = SCHOOL_LEVELS[currentState.level];
            var p = PRACTICE_LEVELS[currentState.practice];

            if (currentState.mode === "cycle") {{
                var rowsHtml = "";
                for (var i = 0; i < SESSION_TEMPLATES.length; i++) {{
                    var st = SESSION_TEMPLATES[i];
                    rowsHtml += '<tr>' +
                        '<td style="font-weight:800;text-align:center;width:7%;">S' + st.num + '</td>' +
                        '<td style="width:24%;"><strong>' + st.title.replace(/^Séance \\d+ — /, '') + '</strong><br><span style="font-size:0.75rem;color:#475569;">' + st.theme + '</span></td>' +
                        '<td style="width:33%;">' + st.fondamentale + '</td>' +
                        '<td style="width:20%;">' + st.critRealisation + '</td>' +
                        '<td style="width:16%;font-weight:700;color:#006233;">' + st.critReussite + '<br><button type="button" onclick="selectSessionNumber(' + st.num + ')" style="margin-top:0.35rem;padding:0.2rem 0.5rem;background:#1d4ed8;color:#fff;border:none;border-radius:5px;font-size:0.7rem;font-weight:800;cursor:pointer;">Voir Fiche S' + st.num + ' →</button></td>' +
                        '</tr>';
                }}

                container.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top">' +
                            '<span>Royaume du Maroc · Ministère de l\\'Éducation Nationale, du Préscolaire et des Sports</span>' +
                            '<span>' + s.op + '</span>' +
                        '</div>' +
                        '<div class="a4-doc-title">PROJET PRÉVISIONNEL DE CYCLE — SAUT EN HAUTEUR FOSBURY-FLOP (' + s.label.toUpperCase() + ')</div>' +
                        '<div style="text-align:center;font-size:0.8rem;font-weight:800;color:#006233;">' + p.title + ' · Support : ' + s.epreuve + '</div>' +
                    '</div>' +
                    '<table class="a4-meta-table">' +
                        '<tr>' +
                            '<th>APS Support</th><td><strong>Saut en Hauteur (Fosbury-Flop &amp; Ciseaux)</strong> — Barre 4,00m · Tapis ≥ 5×3×0,70m · Appel 1 pied (RT 27.1)</td>' +
                            '<th>Niveau Scolaire</th><td><strong>' + s.label + '</strong> (' + s.epreuve + ')</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<th>Profil Initial (Diagnostic)</th><td>' + p.diag + '</td>' +
                            '<th>Objectif de Transformation</th><td>' + p.obj + '</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<th>Pondération Évaluation</th><td colspan="3"><strong>' + s.ponderation + '</strong></td>' +
                        '</tr>' +
                    '</table>' +
                    '<div class="a4-oti-box">' +
                        '<p style="margin-bottom:0.35rem;"><strong>Objectif Terminal d\\'Intégration (OTI) :</strong> ' + s.oti + '</p>' +
                        '<p style="margin:0;"><strong>Compétence Attendue en Saut en Hauteur (OTC) :</strong> ' + s.otc + '</p>' +
                    '</div>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th>N°</th>' +
                                '<th>Objectif &amp; Thème de Séance</th>' +
                                '<th>Situation Fondamentale &amp; Dispositif Sécurisé</th>' +
                                '<th>Critères de Réalisation (Savoir-Faire)</th>' +
                                '<th>Critères de Réussite</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' + rowsHtml + '</tbody>' +
                    '</table>';
            }} else {{
                var sess = SESSION_TEMPLATES[currentState.sessionNum - 1] || SESSION_TEMPLATES[0];
                container.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top">' +
                            '<span>Royaume du Maroc · MENPS · Éducation Physique et Sportive</span>' +
                            '<span>Fiche Pédagogique Officielle · ' + s.op + '</span>' +
                        '</div>' +
                        '<div class="a4-doc-title">FICHE DE PRÉPARATION DE SÉANCE N°' + sess.num + ' / 10 — SAUT EN HAUTEUR (FOSBURY-FLOP)</div>' +
                        '<div style="text-align:center;font-size:0.82rem;font-weight:800;color:#006233;">' + s.label + ' · ' + p.title + '</div>' +
                    '</div>' +
                    '<table class="a4-meta-table">' +
                        '<tr>' +
                            '<th>Titre de la Séance</th><td><strong>' + sess.title + '</strong></td>' +
                            '<th>Durée &amp; Effectif</th><td>55 à 60 min · 36 à 42 élèves (Double atelier G/D)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<th>Thème Principal</th><td>' + sess.theme + '</td>' +
                            '<th>Matériel &amp; Sécurité</th><td>' + p.org + ' · Tapis sanglés sans interstice</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<th>Compétence du Cycle (OTC)</th><td colspan="3">' + s.otc + '</td>' +
                        '</tr>' +
                    '</table>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th style="width:15%;">Partie &amp; Durée</th>' +
                                '<th style="width:37%;">Contenu Pédagogique &amp; Dispositif Spatial</th>' +
                                '<th style="width:26%;">Critères de Réalisation &amp; Consignes</th>' +
                                '<th style="width:22%;">Critères de Réussite &amp; Régulation</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr>' +
                                '<td><strong>1. Partie Introductive<br>(12 min)</strong></td>' +
                                '<td><strong>Prise en main &amp; Échauffement Spécifique Hauteur :</strong><br>' + sess.echauffement + '<br><em>Vérification de la jonction des blocs du gros tapis de réception et de la protection des poteaux.</em></td>' +
                                '<td>• S\\'incliner vers l\\'intérieur dans les courses en courbe.<br>• Échauffer chevilles, genoux et rachis lombaire/cervical.</td>' +
                                '<td>• Élèves prêts sur le plan articulaire.<br>• Dispositif de réception 100% sécurisé.</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>2. Partie Fondamentale<br>(35 min)</strong></td>' +
                                '<td><strong>Situation d\\'Apprentissage de Référence :</strong><br>' + sess.fondamentale + '<br><br><strong>Aménagement matériel :</strong> ' + p.org + '</td>' +
                                '<td><strong>Critères de réalisation :</strong><br>' + sess.critRealisation + '<br><br><strong>Variables didactiques :</strong><br>• Simplifier : élastique souple, élan réduit à 4 foulées en courbe, repère haut.<br>• Complexifier : élan complet 8 foulées (4+4), barre rigide, montée de +3 cm.</td>' +
                                '<td><strong>Critères de réussite :</strong><br>' + sess.critReussite + '</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>3. Partie Finale<br>(8 min)</strong></td>' +
                                '<td><strong>Retour au calme, Bilan &amp; Rangement :</strong><br>' + sess.bilan + '</td>' +
                                '<td>• Étirements doux du dos (posture de l\\'enfant), des psoas et des mollets.<br>• Rangement sécurisé des tapis.</td>' +
                                '<td>• Maîtrise des règles d\\'action du Fosbury et du règlement RT 26-27.<br>• Annonce du thème suivant.</td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }}
        }}

        // Export Helper (Word .doc & PDF Print)
        function exportHtmlBlock(htmlInner, filenameBase, mode, titleDoc) {{
            var fullHtml = '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>' + titleDoc + '</title>' +
                '<style>' +
                'body {{ font-family: Arial, sans-serif; color: #0f172a; margin: 18px; font-size: 11pt; line-height: 1.45; }}' +
                'table {{ width: 100%; border-collapse: collapse; margin-bottom: 12px; font-size: 9.5pt; }}' +
                'th, td {{ border: 1px solid #1e293b; padding: 6px 8px; text-align: left; vertical-align: top; }}' +
                'thead th {{ background: #0f172a; color: #ffffff; font-weight: bold; }}' +
                '.a4-header-banner {{ border: 2px solid #0f172a; padding: 10px; margin-bottom: 12px; background: #f8fafc; text-align: center; }}' +
                '.a4-doc-title {{ font-size: 14pt; font-weight: bold; color: #1d4ed8; margin: 4px 0; }}' +
                '.a4-oti-box {{ border: 1.5px solid #006233; background: #f0fdf4; padding: 8px 10px; margin-bottom: 12px; }}' +
                'button {{ display: none !important; }}' +
                '@page {{ size: A4 landscape; margin: 12mm; }}' +
                '</style></head><body>' + htmlInner +
                '<p style="text-align:right;font-size:8.5pt;color:#64748b;margin-top:10px;">Document généré gratuitement sur ProfEPS Maroc (https://profeps.ma)</p>' +
                '</body></html>';

            if (mode === "word") {{
                var blob = new Blob(['\\ufeff', fullHtml], {{ type: 'application/msword;charset=utf-8' }});
                var url = URL.createObjectURL(blob);
                var a = document.createElement("a");
                a.href = url;
                a.download = filenameBase + ".doc";
                document.body.appendChild(a);
                a.click();
                setTimeout(function() {{
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }}, 250);
            }} else {{
                var w = window.open("", "_blank");
                if (w) {{
                    w.document.open();
                    w.document.write(fullHtml);
                    w.document.close();
                    setTimeout(function() {{ w.focus(); w.print(); }}, 350);
                }} else {{
                    window.print();
                }}
            }}
        }}

        window.exportStudioDocument = function(targetMode, format) {{
            var prevMode = currentState.mode;
            if (targetMode !== prevMode) {{
                currentState.mode = targetMode;
                renderStudioA4();
            }}
            var sheet = document.getElementById("studioA4Sheet");
            var htmlInner = sheet ? sheet.innerHTML : "";
            var fname = "ProfEPS-Saut-Hauteur-Fosbury-" + currentState.level + "-" + currentState.practice + "-" +
                        (targetMode === "cycle" ? "Projet-Cycle-10-Seances" : "Fiche-Seance-S" + currentState.sessionNum);
            exportHtmlBlock(htmlInner, fname, format, fname);
            if (targetMode !== prevMode) {{
                currentState.mode = prevMode;
                renderStudioA4();
            }}
        }};

        window.exportHauteurATD = function(format) {{
            var el = document.getElementById("hauteurATDExportableContent");
            if (!el) return;
            var header = '<div class="a4-header-banner"><div class="a4-doc-title">ANALYSE ET TRAITEMENT DIDACTIQUE (ATD) — SAUT EN HAUTEUR (FOSBURY-FLOP &amp; CISEAUX) EN EPS AU MAROC</div><div>Référentiel OP 2009 (Collège), OP 2007 (Lycée) &amp; Règles Techniques 26-27 World Athletics · ProfEPS.ma</div></div>';
            exportHtmlBlock(header + el.innerHTML, "ProfEPS-ATD-Saut-Hauteur-Fosbury-EPS-Maroc", format, "ATD Saut en Hauteur Fosbury EPS Maroc");
        }};

        // ==================================================================
        // 4. J-CURVE CALIBRATION & RT 26.8 TIE-BREAK CALCULATOR (VOLET 2)
        // ==================================================================
        function getHauteurBaremeNote(h, cat) {{
            var thresholds = {{
                "BAC_G": [1.65, 1.58, 1.50, 1.42, 1.35, 1.28, 1.20],
                "BAC_F": [1.35, 1.30, 1.24, 1.18, 1.12, 1.06, 1.00],
                "COL_G": [1.45, 1.38, 1.32, 1.25, 1.18, 1.12, 1.05],
                "COL_F": [1.22, 1.17, 1.12, 1.06, 1.00, 0.95, 0.90]
            }};
            var t = thresholds[cat] || thresholds["BAC_G"];
            if (h >= t[0]) return {{ note20: "20 / 20", noteProd: "7,0 / 7 (ou 6/6)" }};
            if (h >= t[1]) return {{ note20: "18 / 20", noteProd: "6,5 / 7 (ou 5,5/6)" }};
            if (h >= t[2]) return {{ note20: "16 / 20", noteProd: "6,0 / 7 (ou 5,0/6)" }};
            if (h >= t[3]) return {{ note20: "14 / 20", noteProd: "5,0 / 7 (ou 4,25/6)" }};
            if (h >= t[4]) return {{ note20: "12 / 20", noteProd: "4,25 / 7 (ou 3,5/6)" }};
            if (h >= t[5]) return {{ note20: "10 / 20", noteProd: "3,5 / 7 (ou 3,0/6)" }};
            if (h >= t[6]) return {{ note20: "08 / 20", noteProd: "2,75 / 7 (ou 2,5/6)" }};
            return {{ note20: "06 / 20", noteProd: "2,0 / 7 (ou 2,0/6)" }};
        }}

        window.setHjPreset = function(cat, perf) {{
            var sel = document.getElementById("hjCategory");
            var inp = document.getElementById("hjPerf");
            if (sel && inp) {{
                sel.value = cat;
                inp.value = perf;
                updateHauteurCalculator();
            }}
        }};

        window.updateHauteurCalculator = function() {{
            var pied = document.getElementById("hjPiedAppel").value || "GAUCHE";
            var cat = document.getElementById("hjCategory").value || "BAC_G";
            var tailleCm = parseFloat(document.getElementById("hjTaille").value) || 174;
            var perfM = parseFloat(document.getElementById("hjPerf").value) || 1.55;

            var coteDepart = (pied === "GAUCHE") ? "DÉPART À DROITE" : "DÉPART À GAUCHE";
            var genouLibre = (pied === "GAUCHE") ? "Genou Droit (croisé)" : "Genou Gauche (croisé)";

            // J-curve geometry scaled to athlete height (8 strides: 4 straight + 4 curve)
            var tailleM = tailleCm / 100.0;
            var ecartLateralM = +(tailleM * 2.15).toFixed(2); // ~ 3.60m to 3.90m outside the near standard
            var reculPerpM = +(tailleM * 6.40).toFixed(2);    // ~ 10.80m to 11.50m perpendicular from the bar plane
            var reculVirageM = +(tailleM * 2.95).toFixed(2);  // ~ 5.00m intermediate curve entry mark
            var ptAppelDevantCm = Math.round(tailleCm * 0.48); // ~ 80 to 85 cm in front of the bar plane

            var diffCm = Math.round(perfM * 100 - tailleCm);
            var diffSign = diffCm >= 0 ? "+" + diffCm + " cm" : diffCm + " cm";
            var ratioPct = ((perfM / tailleM) * 100).toFixed(1);
            var bareme = getHauteurBaremeNote(perfM, cat);

            var kpiStrip = document.getElementById("hjLiveKpis");
            if (kpiStrip) {{
                kpiStrip.innerHTML =
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#991b1b;">' + coteDepart + '</span>' +
                        '<span class="kpi-lbl">Appel Pied ' + pied + ' · Montée ' + genouLibre + '</span>' +
                    '</div>' +
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#1d4ed8;">' + ecartLateralM.toFixed(2).replace('.', ',') + ' m × ' + reculPerpM.toFixed(2).replace('.', ',') + ' m</span>' +
                        '<span class="kpi-lbl">Marque Départ « J » (Écart Poteau × Recul)</span>' +
                    '</div>' +
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#006233;">' + ptAppelDevantCm + ' cm</span>' +
                        '<span class="kpi-lbl">Point d\\'Appel devant la Barre (à 80cm du poteau)</span>' +
                    '</div>' +
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#b45309;">' + ratioPct.replace('.', ',') + ' % (' + diffSign + ')</span>' +
                        '<span class="kpi-lbl">Indice Hauteur / Taille (' + perfM.toFixed(2).replace('.', ',') + 'm / ' + tailleM.toFixed(2).replace('.', ',') + 'm)</span>' +
                    '</div>' +
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#0f766e;">' + bareme.note20 + '</span>' +
                        '<span class="kpi-lbl">Note Barème (' + bareme.noteProd + ')</span>' +
                    '</div>';
            }}

            // Evaluate RT 26.8 Tie-break
            var aLast = parseInt(document.getElementById("tieAthA_last").value, 10) || 2;
            var aPrevX = parseInt(document.getElementById("tieAthA_prevX").value, 10) || 0;
            var bLast = parseInt(document.getElementById("tieAthB_last").value, 10) || 1;
            var bPrevX = parseInt(document.getElementById("tieAthB_prevX").value, 10) || 1;

            var aCode = aLast === 1 ? "O (1er essai)" : (aLast === 2 ? "XO (2e essai)" : "XXO (3e essai)");
            var bCode = bLast === 1 ? "O (1er essai)" : (bLast === 2 ? "XO (2e essai)" : "XXO (3e essai)");
            var aTotalX = (aLast - 1) + aPrevX;
            var bTotalX = (bLast - 1) + bPrevX;

            var verdictHtml = "";
            if (aLast < bLast) {{
                verdictHtml = '<strong style="color:#006233;font-size:0.95rem;">🏆 VAINQUEUR : ATHLÈTE A (par le Critère N°1 de la Règle Technique 26.8) !</strong><br>' +
                    'Explication officielle : On regarde <strong>d\\'abord uniquement le nombre d\\'essais à la dernière hauteur franchie</strong> où l\\'égalité s\\'est produite. L\\'Athlète A a franchi cette dernière barre en <strong>' + aCode + '</strong> contre <strong>' + bCode + '</strong> pour l\\'Athlète B (même si A avait ' + aPrevX + ' échec(s) antérieur(s)).';
            }} else if (bLast < aLast) {{
                verdictHtml = '<strong style="color:#006233;font-size:0.95rem;">🏆 VAINQUEUR : ATHLÈTE B (par le Critère N°1 de la Règle Technique 26.8) !</strong><br>' +
                    'Explication officielle : Selon la RT 26.8, le <strong>1er critère</strong> compare le nombre d\\'essais à la <strong>dernière hauteur franchie</strong>. L\\'Athlète B l\\'a franchie en <strong>' + bCode + '</strong> alors que l\\'Athlète A l\\'a franchie en <strong>' + aCode + '</strong>. On ne passe au total des échecs que s\\'ils sont à égalité sur ce 1er critère !';
            }} else {{
                // Equal on Criterion 1 -> Check Criterion 2 (total X up to and including last cleared height)
                if (aTotalX < bTotalX) {{
                    verdictHtml = '<strong style="color:#1d4ed8;font-size:0.95rem;">🏆 VAINQUEUR : ATHLÈTE A (par le Critère N°2 de la Règle Technique 26.8) !</strong><br>' +
                        'Explication officielle : Les deux athlètes sont à égalité sur le Critère 1 (tous deux ont franchi la dernière barre en <strong>' + aCode + '</strong>). On applique donc le <strong>Critère 2 (total des échecs « X » sur tout le concours jusqu\\'à la dernière barre franchie incluse)</strong> : Athlète A = <strong>' + aTotalX + ' échec(s)</strong> contre Athlète B = <strong>' + bTotalX + ' échec(s)</strong>.';
                }} else if (bTotalX < aTotalX) {{
                    verdictHtml = '<strong style="color:#1d4ed8;font-size:0.95rem;">🏆 VAINQUEUR : ATHLÈTE B (par le Critère N°2 de la Règle Technique 26.8) !</strong><br>' +
                        'Explication officielle : Égalité sur le Critère 1 (tous deux en <strong>' + aCode + '</strong> à la dernière barre). Le <strong>Critère 2</strong> départage au moindre nombre total d\\'échecs « X » sur l\\'ensemble du concours : Athlète B = <strong>' + bTotalX + ' échec(s)</strong> contre Athlète A = <strong>' + aTotalX + ' échec(s)</strong>.';
                }} else {{
                    verdictHtml = '<strong style="color:#991b1b;font-size:0.95rem;">🤝 ÉGALITÉ PARFAITE (Critères 1 et 2 identiques : ' + aCode + ' et ' + aTotalX + ' échec(s) total) !</strong><br>' +
                        'Décision RT 26.8 / 26.9 : S\\'il s\\'agit d\\'une 2e, 3e ou autre place, A et B sont classés <strong>ex aequo</strong>. S\\'il s\\'agit de la <strong>1re place</strong>, ils peuvent soit décider de partager la 1re place, soit disputer un <strong>barrage (Jump-off : 1 seul essai par barre)</strong>.';
                }}
            }}

            var tbBanner = document.getElementById("tieBreakResultBanner");
            if (tbBanner) {{
                tbBanner.innerHTML = verdictHtml;
            }}

            // Build Printable Table
            var tblWrap = document.getElementById("hjTablesContainer");
            if (tblWrap) {{
                tblWrap.innerHTML =
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th>Paramètre de la Course en « J » (Fosbury)</th>' +
                                '<th>Élève Appel Pied GAUCHE (Droitier)</th>' +
                                '<th>Élève Appel Pied DROIT (Gaucher)</th>' +
                                '<th>Justification Biomécanique</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr>' +
                                '<td><strong>1. Côté de Départ Face au Tapis</strong></td>' +
                                '<td style="background:#eff6ff;font-weight:900;color:#1d4ed8;">DÉPART À DROITE (Côté poteau droit)</td>' +
                                '<td style="background:#f0fdf4;font-weight:900;color:#006233;">DÉPART À GAUCHE (Côté poteau gauche)</td>' +
                                '<td>Permet d\\'avoir toujours le pied d\\'appel à l\\'EXTÉRIEUR du virage (éloigné de la barre).</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>2. Marque de Départ (8 foulées = 4 droites + 4 courbes)</strong></td>' +
                                '<td>Écart latéral = <strong>' + ecartLateralM.toFixed(2).replace('.', ',') + ' m</strong> à droite du poteau · Recul = <strong>' + reculPerpM.toFixed(2).replace('.', ',') + ' m</strong></td>' +
                                '<td>Écart latéral = <strong>' + ecartLateralM.toFixed(2).replace('.', ',') + ' m</strong> à gauche du poteau · Recul = <strong>' + reculPerpM.toFixed(2).replace('.', ',') + ' m</strong></td>' +
                                '<td>Les 4 premières foulées sont rectilignes pour créer la vitesse ; l\\'entrée en courbe se situe à <strong>' + reculVirageM.toFixed(2).replace('.', ',') + ' m</strong> de la barre.</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>3. Point d\\'Appel Idéal &amp; Genou Libre</strong></td>' +
                                '<td>À <strong>' + ptAppelDevantCm + ' cm</strong> devant la barre (80 cm du poteau droit) · Montée croisée du <strong>Genou DROIT</strong></td>' +
                                '<td>À <strong>' + ptAppelDevantCm + ' cm</strong> devant la barre (80 cm du poteau gauche) · Montée croisée du <strong>Genou GAUCHE</strong></td>' +
                                '<td>La montée croisée du genou intérieur déclenche la rotation longitudinale qui place le dos face à la barre.</td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }}
        }};

        window.exportHauteurCalcTable = function(format) {{
            var wrap = document.getElementById("hjPrintableTableWrapper");
            if (!wrap) return;
            var header = '<div class="a4-header-banner"><div class="a4-doc-title">TABLE D\\'ÉTALONNAGE DE LA COURSE EN « J » (FOSBURY-FLOP) &amp; DÉPARTAGE RT 26.8 — EPS MAROC</div></div>';
            exportHtmlBlock(header + wrap.innerHTML, "ProfEPS-Table-Course-en-J-Saut-Hauteur", format, "Table Course en J Saut en Hauteur");
        }};

        // ==================================================================
        // 5. EVALUATION GRIDS & OFFICIAL BARÈMES (VOLET 4)
        // ==================================================================
        window.selectEvaluationGrid = function(gType) {{
            currentState.gridType = gType;
            document.querySelectorAll("#volet-grilles .sub-tab-btn").forEach(function(b) {{
                b.classList.toggle("active", b.getAttribute("data-grid") === gType);
            }});
            renderEvaluationGrid();
        }};

        function renderEvaluationGrid() {{
            var box = document.getElementById("gridPreviewContainer");
            if (!box) return;
            var g = currentState.gridType;

            if (g === "recueil") {{
                var emptyRows = "";
                for (var i = 1; i <= 10; i++) {{
                    emptyRows += '<tr>' +
                        '<td style="text-align:center;font-weight:700;">' + i + '</td>' +
                        '<td></td>' +
                        '<td style="text-align:center;">G / D</td>' +
                        '<td></td><td></td><td></td><td></td><td></td><td></td><td></td>' +
                        '<td style="background:#f8fafc;font-weight:800;"></td>' +
                        '<td style="text-align:center;">1 / 2 / 3</td>' +
                        '<td style="text-align:center;"></td>' +
                        '<td style="font-weight:800;"></td>' +
                        '</tr>';
                }}
                box.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top"><span>Royaume du Maroc · MENPS · EPS</span><span>Feuille Officielle de Concours Saut en Hauteur (World Athletics RT 26 &amp; 27)</span></div>' +
                        '<div class="a4-doc-title">FEUILLE DE CONCOURS SAUT EN HAUTEUR (O / X / -) &amp; CLASSEMENT EX AEQUO (RT 26.8)</div>' +
                        '<div style="font-size:0.8rem;font-weight:700;color:#334155;">Classe : .................... · Code : <strong>O</strong> = Franchie · <strong>X</strong> = Échec · <strong>-</strong> = Impasse (Élimination après 3 « X » consécutifs)</div>' +
                    '</div>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th style="width:4%;">N°</th>' +
                                '<th style="width:18%;">Nom &amp; Prénom du Sauteur</th>' +
                                '<th style="width:6%;">Pied Appel</th>' +
                                '<th style="width:7%;">1,15 m</th>' +
                                '<th style="width:7%;">1,25 m</th>' +
                                '<th style="width:7%;">1,35 m</th>' +
                                '<th style="width:7%;">1,45 m</th>' +
                                '<th style="width:7%;">1,55 m</th>' +
                                '<th style="width:7%;">1,60 m</th>' +
                                '<th style="width:7%;">1,65 m</th>' +
                                '<th style="width:8%;">Meilleure Barre</th>' +
                                '<th style="width:6%;">Crit. 1 (Essai)</th>' +
                                '<th style="width:5%;">Crit. 2 (Total X)</th>' +
                                '<th style="width:5%;">Rang</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' + emptyRows + '</tbody>' +
                    '</table>' +
                    '<div class="a4-oti-box" style="margin-top:0.5rem;">' +
                        '<strong>Règle officielle de classement (RT 26.8) :</strong> 1) Hauteur maximale franchie · 2) En cas d\\'égalité : <strong>Critère 1</strong> = le moins d\\'essais à la dernière hauteur franchie (O bat XO, qui bat XXO) · 3) Si égalité sur le Critère 1 : <strong>Critère 2</strong> = le moins d\\'échecs « X » sur tout le concours jusqu\\'à la dernière hauteur franchie incluse.' +
                    '</div>';
            }} else if (g === "college") {{
                box.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top"><span>Royaume du Maroc · MENPS · Collège (OP 2009)</span><span>Pondération Officielle : 12 pts Motricité + 3 pts Connaissances + 5 pts Attitudes = /20</span></div>' +
                        '<div class="a4-doc-title">GRILLE D\\'ÉVALUATION SOMMATIVE COLLÈGE (1AC · 2AC · 3AC) — SAUT EN HAUTEUR</div>' +
                        '<div style="font-size:0.8rem;font-weight:800;color:#006233;">Technique Fosbury-Flop (sur matelas ≥ 50 cm) ou Ciseaux (si tapis fins / fosse de sable)</div>' +
                    '</div>' +
                    '<h4 style="margin:0.4rem 0;color:#1d4ed8;font-size:0.9rem;">1. Barème de Performance Chiffrée — Note PRODUIT (/6 points) en Collège</h4>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th>Note Produit (/6 pts)</th>' +
                                '<th>1AC Garçons</th>' +
                                '<th>1AC Filles</th>' +
                                '<th>2AC Garçons</th>' +
                                '<th>2AC Filles</th>' +
                                '<th>3AC Garçons</th>' +
                                '<th>3AC Filles</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr><td><strong>6,0 / 6 pts (Excellent)</strong></td><td>≥ 1,25 m</td><td>≥ 1,08 m</td><td>≥ 1,35 m</td><td>≥ 1,15 m</td><td><strong>≥ 1,45 m</strong></td><td><strong>≥ 1,22 m</strong></td></tr>' +
                            '<tr><td><strong>5,0 / 6 pts (Très Bien)</strong></td><td>1,18 – 1,24 m</td><td>1,02 – 1,07 m</td><td>1,28 – 1,34 m</td><td>1,08 – 1,14 m</td><td><strong>1,38 – 1,44 m</strong></td><td><strong>1,16 – 1,21 m</strong></td></tr>' +
                            '<tr><td><strong>4,0 / 6 pts (Bien)</strong></td><td>1,10 – 1,17 m</td><td>0,95 – 1,01 m</td><td>1,20 – 1,27 m</td><td>1,00 – 1,07 m</td><td><strong>1,30 – 1,37 m</strong></td><td><strong>1,08 – 1,15 m</strong></td></tr>' +
                            '<tr><td><strong>3,0 / 6 pts (Moyen)</strong></td><td>1,02 – 1,09 m</td><td>0,88 – 0,94 m</td><td>1,12 – 1,19 m</td><td>0,93 – 0,99 m</td><td><strong>1,20 – 1,29 m</strong></td><td><strong>1,00 – 1,07 m</strong></td></tr>' +
                            '<tr><td><strong>2,0 / 6 pts (Faible)</strong></td><td>0,95 – 1,01 m</td><td>0,80 – 0,87 m</td><td>1,05 – 1,11 m</td><td>0,85 – 0,92 m</td><td><strong>1,10 – 1,19 m</strong></td><td><strong>0,92 – 0,99 m</strong></td></tr>' +
                            '<tr><td><strong>1,0 / 6 pts (Insuffisant)</strong></td><td>&lt; 0,95 m</td><td>&lt; 0,80 m</td><td>&lt; 1,05 m</td><td>&lt; 0,85 m</td><td><strong>&lt; 1,10 m</strong></td><td><strong>&lt; 0,92 m</strong></td></tr>' +
                        '</tbody>' +
                    '</table>' +
                    '<h4 style="margin:0.5rem 0 0.35rem;color:#006233;font-size:0.9rem;">2. Grille du PROCESSUS Moteur (/6 pts), des Connaissances (/3 pts) et des Attitudes/Sécurité (/5 pts)</h4>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th style="width:22%;">Dimension Évaluée</th>' +
                                '<th style="width:26%;">Niveau 1 (1 à 2 pts)</th>' +
                                '<th style="width:26%;">Niveau 2 (3 à 4 pts)</th>' +
                                '<th style="width:26%;">Niveau 3 (5 à 6 pts)</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr>' +
                                '<td><strong>Processus Technique : Course en J, Impulsion &amp; Franchissement (/6 pts)</strong></td>' +
                                '<td>Course rectiligne, piétine, attaque parfois du mauvais pied ou reste assis sur la barre.</td>' +
                                '<td>Part du bon côté, appel sur le pied éloigné, mais coupe légèrement le virage ou manque de cambré.</td>' +
                                '<td><strong>Course en « J » accélérée (4+4), impulsion verticale pied éloigné + genou libre croisé, pont dorsal (ou ciseaux haut) et réception équilibrée.</strong></td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>Connaissances Conceptuelles &amp; Règlement (/3 pts)</strong></td>' +
                                '<td><strong>1 / 3 pt :</strong> Connaît uniquement l\\'interdiction de l\\'appel à 2 pieds.</td>' +
                                '<td><strong>2 / 3 pts :</strong> Connaît le code O / X / - et la règle des 3 échecs consécutifs.</td>' +
                                '<td><strong>3 / 3 pts :</strong> Maîtrise le départage des ex aequo (RT 26.8) et la relation pied d\\'appel / côté de départ.</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>Attitudes, Sécurité du Tapis &amp; Rôles de Juge (/5 pts)</strong></td>' +
                                '<td><strong>1 à 2 / 5 pts :</strong> Passif dans les rôles d\\'officiel ou inattentif à la jonction des tapis.</td>' +
                                '<td><strong>3 à 4 / 5 pts :</strong> Respecte les consignes de sécurité et participe à la remise de la barre.</td>' +
                                '<td><strong>5 / 5 pts :</strong> Juge autonome à la barre (Drapeau Blanc/Rouge) et secrétaire de concours rigoureux.</td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }} else if (g === "lycee") {{
                box.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top"><span>Royaume du Maroc · MENPS · Lycée Qualifiant &amp; Bac Sport (OP 2007)</span><span>Pondération Officielle : 14 pts Motricité (7 Produit + 7 Processus) + 3 pts Connaissances + 3 pts Comportement = /20</span></div>' +
                        '<div class="a4-doc-title">GRILLE SOMMATIVE LYCÉE (TC · 1BAC · 2BAC) &amp; BARÈME OFFICIEL — SAUT EN HAUTEUR (FOSBURY-FLOP)</div>' +
                        '<div style="font-size:0.8rem;font-weight:800;color:#1d4ed8;">Concours officiel à barres montantes (RT 26 &amp; RT 27 World Athletics)</div>' +
                    '</div>' +
                    '<h4 style="margin:0.4rem 0;color:#1d4ed8;font-size:0.9rem;">1. Barème Officiel Chiffré Lycée &amp; Bac Maroc — Note PRODUIT (/7 pts en Cycle EPS ou /20)</h4>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th>Note (/20)</th>' +
                                '<th>Note Produit Cycle (/7 pts)</th>' +
                                '<th>TC Garçons</th>' +
                                '<th>1Bac Garçons</th>' +
                                '<th>2Bac Garçons (Bac)</th>' +
                                '<th>TC / 1Bac Filles</th>' +
                                '<th>2Bac Filles (Bac)</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr><td><strong>20 / 20</strong></td><td><strong>7,0 / 7 pts</strong></td><td>≥ 1,55 m</td><td>≥ 1,60 m</td><td style="background:#eff6ff;font-weight:900;color:#1d4ed8;">≥ 1,65 m</td><td>≥ 1,30 m</td><td style="background:#f0fdf4;font-weight:900;color:#006233;">≥ 1,35 m</td></tr>' +
                            '<tr><td><strong>18 / 20</strong></td><td><strong>6,5 / 7 pts</strong></td><td>1,48 m</td><td>1,53 m</td><td><strong>1,58 m</strong></td><td>1,25 m</td><td><strong>1,30 m</strong></td></tr>' +
                            '<tr><td><strong>16 / 20</strong></td><td><strong>6,0 / 7 pts</strong></td><td>1,42 m</td><td>1,46 m</td><td><strong>1,50 m</strong></td><td>1,20 m</td><td><strong>1,24 m</strong></td></tr>' +
                            '<tr><td><strong>14 / 20</strong></td><td><strong>5,0 / 7 pts</strong></td><td>1,35 m</td><td>1,39 m</td><td><strong>1,42 m</strong></td><td>1,14 m</td><td><strong>1,18 m</strong></td></tr>' +
                            '<tr><td><strong>12 / 20</strong></td><td><strong>4,25 / 7 pts</strong></td><td>1,28 m</td><td>1,32 m</td><td><strong>1,35 m</strong></td><td>1,08 m</td><td><strong>1,12 m</strong></td></tr>' +
                            '<tr><td><strong>10 / 20</strong></td><td><strong>3,5 / 7 pts</strong></td><td>1,20 m</td><td>1,24 m</td><td><strong>1,28 m</strong></td><td>1,02 m</td><td><strong>1,06 m</strong></td></tr>' +
                            '<tr><td><strong>08 / 20</strong></td><td><strong>2,75 / 7 pts</strong></td><td>1,12 m</td><td>1,16 m</td><td><strong>1,20 m</strong></td><td>0,96 m</td><td><strong>1,00 m</strong></td></tr>' +
                            '<tr><td><strong>06 / 20</strong></td><td><strong>2,0 / 7 pts</strong></td><td>&lt; 1,12 m</td><td>&lt; 1,16 m</td><td><strong>&lt; 1,20 m</strong></td><td>&lt; 0,96 m</td><td><strong>&lt; 1,00 m</strong></td></tr>' +
                        '</tbody>' +
                    '</table>' +
                    '<h4 style="margin:0.5rem 0 0.35rem;color:#006233;font-size:0.9rem;">2. Grille d\\'Évaluation du PROCESSUS Moteur (/7 points) — Lycée &amp; 2ème Bac (OP 2007)</h4>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th style="width:25%;">Critère Biomécanique (/7 pts)</th>' +
                                '<th style="width:25%;">Niveau Débutant (0,5 pt)</th>' +
                                '<th style="width:25%;">Niveau Intermédiaire (1 à 1,5 pt)</th>' +
                                '<th style="width:25%;">Niveau Confirmé / Élite (2 à 2,5 pts)</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr>' +
                                '<td><strong>1. Course d\\'Élan en « J » &amp; Inclinaison Centripète (/2,5 pts)</strong></td>' +
                                '<td>Coupe le virage en ligne droite, piétine ou ralentit dans les 3 derniers appuis.</td>' +
                                '<td>Suit la courbe du « J » mais sans accélération terminale ni inclinaison marquée.</td>' +
                                '<td><strong>Course en « J » (4+4) progressivement accélérée, inclinaison nette vers l\\'intérieur du virage et rythme « 1… 2-3 ! » vif.</strong></td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>2. Impulsion Verticale Pied Éloigné &amp; Rotation (/2,5 pts)</strong></td>' +
                                '<td>Jette les épaules dans la barre dès l\\'appel (plongeon précoce) ou attaque trop près de la barre.</td>' +
                                '<td>Appel sur le pied éloigné à 80 cm de la barre, mais montée du genou libre incomplète.</td>' +
                                '<td><strong>Griffé actif, alignement vertical complet à l\\'impulsion et montée explosive du genou libre croisé qui place le dos face à la barre.</strong></td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>3. Esquive Cambrée (Pont Dorsal) &amp; Rappel des Jambes (/2,0 pts)</strong></td>' +
                                '<td>Franchissement en position assise (bassin bas qui écrase la barre).</td>' +
                                '<td>Pont dorsal présent mais jambes pendantes qui touchent parfois la barre en fin de saut.</td>' +
                                '<td><strong>Enroulement dorsal complet (pont haut au-dessus de la barre) suivi du décambrage vif (menton-poitrine + fouetté des jambes).</strong></td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }} else {{
                box.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top"><span>Royaume du Maroc · MENPS · Évaluation Adaptée</span><span>Élève Inapte Partiel / Dispensé Pratique · Jury Officiel Saut en Hauteur</span></div>' +
                        '<div class="a4-doc-title">GRILLE D\\'ÉVALUATION DE L\\'ÉLÈVE DISPENSÉ / CHEF JUGE À LA BARRE &amp; SECRÉTAIRE RT 26.8 (/20)</div>' +
                        '<div style="font-size:0.8rem;font-weight:700;color:#334155;">Nom &amp; Prénom : ................................................ · Classe : ............ · Rôle : Chef Juge Barre &amp; Secrétaire Officiel</div>' +
                    '</div>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th style="width:26%;">Compétence Évaluée</th>' +
                                '<th style="width:14%;">Barème</th>' +
                                '<th style="width:42%;">Indicateurs de Réussite sur le Sautoir</th>' +
                                '<th style="width:18%;">Note Attribuée</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr>' +
                                '<td><strong>1. Jugement Officiel à la Barre (RT 27.1 &amp; 27.2)</strong></td>' +
                                '<td><strong>/ 5 points</strong></td>' +
                                '<td>Vérifie l\\'appel obligatoire sur 1 seul pied, le franchissement de la barre et l\\'absence de contact au-delà du plan vertical des montants → Lève Drapeau Blanc (« O ») ou Rouge (« X »).</td>' +
                                '<td>........ / 5 pts</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>2. Tenue de la Feuille (O / X / -) &amp; 3 Échecs Consécutifs (RT 26.2)</strong></td>' +
                                '<td><strong>/ 5 points</strong></td>' +
                                '<td>Note sans erreur chaque essai (« O », « X », « - »), gère le report des essais restants après une impasse et signale l\\'élimination après 3 échecs consécutifs.</td>' +
                                '<td>........ / 5 pts</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>3. Application du Départage des Ex Aequo (RT 26.8)</strong></td>' +
                                '<td><strong>/ 5 points</strong></td>' +
                                '<td>Classe correctement les athlètes à égalité en appliquant dans l\\'ordre le Critère 1 (essais à la dernière barre franchie) puis le Critère 2 (total des « X » sur le concours).</td>' +
                                '<td>........ / 5 pts</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>4. Sécurité du Matelas &amp; Mesure de la Barre (RT 26.5)</strong></td>' +
                                '<td><strong>/ 5 points</strong></td>' +
                                '<td>Vérifie la jonction des tapis avant chaque barre, maintient 1 cm d\\'espace entre la barre et les montants et mesure la hauteur au bord supérieur au milieu de la barre.</td>' +
                                '<td>........ / 5 pts</td>' +
                            '</tr>' +
                            '<tr style="background:#f1f5f9;font-weight:900;">' +
                                '<td colspan="3" style="text-align:right;">TOTAL ÉVALUATION ÉLÈVE DISPENSÉ / JUGE OFFICIEL SAUT EN HAUTEUR :</td>' +
                                '<td>........ / 20</td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }}
        }}

        window.exportEvaluationGrid = function(format) {{
            var box = document.getElementById("gridPreviewContainer");
            if (!box) return;
            var fname = "ProfEPS-Grille-Saut-Hauteur-Fosbury-" + currentState.gridType;
            exportHtmlBlock(box.innerHTML, fname, format, fname);
        }};

        // Initial render on page load
        document.addEventListener("DOMContentLoaded", function() {{
            selectSchoolLevel(currentState.level);
            updateHauteurCalculator();
            renderEvaluationGrid();

            // Check hash to open specific volet
            var h = (window.location.hash || "").replace("#", "");
            if (h && document.getElementById(h)) {{
                switchVolet(h);
            }}
        }});

        // Immediate init in case DOM is already parsed
        selectSchoolLevel(currentState.level);
        updateHauteurCalculator();
        renderEvaluationGrid();
    }})();
    </script>

{footer}
</body>
</html>
'''

    out_path = os.path.join(PUBLIC_DIR, "aps-saut-hauteur-fosbury-eps-maroc.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html_content)
    print(f"[SILO SAUT EN HAUTEUR OK] Created {out_path}")


def update_hub_silos_blog_index_sitemap():
    # 1. Update /public/hub-aps-sports-eps-maroc.html
    hub_path = os.path.join(PUBLIC_DIR, "hub-aps-sports-eps-maroc.html")
    if os.path.exists(hub_path):
        with open(hub_path, "r", encoding="utf-8") as f:
            hhtml = f.read()

        if "aps-saut-hauteur-fosbury-eps-maroc.html" not in hhtml:
            hauteur_featured_section = '''
        <!-- SILO MODÈLE N°10 : SAUT EN HAUTEUR FOSBURY-FLOP (STUDIO COMPLET ACTIF) -->
        <section class="featured-silo-banner" aria-label="Silo Complet N°10 : Saut en Hauteur Fosbury-Flop en EPS" style="background:linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 55%,#0f172a 100%);margin-top:1.5rem;">
            <div>
                <span class="featured-silo-kicker">🆙 Silo Complet N°10 Actif · 1AC à 2Bac × 4 Niveaux + Calculateur Course en J &amp; Départage RT 26.8</span>
                <h2 class="featured-silo-title">Page Spéciale Saut en Hauteur (Fosbury-Flop) : Studio Cycles &amp; Fiches (Visionneuse A4 Pro), Calculateur Course en J &amp; Ex Aequo RT 26.8, ATD &amp; Barèmes (/20)</h2>
                <p class="featured-silo-desc">
                    Le dixième silo complet du portail est en ligne : <strong>Calculateur d'étalonnage de la course en « J » (selon le pied d'appel) &amp; Simulateur officiel de départage des ex aequo (RT 26.8)</strong>, <strong>introduction + ATD Fosbury-Flop &amp; Ciseaux</strong>, <strong>Studio interactif des 6 niveaux scolaires (1AC → 2Bac) × 4 niveaux de pratique</strong> avec aperçu A4 et téléchargement <strong>Word (.doc) et PDF</strong>, plus la feuille officielle <strong>(O / X / -) et les barèmes (/20)</strong>.
                </p>
                <div class="featured-silo-actions">
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html" class="btn-silo-primary" style="color:#1d4ed8;">🆙 Ouvrir le Silo Saut en Hauteur (Fosbury) →</a>
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html#volet-calculateur-hauteur" class="btn-silo-secondary">🧮 Calculateur Course en J &amp; Ex Aequo RT 26.8</a>
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html#volet-grilles" class="btn-silo-secondary">📊 Feuille (O/X/-) &amp; Barèmes (/20)</a>
                </div>
            </div>
            <div class="featured-silo-Matrix">
                <h4>⚡ Accès Direct par Niveau Scolaire (Saut en Hauteur)</h4>
                <div class="level-mini-grid">
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html?level=1AC#volet-studio" class="level-item">1ère AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Appel 1 pied &amp; Ciseaux</span></a>
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html?level=2AC#volet-studio" class="level-item">2ème AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Élan Courbe &amp; Rotation</span></a>
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html?level=3AC#volet-studio" class="level-item">3ème AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Course en J &amp; Fosbury</span></a>
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html?level=TC#volet-studio" class="level-item">Tronc Commun<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Élan en J (4+4) &amp; Dos</span></a>
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html?level=1BAC#volet-studio" class="level-item">1ère Bac<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Pont Dorsal &amp; Rappel</span></a>
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html?level=2BAC#volet-studio" class="level-item">2ème Bac<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Concours 1,65m / 1,35m</span></a>
                </div>
                <div style="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;color:#1d4ed8;">
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html#volet-calculateur-hauteur">🧮 Simulateur RT 26.8 &amp; Course en J</a>
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html#volet-grilles">📊 Barèmes &amp; Feuille (O/X/-)</a>
                </div>
            </div>
        </section>
'''
            hhtml = hhtml.replace(
                "<!-- GRILLE DE TOUTES LES APS PAR FAMILLE -->",
                hauteur_featured_section + "\n        <!-- GRILLE DE TOUTES LES APS PAR FAMILLE -->",
                1
            )

            # Insert dedicated 9bis card for Saut en Hauteur right after 9. SAUT EN LONGUEUR & TRIPLE SAUT
            target_after_longueur = '''                <div class="aps-card-footer">
                    <a href="aps-saut-longueur-triple-saut-eps-maroc.html" class="aps-btn-main" style="background:#b45309;">Ouvrir la Page Spéciale Longueur &amp; Triple Saut →</a>
                </div>
            </article>'''

            hauteur_card = '''                <div class="aps-card-footer">
                    <a href="aps-saut-longueur-triple-saut-eps-maroc.html" class="aps-btn-main" style="background:#b45309;">Ouvrir la Page Spéciale Longueur &amp; Triple Saut →</a>
                </div>
            </article>

            <!-- 9bis. SAUT EN HAUTEUR (FOSBURY-FLOP & CISEAUX) -->
            <article class="aps-card" data-aps-family="athletisme" style="border-color:#1d4ed8;border-width:2px;">
                <div>
                    <div class="aps-card-kicker" style="color:#1d4ed8;">Athlétisme · Sauts Verticaux · Studio Complet Actif</div>
                    <h3 class="aps-card-title">🆙 Saut en Hauteur — Fosbury-Flop &amp; Ciseaux (القفز العلوي)</h3>
                    <p class="aps-card-desc">Silo complet Saut en Hauteur : Calculateur Course en « J » &amp; Simulateur de départage des ex aequo (RT 26.8), ATD officiel, 24 cycles et 240 fiches (1AC à 2Bac × 4 niveaux), feuille (O/X/-) et barèmes (/20).</p>
                    <ul class="aps-links-list">
                        <li><a href="aps-saut-hauteur-fosbury-eps-maroc.html#volet-studio"><span>⚡ Studio Cycles &amp; Fiches (1AC → 2Bac · PDF/Word)</span> <span>→</span></a></li>
                        <li><a href="aps-saut-hauteur-fosbury-eps-maroc.html#volet-calculateur-hauteur"><span>🧮 Calculateur Course en « J » &amp; Ex Aequo RT 26.8</span> <span>→</span></a></li>
                        <li><a href="aps-saut-hauteur-fosbury-eps-maroc.html#volet-grilles"><span>📊 Feuille Concours (O/X/-) &amp; Barèmes (/20)</span> <span>→</span></a></li>
                        <li><a href="aps-saut-hauteur-fosbury-eps-maroc.html#volet-atd"><span>📐 ATD Saut en Hauteur (Fosbury &amp; Ciseaux)</span> <span>→</span></a></li>
                    </ul>
                </div>
                <div class="aps-card-footer">
                    <a href="aps-saut-hauteur-fosbury-eps-maroc.html" class="aps-btn-main" style="background:#1d4ed8;">Ouvrir la Page Spéciale Saut en Hauteur →</a>
                </div>
            </article>'''

            hhtml = hhtml.replace(target_after_longueur, hauteur_card, 1)
            with open(hub_path, "w", encoding="utf-8") as f:
                f.write(hhtml)
            print("[HUB APS OK] Updated /public/hub-aps-sports-eps-maroc.html with Saut en Hauteur Complete Silo.")

    # 2. Add Saut en Hauteur cross-link in sticky nav of existing silos
    for silo_file in [
        "aps-handball-eps-maroc.html",
        "aps-basketball-eps-maroc.html",
        "aps-volleyball-eps-maroc.html",
        "aps-football-eps-maroc.html",
        "aps-gymnastique-sol-eps-maroc.html",
        "aps-course-vitesse-relais-eps-maroc.html",
        "aps-course-duree-demi-fond-eps-maroc.html",
        "aps-lancer-poids-eps-maroc.html",
        "aps-saut-longueur-triple-saut-eps-maroc.html"
    ]:
        s_path = os.path.join(PUBLIC_DIR, silo_file)
        if os.path.exists(s_path):
            with open(s_path, "r", encoding="utf-8") as f:
                s_html = f.read()
            if "aps-saut-hauteur-fosbury-eps-maroc.html" not in s_html:
                s_html = s_html.replace(
                    '<a href="hub-aps-sports-eps-maroc.html" style="font-size:',
                    '<a href="aps-saut-hauteur-fosbury-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#1d4ed8;">🆙 Hauteur</a>\n                <a href="hub-aps-sports-eps-maroc.html" style="font-size:'
                )
                with open(s_path, "w", encoding="utf-8") as f:
                    f.write(s_html)

    # 3. Update /public/blog.html with the new Silo Saut en Hauteur card
    blog_path = os.path.join(PUBLIC_DIR, "blog.html")
    if os.path.exists(blog_path):
        with open(blog_path, "r", encoding="utf-8") as f:
            bhtml = f.read()

        if "aps-saut-hauteur-fosbury-eps-maroc.html" not in bhtml:
            hauteur_blog_card = '''                <!-- Silo Complet Saut en Hauteur (Fosbury-Flop) : aps-saut-hauteur-fosbury-eps-maroc.html -->
                <article class="article-card" data-category="aps">
                    <div class="article-visual article-aps">
                        <span class="category-badge category-aps">🆙 Studio Saut en Hauteur (Fosbury) &amp; RT 26.8</span>
                        <div class="article-icon">
                            <svg viewBox="0 0 24 24" fill="none"><path d="M5 19V6m14 13V6M5 10h14" stroke="#1d4ed8" stroke-width="2.2" stroke-linecap="round"/><path d="M8 16c2-5 6-5 8 0" stroke="#006233" stroke-width="2" stroke-linecap="round"/></svg>
                        </div>
                    </div>
                    <div class="article-content">
                        <h3 class="article-title">Silo Saut en Hauteur (Fosbury-Flop &amp; Ciseaux) en EPS au Maroc (1AC à 2Bac) : Calculateur Course en J &amp; Départage Ex Aequo RT 26.8, ATD, 24 Cycles &amp; 240 Fiches (PDF/Word)</h3>
                        <p class="article-excerpt">Page spéciale Saut en Hauteur tout-en-un : Calculateur de la course d'élan en « J » et simulateur officiel de départage des ex aequo (RT 26.8), ATD complet, visionneuse A4 pro des cycles et fiches (1AC à 2Bac × 4 niveaux) en Word/PDF et barèmes (/20).</p>
                        <div class="article-footer">
                            <span class="article-date">4 Novembre 2026 · Calculateur RT 26.8 + PDF/Word</span>
                            <a href="aps-saut-hauteur-fosbury-eps-maroc.html" class="read-more">Ouvrir le Studio Saut en Hauteur →</a>
                        </div>
                    </div>
                </article>'''

            marker = '<div class="articles-grid" id="articlesGrid">'
            bhtml = bhtml.replace(marker, marker + "\n" + hauteur_blog_card, 1)
            bhtml = bhtml.replace('<h3>Tous <span class="theme-count" id="count-all">144</span></h3>', '<h3>Tous <span class="theme-count" id="count-all">145</span></h3>')
            bhtml = bhtml.replace('<span class="articles-count" id="articlesCount">144 articles</span>', '<span class="articles-count" id="articlesCount">145 articles</span>')
            bhtml = bhtml.replace('<h3>Activités Sportives <span class="theme-count" id="count-aps">33</span></h3>', '<h3>Activités Sportives <span class="theme-count" id="count-aps">34</span></h3>')

            with open(blog_path, "w", encoding="utf-8") as f:
                f.write(bhtml)
            print("[BLOG OK] Added Silo Saut en Hauteur card to /public/blog.html.")

    # 4. Update /public/index.html (and mirror to /index.html) so the APS Studio Banner highlights all 10 Complete Silos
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
  <section aria-label="Portail des APS : 10 Studios Complets (Hauteur Fosbury, Longueur/Triple Saut, Lancer du Poids, Durée/VMA, Vitesse/Relais, Gymnastique, Foot/Futsal, Volley, Basket & Handball)" style="max-width:1140px;margin:1.75rem auto;padding:1.5rem;background:linear-gradient(135deg,#f0fdf4 0%,#ffffff 50%,#fff1f2 100%);border:2px solid #006233;border-radius:18px;box-shadow:0 8px 22px rgba(15,23,42,0.06);">
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:1rem;">
      <div>
        <span style="display:inline-block;font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#ffffff;background:#006233;padding:0.22rem 0.7rem;border-radius:999px;">🏟️ Nouveau · 10 Studios APS Complets (1AC → 2Bac × 4 Niveaux)</span>
        <h2 style="margin:0.35rem 0 0;font-size:1.22rem;font-weight:900;color:#0f172a;">Portail des APS : Hauteur (Fosbury), Longueur &amp; TS, Poids, Durée &amp; VMA, Vitesse &amp; Relais, Gym, Foot, Volley, Basket &amp; Handball (24 Cycles, 240 Fiches Word/PDF &amp; Grilles /20)</h2>
      </div>
      <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.84rem;font-weight:800;color:#006233;text-decoration:underline;">Ouvrir le Portail de Toutes les APS →</a>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:0.65rem;">
      <a href="aps-saut-hauteur-fosbury-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #1d4ed8;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#1d4ed8;margin-bottom:0.2rem;">🆙 Nouveau · Hauteur Fosbury</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">Course en J &amp; Ex Aequo RT 26.8, 24 Cycles, 240 Fiches + Barèmes →</strong>
      </a>
      <a href="aps-saut-longueur-triple-saut-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #b45309;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#b45309;margin-bottom:0.2rem;">🦘 Longueur &amp; Triple Saut</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">Calculateur Élan &amp; 35-30-35%, 24 Cycles, 240 Fiches + Barèmes →</strong>
      </a>
      <a href="aps-lancer-poids-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #475569;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#991b1b;margin-bottom:0.2rem;">🏋️ Lancer du Poids</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">Calculateur 40° &amp; 34,92°, 24 Cycles, 240 Fiches + Barèmes 3/4/5kg →</strong>
      </a>
      <a href="aps-course-duree-demi-fond-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #0d9488;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#0f766e;margin-bottom:0.2rem;">🏃 Durée &amp; VMA</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">Calculateur VMA &amp; Plots, 24 Cycles, 240 Fiches + Barèmes 1000m/800m →</strong>
      </a>
      <a href="aps-course-vitesse-relais-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #dc2626;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#dc2626;margin-bottom:0.2rem;">⚡ Vitesse &amp; Relais</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">ATD Sprint/Relais, 24 Cycles &amp; 240 Fiches + Barèmes 60m/80m/100m →</strong>
      </a>
      <a href="aps-gymnastique-sol-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #7c3aed;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#7c3aed;margin-bottom:0.2rem;">🤸 Gymnastique au Sol</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">ATD Gym, Code A/B/C/D, 24 Cycles &amp; 240 Fiches + Jury D+E (/20) →</strong>
      </a>
      <a href="aps-football-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #b45309;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#b45309;margin-bottom:0.2rem;">⚽ Football &amp; Futsal</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">ATD Foot/Futsal, 24 Cycles &amp; 240 Fiches (Système 1-2-1) + Grilles →</strong>
      </a>
      <a href="aps-volleyball-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #1e40af;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#1e40af;margin-bottom:0.2rem;">🏐 Volley-Ball</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">ATD Volley, 24 Cycles &amp; 240 Fiches (Chaîne R-P-A) + Grilles (/20) →</strong>
      </a>
      <a href="aps-basketball-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #006233;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#006233;margin-bottom:0.2rem;">🏀 Basket-Ball à 5</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">ATD Basket 5×5, 24 Cycles &amp; 240 Fiches (Pick &amp; Roll) + Grilles →</strong>
      </a>
      <a href="aps-handball-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #991b1b;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#991b1b;margin-bottom:0.2rem;">🤾 Handball</span>
        <strong style="font-size:0.79rem;color:#0f172a;line-height:1.3;">ATD Handball, 24 Cycles &amp; 240 Fiches (Visionneuse A4) + Grilles →</strong>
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
        loc = "https://profeps.ma/aps-saut-hauteur-fosbury-eps-maroc.html"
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
            print("[SITEMAP OK] Added aps-saut-hauteur-fosbury-eps-maroc.html to /public/sitemap.xml.")


if __name__ == "__main__":
    create_saut_hauteur_silo_page()
    update_hub_silos_blog_index_sitemap()
    print("=== SILO COMPLET SAUT EN HAUTEUR (FOSBURY-FLOP) GENERATED SUCCESSFULLY ===")
