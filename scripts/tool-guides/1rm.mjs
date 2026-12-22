export default {
  slug: 'calculateur-1rm-force-maximale',
  updated: '2026-12-22',
  updatedLabel: '22 décembre 2026',
  sections: [
    { id: 'principe', h2: 'Estimer la force maximale sans charge maximale', html: `
<p>Le <strong>1RM</strong> (une répétition maximale) est la charge la plus lourde qu’on peut soulever une seule fois sur un exercice, avec une technique correcte. C’est la référence qui permet de doser les charges d’un programme de musculation : on travaille à 70 % ou à 85 % du 1RM selon l’objectif.</p>
<p>Mesurer directement le 1RM est long et risqué : il faut monter progressivement jusqu’à l’échec, ce qui est déconseillé pour des élèves et des débutants. Le calculateur l’<strong>estime</strong> à partir d’une série sous-maximale : la charge soulevée et le nombre de répétitions réalisées jusqu’à la fatigue. C’est la méthode recommandée en milieu scolaire.</p>` },
    { id: 'formules', h2: 'Les trois formules du calculateur', html: `
<ul>
<li><strong>Epley</strong> : 1RM = charge × (1 + répétitions ÷ 30)</li>
<li><strong>Brzycki</strong> : 1RM = charge × 36 ÷ (37 − répétitions)</li>
<li><strong>Lombardi</strong> : 1RM = charge × répétitions<sup>0,1</sup></li>
</ul>
<p>Exemple avec 60 kg soulevés 8 fois : Epley donne 76 kg, Brzycki 74,5 kg et Lombardi 73,9 kg. Le calculateur affiche la <strong>moyenne des trois</strong>, environ 74,8 kg, pour lisser les écarts propres à chaque formule. Ces écarts sont faibles entre 2 et 10 répétitions et augmentent au-delà : c’est pourquoi on conseille une série de 3 à 10 répétitions pour l’estimation.</p>` },
    { id: 'charges', h2: 'Lire le tableau des charges', html: `
<p>Sous les résultats, un tableau convertit le 1RM estimé en charges de travail, du 50 % au 100 %, avec le nombre de répétitions qu’on peut généralement réaliser à chaque pourcentage et l’objectif associé :</p>
<table><thead><tr><th>Zone</th><th>% du 1RM</th><th>Répétitions (repère)</th><th>Objectif</th></tr></thead><tbody>
<tr><td>Force maximale</td><td>95 à 100 %</td><td>1 à 2</td><td>Recrutement maximal (sportifs confirmés)</td></tr>
<tr><td>Force</td><td>85 à 90 %</td><td>4 à 6</td><td>Gain de force</td></tr>
<tr><td>Hypertrophie</td><td>70 à 80 %</td><td>8 à 12</td><td>Volume musculaire</td></tr>
<tr><td>Endurance de force</td><td>60 à 65 %</td><td>15 à 20</td><td>Résistance à la fatigue</td></tr>
<tr><td>Technique</td><td>50 %</td><td>environ 25</td><td>Apprentissage, échauffement</td></tr>
</tbody></table>
<p>Ces repères varient selon l’exercice, le niveau et la fatigue : ils servent de point de départ, à ajuster après les premières séances.</p>` },
    { id: 'eps', h2: 'En EPS : musculation au lycée', html: `
<p>Au lycée, la musculation se travaille surtout pour <strong>apprendre à construire un programme</strong> adapté à un objectif personnel (forme, sport pratiqué, santé). Le calculateur aide l’élève à passer d’un objectif à des charges concrètes :</p>
<ol>
<li>Apprendre d’abord la technique de l’exercice à charge légère (50 % ou moins) ;</li>
<li>réaliser une série test de 8 à 10 répétitions avec une charge qui permet de garder une technique parfaite ;</li>
<li>estimer le 1RM avec le calculateur, puis choisir la zone de travail selon le projet ;</li>
<li>noter charges, séries et ressentis dans un carnet d’entraînement et réévaluer toutes les 3 à 4 semaines.</li>
</ol>
<p class="tg-box">Chez les jeunes et les débutants, la priorité est la <strong>qualité du geste</strong> : dos neutre, amplitude complète, respiration contrôlée, présence d’un partenaire qui pare. Aucun test à charge maximale ne doit être fait sans encadrement.</p>
<p>Pour doser l’intensité d’une séance, la <a href="/formule-karvonen-zones-cardiaques-fc-reserve.html">méthode de Karvonen</a> fait le même travail pour l’effort cardio-respiratoire. Voir aussi le <a href="/hub-outils-sport-performance.html">hub des outils sportifs</a> et l’<a href="/article-echauffement-eps.html">échauffement en EPS</a>.</p>` },
    { id: 'erreurs', h2: 'Erreurs fréquentes à éviter', html: `
<ul>
<li><strong>Tricher sur la technique</strong> pour ajouter une répétition : le chiffre obtenu surestime la force réelle et les charges de travail seront trop lourdes.</li>
<li><strong>Arrêter la série trop tôt</strong> : si l’élève aurait pu faire trois répétitions de plus, l’estimation sous-évalue son 1RM. La série test doit aller jusqu’à la fatigue, sans aller jusqu’à l’échec dangereux.</li>
<li><strong>Tester à froid</strong> : faites toujours une ou deux séries d’échauffement légères avant la série test.</li>
<li><strong>Comparer deux exercices</strong> : un 1RM au développé couché ne dit rien du squat. Chaque exercice a son propre 1RM.</li>
<li><strong>Garder les mêmes charges pendant des mois</strong> : réévaluez régulièrement, surtout en début de pratique où les progrès sont rapides.</li>
</ul>` },
  ],
  faq: [
    ['Combien de répétitions faire pour une bonne estimation ?', 'Entre 3 et 10 répétitions menées jusqu’à la fatigue, avec une technique correcte. Au-delà de 10, l’estimation devient moins précise.'],
    ['Le calculateur marche-t-il pour tous les exercices ?', 'Il donne de bons repères sur les exercices polyarticulaires (développé couché, squat, tirage). Sur les petits groupes musculaires, les formules surestiment souvent le 1RM.'],
    ['Faut-il refaire l’estimation régulièrement ?', 'Oui, toutes les 3 à 4 semaines d’entraînement : la force progresse vite chez les débutants et les charges doivent suivre.'],
  ],
};
