#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generates the Complete Silo for Lancer du Poids & Lancers Scolaires in EPS Morocco:
1. /public/aps-lancer-poids-eps-maroc.html — Interactive Lancer du Poids Silo & Studio (1AC -> 2Bac × 4 practice levels = 24 cycles & 240 session sheets with live A4 preview + Word .doc & PDF exports, Interactive Ballistic & Sector 34.92° Calculator, Complete ATD, 4 Evaluation Grids + Official 3kg/4kg/5kg Barèmes OP 2007/2009, Golden Safety Protocol for 40+ students, Warm-up & World Athletics RT 32-33 Rules).
2. Updates /public/hub-aps-sports-eps-maroc.html, existing APS silos, /public/blog.html, /public/index.html, /index.html, and /public/sitemap.xml.
NOTE: Does NOT touch generateur.html.
"""

import os
import re
import shutil

ROOT_DIR = "/app/applet"
PUBLIC_DIR = os.path.join(ROOT_DIR, "public")


def get_Navbar_and_Footer():
    ref_path = os.path.join(PUBLIC_DIR, "aps-course-duree-demi-fond-eps-maroc.html")
    with open(ref_path, "r", encoding="utf-8") as f:
        html = f.read()

    nav_start = html.find("<!-- PROFEPS_UNIFIED_NAVBAR_START -->")
    nav_end = html.find("<!-- PROFEPS_UNIFIED_NAVBAR_END -->") + len("<!-- PROFEPS_UNIFIED_NAVBAR_END -->")
    navbar = html[nav_start:nav_end]

    foot_start = html.find("<!-- PROFEPS_EEAT_AUTHOR_START -->")
    foot_end = html.find("</body>")
    footer = html[foot_start:foot_end]
    return navbar, footer


def create_lancer_poids_silo_page():
    navbar, footer = get_Navbar_and_Footer()
    navbar_poids = navbar.replace(
        'data-current-file="aps-course-duree-demi-fond-eps-maroc.html"',
        'data-current-file="aps-lancer-poids-eps-maroc.html"'
    )

    html_content = f'''<!DOCTYPE html>
<html lang="fr" dir="ltr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Silo complet Lancer du Poids en EPS au Maroc (Collège OP 2009 &amp; Lycée/Bac OP 2007) : Calculateur balistique &amp; secteur 34,92°, ATD, 24 Cycles &amp; 240 Fiches (1AC à 2Bac × 4 niveaux) en Word/PDF, barèmes 3kg/4kg/5kg et sécurité d'atelier.">
    <meta name="keywords" content="lancer du poids EPS Maroc, cycle lancer de poids 1AC 2AC 3AC TC 1Bac 2Bac, ATD lancer du poids EPS CRMEF, barème lancer du poids Bac Sport Maroc 5kg 3kg 4kg, secteur 34,92 degrés cercle 2,135m butoir 10cm, translation O'Brien EPS">
    <meta name="author" content="Abdelkhalek ELBOUDANI — ProfEPS Maroc">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="ProfEPS Maroc">
    <meta property="og:title" content="Lancer du Poids en EPS au Maroc : Studio 24 Cycles &amp; 240 Fiches (1AC→2Bac), Calculateur Balistique &amp; Secteur 34,92°, ATD &amp; Barèmes 3kg/4kg/5kg | ProfEPS">
    <meta property="og:description" content="Page spéciale Lancer du Poids en EPS au Maroc : Calculateur balistique (portée, angle 40°, vitesse) &amp; tracé du secteur 34,92°, Studio de 24 cycles et 240 fiches (1AC à 2Bac) en Word/PDF, ATD officiel, barèmes 3kg/4kg/5kg et sécurité.">
    <meta property="og:url" content="https://profeps.ma/aps-lancer-poids-eps-maroc.html">
    <meta property="og:image" content="https://profeps.ma/images/prof_eps.png">
    <meta property="og:locale" content="fr_MA">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Lancer du Poids en EPS au Maroc : Studio Cycles &amp; Fiches (1AC→2Bac), Calculateur Balistique, ATD &amp; Barèmes (/20) | ProfEPS">
    <meta name="twitter:description" content="Silo complet Lancer du Poids EPS Maroc : 6 niveaux scolaires × 4 niveaux de pratique, visionneuse A4 Pro, export Word/PDF, calculateur balistique, ATD et barèmes officiels.">
    <meta name="twitter:image" content="https://profeps.ma/images/prof_eps.png">
    <link rel="canonical" href="https://profeps.ma/aps-lancer-poids-eps-maroc.html">
    <link rel="alternate" hreflang="fr-MA" href="https://profeps.ma/aps-lancer-poids-eps-maroc.html">
    <link rel="alternate" hreflang="x-default" href="https://profeps.ma/aps-lancer-poids-eps-maroc.html">
    <title>Lancer du Poids en EPS au Maroc : Studio Cycles &amp; Fiches (1AC→2Bac), Calculateur Balistique &amp; Secteur 34,92°, ATD &amp; Barèmes (Word/PDF) | ProfEPS</title>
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
      "name": "Silo Lancer du Poids en EPS au Maroc : Studio 24 Cycles & 240 Fiches (1AC à 2Bac), Calculateur Balistique & Secteur 34,92°, ATD, Barèmes 3kg/4kg/5kg & Règlement World Athletics",
      "description": "Portail didactique et pédagogique complet du Lancer du Poids en EPS au Maroc conforme aux OP 2009 (Collège) et OP 2007 (Lycée) et aux Règles Techniques 32-33 World Athletics : studio interactif 1AC à 2Bac × 4 niveaux avec aperçu A4 et téléchargement Word/PDF, calculateur balistique intégré, ATD complet et barèmes officiels.",
      "url": "https://profeps.ma/aps-lancer-poids-eps-maroc.html",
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
        {{"@type": "ListItem", "position": 3, "name": "Silo Lancer du Poids (Cycles 1AC-2Bac, Calculateur, ATD & Barèmes)", "item": "https://profeps.ma/aps-lancer-poids-eps-maroc.html"}}
      ]
    }}
    </script>

    <style>
        *, *::before, *::after {{ margin: 0; padding: 0; box-sizing: border-box; }}
        :root {{
            --primary: #475569;
            --primary-dark: #1e293b;
            --primary-light: #f1f5f9;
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
            background: linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #fff1f2 100%);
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
        .breadcrumb-bar a {{ color: var(--secondary); }}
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
            background: var(--secondary-light);
            border: 1px solid #fecaca;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 800;
            color: var(--secondary);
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
            border-left: 5px solid var(--secondary);
            border-radius: var(--radius-lg);
            padding: 1.15rem 1.25rem;
            box-shadow: var(--shadow-sm);
        }}
        .atd-summary-card h2 {{
            font-size: 0.96rem;
            font-weight: 900;
            color: var(--secondary);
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
            border-color: var(--secondary);
            color: var(--secondary);
            background: var(--secondary-light);
        }}
        .volet-tab-btn.active {{
            background: var(--secondary);
            color: #ffffff;
            border-color: var(--secondary);
            box-shadow: 0 3px 10px rgba(153, 27, 27, 0.25);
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
            font-size: 1.22rem;
            font-weight: 900;
            color: #ffffff;
            margin-bottom: 0.2rem;
        }}
        .studio-header p {{
            font-size: 0.83rem;
            color: #cbd5e1;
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
            border-color: var(--secondary);
            background: var(--secondary-light);
        }}
        .school-level-tab .lvl-code {{
            display: block;
            font-size: 0.95rem;
            font-weight: 900;
            color: var(--text-primary);
        }}
        .school-level-tab.active .lvl-code {{
            color: var(--secondary);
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
            border-color: var(--secondary);
            color: var(--secondary);
        }}
        .session-num-btn.active {{
            background: var(--secondary);
            color: #ffffff;
            border-color: var(--secondary);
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
        .export-word-cycle {{ background: #1e40af; color: #ffffff; }}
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
            color: #991b1b;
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

        /* BALLISTIC & SECTOR CALCULATOR WIDGET (VOLET 2) */
        .calc-widget-shell {{
            background: #ffffff;
            border: 2px solid var(--secondary);
            border-radius: 18px;
            box-shadow: var(--shadow-md);
            overflow: hidden;
            margin-bottom: 1.5rem;
        }}
        .calc-widget-header {{
            padding: 1.15rem 1.5rem;
            background: linear-gradient(135deg, #7f1d1d 0%, #991b1b 55%, #0f172a 100%);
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
            background: #fef2f2;
            border-bottom: 1px solid #fecaca;
        }}
        .calc-input-group label {{
            display: block;
            font-size: 0.79rem;
            font-weight: 800;
            color: #7f1d1d;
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
            border-top: 4px solid var(--secondary);
            border-radius: 10px;
            padding: 0.75rem 0.85rem;
            text-align: center;
        }}
        .calc-kpi-box .kpi-val {{
            display: block;
            font-family: var(--font-display);
            font-size: 1.35rem;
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
            border-bottom: 3px solid var(--secondary);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }}
        .content-panel-card h3 {{
            font-size: 1.05rem;
            font-weight: 800;
            color: var(--secondary);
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
            border-left: 4px solid var(--secondary);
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
            border-color: var(--secondary);
            transform: translateY(-2px);
            box-shadow: var(--shadow-md);
        }}
        .rel-card-kicker {{
            font-size: 0.72rem;
            font-weight: 800;
            color: var(--secondary);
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
{navbar_poids}

    <!-- ====================================================================== -->
    <!-- HERO & INTRO : LANCER DU POIDS + REPÈRES OFFICIELS                     -->
    <!-- ====================================================================== -->
    <header class="silo-hero">
        <div class="silo-hero-inner">
            <nav class="breadcrumb-bar" aria-label="Fil d'Ariane">
                <a href="/">Accueil ProfEPS</a> <span>›</span>
                <a href="hub-aps-sports-eps-maroc.html">Hub Central des APS &amp; Sports</a> <span>›</span>
                <span>Silo Lancer du Poids (1AC → 2Bac)</span>
            </nav>

            <div class="hero-top-grid">
                <div>
                    <span class="silo-badge">🏋️ Silo APS Complet · Lancer du Poids · OP 2007/2009 &amp; World Athletics RT 32-33</span>
                    <h1 class="silo-title">Lancer du Poids en EPS au Maroc : Studio des Cycles &amp; Fiches (1AC → 2Bac), Calculateur Balistique &amp; Secteur 34,92°, ATD, Barèmes 3kg/4kg/5kg &amp; Sécurité</h1>
                    <p class="silo-intro-text">
                        Le <strong>Lancer du Poids</strong> (<em>Shot Put</em> / <strong>دفع الجلة</strong>) est l'activité de lancer de référence aux examens scolaires marocains (Collège OP 2009, Lycée OP 2007 et Bac Libre AREF). Sa logique interne consiste à <strong>projeter d'une seule main une sphère métallique depuis le creux de la clavicule (cou/menton) le plus loin possible dans un secteur de $34{{,}}92^\\circ$, sans sortir du cercle de $\\varnothing\\,2{{,}}135\\text{{ m}}$ ni mordre le dessus du butoir ($10\\text{{ cm}}$)</strong>, en mobilisant la <strong>chaîne cinétique segmentaire proximale → distale (Jambes → Bassin → Tronc → Bras/Doigts)</strong> à un angle d'envol optimal de <strong>$38^\\circ$ à $41^\\circ$</strong>.
                    </p>
                    <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
                        <button type="button" class="export-btn export-pdf-cycle" onclick="switchVolet('volet-studio')">⚡ Studio 24 Cycles &amp; 240 Fiches</button>
                        <button type="button" class="export-btn export-word-fiche" onclick="switchVolet('volet-calculateur-balistique')">🧮 Calculateur Balistique &amp; Secteur 34,92°</button>
                        <button type="button" class="export-btn export-word-cycle" onclick="switchVolet('volet-grilles')">📊 Barèmes 3kg / 4kg / 5kg (/20)</button>
                        <button type="button" class="export-btn export-pdf-fiche" onclick="switchVolet('volet-atd')">📐 ATD Lancer du Poids (Word/PDF)</button>
                    </div>
                </div>

                <aside class="atd-summary-card" aria-label="Repères officiels Lancer du Poids EPS Maroc">
                    <h2>📌 Repères Officiels Lancer du Poids (RT 32-33 &amp; OP Maroc)</h2>
                    <p style="font-size:0.81rem;color:var(--text-secondary);">Normes biomécaniques, réglementaires et barémiques pour vos séances d'EPS, le Bac Sport et le concours CRMEF :</p>
                    <div class="specs-mini-grid">
                        <div class="spec-mini-item">
                            <strong>⚖️ Masses Collège (OP 2009)</strong>
                            <span>Filles : 3 kg · Garçons : 4 kg (2/3 kg en 1AC)</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>🎓 Masses Lycée &amp; Bac (OP 2007)</strong>
                            <span>Filles : 3 kg (ou 4 kg) · Garçons : 5 kg</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>⭕ Cercle &amp; Butoir (RT 32-33)</strong>
                            <span>Cercle Ø 2,135m (±5mm) · Butoir H = 10cm</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>📐 Secteur de Chute (34,92°)</strong>
                            <span>Triangle 10m-10m-6m (lignes exclues !)</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>🚀 Biomécanique Optimale</strong>
                            <span>Vitesse v₀ max · Angle 38°–41° · Chaîne J-B-T-B</span>
                        </div>
                        <div class="spec-mini-item">
                            <strong>📊 Barèmes 20/20 (2Bac)</strong>
                            <span>Garçons (5kg) ≥ 11,50m · Filles (3kg) ≥ 8,50m</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </header>

    <!-- ====================================================================== -->
    <!-- BARRE DE NAVIGATION STICKY DES 6 VOLETS DU SILO LANCER DU POIDS        -->
    <!-- ====================================================================== -->
    <div class="volets-sticky-bar" role="tablist" aria-label="Navigation des volets du Silo Lancer du Poids">
        <div class="volets-nav-inner">
            <div class="volets-tabs">
                <button type="button" class="volet-tab-btn active" data-volet="volet-studio" onclick="switchVolet('volet-studio')">
                    ⚡ 1. Studio Cycles &amp; Fiches (1AC → 2Bac)
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-calculateur-balistique" onclick="switchVolet('volet-calculateur-balistique')">
                    🧮 2. Calculateur Balistique &amp; Secteur 34,92°
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-atd" onclick="switchVolet('volet-atd')">
                    📐 3. ATD Lancer du Poids
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-grilles" onclick="switchVolet('volet-grilles')">
                    📊 4. Barèmes (3kg/4kg/5kg) &amp; Grilles (/20)
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-terrain" onclick="switchVolet('volet-terrain')">
                    🛡️ 5. Sécurité d'Or (40 élèves) &amp; Règlement RT 32-33
                </button>
                <button type="button" class="volet-tab-btn" data-volet="volet-articles" onclick="switchVolet('volet-articles')">
                    📚 6. Articles Lancers (Poids, Disque, Javelot)
                </button>
            </div>
            <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
                <a href="aps-course-duree-demi-fond-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#0f766e;">🏃 Durée/VMA</a>
                <a href="aps-course-vitesse-relais-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#dc2626;">⚡ Vitesse/Relais</a>
                <a href="aps-gymnastique-sol-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#7c3aed;">🤸 Gym</a>
                <a href="aps-football-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#b45309;">⚽ Foot</a>
                <a href="aps-volleyball-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#1e40af;">🏐 Volley</a>
                <a href="aps-basketball-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#006233;">🏀 Basket</a>
                <a href="aps-handball-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#991b1b;">🤾 Hand</a>
                <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:var(--text-primary);">← Hub APS</a>
            </div>
        </div>
    </div>

    <main class="silo-main">
        <!-- ================================================================== -->
        <!-- VOLET 1 : STUDIO INTERACTIF CYCLES & FICHES LANCER DU POIDS        -->
        <!-- ================================================================== -->
        <section id="volet-studio" class="volet-panel active" aria-label="Studio interactif des cycles et fiches pédagogiques Lancer du Poids">
            <div class="studio-shell">
                <div class="studio-header">
                    <div>
                        <h2>⚡ Studio Lancer du Poids : 6 Niveaux Scolaires × 4 Niveaux de Pratique (Visionneuse A4 Pro)</h2>
                        <p>Choisissez la classe (1AC à 2Bac), le niveau moteur de vos élèves (Débutant à Élite/ASS) et prévisualisez le Projet de Cycle ou chacune des 10 Séances avant téléchargement en Word (.doc) ou PDF A4.</p>
                    </div>
                    <div style="font-size:0.78rem;font-weight:800;background:rgba(255,255,255,0.12);padding:0.45rem 0.8rem;border-radius:8px;">
                        24 Projets de Cycles · 240 Fiches de Séances
                    </div>
                </div>

                <!-- STEP 1 : 6 SCHOOL LEVELS -->
                <div class="school-levels-bar" role="tablist" aria-label="Sélection du niveau scolaire">
                    <button type="button" class="school-level-tab active" data-level="1AC" onclick="selectSchoolLevel('1AC')">
                        <span class="lvl-code">1ère AC</span>
                        <span class="lvl-tag">Poussé du cou &amp; Sécurité (2/3kg)</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="2AC" onclick="selectSchoolLevel('2AC')">
                        <span class="lvl-code">2ème AC</span>
                        <span class="lvl-tag">Profil &amp; Vissage Tronc (3/4kg)</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="3AC" onclick="selectSchoolLevel('3AC')">
                        <span class="lvl-code">3ème AC</span>
                        <span class="lvl-tag">Élan Pas Chassé &amp; Blocage</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="TC" onclick="selectSchoolLevel('TC')">
                        <span class="lvl-code">Tronc Commun</span>
                        <span class="lvl-tag">Chaîne Jambes-Bassin-Bras</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="1BAC" onclick="selectSchoolLevel('1BAC')">
                        <span class="lvl-code">1ère Bac</span>
                        <span class="lvl-tag">Sursaut Dorsal O'Brien &amp; 40°</span>
                    </button>
                    <button type="button" class="school-level-tab" data-level="2BAC" onclick="selectSchoolLevel('2BAC')">
                        <span class="lvl-code">2ème Bac</span>
                        <span class="lvl-tag">Concours Bac (5kg G / 3-4kg F)</span>
                    </button>
                </div>

                <!-- STEP 2 : 4 PRACTICE LEVELS -->
                <div class="practice-levels-bar">
                    <span class="practice-label">Niveau de pratique de la classe :</span>
                    <div class="practice-pills" role="tablist" aria-label="Sélection du niveau de pratique">
                        <button type="button" class="practice-pill active" data-practice="N1" onclick="selectPracticeLevel('N1')">
                            <strong>Niveau 1 · Débutant</strong>
                            <span>Jette comme une balle, bras seul, mord</span>
                        </button>
                        <button type="button" class="practice-pill" data-practice="N2" onclick="selectPracticeLevel('N2')">
                            <strong>Niveau 2 · Débrouillé</strong>
                            <span>Pousse du cou de profil à l'arrêt, tir plat</span>
                        </button>
                        <button type="button" class="practice-pill" data-practice="N3" onclick="selectPracticeLevel('N3')">
                            <strong>Niveau 3 · Confirmé</strong>
                            <span>Élan pas chassé/dorsal, vissage, 38°–41°</span>
                        </button>
                        <button type="button" class="practice-pill" data-practice="N4" onclick="selectPracticeLevel('N4')">
                            <strong>Niveau 4 · Élite / ASS</strong>
                            <span>Translation O'Brien / Rotation &amp; Blocage</span>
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
        <!-- VOLET 2 : CALCULATEUR BALISTIQUE & TRACÉ DU SECTEUR 34,92°         -->
        <!-- ================================================================== -->
        <section id="volet-calculateur-balistique" class="volet-panel" aria-label="Calculateur Balistique Lancer du Poids et Tracé Géométrique du Secteur 34,92°">
            <div class="calc-widget-shell">
                <div class="calc-widget-header">
                    <div>
                        <h2>🧮 Calculateur Interactif Balistique (Portée \(D\), Vitesse \(v_0\), Angle \(\theta\) &amp; Hauteur \(h_0\)) + Tracé du Secteur \(34,92^\circ\)</h2>
                        <p style="font-size:0.83rem;color:#fecaca;margin-top:0.2rem;">Simulez l'impact biomécanique de la vitesse d'éjection \(v_0\), de l'angle d'envol \(\theta\) et de la hauteur de lâcher \(h_0\) sur la distance et la note Bac (/20), et calculez les cordes de tracé du secteur \(34,92^\circ\).</p>
                    </div>
                    <div style="display:flex;gap:0.5rem;">
                        <button type="button" class="export-btn" style="background:#ffffff;color:#991b1b;" onclick="exportBalistiqueTable('word')">📥 Table Balistique &amp; Tracé (.DOC Word)</button>
                        <button type="button" class="export-btn" style="background:#0f172a;color:#ffffff;" onclick="exportBalistiqueTable('pdf')">🖨️ Imprimer / PDF A4</button>
                    </div>
                </div>

                <!-- CONTROLS -->
                <div class="calc-controls-grid">
                    <div class="calc-input-group">
                        <label for="calcV0">1. Vitesse d'éjection \(v_0\) (en m/s)</label>
                        <input type="number" id="calcV0" value="9.6" min="5.0" max="15.0" step="0.1" oninput="updatePoidsCalculator()">
                        <span style="font-size:0.72rem;color:#7f1d1d;font-weight:700;">Débutant : 6,5–7,5 m/s · Confirmé Bac : 8,5–10,5 m/s</span>
                    </div>
                    <div class="calc-input-group">
                        <label for="calcAngle">2. Angle d'envol \(\theta\) (en degrés)</label>
                        <input type="number" id="calcAngle" value="40" min="20" max="60" step="1" oninput="updatePoidsCalculator()">
                        <div style="display:flex;gap:0.25rem;margin-top:0.35rem;flex-wrap:wrap;">
                            <button type="button" style="padding:0.2rem 0.45rem;font-size:0.72rem;font-weight:800;border:1px solid #991b1b;border-radius:5px;background:#fff;cursor:pointer;" onclick="setPoidsAngle(28)">28° (Plat)</button>
                            <button type="button" style="padding:0.2rem 0.45rem;font-size:0.72rem;font-weight:800;border:1px solid #991b1b;border-radius:5px;background:#fff;cursor:pointer;" onclick="setPoidsAngle(36)">36°</button>
                            <button type="button" style="padding:0.2rem 0.45rem;font-size:0.72rem;font-weight:800;border:1px solid #006233;border-radius:5px;background:#f0fdf4;color:#006233;cursor:pointer;" onclick="setPoidsAngle(40)">40° (Optimal)</button>
                            <button type="button" style="padding:0.2rem 0.45rem;font-size:0.72rem;font-weight:800;border:1px solid #991b1b;border-radius:5px;background:#fff;cursor:pointer;" onclick="setPoidsAngle(52)">52° (Cloche)</button>
                        </div>
                    </div>
                    <div class="calc-input-group">
                        <label for="calcH0">3. Hauteur de lâcher \(h_0\) (en m)</label>
                        <input type="number" id="calcH0" value="1.90" min="1.30" max="2.40" step="0.05" oninput="updatePoidsCalculator()">
                        <span style="font-size:0.72rem;color:#7f1d1d;font-weight:700;">Hauteur main au lâcher (taille + extension bras)</span>
                    </div>
                    <div class="calc-input-group">
                        <label for="calcCategory">4. Catégorie &amp; Barème EPS Maroc</label>
                        <select id="calcCategory" onchange="updatePoidsCalculator()">
                            <option value="BAC_G_5KG" selected>2Bac Garçons — Poids 5,0 kg</option>
                            <option value="BAC_F_3KG">2Bac Filles — Poids 3,0 kg</option>
                            <option value="BAC_F_4KG">2Bac Filles — Poids 4,0 kg</option>
                            <option value="COL_G_4KG">Collège Garçons (3AC) — Poids 4,0 kg</option>
                            <option value="COL_F_3KG">Collège Filles (3AC) — Poids 3,0 kg</option>
                        </select>
                    </div>
                    <div class="calc-input-group">
                        <label for="calcSectorRayon">5. Rayon pour Tracer le Secteur 34,92°</label>
                        <select id="calcSectorRayon" onchange="updatePoidsCalculator()">
                            <option value="8">Rayon R = 8,00 m (Corde = 4,80 m)</option>
                            <option value="10" selected>Rayon R = 10,00 m (Corde = 6,00 m)</option>
                            <option value="12">Rayon R = 12,00 m (Corde = 7,20 m)</option>
                            <option value="15">Rayon R = 15,00 m (Corde = 9,00 m)</option>
                            <option value="20">Rayon R = 20,00 m (Corde = 12,00 m)</option>
                        </select>
                    </div>
                </div>

                <!-- LIVE KPI RESULTS -->
                <div class="calc-kpi-strip" id="poidsLiveKpis">
                    <!-- Populated dynamically by JS -->
                </div>

                <!-- PRINTABLE BIOMECHANICAL COMPARISON & SECTOR TRACING TABLE -->
                <div style="padding:1.25rem 1.5rem;background:#ffffff;" id="poidsPrintableTableWrapper">
                    <h3 style="margin:0 0 0.5rem;font-size:1.02rem;font-weight:900;color:#0f172a;">📋 Simulation Balistique Comparée (Influence de l'Angle \(\theta\) &amp; de la Chaîne Cinétique) + Table de Tracé du Secteur \(34,92^\circ\)</h3>
                    <p style="font-size:0.84rem;color:#475569;margin-bottom:0.75rem;">Ce tableau démontre pourquoi la <strong>vitesse d'éjection \(v_0\)</strong> (produite par la chaîne cinétique Jambes-Bassin-Tronc-Bras) est le facteur n°1 au carré (\(v_0^2 / g\)), et comment un mauvais angle d'envol (\(25^\circ\) trop plat ou \(55^\circ\) en cloche) fait perdre plus de \(1,20\text{{ m}}\) à vitesse égale :</p>
                    <div class="table-wrap" id="poidsComparisonTableContainer">
                        <!-- Populated by JS -->
                    </div>
                </div>
            </div>

            <!-- LINKS TO RELEVANT PHYSIOLOGICAL & BIOMECHANICAL CALCULATORS -->
            <div class="content-panel-card">
                <h2>🧭 Calculateurs Scientifiques Complémentaires sur ProfEPS.ma</h2>
                <div class="articles-cards-grid">
                    <article class="rel-card" style="border-color:#991b1b;border-width:2px;">
                        <div>
                            <div class="rel-card-kicker">Hub Outils Sport · ProfEPS</div>
                            <h3>🧭 Hub de Tous les Calculateurs Sport &amp; Performance en EPS</h3>
                            <p>Accédez à l'ensemble des calculateurs physiologiques et biomécaniques pour l'EPS et l'Association Sportive Scolaire (ASS).</p>
                        </div>
                        <a href="hub-outils-sport-performance.html" class="rel-card-link">Ouvrir le Hub des Calculateurs →</a>
                    </article>
                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Morphologie &amp; Puissance</div>
                            <h3>⚖️ Calculateur IMC Sportif, Masse Grasse &amp; Profil Morphologique</h3>
                            <p>Analyse anthropométrique utile pour orienter et suivre les athlètes scolaires en spécialité lancers (ASS).</p>
                        </div>
                        <a href="calculateur-imc-sportif-masse-grasse.html" class="rel-card-link">Ouvrir le Calculateur Morphologique →</a>
                    </article>
                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Charge d'Entraînement · ASS</div>
                            <h3>🛡️ Calculateur de Charge sRPE (Foster) &amp; Ratio ACWR</h3>
                            <p>Planifiez les charges de renforcement explosif et de pliométrie sans risque de surcharge articulaire (épaule, coude, rachis).</p>
                        </div>
                        <a href="calculateur-charge-rpe-foster-acwr.html" class="rel-card-link">Ouvrir le Calculateur RPE Foster →</a>
                    </article>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 3 : ATD LANCER DU POIDS                                      -->
        <!-- ================================================================== -->
        <section id="volet-atd" class="volet-panel" aria-label="Analyse et Traitement Didactique du Lancer du Poids">
            <div class="content-panel-card">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:0.75rem;">
                    <h2 style="margin:0;border:none;padding:0;">📐 Analyse et Traitement Didactique (ATD) — Lancer du Poids</h2>
                    <div style="display:flex;gap:0.5rem;">
                        <button type="button" class="export-btn export-word-cycle" onclick="exportPoidsATD('word')">📥 Télécharger l'ATD Lancer du Poids (.DOC Word)</button>
                        <button type="button" class="export-btn export-pdf-cycle" onclick="exportPoidsATD('pdf')">🖨️ Imprimer / PDF A4</button>
                    </div>
                </div>
                <p>Synthèse scientifique, biomécanique et didactique complète pour l'épreuve écrite et orale du <strong>concours CRMEF EPS</strong>, l'examen d'aptitude professionnelle et vos cahiers journaliers (OP 2009 &amp; OP 2007).</p>

                <div id="poidsATDExportableContent">
                    <h3>1. Définition &amp; Logique Interne de l'APS (Lancer du Poids)</h3>
                    <div class="info-callout">
                        <p style="margin-bottom:0.5rem;"><strong>Définition didactique :</strong> Le Lancer du Poids est une activité athlétique psychomotrice, en milieu stable et codifié (cercle de $\\varnothing\\,2{{,}}135\\text{{ m}}$, butoir de $10\\text{{ cm}}$, secteur de $34{{,}}92^\\circ$), qui consiste à <strong>communiquer une accélération maximale sur un chemin de lancement le plus long possible à un engin sphérique lourd ($3\\text{{ kg}}$, $4\\text{{ kg}}$ ou $5\\text{{ kg}}$) tenu contre le cou/menton, afin de le projeter d'une seule main le plus loin possible</strong> sans franchir les limites du cercle avant l'impact au sol.</p>
                        <p style="margin:0;"><strong>Enjeu didactique central en EPS :</strong> Passer d'un <strong>« jet de bras isolé »</strong> (l'élève jette le poids comme une pierre en le décollant du cou, jambes raides et buste cassé vers l'avant) à un <strong>« poussé explosif global »</strong> mobilisant toute la <strong>chaîne cinétique segmentaire (Jambes → Bassin → Tronc → Bras/Doigts)</strong> après une mise en tension torsionnelle (retard des épaules sur le bassin).</p>
                    </div>

                    <h3>2. Les 4 Facteurs Biomécaniques Déterminants de la Performance</h3>
                    <div class="two-col-grid">
                        <div class="info-callout" style="border-left-color:var(--secondary);">
                            <strong style="color:var(--secondary);display:block;margin-bottom:0.3rem;">1. La Vitesse d'Éjection (\(v_0\)) — Facteur Prépondérant au Carré (\(v_0^2\))</strong>
                            Dans la formule balistique \(D \\approx \\frac{{v_0^2 \\sin(2\\theta)}}{{g}}\), la vitesse d'envol \(v_0\) intervient <strong>au carré</strong> : gagner seulement $+1\\text{{ m/s}}$ de vitesse d'éjection (grâce à l'élan et à la poussée des jambes) fait gagner près de <strong>\(+1{{,}}80\\text{{ m à }}+2{{,}}10\\text{{ m}}\)</strong> de distance !
                        </div>
                        <div class="info-callout" style="border-left-color:var(--accent);">
                            <strong style="color:var(--accent);display:block;margin-bottom:0.3rem;">2. L'Angle d'Envol (\(\theta \\approx 38^\\circ \\text{{ à }} 41^\\circ\))</strong>
                            Comme le poids quitte la main à une hauteur \(h_0 \\approx 1{{,}}75\\text{{ m à }} 2{{,}}10\\text{{ m}}\) au-dessus du sol, l'angle mathématique optimal n'est pas $45^\\circ$, mais <strong>$38^\\circ$ à $41^\\circ$</strong>. En EPS, on matérialise cet angle par un <strong>fil ou élastique tendu à $2{{,}}80\\text{{ m}}$ de hauteur à $2\\text{{ m}}$ devant le butoir</strong>.
                        </div>
                        <div class="info-callout" style="border-left-color:var(--secondary);">
                            <strong style="color:var(--secondary);display:block;margin-bottom:0.3rem;">3. La Hauteur de Lâcher (\(h_0\)) &amp; Levier de Blocage Avant</strong>
                            Plus le point de lâcher \(h_0\) est haut (grandissement complet sur la jambe avant bloquée + extension maximale du bras et fouetté des doigts sans plier le tronc), plus la parabole de vol est longue.
                        </div>
                        <div class="info-callout" style="border-left-color:var(--accent);">
                            <strong style="color:var(--accent);display:block;margin-bottom:0.3rem;">4. L'Allongement du Chemin de Lancement (\(L\))</strong>
                            D'après le théorème de l'énergie cinétique (\(\\frac{{1}}{{2}} m v_0^2 = F \\times L\)), abaisser son centre de gravité à l'arrière du cercle en départ dorsal ou de profil permet d'appliquer la force musculaire \(F\) sur une trajectoire \(L\) de <strong>$1{{,}}50\\text{{ m à }}1{{,}}75\\text{{ m}}$</strong> au lieu de $0{{,}}60\\text{{ m}}$ debout bras seul.
                        </div>
                    </div>

                    <h3>3. Les 4 Phases Techniques du Lancer du Poids en Translation (Style O'Brien / Pas Chassé)</h3>
                    <div class="table-wrap">
                        <table class="a4-table">
                            <thead>
                                <tr>
                                    <th style="width:20%;">Phase Technique</th>
                                    <th style="width:28%;">Organisation Corporelle Attendue</th>
                                    <th style="width:26%;">Rôle Biomécanique</th>
                                    <th style="width:26%;">Repères Visuels &amp; Kinesthésiques</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>1. Préparation &amp; Groupé<br>(À l'arrière du cercle)</strong></td>
                                    <td>Poids posé sur la base des doigts (pas dans la paume !), collé au cou sous le menton, coude dégagé à $45^\\circ$. Lanceur de profil (Collège) ou de dos à la zone de chute (Lycée O'Brien), poids du corps sur la jambe arrière fléchie.</td>
                                    <td>Abaisser le centre de gravité et reculer le poids au maximum pour <strong>maximiser le chemin de lancement \(L\)</strong>.</td>
                                    <td>« Poids collé au cou, menton-genou-pointe de pied alignés verticalement à l'arrière du cercle ».</td>
                                </tr>
                                <tr>
                                    <td><strong>2. Sursaut / Pas Chassé Rasant<br>(Traversée du cercle)</strong></td>
                                    <td>Extension rasante vers l'arrière (sans sauter en hauteur !) par griffé du pied d'appui et projection de la jambe libre vers le butoir. Les épaules restent <strong>fermées (face à l'arrière)</strong> pendant tout le déplacement.</td>
                                    <td>Créer une <strong>vitesse initiale de translation</strong> ($2\\text{{ à }}2{{,}}5\\text{{ m/s}}$) de l'ensemble {{lanceur + poids}}.</td>
                                    <td>« Glisser au ras du béton, garder le regard fixé vers l'arrière du cercle jusqu'à la reprise d'appui ».</td>
                                </tr>
                                <tr>
                                    <td><strong>3. Reprise en Double Appui<br>(« Position de Force »)</strong></td>
                                    <td>Pose quasi-simultanée (droite-gauche rapide pour un droitier) : pied droit au centre du cercle sur l'avant-pied fléchi, pied gauche contre la face intérieure du butoir. <strong>Bassin déjà orienté à $45^\\circ$ alors que les épaules sont encore de dos</strong>.</td>
                                    <td>Créer le <strong>vissage tronc-bassin (pré-tension pliométrique des obliques)</strong> sans perte de vitesse entre l'élan et la poussée.</td>
                                    <td>« Ressort bandé : le bas du corps regarde l'avant, le haut du corps regarde encore l'arrière ».</td>
                                </tr>
                                <tr>
                                    <td><strong>4. Poussée Finale Explosive &amp; Ratrappage (Blocage)</strong></td>
                                    <td>Poussée-vissage du pied arrière → ouverture du bassin face au secteur → blocage ferme de la jambe gauche tendue (« levier de butée ») → dévissage des épaules → poussée tardive du bras à $40^\\circ$ et inversion des appuis pour sortir par l'arrière.</td>
                                    <td><strong>Sommation des vitesses segmentaires</strong> (transfert d'énergie cinétique vers l'engin) + maintien de l'équilibre dans le cercle.</td>
                                    <td>« Pousser le sol avant de pousser le poids ; finir grand et regarder le poids passer au-dessus de l'élastique ».</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3>4. Tableau de Remédiation des 5 Défauts Majeurs en Lancer du Poids Scolaire</h3>
                    <div class="table-wrap">
                        <table class="a4-table">
                            <thead>
                                <tr>
                                    <th>Profil d'Élève</th>
                                    <th>Défaut Observé dans le Cercle</th>
                                    <th>Cause Technique / Représentation</th>
                                    <th>Situation de Remédiation Ciblée</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Défaut N°1<br>« Le Jeteur de Pierre »</strong></td>
                                    <td>Décolle le poids du cou pendant l'élan ou recule l'épaule pour « lancer » comme une balle de handball (Essai Nul RT 33.1 + risque tendineux à l'épaule).</td>
                                    <td>Veut donner de l'élan avec le bras seul au lieu d'utiliser les jambes.</td>
                                    <td><strong>Exercice du Témoin Sous le Menton :</strong> coincer un petit foulard ou bouchon en mousse entre le poids et le cou ; s'il tombe avant la poussée finale à $40^\\circ$, l'essai ne compte pas.</td>
                                </tr>
                                <tr>
                                    <td><strong>Défaut N°2<br>« Le Coude Collé aux Côtes »</strong></td>
                                    <td>Le coude tombe verticalement sous le poids ; le poids glisse de la base des doigts vers la paume et part en cloche courte.</td>
                                    <td>Absence de gainage de la ceinture scapulaire (coude non écarté).</td>
                                    <td><strong>Repère de l'Aile d'Avion :</strong> imposer le coude levé à $45^\\circ$ du tronc (« pouce vers la clavicule, coude vers l'extérieur ») contrôlé par l'observateur avant le signal.</td>
                                </tr>
                                <tr>
                                    <td><strong>Défaut N°3<br>« Le Tir en Boulet de Canon Plat » (\(< 28^\\circ\))</strong></td>
                                    <td>L'élève pousse vers l'avant ou vers le bas en cassant le buste en deux au-dessus du butoir ; le poids s'écrase à $5\\text{{ m}}$.</td>
                                    <td>Absence de blocage de la jambe avant (le bassin fuit vers l'arrière et les épaules plongent en avant).</td>
                                    <td><strong>Dispositif de l'Élastique Haut :</strong> tendre un fil à $2{{,}}60\\text{{ m–}}2{{,}}90\\text{{ m}}$ de haut à $2\\text{{ m}}$ devant le butoir ; tout jet passant sous le fil est refusé.</td>
                                </tr>
                                <tr>
                                    <td><strong>Défaut N°4<br>« L'Arrêt Complet Après le Pas Chassé »</strong></td>
                                    <td>L'élève fait un pas chassé, s'arrête net pendant 1 seconde au milieu du cercle, se redresse puis lance uniquement avec le bras.</td>
                                    <td>Saut trop haut pendant le déplacement et ouverture prématurée des épaules.</td>
                                    <td><strong>Rythme Sonore « 1… 2-3 ! » :</strong> travail à vide ou avec médecine-ball ($2\\text{{ kg}}$) sur le rythme d'appuis accéléré « 1 (départ) … 2-3 (droite-gauche explosif) ».</td>
                                </tr>
                                <tr>
                                    <td><strong>Défaut N°5<br>« La Sortie par l'Avant / Mordu »</strong></td>
                                    <td>Après le lâcher, l'élève tombe en avant par-dessus le butoir ou sort par la moitié avant du cercle.</td>
                                    <td>Poussée en déséquilibre avant sans inversion des appuis (rattrapage).</td>
                                    <td><strong>Règle du « Gel 3 Secondes » :</strong> après le lâcher, l'élève doit inverser ses pieds et rester immobile 3 secondes dans le cercle jusqu'au drapeau blanc du juge avant de reculer derrière la ligne médiane.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 4 : BARÈMES OFFICIELS (3KG / 4KG / 5KG) & 4 GRILLES (/20)    -->
        <!-- ================================================================== -->
        <section id="volet-grilles" class="volet-panel" aria-label="Barèmes officiels Lancer du Poids et grilles d'évaluation sur 20">
            <div class="content-panel-card">
                <h2>📊 Barèmes Officiels Chiffrés (Collège 3kg/4kg &amp; Lycée/Bac 3kg/4kg/5kg) &amp; 4 Grilles (/20)</h2>
                <p>Sélectionnez la grille d'évaluation souhaitée (Recueil 3 essais + Chaîne cinétique, Collège OP 2009, Lycée/Bac OP 2007 ou Élève Dispensé / Chef Juge au Cercle) pour la visualiser en format A4 et la télécharger en <strong>Word (.doc)</strong> ou <strong>PDF A4</strong>.</p>

                <div class="sub-tabs-bar" role="tablist">
                    <button type="button" class="sub-tab-btn active" data-grid="recueil" onclick="selectEvaluationGrid('recueil')">
                        📋 1. Fiche Concours 3 Essais &amp; Chaîne Cinétique
                    </button>
                    <button type="button" class="sub-tab-btn" data-grid="college" onclick="selectEvaluationGrid('college')">
                        🏫 2. Grille Sommative Collège (1AC–3AC · 12+3+5)
                    </button>
                    <button type="button" class="sub-tab-btn" data-grid="lycee" onclick="selectEvaluationGrid('lycee')">
                        🎓 3. Grille Sommative Lycée &amp; Bac (TC–2Bac · 14+3+3)
                    </button>
                    <button type="button" class="sub-tab-btn" data-grid="dispense" onclick="selectEvaluationGrid('dispense')">
                        🚩 4. Grille Élève Dispensé / Juge Cercle &amp; Mesure (/20)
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
        <!-- VOLET 5 : SÉCURITÉ D'OR (40 ÉLÈVES), ÉCHAUFFEMENT & RT 32-33       -->
        <!-- ================================================================== -->
        <section id="volet-terrain" class="volet-panel" aria-label="Sécurité absolue de l'atelier Lancer du Poids, échauffement et règlement World Athletics">
            <div class="content-panel-card">
                <h2>🛡️ Protocole de Sécurité d'Or en EPS (Classe de 40+ Élèves), Tracé du Secteur 34,92° &amp; Règlement RT 32-33</h2>
                <p>Le Lancer du Poids est <strong>l'activité à plus haut risque traumatique en EPS</strong> si le dispositif spatial et le commandement au sifflet ne sont pas verrouillés. Voici le protocole de sécurité impératif sur le terrain marocain et à l'oral du concours CRMEF :</p>

                <div class="two-col-grid">
                    <div class="info-callout" style="border-left-color:#dc2626;background:#fef2f2;">
                        <strong style="color:#991b1b;display:block;margin-bottom:0.35rem;">🚨 Règle d'Or N°1 : Sens Unique de Tir &amp; Ligne de Sécurité à 4m en Arrière</strong>
                        <ul>
                            <li>Aménager <strong>3 à 4 cercles de lancer parallèles</strong> (espacés de $4\\text{{ m}}$ latéralement) orientés dans <strong>exactement la MÊME direction de tir</strong> (jamais face à face !).</li>
                            <li>Tracer une <strong>ligne de sécurité blanche à $4\\text{{ m}}$ EN ARRIÈRE des cercles</strong> : les 32 élèves en attente ou en observation se tiennent obligatoirement derrière cette ligne.</li>
                            <li><strong>ZÉRO élève dans le secteur de chute</strong> pendant les lancers : les juges de mesure se tiennent à <strong>$2\\text{{ m}}$ à l'extérieur des lignes latérales du secteur</strong>, le regard fixé sur le lanceur (jamais le dos tourné !).</li>
                        </ul>
                    </div>
                    <div class="info-callout" style="border-left-color:var(--accent);background:#f0fdf4;">
                        <strong style="color:var(--accent);display:block;margin-bottom:0.35rem;">🎺 Règle d'Or N°2 : Commandement Synchronisé aux 3 Coups de Sifflet</strong>
                        <ul>
                            <li><strong>1er coup de sifflet :</strong> Les 4 lanceurs désignés entrent dans leur cercle et prennent leur position de départ (poids collé au cou).</li>
                            <li><strong>2ème coup de sifflet :</strong> Autorisation de lancer simultanément pour la vague des 4 lanceurs.</li>
                            <li><strong>3ème coup de sifflet (après que TOUS les poids soient immobilisés au sol) :</strong> Autorisation d'entrer dans le secteur pour pointer la marque, mesurer et <strong>ramener le poids EN LE PORTANT À LA MAIN EN MARCHANT (interdiction absolue de relancer le poids vers les cercles !)</strong>.</li>
                        </ul>
                    </div>
                </div>

                <h3>🔥 Routine d'Échauffement Spécifique Lancer du Poids (12 à 15 Minutes)</h3>
                <div class="table-wrap">
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th style="width:18%;">Phase &amp; Durée</th>
                                <th style="width:46%;">Exercices &amp; Mobilisation Articulaire / Musculaire</th>
                                <th style="width:36%;">Objectif Préventif &amp; Biomécanique</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>1. Activation Cardio &amp; Chaîne Basse<br>(3 min)</strong></td>
                                <td>Footing léger 2 tours de terrain + pas chassés latéraux bas (sans croiser les pieds), fentes avant marchées avec rotation du buste du côté de la jambe avant, squats dynamiques.</td>
                                <td>Élever la température intramusculaire des quadriceps, fessiers et adducteurs sollicités dans le pas chassé.</td>
                            </tr>
                            <tr>
                                <td><strong>2. Mobilisation Articulaire Haute Intensité<br>(4 min)</strong></td>
                                <td>Rotations lentement amplifiées de la nuque, circumductions des épaules vers l'avant et l'arrière, ouvertures/fermetures thoraciques, rotations des coudes, flexions-extensions et circumductions des poignets et des doigts (20 répétitions), vissages/dévissages du tronc bassin fixe.</td>
                                <td>Protéger la coiffe des rotateurs (épaule), l'articulation du coude, le poignet et les disques lombaires.</td>
                            </tr>
                            <tr>
                                <td><strong>3. Activation Pliométrique au Médecine-Ball (2 kg) ou Engin Léger (5 min)</strong></td>
                                <td>Par binômes en ligne (à $8\\text{{ m}}$ de distance, commandement au sifflet) :<br>• 5 lancers de médecine-ball à deux mains départ poitrine (extension jambes-bras à $40^\\circ$) ;<br>• 5 lancers en touche au-dessus de la tête ;<br>• 4 poussés d'une main depuis le cou à l'arrêt de profil.</td>
                                <td>Installer la coordination <strong>Poussée des jambes → Ouverture du bassin → Poussée finale du bras</strong> avant de manipuler le poids métallique.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h3>⚖️ Règles Techniques World Athletics 2025/2026 (RT 32 &amp; RT 33) — Points Clés &amp; Pièges CRMEF</h3>
                <div class="table-wrap">
                    <table class="a4-table">
                        <thead>
                            <tr>
                                <th style="width:24%;">Règle World Athletics</th>
                                <th style="width:42%;">Texte Réglementaire Exact (RT 32 &amp; RT 33)</th>
                                <th style="width:34%;">Application EPS Maroc &amp; Concours CRMEF</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>RT 33.1 — Action du Poussé depuis le Cou/Menton</strong></td>
                                <td>Le poids doit être poussé depuis l'épaule d'une seule main. Dès que l'athlète prend place pour commencer son essai, le poids doit toucher ou être très proche du cou ou du menton, et la main ne doit pas s'abaisser ni passer derrière la ligne des épaules.</td>
                                <td>Tout décollement du poids avant la phase finale de poussée = <strong>Essai Nul (Drapeau Rouge)</strong>.</td>
                            </tr>
                            <tr>
                                <td><strong>RT 32.5 &amp; 33.2 — Cercle ($\varnothing\,2{{,}}135\text{{ m}}$) &amp; Butoir ($10\text{{ cm}}$)</strong></td>
                                <td>Diamètre intérieur du cercle : $2{{,}}135\text{{ m}}$ ($\pm 5\text{{ mm}}$). Hauteur du butoir : $10{{,}}0\text{{ cm}}$ ($\pm 2\text{{ mm}}$), corde intérieure $1{{,}}15\text{{ m}}$. L'athlète peut toucher la <strong>face intérieure verticale</strong> du cercle et du butoir, mais jamais le <strong>dessus</strong>.</td>
                                <td>Question piège classique CRMEF : <em>« Toucher l'intérieur du butoir est-il une faute ? »</em> → <strong>NON, c'est 100% autorisé !</strong> Seul le dessus du butoir est interdit.</td>
                            </tr>
                            <tr>
                                <td><strong>RT 32.9 — Secteur de Chute de $34{{,}}92^\\circ$ (Lignes Exclues)</strong></td>
                                <td>Angle de $34{{,}}92^\\circ$ (écartement de $6\text{{ m}}$ à $10\text{{ m}}$ du centre, ou $12\text{{ m}}$ à $20\text{{ m}}$). Les lignes blanches de $5\text{{ cm}}$ ne font <strong>pas</strong> partie du secteur.</td>
                                <td>Un poids dont le premier impact touche la ligne blanche de $5\text{{ cm}}$ est <strong>HORS SECTEUR = NUL</strong>.</td>
                            </tr>
                            <tr>
                                <td><strong>RT 32.17 — Sortie Contrôlée par la Moitié Arrière</strong></td>
                                <td>L'athlète ne doit quitter le cercle qu'après que l'engin a touché le sol, et son premier contact avec le sol à l'extérieur du cercle doit se situer entièrement derrière les lignes blanches latérales de $75\text{{ cm}}$.</td>
                                <td>Sortir avant l'impact du poids au sol ou sortir par l'avant = <strong>Essai Nul</strong>.</td>
                            </tr>
                            <tr>
                                <td><strong>RT 32.19 &amp; 32.20 — Mesure au Centimètre Inférieur</strong></td>
                                <td>Le zéro du décamètre est placé sur le bord de l'empreinte le plus proche du centre du cercle ; le ruban passe par le <strong>centre du cercle</strong> ($R = 1{{,}}0675\text{{ m}}$), et la lecture se fait sur le <strong>bord intérieur du butoir/cercle</strong> au cm inférieur.</td>
                                <td>Un jet mesuré à $9{{,}}848\text{{ m}}$ est retenu à <strong>$9{{,}}84\text{{ m}}$</strong>.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- ================================================================== -->
        <!-- VOLET 6 : BIBLIOTHÈQUE DES ARTICLES LANCERS & ATHLÉTISME LIÉS      -->
        <!-- ================================================================== -->
        <section id="volet-articles" class="volet-panel" aria-label="Articles et règlements Lancers et Athlétisme liés">
            <div class="content-panel-card">
                <h2>📚 Bibliothèque des Articles, Règlements Lancers (Poids, Disque, Javelot, Marteau) &amp; Dossiers Liés</h2>
                <p>Retrouvez tous les dossiers réglementaires et didactiques publiés sur ProfEPS Maroc autour du Lancer du Poids et des Lancers Athlétiques :</p>

                <div class="articles-cards-grid">
                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Règlement Officiel · RT 32 &amp; 33</div>
                            <h3>⚖️ Règlement Officiel du Lancer du Poids (World Athletics 2026) : Cercle 2,135m, Butoir 10cm, Secteur 34,92°, Masses (3kg à 7,26kg) &amp; Jury</h3>
                            <p>Dossier complet illustré avec schéma vectoriel coté de l'aire de lancer, gestes des juges (Drapeau Blanc/Rouge/Jaune), règles de mesure et QCM CRMEF.</p>
                        </div>
                        <a href="reglement-lancer-poids-athletisme-bac-eps.html" class="rel-card-link">Lire le règlement Lancer du Poids →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Barèmes Officiels · OP 2007 &amp; Bac Libre</div>
                            <h3>📊 Barèmes du Bac Sport au Maroc (Officiels &amp; Candidats Libres) : Lancer du Poids (5kg G / 3kg-4kg F), Vitesse, Demi-Fond &amp; Longueur</h3>
                            <p>Tableaux complets des barèmes sur 20 et sur 7 points (Produit) pour le Lancer du Poids Garçons (5 kg) et Filles (3 kg / 4 kg) au Baccalauréat marocain.</p>
                        </div>
                        <a href="article-baremes-bac-sport-maroc-officiels-libres.html" class="rel-card-link">Consulter les barèmes officiels →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Règlement Lancers Longs · RT 34 à 39</div>
                            <h3>🥏 Règlement Officiel des Lancers du Disque, du Javelot et du Marteau (World Athletics 2026) : Cercles, Piste 4m, Secteur 28,96° &amp; Masses</h3>
                            <p>Comparatif réglementaire complet entre le Poids (Ø 2,135m, 34,92°), le Disque (Ø 2,50m, 34,92°), le Marteau (Ø 2,135m) et le Javelot (arc R=8m, 28,96°).</p>
                        </div>
                        <a href="reglement-lancers-disque-javelot-marteau-athletisme-eps.html" class="rel-card-link">Lire le règlement Disque / Javelot / Marteau →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Fiches Pédagogiques · Athlétisme</div>
                            <h3>📘 Comment Construire une Fiche de Séance d'Athlétisme en EPS (Lancer du Poids en Translation, Sprint &amp; Saut en Longueur)</h3>
                            <p>Méthodologie complète et exemples prêts à l'emploi de situations d'apprentissage avec critères de réalisation, critères de réussite et variables didactiques.</p>
                        </div>
                        <a href="article-fiche-seance-athletisme-eps.html" class="rel-card-link">Voir les fiches séances Athlétisme →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Fiches ATD · Concours CRMEF</div>
                            <h3>📐 Ressources ATD Toutes APS (Athlétisme, Gymnastique &amp; Sports Collectifs) — Spécial Écrit &amp; Oral CRMEF</h3>
                            <p>Fiches synthétiques d'Analyse et Traitement Didactique des APS scolaires au Maroc conformes aux OP 2007 et OP 2009.</p>
                        </div>
                        <a href="ressources-atd.html" class="rel-card-link">Accéder aux ressources ATD →</a>
                    </article>

                    <article class="rel-card">
                        <div>
                            <div class="rel-card-kicker">Évaluation EPS · OP 2007 &amp; 2009</div>
                            <h3>📋 Guide de l'Évaluation en EPS au Maroc : Pondération 12/3/5 (Collège) et 14/3/3 (Lycée), Produit vs Processus</h3>
                            <p>Comprendre l'articulation entre la note de performance chiffrée (Produit /6 ou /7) et la maîtrise de la chaîne cinétique (Processus /6 ou /7).</p>
                        </div>
                        <a href="evaluation-eps.html" class="rel-card-link">Ouvrir le dossier Évaluation EPS →</a>
                    </article>
                </div>
            </div>
        </section>
    </main>

    <!-- ====================================================================== -->
    <!-- JAVASCRIPT ENGINE : STUDIO 24 CYCLES / 240 FICHES + CALCULATEUR POIDS  -->
    <!-- ====================================================================== -->
    <script>
    (function() {{
        // 1. SCHOOL LEVELS METADATA (OP 2009 Collège & OP 2007 Lycée)
        var SCHOOL_LEVELS = {{
            "1AC": {{
                label: "1ère Année Collège (1AC)",
                op: "Orientations Pédagogiques 2009 (Collège)",
                ponderation: "Motricité : 12 pts (6 Produit + 6 Processus) · Connaissances : 3 pts · Attitudes & Sécurité : 5 pts (/20)",
                masses: "Filles : 2 kg ou 3 kg · Garçons : 3 kg",
                oti: "L'élève de 1ère AC doit pouvoir acquérir une motricité correcte et sécurisée lui permettant de s'adapter aux exigences des milieux stables (cercle et secteur de lancer).",
                otc: "Pousser un engin adapté (2 kg / 3 kg) d'une seule main depuis le cou (sans le lancer comme une balle) en départ de face puis de profil à l'arrêt, dans l'axe du secteur de 34,92°, tout en respectant strictement les règles d'or de sécurité."
            }},
            "2AC": {{
                label: "2ème Année Collège (2AC)",
                op: "Orientations Pédagogiques 2009 (Collège)",
                ponderation: "Motricité : 12 pts (6 Produit + 6 Processus) · Connaissances : 3 pts · Attitudes & Sécurité : 5 pts (/20)",
                masses: "Filles : 3 kg · Garçons : 3 kg ou 4 kg",
                oti: "L'élève de 2ème AC doit pouvoir ajuster son énergie physique et la maîtriser pour fournir l'effort adapté et produire la meilleure performance possible.",
                otc: "Pousser le poids (3 kg / 4 kg) à partir d'une station de profil fléchie avec vissage-dévissage du tronc sur le bassin, en transférant la poussée de la jambe arrière vers la jambe avant bloquée à un angle d'envol haut (~40°)."
            }},
            "3AC": {{
                label: "3ème Année Collège (3AC)",
                op: "Orientations Pédagogiques 2009 (Collège)",
                ponderation: "Motricité : 12 pts (6 Produit + 6 Processus) · Connaissances : 3 pts · Attitudes & Sécurité : 5 pts (/20)",
                masses: "Filles : 3 kg · Garçons : 4 kg",
                oti: "L'élève de 3ème AC doit pouvoir mobiliser ses ressources bioénergétiques et biomécaniques pour réaliser une performance optimale mesurable dans le cadre d'un concours codifié.",
                otc: "Enchaîner un élan en pas chassé rasant à travers le cercle (Ø 2,135 m) avec une reprise en double appui (« position de force ») et une poussée explosive complète Jambes-Bassin-Tronc-Bras sans mordre le butoir et en sortant par l'arrière."
            }},
            "TC": {{
                label: "Tronc Commun (TC)",
                op: "Orientations Pédagogiques 2007 (Lycée Qualifiant)",
                ponderation: "Habiletés Motrices : 14 pts (7 Produit + 7 Processus) · Connaissances : 3 pts · Comportement : 3 pts (/20)",
                masses: "Filles : 3 kg · Garçons : 4 kg (ou 5 kg)",
                oti: "L'élève du Tronc Commun doit pouvoir maîtriser les composantes biomécaniques de la chaîne cinétique afin d'augmenter la vitesse d'éjection et le chemin de lancement.",
                otc: "Réaliser un lancer du poids en translation (pas chassé rasant ou départ semi-dorsal) sans rupture de rythme entre la traversée du cercle et la poussée finale, en maintenant le poids collé au cou et en projetant à ~40°."
            }},
            "1BAC": {{
                label: "1ère Année Baccalauréat (1Bac)",
                op: "Orientations Pédagogiques 2007 (Lycée Qualifiant)",
                ponderation: "Habiletés Motrices : 14 pts (7 Produit + 7 Processus) · Connaissances : 3 pts · Comportement : 3 pts (/20)",
                masses: "Filles : 3 kg (ou 4 kg) · Garçons : 5 kg",
                oti: "L'élève de 1ère Bac doit pouvoir optimiser son rendement moteur en coordonnant vitesse de translation, mise en tension torsionnelle et blocage de l'appui avant.",
                otc: "Exécuter un lancer en translation dorsale (style O'Brien) ou pas chassé dynamique en conservant le retard des épaules sur le bassin à la reprise de double appui, suivi d'un dévissage explosif sur jambe avant bloquée et d'un rattrapage équilibré."
            }},
            "2BAC": {{
                label: "2ème Année Baccalauréat (2Bac & Bac Sport)",
                op: "Orientations Pédagogiques 2007 (Examen National Bac Sport)",
                ponderation: "Habiletés Motrices : 14 pts (7 Produit + 7 Processus) · Connaissances : 3 pts · Comportement : 3 pts (/20)",
                masses: "Filles : 3 kg (ou 4 kg) · Garçons : 5 kg (Officiel Bac)",
                oti: "L'élève de 2ème Bac doit pouvoir concevoir et réaliser un projet individuel de performance sur un concours officiel de 3 essais en mobilisant de façon optimale la chaîne cinétique complète.",
                otc: "Réaliser sur 3 essais réglementaires sa performance maximale au lancer du poids (5 kg G / 3-4 kg F) en enchaînant un élan dorsal rasant, une reprise d'appui active en double appui, une sommation des vitesses Jambes-Bassin-Tronc-Bras à 38°–41° et une sortie arrière contrôlée."
            }}
        }};

        // 2. PRACTICE LEVELS METADATA (4 Levels)
        var PRACTICE_LEVELS = {{
            "N1": {{
                title: "Niveau 1 — Débutant (Jet de bras isolé / Poids décollé du cou)",
                diag: "Les élèves tiennent le poids dans la paume de la main, le décollent du cou pendant l'élan pour le « jeter comme une balle de handball », gardent les jambes raides sans flexion et plongent le buste en avant en mordant le butoir.",
                obj: "Construire le « poussé » réglementaire d'une seule main depuis le creux du cou/menton (coude dégagé à 45°), mobiliser la flexion-extension des jambes et respecter le protocole de sécurité et la sortie arrière.",
                org: "4 cercles parallèles orientés dans le même sens · Engins allégés ou médecine-balls 2 kg puis poids 3/4 kg · Fil tendu à 2,50 m devant le butoir · Foulard coincé sous le menton."
            }},
            "N2": {{
                title: "Niveau 2 — Débrouillé (Poussé à l'arrêt de profil / Trajectoire plate)",
                diag: "Les élèves gardent le poids collé au cou à l'arrêt de profil, mais dissocient l'élan de la poussée (arrêt net au milieu du cercle), n'utilisent pas le vissage du tronc et poussent trop bas (< 30°) sans bloquer la jambe avant.",
                obj: "Allonger le chemin de lancement par une mise en tension torsionnelle (retard des épaules sur le bassin), bloquer fermement la jambe avant (« levier de butée ») et redresser l'angle d'envol vers 40°.",
                org: "Travail en départ de profil puis pas chassé rasant · Latte ou plot bas au centre du cercle pour imposer un déplacement rasant · Élastique tendu à 2,75 m à 2 m devant le butoir."
            }},
            "N3": {{
                title: "Niveau 3 — Confirmé (Translation continue & Position de Force)",
                diag: "Les élèves enchaînent un pas chassé ou un sursaut dorsal et atteignent la position de double appui, mais ouvrent parfois les épaules trop tôt pendant la traversée du cercle ou manquent de vitesse dans le rattrapage final.",
                obj: "Maintenir les épaules fermées (face à l'arrière) pendant toute la traversée rasante du cercle, accélérer le rythme d'appuis « 1… 2-3 ! » (droite-gauche vif) et inverser les appuis après le fouetté des doigts.",
                org: "Cercles réglementaires Ø 2,135 m avec butoir 10 cm · Zones cibles de distance matérialisées par des arcs de plots à 7m, 8,5m, 10m et 11,5m dans le secteur de 34,92°."
            }},
            "N4": {{
                title: "Niveau 4 — Élite / ASS (Optimisation Balistique O'Brien / Rotation)",
                diag: "Élèves performants maîtrisant la translation dorsale O'Brien (ou la rotation), cherchant à maximiser la vitesse d'éjection v₀ (> 10 m/s) et la régularité sur un concours officiel de 3 à 6 essais sans aucun mordu.",
                obj: "Optimiser la vitesse de reprise du pied droit au centre du cercle, l'explosivité du dévissage bassin-épaules, le fouetté final des doigts à 39°–41° et la gestion stratégique des 3 essais du concours Bac / ASS.",
                org: "Conditions officielles World Athletics (RT 32-33) · Chronomètre 60s par essai · Jury complet d'élèves (Chef juge au cercle avec drapeaux Blanc/Rouge, juge à l'impact, juges au décamètre)."
            }}
        }};

        // 3. 10 SESSIONS STRUCTURE GENERATOR
        var SESSION_TEMPLATES = [
            {{
                num: 1,
                title: "Séance 1 — Évaluation Diagnostique, Sécurité d'Atelier & Découverte du « Poussé »",
                theme: "Diagnostic initial sur 3 essais + Intégration des règles d'or de sécurité et du poussé depuis le cou (RT 33.1)",
                echauffement: "Footing 2 tours + mobilisation cervicale, épaules, coudes, poignets/doigts + 10 lancers de médecine-ball (2 kg) à deux mains au coup de sifflet.",
                fondamentale: "Atelier 1 : Passage par vagues de 4 lanceurs aux 3 coups de sifflet (1: Entrée cercle ; 2: Tir ; 3: Mesure & retour en marchant). Atelier 2 : Concours diagnostique de 3 essais (1 essai de face à l'arrêt + 2 essais avec déplacement libre) observés par un binôme (distance + respect du poids au cou et sortie arrière).",
                critRealisation: "Poser le poids à la base des doigts (pas dans la paume), le coller dans le creux du cou sous le menton, coude levé à 45°, et pousser vers le haut et l'avant sans jamais reculer la main derrière l'épaule.",
                critReussite: "100% de respect des commandements de sécurité au sifflet ; au moins 2 essais sur 3 validés (drapeau blanc : poussé du cou + sortie par la moitié arrière) et constitution des groupes de niveau.",
                bilan: "Retour au calme, étirements pectoraux/triceps/épaules et explication de la différence biomécanique et réglementaire entre « lancer » et « pousser »."
            }},
            {{
                num: 2,
                title: "Séance 2 — Du Jet de Bras au Poussé Global (Tenue de l'Engin & Action des Jambes)",
                theme: "Fixation du poids au cou/menton et mobilisation de la poussée des membres inférieurs (Jambes → Bras)",
                echauffement: "Activation cardio + rotations articulaires complètes + squats sautés légers et poussés verticaux de médecine-ball vers le haut.",
                fondamentale: "Situation 1 (Départ de face pieds parallèles) : fléchir les deux genoux, garder un foulard coincé entre le poids et le cou, puis pousser explosivement dans le sol pour projeter au-dessus d'un fil tendu à 2,50 m. Situation 2 : même exercice en départ décalé (pied gauche devant contre le butoir, pied droit en retrait fléchi).",
                critRealisation: "Garder le foulard coincé contre le cou jusqu'au moment où les jambes sont totalement tendues ; pousser le sol avec les cuisses AVANT de déplier le bras lanceur.",
                critReussite: "Réussir 4 lancers consécutifs sur 5 où le foulard ne tombe qu'au moment de l'extension finale du bras et où l'engin franchit le fil tendu à 2,50 m.",
                bilan: "Feedback sur la sensation de poussée partant des pieds et vérification de la tenue du poids sur les métacarpes."
            }},
            {{
                num: 3,
                title: "Séance 3 — Station de Profil, Chemin de Lancement & Vissage Tronc-Bassin",
                theme: "Allonger le chemin de lancement (L) et créer la pré-tension torsionnelle (retard des épaules sur le bassin)",
                echauffement: "Échauffement général + exercices de dissociation bassin/épaules avec bâton sur les épaules + lancers de médecine-ball en rotation latérale.",
                fondamentale: "Situation en départ de profil à l'arrêt (« Position de Force ») : pied droit au centre du cercle fléchi, pied gauche près du butoir. L'élève tourne ses épaules vers l'arrière du cercle (en regardant un plot placé à 3 m derrière le cercle) tout en gardant le genou droit fléchi, puis dévisse dans l'ordre : Genou droit → Bassin face au secteur → Épaules → Bras.",
                critRealisation: "Aligner verticalement « menton - genou droit - pointe de pied droit » au départ ; initier le mouvement par la rotation-poussée du pied et de la hanche droite avant de tourner les épaules.",
                critReussite: "Gagner au moins +0,60 m à +0,80 m par rapport au lancer de face de la séance 2 grâce à l'allongement du chemin de lancement et au vissage du tronc.",
                bilan: "Analyse comparée par les observateurs de la distance obtenue avec et sans vissage des épaules."
            }},
            {{
                num: 4,
                title: "Séance 4 — Le Levier de Blocage Avant & l'Angle d'Envol Optimal (38° à 41°)",
                theme: "Construire la butée ferme sur la jambe avant et redresser la trajectoire de sortie",
                echauffement: "Mise en train + gammes d'appuis avec blocage sec sur 1 pied + lancers de médecine-ball par-dessus un fil haut.",
                fondamentale: "Dispositif du « Fil d'Or à 40° » : un élastique est tendu à 2,75 m de hauteur à 2,00 m devant le butoir. L'élève part de profil fléchi, pousse sur sa jambe arrière et BLOQUE brusquement sa jambe avant tendue contre la face intérieure du butoir (comme une perche de saut) pour faire monter son bassin et projeter le poids AU-DESSUS de l'élastique.",
                critRealisation: "Tendre complètement la jambe avant au moment du dévissage du buste (ne jamais plier le genou avant ni casser le buste en deux vers le sol) ; finir sur la pointe des pieds, bras tendu à 40° et regard vers le haut.",
                critReussite: "Franchir l'élastique à 40° sur au moins 4 essais sur 5 tout en terminant grand et équilibré derrière le butoir.",
                bilan: "Démonstration à l'aide du calculateur balistique de la perte de distance causée par un tir plat (< 30°)."
            }},
            {{
                num: 5,
                title: "Séance 5 — Initiation à l'Élan : Le Pas Chassé Rasant à Travers le Cercle",
                theme: "Acquérir une vitesse initiale de translation sans perdre la position de force",
                echauffement: "Échauffement complet + traversées du cercle à vide en pas chassés rasants au rythme sonore du professeur (« 1… 2-3 ! »).",
                fondamentale: "Départ à l'arrière du cercle de profil : exécuter un pas chassé rasant rapide (au-dessus d'une latte posée au sol, sans sauter en l'air !) pour atterrir au centre du cercle en double appui fléchi (« 2-3 : droite-gauche »), en gardant impérativement les épaules fermées vers l'arrière jusqu'à la pose du pied gauche au butoir.",
                critRealisation: "Glisser les pieds au ras du sol pendant le pas chassé ; poser le pied droit au centre du cercle PUIS immédiatement le pied gauche contre l'intérieur du butoir avant de déclencher le dévissage.",
                critReussite: "Enchaîner le pas chassé et la poussée sans temps d'arrêt au milieu du cercle sur 4 essais sur 5, avec un gain de distance de +0,50 m par rapport au lancer sans élan.",
                bilan: "Correction du défaut classique du saut vertical pendant le pas chassé qui écrase l'élève à la réception."
            }},
            {{
                num: 6,
                title: "Séance 6 — La Translation Dorsale (Style O'Brien) : Groupé-Dégroupé Rasant",
                theme: "Passer du départ de profil au départ de dos (O'Brien) pour maximiser le chemin d'accélération",
                echauffement: "Activation + équilibres dynamiques sur 1 jambe (arabesque) + sursauts dorsaux à vide sur ligne droite.",
                fondamentale: "Apprentissage progressif du sursaut dorsal O'Brien (spécial 3AC confirmés et Lycée TC/1Bac/2Bac) : 1) Départ dos à la zone de chute à l'arrière du cercle ; 2) Groupé du genou libre derrière le mollet d'appui ; 3) Extension-projection de la jambe libre vers le butoir combinée à un griffé rasant du talon d'appui vers le centre du cercle ; 4) Reprise en position de force épaules encore de dos.",
                critRealisation: "Garder le regard fixé sur un repère situé à 3 m derrière le cercle pendant toute la glissade dorsale ; atterrir sur l'avant-pied droit fléchi au centre exact du cercle.",
                critReussite: "Réussir 3 translations dorsales sur 5 où les épaules sont encore orientées de dos au moment précis où le pied droit touche le centre du cercle.",
                bilan: "Comparaison vidéo / observation par pairs entre l'ouverture précoce des épaules et le maintien du retard torsionnel."
            }},
            {{
                num: 7,
                title: "Séance 7 — Rythme d'Appuis Accéléré (« 1… 2-3 ! ») & Liaison Élan-Poussée",
                theme: "Supprimer le temps mort entre la reprise d'appui au centre du cercle et l'explosion finale",
                echauffement: "Échauffement spécifique + ateliers pliométriques bas + rythme sonore au tambourin / sifflet.",
                fondamentale: "Travail sur la continuité cinématique : l'élève place un repère visuel au centre du cercle et un au butoir. L'observateur juge uniquement la rapidité du « 2-3 » (intervalle entre le contact du pied droit au centre et du pied gauche au butoir) et l'enchaînement immédiat de la poussée de la hanche droite.",
                critRealisation: "Accélérer la fin de l'élan (le deuxième temps est deux fois plus rapide que le premier : « LENT… VITE-VITE ! ») ; fouetter les doigts en fin de poussée avec le pouce orienté vers le bas après le lâcher.",
                critReussite: "Zéro arrêt au milieu du cercle sur 4 essais sur 5 + atteinte de la zone cible de son groupe de niveau (+0,80 m vs lancer arrêté).",
                bilan: "Synthèse sur la sommation des vitesses segmentaires (vitesse d'élan + vitesse de rotation + vitesse d'extension)."
            }},
            {{
                num: 8,
                title: "Séance 8 — Inversion des Appuis (Rattrapage) & Sortie Contrôlée par l'Arrière (RT 32.17)",
                theme: "Pousser à 100% d'intensité jusqu'au bout des doigts sans mordre le butoir",
                echauffement: "Échauffement complet + exercices de saut avec changement de pied d'appui sur place.",
                fondamentale: "Beaucoup d'élèves retiennent leur poussée par peur de mordre le butoir. Exercice du « Rattrapage-Gel » : dès que le poids quitte les doigts à 40°, l'élève remplace instantanément son pied gauche (au butoir) par son pied droit en fléchissant le genou droit et en abaissant son centre de gravité, reste figé 3 secondes jusqu'au Drapeau Blanc du juge, puis sort derrière les lignes de 75 cm.",
                critRealisation: "Accompagner le poids le plus loin possible vers le haut-avant puis permuter immédiatement les appuis (pied droit vient remplacer pied gauche contre l'intérieur du butoir) sans jamais toucher le DESSUS du butoir.",
                critReussite: "0 essai mordu sur 5 lancers réalisés à intensité maximale (100%), avec sortie réglementaire par la moitié arrière validée par le juge.",
                bilan: "Rappel des 5 causes d'essai nul (RT 32.14 à 32.17) et des signaux officiels des juges."
            }},
            {{
                num: 9,
                title: "Séance 9 — Concours Blanc Réglementaire (3 Essais) & Formation du Jury Officiel",
                theme: "Simulation complète de l'épreuve sommative / Bac Sport avec rotation des rôles d'officiels",
                echauffement: "Échauffement autonome dirigé par les chefs de groupe (12 min : cardio, articulaire, médecine-ball + 1 essai de réglage dans le cercle).",
                fondamentale: "Organisation d'un concours officiel en poules de 6 à 8 élèves : chaque élève dispose de 3 essais (60 secondes max par essai). Rotation sur les 4 rôles d'officiels : 1) Chef Juge au Cercle (vérifie le poussé du cou, le butoir et la sortie arrière → Drapeau Blanc / Rouge) ; 2) Juge à la Chute (plante la fiche au bord de l'empreinte le plus proche du centre) ; 3) Juge au Décamètre (tend le ruban par le centre du cercle et lit au bord intérieur au cm inférieur) ; 4) Secrétaire de concours.",
                critRealisation: "Assurer un 1er essai « de sécurité » validé (à 90% d'intensité), puis rechercher l'explosivité maximale sur les 2ème et 3ème essais.",
                critReussite: "Au moins 2 essais mesurés sur 3 (pas de « zéro » éliminatoire) + maîtrise parfaite de la mesure passant par le centre du cercle.",
                bilan: "Vérification des feuilles de concours, calcul des notes provisoires (Produit + Processus) et conseils individualisés."
            }},
            {{
                num: 10,
                title: "Séance 10 — Évaluation Sommative Officielle (/20 — OP 2009 Collège & OP 2007 Lycée/Bac)",
                theme: "Concours officiel de 3 essais + Évaluation de la chaîne cinétique, des connaissances et du jugement",
                echauffement: "Échauffement standardisé autonome (12 min) + 2 essais d'échauffement contrôlés au sifflet.",
                fondamentale: "Passage par groupes officiels sur 3 essais réglementaires (masses officielles : 3kg/4kg au Collège ; 3kg/4kg Filles et 5kg Garçons au Lycée/Bac). La meilleure des 3 performances validées donne la note Produit (/6 au Collège, /7 au Lycée), complétée par la grille d'observation du Processus moteur (/6 ou /7), le QCM oral/écrit des connaissances (/3) et la tenue des rôles de juge et de sécurité (/5 ou /3).",
                critRealisation: "Mobiliser l'ensemble de la chaîne cinétique Jambes-Bassin-Tronc-Bras avec un angle d'envol de 38°–41° et une sortie arrière contrôlée.",
                critReussite: "Validation de la compétence attendue du niveau scolaire et attribution de la note finale sur 20.",
                bilan: "Communication des résultats, bilan du cycle et liaison avec les autres familles athlétiques."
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
                        '<td style="width:16%;font-weight:700;color:#006233;">' + st.critReussite + '<br><button type="button" onclick="selectSessionNumber(' + st.num + ')" style="margin-top:0.35rem;padding:0.2rem 0.5rem;background:#991b1b;color:#fff;border:none;border-radius:5px;font-size:0.7rem;font-weight:800;cursor:pointer;">Voir Fiche S' + st.num + ' →</button></td>' +
                        '</tr>';
                }}

                container.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top">' +
                            '<span>Royaume du Maroc · Ministère de l\\'Éducation Nationale, du Préscolaire et des Sports</span>' +
                            '<span>' + s.op + '</span>' +
                        '</div>' +
                        '<div class="a4-doc-title">PROJET PRÉVISIONNEL DE CYCLE — LANCER DU POIDS (' + s.label.toUpperCase() + ')</div>' +
                        '<div style="text-align:center;font-size:0.8rem;font-weight:800;color:#006233;">' + p.title + ' · Masses réglementaires : ' + s.masses + '</div>' +
                    '</div>' +
                    '<table class="a4-meta-table">' +
                        '<tr>' +
                            '<th>APS Support</th><td><strong>Lancer du Poids (Athlétisme)</strong> — Cercle Ø 2,135 m · Butoir H = 10 cm · Secteur 34,92°</td>' +
                            '<th>Niveau Scolaire</th><td><strong>' + s.label + '</strong> (' + s.masses + ')</td>' +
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
                        '<p style="margin:0;"><strong>Compétence Attendue en Lancer du Poids (OTC) :</strong> ' + s.otc + '</p>' +
                    '</div>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th>N°</th>' +
                                '<th>Objectif &amp; Thème de Séance</th>' +
                                '<th>Situation Fondamentale &amp; Organisation Sécurisée</th>' +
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
                        '<div class="a4-doc-title">FICHE DE PRÉPARATION DE SÉANCE N°' + sess.num + ' / 10 — LANCER DU POIDS</div>' +
                        '<div style="text-align:center;font-size:0.82rem;font-weight:800;color:#006233;">' + s.label + ' · ' + p.title + '</div>' +
                    '</div>' +
                    '<table class="a4-meta-table">' +
                        '<tr>' +
                            '<th>Titre de la Séance</th><td><strong>' + sess.title + '</strong></td>' +
                            '<th>Durée &amp; Effectif</th><td>55 à 60 min · 36 à 42 élèves (4 ateliers parallèles)</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<th>Thème Principal</th><td>' + sess.theme + '</td>' +
                            '<th>Matériel &amp; Sécurité</th><td>' + p.org + ' · Masses : <strong>' + s.masses + '</strong></td>' +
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
                                '<td><strong>1. Partie Introductive<br>(12 à 15 min)</strong></td>' +
                                '<td><strong>Prise en main &amp; Échauffement Spécifique Lancer :</strong><br>' + sess.echauffement + '<br><em>Vérification des tenues, rappel de l\\'interdiction absolue d\\'entrer dans le secteur sans coup de sifflet.</em></td>' +
                                '<td>• Mobiliser nuque, épaules, coudes, poignets et doigts.<br>• Aligner les ateliers de médecine-ball sur une seule ligne de tir.</td>' +
                                '<td>• Rythme cardiaque et articulaire prêt.<br>• Zéro lancer hors commandement au sifflet.</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>2. Partie Fondamentale<br>(30 à 35 min)</strong></td>' +
                                '<td><strong>Situation d\\'Apprentissage de Référence :</strong><br>' + sess.fondamentale + '<br><br><strong>Organisation sécurisée :</strong> ' + p.org + '</td>' +
                                '<td><strong>Critères de réalisation :</strong><br>' + sess.critRealisation + '<br><br><strong>Variables didactiques :</strong><br>• Simplifier : départ arrêté de profil ou médecine-ball 2 kg.<br>• Complexifier : élan en translation dorsale (O\\'Brien) et fil haut à 40°.</td>' +
                                '<td><strong>Critères de réussite :</strong><br>' + sess.critReussite + '</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>3. Partie Finale<br>(8 à 10 min)</strong></td>' +
                                '<td><strong>Retour au calme, Bilan &amp; Rangement :</strong><br>' + sess.bilan + '</td>' +
                                '<td>• Étirements passifs courts des épaules, pectoraux, triceps et lombaires.<br>• Rangement des poids en marchant.</td>' +
                                '<td>• Verbalisation par les élèves des règles d\\'action de la chaîne cinétique.<br>• Annonce du thème de la séance suivante.</td>' +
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
                '.a4-doc-title {{ font-size: 14pt; font-weight: bold; color: #991b1b; margin: 4px 0; }}' +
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
            var fname = "ProfEPS-Lancer-Poids-" + currentState.level + "-" + currentState.practice + "-" +
                        (targetMode === "cycle" ? "Projet-Cycle-10-Seances" : "Fiche-Seance-S" + currentState.sessionNum);
            exportHtmlBlock(htmlInner, fname, format, fname);
            if (targetMode !== prevMode) {{
                currentState.mode = prevMode;
                renderStudioA4();
            }}
        }};

        window.exportPoidsATD = function(format) {{
            var el = document.getElementById("poidsATDExportableContent");
            if (!el) return;
            var header = '<div class="a4-header-banner"><div class="a4-doc-title">ANALYSE ET TRAITEMENT DIDACTIQUE (ATD) — LANCER DU POIDS EN EPS AU MAROC</div><div>Référentiel OP 2009 (Collège), OP 2007 (Lycée) &amp; Règles Techniques 32-33 World Athletics · ProfEPS.ma</div></div>';
            exportHtmlBlock(header + el.innerHTML, "ProfEPS-ATD-Lancer-du-Poids-EPS-Maroc", format, "ATD Lancer du Poids EPS Maroc");
        }};

        // ==================================================================
        // 4. BALLISTIC & SECTOR 34.92° CALCULATOR ENGINE (VOLET 2)
        // ==================================================================
        function calcBallisticRange(v0, angleDeg, h0) {{
            var g = 9.81;
            var rad = angleDeg * Math.PI / 180.0;
            var vx = v0 * Math.cos(rad);
            var vy = v0 * Math.sin(rad);
            var disc = vy * vy + 2 * g * h0;
            if (disc < 0) return 0;
            var tFlight = (vy + Math.sqrt(disc)) / g;
            return vx * tFlight;
        }}

        function calcOptimalAngle(v0, h0) {{
            var g = 9.81;
            // cos(2*theta_opt) = (g*h0) / (v0^2 + g*h0) -> sin(theta_opt) = 1 / sqrt(2 + 2*g*h0/v0^2)
            var s = 1.0 / Math.sqrt(2.0 + (2.0 * g * h0) / (v0 * v0));
            return Math.asin(s) * 180.0 / Math.PI;
        }}

        function getBaremeNote(dist, cat) {{
            // Thresholds for [20, 18, 16, 14, 12, 10, 8]
            var thresholds = {{
                "BAC_G_5KG": [11.50, 10.80, 10.10, 9.40, 8.70, 8.00, 7.20],
                "BAC_F_3KG": [8.50, 7.90, 7.30, 6.70, 6.10, 5.50, 4.80],
                "BAC_F_4KG": [7.60, 7.10, 6.50, 6.00, 5.50, 4.90, 4.30],
                "COL_G_4KG": [9.80, 9.10, 8.40, 7.70, 7.00, 6.30, 5.50],
                "COL_F_3KG": [7.80, 7.20, 6.60, 6.00, 5.40, 4.80, 4.20]
            }};
            var t = thresholds[cat] || thresholds["BAC_G_5KG"];
            if (dist >= t[0]) return {{ note20: "20 / 20", noteProd: "7,0 / 7 (ou 6/6)" }};
            if (dist >= t[1]) return {{ note20: "18 / 20", noteProd: "6,5 / 7 (ou 5,5/6)" }};
            if (dist >= t[2]) return {{ note20: "16 / 20", noteProd: "6,0 / 7 (ou 5,0/6)" }};
            if (dist >= t[3]) return {{ note20: "14 / 20", noteProd: "5,0 / 7 (ou 4,25/6)" }};
            if (dist >= t[4]) return {{ note20: "12 / 20", noteProd: "4,25 / 7 (ou 3,5/6)" }};
            if (dist >= t[5]) return {{ note20: "10 / 20", noteProd: "3,5 / 7 (ou 3,0/6)" }};
            if (dist >= t[6]) return {{ note20: "08 / 20", noteProd: "2,75 / 7 (ou 2,5/6)" }};
            return {{ note20: "06 / 20", noteProd: "2,0 / 7 (ou 2,0/6)" }};
        }}

        window.setPoidsAngle = function(ang) {{
            var el = document.getElementById("calcAngle");
            if (el) {{
                el.value = ang;
                updatePoidsCalculator();
            }}
        }};

        window.updatePoidsCalculator = function() {{
            var v0 = parseFloat(document.getElementById("calcV0").value) || 9.6;
            var angle = parseFloat(document.getElementById("calcAngle").value) || 40;
            var h0 = parseFloat(document.getElementById("calcH0").value) || 1.90;
            var cat = document.getElementById("calcCategory").value || "BAC_G_5KG";
            var rayon = parseFloat(document.getElementById("calcSectorRayon").value) || 10;

            var dist = calcBallisticRange(v0, angle, h0);
            var optAngle = calcOptimalAngle(v0, h0);
            var maxDistAtOpt = calcBallisticRange(v0, optAngle, h0);
            var lossAngle = Math.max(0, maxDistAtOpt - dist);
            var corde = (rayon * 0.6).toFixed(2);
            var bareme = getBaremeNote(dist, cat);

            var kpiStrip = document.getElementById("poidsLiveKpis");
            if (kpiStrip) {{
                kpiStrip.innerHTML =
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#991b1b;">' + dist.toFixed(2).replace('.', ',') + ' m</span>' +
                        '<span class="kpi-lbl">Portée Balistique Théorique (D)</span>' +
                    '</div>' +
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#006233;">' + optAngle.toFixed(1).replace('.', ',') + '°</span>' +
                        '<span class="kpi-lbl">Angle Optimal Exact (Max = ' + maxDistAtOpt.toFixed(2).replace('.', ',') + ' m)</span>' +
                    '</div>' +
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#b45309;">-' + lossAngle.toFixed(2).replace('.', ',') + ' m</span>' +
                        '<span class="kpi-lbl">Perte liée à l\\'angle (' + angle + '° vs ' + optAngle.toFixed(1).replace('.', ',') + '°)</span>' +
                    '</div>' +
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#1e40af;">' + bareme.note20 + '</span>' +
                        '<span class="kpi-lbl">Note Barème (' + bareme.noteProd + ')</span>' +
                    '</div>' +
                    '<div class="calc-kpi-box">' +
                        '<span class="kpi-val" style="color:#0f766e;">' + corde.replace('.', ',') + ' m</span>' +
                        '<span class="kpi-lbl">Corde Secteur 34,92° à R = ' + rayon + ' m</span>' +
                    '</div>';
            }}

            // Build comparison table across angles [26°, 32°, 36°, 40°, 45°, 52°] and speeds
            var anglesList = [26, 32, 36, 40, 45, 52];
            var rows = "";
            for (var i = 0; i < anglesList.length; i++) {{
                var a = anglesList[i];
                var dCur = calcBallisticRange(v0, a, h0);
                var dPlus1 = calcBallisticRange(v0 + 1.0, a, h0);
                var bNote = getBaremeNote(dCur, cat);
                var isOpt = (a === 40);
                rows += '<tr' + (isOpt ? ' style="background:#f0fdf4;font-weight:800;"' : '') + '>' +
                    '<td><strong>' + a + '°</strong> ' + (a < 33 ? '(Tir trop plat)' : (a === 40 ? '★ Zone Optimale (38°–41°)' : (a > 48 ? '(Tir en cloche)' : '(Correct)'))) + '</td>' +
                    '<td><strong>' + dCur.toFixed(2).replace('.', ',') + ' m</strong></td>' +
                    '<td>' + (dCur - maxDistAtOpt).toFixed(2).replace('.', ',') + ' m</td>' +
                    '<td style="color:#006233;font-weight:800;">' + dPlus1.toFixed(2).replace('.', ',') + ' m (+' + (dPlus1 - dCur).toFixed(2).replace('.', ',') + ' m)</td>' +
                    '<td><strong>' + bNote.note20 + '</strong> (' + bNote.noteProd + ')</td>' +
                    '</tr>';
            }}

            var tblWrap = document.getElementById("poidsComparisonTableContainer");
            if (tblWrap) {{
                tblWrap.innerHTML =
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th>Angle d\\'Envol (θ)</th>' +
                                '<th>Portée à v₀ = ' + v0.toFixed(1).replace('.', ',') + ' m/s (h₀ = ' + h0.toFixed(2).replace('.', ',') + ' m)</th>' +
                                '<th>Écart vs Angle Optimal (' + optAngle.toFixed(1).replace('.', ',') + '°)</th>' +
                                '<th>Portée si Chaîne Cinétique Active (v₀ + 1 m/s = ' + (v0 + 1).toFixed(1).replace('.', ',') + ' m/s)</th>' +
                                '<th>Équivalence Barème EPS Maroc</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' + rows + '</tbody>' +
                    '</table>' +
                    '<table class="a4-table" style="margin-top:0.75rem;">' +
                        '<thead>' +
                            '<tr>' +
                                '<th colspan="6">📐 Table Géométrique de Tracé du Secteur Officiel de 34,92° sur le Terrain (Sans Rapporteur — Triangle Isocèle RT 32.9)</th>' +
                            '</tr>' +
                            '<tr>' +
                                '<th>Rayon depuis le Centre du Cercle (R)</th>' +
                                '<th>R = 5,00 m</th>' +
                                '<th>R = 8,00 m</th>' +
                                '<th>R = 10,00 m (Standard EPS)</th>' +
                                '<th>R = 15,00 m</th>' +
                                '<th>R = 20,00 m (World Athletics)</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr>' +
                                '<td><strong>Écartement (Corde = 0,6 × R) entre les 2 lignes blanches</strong></td>' +
                                '<td><strong>3,00 m</strong></td>' +
                                '<td><strong>4,80 m</strong></td>' +
                                '<td style="background:#fef2f2;color:#991b1b;font-weight:900;">6,00 m</td>' +
                                '<td><strong>9,00 m</strong></td>' +
                                '<td style="background:#f0fdf4;color:#006233;font-weight:900;">12,00 m</td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }}
        }};

        window.exportBalistiqueTable = function(format) {{
            var wrap = document.getElementById("poidsPrintableTableWrapper");
            if (!wrap) return;
            var header = '<div class="a4-header-banner"><div class="a4-doc-title">TABLE BALISTIQUE LANCER DU POIDS &amp; TRACÉ GÉOMÉTRIQUE DU SECTEUR 34,92° (EPS MAROC)</div></div>';
            exportHtmlBlock(header + wrap.innerHTML, "ProfEPS-Table-Balistique-Secteur-Lancer-Poids", format, "Table Balistique Lancer du Poids");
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
                for (var i = 1; i <= 12; i++) {{
                    emptyRows += '<tr>' +
                        '<td style="text-align:center;font-weight:700;">' + i + '</td>' +
                        '<td></td>' +
                        '<td style="text-align:center;">G / F</td>' +
                        '<td></td><td></td><td></td>' +
                        '<td style="background:#f8fafc;font-weight:800;"></td>' +
                        '<td style="text-align:center;">☐ Oui ☐ Non</td>' +
                        '<td style="text-align:center;">☐ Oui ☐ Non</td>' +
                        '<td style="text-align:center;">☐ Oui ☐ Non</td>' +
                        '<td></td>' +
                        '</tr>';
                }}
                box.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top"><span>Royaume du Maroc · MENPS · EPS</span><span>Fiche Officielle de Concours (3 Essais) &amp; Observation Biomécanique</span></div>' +
                        '<div class="a4-doc-title">FEUILLE DE CONCOURS LANCER DU POIDS (3 ESSAIS) &amp; OBSERVATION DE LA CHAÎNE CINÉTIQUE</div>' +
                        '<div style="font-size:0.8rem;font-weight:700;color:#334155;">Classe : .................... · Masse de l\\'engin : ☐ 3 kg ☐ 4 kg ☐ 5 kg · Date : ....../....../202.. · Professeur : ............................</div>' +
                    '</div>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th style="width:4%;">N°</th>' +
                                '<th style="width:20%;">Nom &amp; Prénom du Lanceur</th>' +
                                '<th style="width:6%;">Sexe</th>' +
                                '<th style="width:9%;">Essai 1 (m)</th>' +
                                '<th style="width:9%;">Essai 2 (m)</th>' +
                                '<th style="width:9%;">Essai 3 (m)</th>' +
                                '<th style="width:10%;">Meilleur Jet Retenu</th>' +
                                '<th style="width:10%;">Poids Collé au Cou ?</th>' +
                                '<th style="width:10%;">Chaîne J-B-T-B + 40° ?</th>' +
                                '<th style="width:10%;">Sortie Arrière OK ?</th>' +
                                '<th style="width:8%;">Note /20</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' + emptyRows + '</tbody>' +
                    '</table>' +
                    '<div class="a4-oti-box" style="margin-top:0.5rem;">' +
                        '<strong>Code de notation des essais (RT 32-33) :</strong> Inscrire la distance au centimètre inférieur (ex: <strong>9,45 m</strong>) si Drapeau Blanc · Inscrire <strong>« X »</strong> si Essai Nul (Drapeau Rouge : poids décollé du cou, dessus du butoir touché, chute sur la ligne de 34,92° ou sortie avant) · Inscrire <strong>« - »</strong> si Impasse.' +
                    '</div>';
            }} else if (g === "college") {{
                box.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top"><span>Royaume du Maroc · MENPS · Collège (OP 2009)</span><span>Pondération Officielle : 12 pts Motricité + 3 pts Connaissances + 5 pts Attitudes = /20</span></div>' +
                        '<div class="a4-doc-title">GRILLE D\\'ÉVALUATION SOMMATIVE COLLÈGE (1AC · 2AC · 3AC) — LANCER DU POIDS</div>' +
                        '<div style="font-size:0.8rem;font-weight:800;color:#006233;">Masses officielles Collège : Filles = 3,0 kg (2 kg en 1AC) · Garçons = 4,0 kg (3 kg en 1AC/2AC)</div>' +
                    '</div>' +
                    '<h4 style="margin:0.4rem 0;color:#991b1b;font-size:0.9rem;">1. Barème de Performance Chiffrée — Note PRODUIT (/6 points) en Collège (Meilleur des 3 essais)</h4>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th>Note Produit (/6 pts)</th>' +
                                '<th>1AC Garçons (3 kg)</th>' +
                                '<th>1AC Filles (2/3 kg)</th>' +
                                '<th>2AC Garçons (3/4 kg)</th>' +
                                '<th>2AC Filles (3 kg)</th>' +
                                '<th>3AC Garçons (4 kg)</th>' +
                                '<th>3AC Filles (3 kg)</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr><td><strong>6,0 / 6 pts (Excellent)</strong></td><td>≥ 7,80 m</td><td>≥ 6,20 m</td><td>≥ 8,80 m</td><td>≥ 7,00 m</td><td><strong>≥ 9,80 m</strong></td><td><strong>≥ 7,80 m</strong></td></tr>' +
                            '<tr><td><strong>5,0 / 6 pts (Très Bien)</strong></td><td>7,00 – 7,79 m</td><td>5,50 – 6,19 m</td><td>7,90 – 8,79 m</td><td>6,30 – 6,99 m</td><td><strong>8,80 – 9,79 m</strong></td><td><strong>6,90 – 7,79 m</strong></td></tr>' +
                            '<tr><td><strong>4,0 / 6 pts (Bien)</strong></td><td>6,20 – 6,99 m</td><td>4,80 – 5,49 m</td><td>7,00 – 7,89 m</td><td>5,50 – 6,29 m</td><td><strong>7,80 – 8,79 m</strong></td><td><strong>6,00 – 6,89 m</strong></td></tr>' +
                            '<tr><td><strong>3,0 / 6 pts (Moyen)</strong></td><td>5,40 – 6,19 m</td><td>4,10 – 4,79 m</td><td>6,10 – 6,99 m</td><td>4,70 – 5,49 m</td><td><strong>6,80 – 7,79 m</strong></td><td><strong>5,10 – 5,99 m</strong></td></tr>' +
                            '<tr><td><strong>2,0 / 6 pts (Faible)</strong></td><td>4,50 – 5,39 m</td><td>3,40 – 4,09 m</td><td>5,20 – 6,09 m</td><td>4,00 – 4,69 m</td><td><strong>5,80 – 6,79 m</strong></td><td><strong>4,20 – 5,09 m</strong></td></tr>' +
                            '<tr><td><strong>1,0 / 6 pts (Insuffisant)</strong></td><td>&lt; 4,50 m</td><td>&lt; 3,40 m</td><td>&lt; 5,20 m</td><td>&lt; 4,00 m</td><td><strong>&lt; 5,80 m</strong></td><td><strong>&lt; 4,20 m</strong></td></tr>' +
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
                                '<td><strong>Processus Technique : Chaîne Cinétique &amp; Élan (/6 pts)</strong></td>' +
                                '<td>Jette avec le bras seul à l\\'arrêt, décolle parfois le poids du cou, jambes raides et trajectoire basse (&lt; 30°).</td>' +
                                '<td>Pousse réglementairement depuis le cou en départ de profil avec flexion-extension des jambes, mais léger arrêt après le pas chassé.</td>' +
                                '<td><strong>Pas chassé rasant fluide, reprise en double appui (« position de force »), vissage/dévissage Jambes-Bassin-Tronc-Bras à ~40° et sortie arrière équilibrée.</strong></td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>Connaissances Conceptuelles &amp; Règlement (/3 pts)</strong></td>' +
                                '<td><strong>1 / 3 pt :</strong> Connaît uniquement l\\'interdiction de lancer comme une balle.</td>' +
                                '<td><strong>2 / 3 pts :</strong> Connaît les 5 causes d\\'essai nul (cou, dessus du butoir, secteur, sortie arrière).</td>' +
                                '<td><strong>3 / 3 pts :</strong> Maîtrise le règlement RT 32-33 (Ø 2,135m, 34,92°, mesure par le centre) et les facteurs biomécaniques (v₀, 40°).</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>Attitudes, Sécurité d\\'Or &amp; Rôles de Juge (/5 pts)</strong></td>' +
                                '<td><strong>1 à 2 / 5 pts :</strong> Passif dans les rôles d\\'observateur ou nécessite des rappels à l\\'ordre sur la ligne de sécurité.</td>' +
                                '<td><strong>3 à 4 / 5 pts :</strong> Respecte strictement les 3 coups de sifflet et participe à la mesure au décamètre.</td>' +
                                '<td><strong>5 / 5 pts :</strong> Exemplaire sur la sécurité, juge autonome au cercle (Drapeaux Blanc/Rouge) et à la lecture au cm inférieur.</td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }} else if (g === "lycee") {{
                box.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top"><span>Royaume du Maroc · MENPS · Lycée Qualifiant &amp; Bac Sport (OP 2007)</span><span>Pondération Officielle : 14 pts Motricité (7 Produit + 7 Processus) + 3 pts Connaissances + 3 pts Comportement = /20</span></div>' +
                        '<div class="a4-doc-title">GRILLE SOMMATIVE LYCÉE (TC · 1BAC · 2BAC) &amp; BARÈME OFFICIEL BAC SPORT — LANCER DU POIDS</div>' +
                        '<div style="font-size:0.8rem;font-weight:800;color:#991b1b;">Masses officielles Bac Maroc : Garçons = 5,000 kg (4 kg en TC) · Filles = 3,000 kg (ou 4,000 kg selon l\\'AREF)</div>' +
                    '</div>' +
                    '<h4 style="margin:0.4rem 0;color:#991b1b;font-size:0.9rem;">1. Barème Officiel Chiffré Lycée &amp; Bac Sport Maroc — Note PRODUIT (/7 pts en Cycle EPS ou /20 au Bac Libre)</h4>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th>Note Bac Libre (/20)</th>' +
                                '<th>Note Produit Cycle (/7 pts)</th>' +
                                '<th>TC Garçons (4 kg)</th>' +
                                '<th>1Bac Garçons (5 kg)</th>' +
                                '<th>2Bac Garçons (5 kg — Bac)</th>' +
                                '<th>2Bac Filles (3 kg — Bac)</th>' +
                                '<th>2Bac Filles (4 kg — Bac)</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr><td><strong>20 / 20</strong></td><td><strong>7,0 / 7 pts</strong></td><td>≥ 11,00 m</td><td>≥ 10,80 m</td><td style="background:#fef2f2;font-weight:900;color:#991b1b;">≥ 11,50 m</td><td style="background:#f0fdf4;font-weight:900;color:#006233;">≥ 8,50 m</td><td>≥ 7,60 m</td></tr>' +
                            '<tr><td><strong>18 / 20</strong></td><td><strong>6,5 / 7 pts</strong></td><td>10,30 m</td><td>10,10 m</td><td><strong>10,80 m</strong></td><td><strong>7,90 m</strong></td><td>7,10 m</td></tr>' +
                            '<tr><td><strong>16 / 20</strong></td><td><strong>6,0 / 7 pts</strong></td><td>9,60 m</td><td>9,40 m</td><td><strong>10,10 m</strong></td><td><strong>7,30 m</strong></td><td>6,50 m</td></tr>' +
                            '<tr><td><strong>14 / 20</strong></td><td><strong>5,0 / 7 pts</strong></td><td>8,90 m</td><td>8,70 m</td><td><strong>9,40 m</strong></td><td><strong>6,70 m</strong></td><td>6,00 m</td></tr>' +
                            '<tr><td><strong>12 / 20</strong></td><td><strong>4,25 / 7 pts</strong></td><td>8,20 m</td><td>8,00 m</td><td><strong>8,70 m</strong></td><td><strong>6,10 m</strong></td><td>5,50 m</td></tr>' +
                            '<tr><td><strong>10 / 20</strong></td><td><strong>3,5 / 7 pts</strong></td><td>7,50 m</td><td>7,30 m</td><td><strong>8,00 m</strong></td><td><strong>5,50 m</strong></td><td>4,90 m</td></tr>' +
                            '<tr><td><strong>08 / 20</strong></td><td><strong>2,75 / 7 pts</strong></td><td>6,80 m</td><td>6,60 m</td><td><strong>7,20 m</strong></td><td><strong>4,80 m</strong></td><td>4,30 m</td></tr>' +
                            '<tr><td><strong>06 / 20</strong></td><td><strong>2,0 / 7 pts</strong></td><td>&lt; 6,80 m</td><td>&lt; 6,60 m</td><td><strong>&lt; 7,20 m</strong></td><td><strong>&lt; 4,80 m</strong></td><td>&lt; 4,30 m</td></tr>' +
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
                                '<td><strong>1. Élan en Translation &amp; Reprise en Double Appui (/2,5 pts)</strong></td>' +
                                '<td>Lancer sans élan ou saut vertical avec arrêt complet au milieu du cercle.</td>' +
                                '<td>Pas chassé rasant mais ouverture précoce de la ligne d\\'épaules avant la pose du pied gauche.</td>' +
                                '<td><strong>Sursaut dorsal O\\'Brien (ou pas chassé rasant rapide), rythme « 1… 2-3 ! » vif et maintien du retard des épaules sur le bassin.</strong></td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>2. Sommation des Vitesses (Chaîne J-B-T-B) &amp; Angle 40° (/2,5 pts)</strong></td>' +
                                '<td>Action isolée du bras lanceur, jambe avant fléchie qui s\\'affaisse, tir plat (&lt; 30°).</td>' +
                                '<td>Poussée des jambes présente mais dévissage simultané sans fouetté final des doigts.</td>' +
                                '<td><strong>Poussée-vissage jambe arrière → blocage ferme jambe avant → dévissage explosif tronc → poussé final du cou à 38°–41°.</strong></td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>3. Rattrapage (Inversion d\\'Appuis) &amp; Régularité (/2,0 pts)</strong></td>' +
                                '<td>2 essais mordus sur 3 ou retenue de la poussée par peur de sortir.</td>' +
                                '<td>Reste dans le cercle sans inversion complète des pieds (2 essais validés sur 3).</td>' +
                                '<td><strong>Inversion explosive des appuis contre l\\'intérieur du butoir et sortie contrôlée par la moitié arrière (3 essais sur 3 maîtrisés).</strong></td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }} else {{
                box.innerHTML =
                    '<div class="a4-header-banner">' +
                        '<div class="a4-header-top"><span>Royaume du Maroc · MENPS · Évaluation Adaptée</span><span>Élève Inapte Partiel / Dispensé Pratique · Jury Officiel Lancer du Poids</span></div>' +
                        '<div class="a4-doc-title">GRILLE D\\'ÉVALUATION DE L\\'ÉLÈVE DISPENSÉ / JUGE OFFICIEL AU CERCLE &amp; À LA MESURE (/20)</div>' +
                        '<div style="font-size:0.8rem;font-weight:700;color:#334155;">Nom &amp; Prénom : ................................................ · Classe : ............ · Rôle : Chef Juge au Cercle &amp; Juge Décamètre</div>' +
                    '</div>' +
                    '<table class="a4-table">' +
                        '<thead>' +
                            '<tr>' +
                                '<th style="width:26%;">Compétence Évaluée</th>' +
                                '<th style="width:14%;">Barème</th>' +
                                '<th style="width:42%;">Indicateurs de Réussite sur le Terrain</th>' +
                                '<th style="width:18%;">Note Attribuée</th>' +
                            '</tr>' +
                        '</thead>' +
                        '<tbody>' +
                            '<tr>' +
                                '<td><strong>1. Commandement du Protocole de Sécurité d\\'Or</strong></td>' +
                                '<td><strong>/ 5 points</strong></td>' +
                                '<td>Fait respecter la ligne d\\'attente à 4 m derrière le cercle, vérifie qu\\'aucun élève n\\'est dans le secteur avant de donner le signal de tir et interdit tout retour du poids par jet.</td>' +
                                '<td>........ / 5 pts</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>2. Jugement Officiel au Cercle (RT 32 &amp; RT 33)</strong></td>' +
                                '<td><strong>/ 5 points</strong></td>' +
                                '<td>Contrôle les 4 critères au cercle : 1) Poids collé au cou ; 2) Pas de contact sur le DESSUS du butoir/cercle (intérieur autorisé) ; 3) Impact dans le secteur 34,92° (lignes exclues) ; 4) Sortie en équilibre par la moitié arrière → Lève Drapeau Blanc ou Rouge.</td>' +
                                '<td>........ / 5 pts</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>3. Procédure Officielle de Mesure au Décamètre (RT 32.19)</strong></td>' +
                                '<td><strong>/ 5 points</strong></td>' +
                                '<td>Plante le zéro sur le bord de l\\'empreinte le plus proche du centre, fait passer le ruban exactement par le CENTRE du cercle (1,0675 m) et lit la performance au bord intérieur du butoir au cm inférieur.</td>' +
                                '<td>........ / 5 pts</td>' +
                            '</tr>' +
                            '<tr>' +
                                '<td><strong>4. Diagnostic Biomécanique &amp; Tenue de la Feuille de Concours</strong></td>' +
                                '<td><strong>/ 5 points</strong></td>' +
                                '<td>Identifie le défaut principal du camarade (poids décollé, tir plat, absence de blocage avant) et tient la feuille des 3 essais sans erreur pour déterminer le classement final.</td>' +
                                '<td>........ / 5 pts</td>' +
                            '</tr>' +
                            '<tr style="background:#f1f5f9;font-weight:900;">' +
                                '<td colspan="3" style="text-align:right;">TOTAL ÉVALUATION ÉLÈVE DISPENSÉ / JUGE OFFICIEL LANCER DU POIDS :</td>' +
                                '<td>........ / 20</td>' +
                            '</tr>' +
                        '</tbody>' +
                    '</table>';
            }}
        }}

        window.exportEvaluationGrid = function(format) {{
            var box = document.getElementById("gridPreviewContainer");
            if (!box) return;
            var fname = "ProfEPS-Grille-Lancer-Poids-" + currentState.gridType;
            exportHtmlBlock(box.innerHTML, fname, format, fname);
        }};

        // Initial render on page load
        document.addEventListener("DOMContentLoaded", function() {{
            selectSchoolLevel(currentState.level);
            updatePoidsCalculator();
            renderEvaluationGrid();

            // Check hash to open specific volet
            var h = (window.location.hash || "").replace("#", "");
            if (h && document.getElementById(h)) {{
                switchVolet(h);
            }}
        }});

        // Immediate init in case DOM is already parsed
        selectSchoolLevel(currentState.level);
        updatePoidsCalculator();
        renderEvaluationGrid();
    }})();
    </script>

{footer}
</body>
</html>
'''

    out_path = os.path.join(PUBLIC_DIR, "aps-lancer-poids-eps-maroc.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html_content)
    print(f"[SILO LANCER DU POIDS OK] Created {out_path}")


def update_hub_silos_blog_index_sitemap():
    # 1. Update /public/hub-aps-sports-eps-maroc.html
    hub_path = os.path.join(PUBLIC_DIR, "hub-aps-sports-eps-maroc.html")
    if os.path.exists(hub_path):
        with open(hub_path, "r", encoding="utf-8") as f:
            hhtml = f.read()

        if "aps-lancer-poids-eps-maroc.html" not in hhtml:
            poids_featured_section = '''
        <!-- SILO MODÈLE N°8 : LANCER DU POIDS (STUDIO COMPLET ACTIF) -->
        <section class="featured-silo-banner" aria-label="Silo Complet N°8 : Lancer du Poids en EPS" style="background:linear-gradient(135deg,#0f172a 0%,#334155 55%,#991b1b 100%);margin-top:1.5rem;">
            <div>
                <span class="featured-silo-kicker">🏋️ Silo Complet N°8 Actif · 1AC à 2Bac × 4 Niveaux + Calculateur Balistique &amp; Secteur 34,92°</span>
                <h2 class="featured-silo-title">Page Spéciale Lancer du Poids : Studio Cycles &amp; Fiches (Visionneuse A4 Pro), Calculateur Balistique &amp; Secteur 34,92°, ATD, Barèmes 3kg/4kg/5kg &amp; Sécurité</h2>
                <p class="featured-silo-desc">
                    Le huitième silo complet du portail est en ligne : <strong>Calculateur balistique (portée, angle 40°, vitesse) &amp; tracé du secteur 34,92°</strong>, <strong>introduction + ATD Lancer du Poids</strong>, <strong>Studio interactif des 6 niveaux scolaires (1AC → 2Bac) × 4 niveaux de pratique</strong> avec aperçu A4 et téléchargement <strong>Word (.doc) et PDF</strong>, plus les <strong>barèmes officiels 3kg/4kg/5kg (/20)</strong> et le protocole de sécurité d'or.
                </p>
                <div class="featured-silo-actions">
                    <a href="aps-lancer-poids-eps-maroc.html" class="btn-silo-primary" style="color:#991b1b;">🏋️ Ouvrir le Silo Complet Lancer du Poids →</a>
                    <a href="aps-lancer-poids-eps-maroc.html#volet-calculateur-balistique" class="btn-silo-secondary">🧮 Calculateur Balistique &amp; 34,92°</a>
                    <a href="aps-lancer-poids-eps-maroc.html#volet-grilles" class="btn-silo-secondary">📊 Barèmes 3kg / 4kg / 5kg (/20)</a>
                </div>
            </div>
            <div class="featured-silo-Matrix">
                <h4>⚡ Accès Direct par Niveau Scolaire (Lancer du Poids)</h4>
                <div class="level-mini-grid">
                    <a href="aps-lancer-poids-eps-maroc.html?level=1AC#volet-studio" class="level-item">1ère AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Poussé du cou (2/3kg)</span></a>
                    <a href="aps-lancer-poids-eps-maroc.html?level=2AC#volet-studio" class="level-item">2ème AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Profil &amp; Vissage (3/4kg)</span></a>
                    <a href="aps-lancer-poids-eps-maroc.html?level=3AC#volet-studio" class="level-item">3ème AC<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Pas Chassé &amp; Blocage</span></a>
                    <a href="aps-lancer-poids-eps-maroc.html?level=TC#volet-studio" class="level-item">Tronc Commun<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Chaîne J-B-T-B</span></a>
                    <a href="aps-lancer-poids-eps-maroc.html?level=1BAC#volet-studio" class="level-item">1ère Bac<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Translation O'Brien</span></a>
                    <a href="aps-lancer-poids-eps-maroc.html?level=2BAC#volet-studio" class="level-item">2ème Bac<br><span style="font-size:0.7rem;font-weight:600;color:#64748b;">Concours 5kg G / 3kg F</span></a>
                </div>
                <div style="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;color:#991b1b;">
                    <a href="aps-lancer-poids-eps-maroc.html#volet-calculateur-balistique">🧮 Calculateur Balistique &amp; 34,92°</a>
                    <a href="aps-lancer-poids-eps-maroc.html#volet-grilles">📊 Barèmes 3kg / 4kg / 5kg</a>
                </div>
            </div>
        </section>
'''
            hhtml = hhtml.replace(
                "<!-- GRILLE DE TOUTES LES APS PAR FAMILLE -->",
                poids_featured_section + "\n        <!-- GRILLE DE TOUTES LES APS PAR FAMILLE -->",
                1
            )

            old_poids_card = '''            <!-- 8. LANCER DU POIDS -->
            <article class="aps-card" data-aps-family="athletisme">
                <div>
                    <div class="aps-card-kicker">Athlétisme · Lancers · OP 2007/2009</div>
                    <h3 class="aps-card-title">🏋️ Lancer du Poids (دفع الجلة)</h3>
                    <p class="aps-card-desc">Chaîne cinétique (jambes-tronc-bras), angle d'envol (40°), sécurité de l'atelier, cercle de 2,135m, masses réglementaires (3kg, 4kg, 5kg) et barèmes officiels sur 20.</p>
                    <ul class="aps-links-list">
                        <li><a href="article-lancer-poids-eps.html"><span>📘 Guide Didactique Lancer du Poids en EPS</span> <span>→</span></a></li>
                        <li><a href="reglement-lancer-poids-athletisme-bac-eps.html"><span>⚖️ Règlement Officiel Lancer du Poids &amp; Jury Bac</span> <span>→</span></a></li>
                        <li><a href="article-baremes-bac-sport-maroc-officiels-libres.html"><span>📊 Barèmes Officiels Poids Garçons &amp; Filles (/20)</span> <span>→</span></a></li>
                        <li><a href="ressources-atd.html"><span>📐 Fiche ATD Athlétisme — Lancer du Poids</span> <span>→</span></a></li>
                    </ul>
                </div>
                <div class="aps-card-footer">
                    <a href="article-lancer-poids-eps.html" class="aps-btn-main">Dossier Lancer du Poids →</a>
                    <a href="article-baremes-bac-sport-maroc-officiels-libres.html" class="aps-btn-alt">Barèmes /20</a>
                </div>
            </article>'''

            new_poids_card = '''            <!-- 8. LANCER DU POIDS -->
            <article class="aps-card" data-aps-family="athletisme" style="border-color:#991b1b;border-width:2px;">
                <div>
                    <div class="aps-card-kicker" style="color:#991b1b;">Athlétisme · Lancers · Studio Complet Actif</div>
                    <h3 class="aps-card-title">🏋️ Lancer du Poids (دفع الجلة)</h3>
                    <p class="aps-card-desc">Silo complet Lancer du Poids (3kg/4kg/5kg) : Calculateur balistique &amp; secteur 34,92°, ATD officiel, 24 cycles et 240 fiches (1AC à 2Bac × 4 niveaux), barèmes (/20) et sécurité d'or.</p>
                    <ul class="aps-links-list">
                        <li><a href="aps-lancer-poids-eps-maroc.html#volet-studio"><span>⚡ Studio Cycles &amp; Fiches (1AC → 2Bac · PDF/Word)</span> <span>→</span></a></li>
                        <li><a href="aps-lancer-poids-eps-maroc.html#volet-calculateur-balistique"><span>🧮 Calculateur Balistique (40°) &amp; Secteur 34,92°</span> <span>→</span></a></li>
                        <li><a href="aps-lancer-poids-eps-maroc.html#volet-grilles"><span>📊 Barèmes Officiels 3kg / 4kg / 5kg &amp; Grilles (/20)</span> <span>→</span></a></li>
                        <li><a href="aps-lancer-poids-eps-maroc.html#volet-atd"><span>📐 ATD Lancer du Poids &amp; Chaîne Cinétique</span> <span>→</span></a></li>
                    </ul>
                </div>
                <div class="aps-card-footer">
                    <a href="aps-lancer-poids-eps-maroc.html" class="aps-btn-main" style="background:#991b1b;">Ouvrir la Page Spéciale Lancer du Poids →</a>
                </div>
            </article>'''

            hhtml = hhtml.replace(old_poids_card, new_poids_card)
            with open(hub_path, "w", encoding="utf-8") as f:
                f.write(hhtml)
            print("[HUB APS OK] Updated /public/hub-aps-sports-eps-maroc.html with Lancer du Poids Complete Silo.")

    # 2. Add Lancer du Poids cross-link in sticky nav of existing silos
    for silo_file in [
        "aps-handball-eps-maroc.html",
        "aps-basketball-eps-maroc.html",
        "aps-volleyball-eps-maroc.html",
        "aps-football-eps-maroc.html",
        "aps-gymnastique-sol-eps-maroc.html",
        "aps-course-vitesse-relais-eps-maroc.html",
        "aps-course-duree-demi-fond-eps-maroc.html"
    ]:
        s_path = os.path.join(PUBLIC_DIR, silo_file)
        if os.path.exists(s_path):
            with open(s_path, "r", encoding="utf-8") as f:
                s_html = f.read()
            if "aps-lancer-poids-eps-maroc.html" not in s_html:
                s_html = s_html.replace(
                    '<a href="hub-aps-sports-eps-maroc.html" style="font-size:',
                    '<a href="aps-lancer-poids-eps-maroc.html" style="font-size:0.78rem;font-weight:800;color:#475569;">🏋️ Poids</a>\n                <a href="hub-aps-sports-eps-maroc.html" style="font-size:'
                )
                with open(s_path, "w", encoding="utf-8") as f:
                    f.write(s_html)

    # 3. Update /public/blog.html with the new Silo Lancer du Poids card
    blog_path = os.path.join(PUBLIC_DIR, "blog.html")
    if os.path.exists(blog_path):
        with open(blog_path, "r", encoding="utf-8") as f:
            bhtml = f.read()

        if "aps-lancer-poids-eps-maroc.html" not in bhtml:
            poids_blog_card = '''                <!-- Silo Complet Lancer du Poids : aps-lancer-poids-eps-maroc.html -->
                <article class="article-card" data-category="aps">
                    <div class="article-visual article-aps">
                        <span class="category-badge category-aps">🏋️ Studio Lancer du Poids &amp; Calculateur 40°</span>
                        <div class="article-icon">
                            <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#991b1b" stroke-width="2.2"/><path d="M7 17L17 7M13 7h4v4" stroke="#006233" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                    </div>
                    <div class="article-content">
                        <h3 class="article-title">Silo Lancer du Poids en EPS au Maroc (1AC à 2Bac) : Calculateur Balistique &amp; Secteur 34,92°, ATD, 24 Cycles &amp; 240 Fiches (PDF/Word) + Barèmes 3kg/4kg/5kg (/20)</h3>
                        <p class="article-excerpt">Page spéciale Lancer du Poids tout-en-un : Calculateur balistique (portée, angle 40°, vitesse) et tracé du secteur 34,92°, ATD complet, visionneuse A4 pro des cycles et fiches (1AC à 2Bac × 4 niveaux) en Word/PDF, barèmes officiels et sécurité d'or.</p>
                        <div class="article-footer">
                            <span class="article-date">4 Novembre 2026 · Calculateur + PDF/Word</span>
                            <a href="aps-lancer-poids-eps-maroc.html" class="read-more">Ouvrir le Studio Lancer du Poids →</a>
                        </div>
                    </div>
                </article>'''

            marker = '<div class="articles-grid" id="articlesGrid">'
            bhtml = bhtml.replace(marker, marker + "\n" + poids_blog_card, 1)
            bhtml = bhtml.replace('<h3>Tous <span class="theme-count" id="count-all">142</span></h3>', '<h3>Tous <span class="theme-count" id="count-all">143</span></h3>')
            bhtml = bhtml.replace('<span class="articles-count" id="articlesCount">142 articles</span>', '<span class="articles-count" id="articlesCount">143 articles</span>')
            bhtml = bhtml.replace('<h3>Activités Sportives <span class="theme-count" id="count-aps">31</span></h3>', '<h3>Activités Sportives <span class="theme-count" id="count-aps">32</span></h3>')

            with open(blog_path, "w", encoding="utf-8") as f:
                f.write(bhtml)
            print("[BLOG OK] Added Silo Lancer du Poids card to /public/blog.html.")

    # 4. Update /public/index.html (and mirror to /index.html) so the APS Studio Banner highlights all 8 Complete Silos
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
  <section aria-label="Portail des APS : 8 Studios Complets (Lancer du Poids, Course de Durée/VMA, Vitesse/Relais, Gymnastique, Football/Futsal, Volley, Basket & Handball)" style="max-width:1140px;margin:1.75rem auto;padding:1.5rem;background:linear-gradient(135deg,#f0fdf4 0%,#ffffff 50%,#fff1f2 100%);border:2px solid #006233;border-radius:18px;box-shadow:0 8px 22px rgba(15,23,42,0.06);">
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:1rem;">
      <div>
        <span style="display:inline-block;font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#ffffff;background:#006233;padding:0.22rem 0.7rem;border-radius:999px;">🏟️ Nouveau · 8 Studios APS Complets (1AC → 2Bac × 4 Niveaux)</span>
        <h2 style="margin:0.35rem 0 0;font-size:1.22rem;font-weight:900;color:#0f172a;">Portail des APS : Lancer du Poids, Durée &amp; VMA, Vitesse &amp; Relais, Gymnastique au Sol, Foot/Futsal, Volley, Basket &amp; Handball (ATD, 24 Cycles, 240 Fiches Word/PDF &amp; Grilles /20)</h2>
      </div>
      <a href="hub-aps-sports-eps-maroc.html" style="font-size:0.84rem;font-weight:800;color:#006233;text-decoration:underline;">Ouvrir le Portail de Toutes les APS →</a>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:0.65rem;">
      <a href="aps-lancer-poids-eps-maroc.html" style="display:flex;flex-direction:column;justify-content:space-between;padding:0.85rem;background:#ffffff;border:2px solid #475569;border-radius:12px;text-decoration:none;">
        <span style="font-size:0.7rem;font-weight:800;color:#991b1b;margin-bottom:0.2rem;">🏋️ Nouveau · Lancer du Poids</span>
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
        loc = "https://profeps.ma/aps-lancer-poids-eps-maroc.html"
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
            print("[SITEMAP OK] Added aps-lancer-poids-eps-maroc.html to /public/sitemap.xml.")


if __name__ == "__main__":
    create_lancer_poids_silo_page()
    update_hub_silos_blog_index_sitemap()
    print("=== SILO COMPLET LANCER DU POIDS GENERATED SUCCESSFULLY ===")
