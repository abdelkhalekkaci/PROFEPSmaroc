export default {
  slug: 'chronometre-minuteur-eps',
  updated: '2026-12-22',
  updatedLabel: '22 décembre 2026',
  sections: [
    { id: 'deux-outils', h2: 'Deux outils pour la séance d’EPS', html: `
<p>Cette page réunit les deux chronomètres dont un professeur d’EPS a besoin au quotidien. Le <strong>chronomètre multi-coureurs</strong> relève les temps de toute une classe à partir d’un départ commun. Le <strong>minuteur d’intervalles</strong> rythme les séances d’intermittent, de circuit training ou de renforcement avec des signaux sonores, pour que le professeur puisse observer les élèves au lieu de regarder sa montre.</p>
<p>Les deux fonctionnent dans le navigateur, sur téléphone, tablette ou ordinateur, sans installation ni compte.</p>` },
    { id: 'multi', h2: 'Le chronomètre multi-coureurs', html: `
<h3>Préparer la liste</h3>
<p>Dans le champ « Coureurs », collez les noms des élèves, un par ligne, ou tapez simplement un nombre : l’outil crée alors « Coureur 1 », « Coureur 2 », etc. Un bouton apparaît pour chaque coureur. Sur un téléphone, de grands boutons se touchent facilement même en marchant le long de la piste.</p>
<h3>Pendant la course</h3>
<ol>
<li>Touchez <strong>Départ</strong> au moment du signal : le chronomètre général démarre.</li>
<li>À chaque passage d’un élève sur la ligne, touchez son bouton : le temps de passage s’ajoute sous son nom. Sur une course en plusieurs tours, touchez-le à chaque tour pour obtenir tous les temps intermédiaires.</li>
<li>À la fin, touchez <strong>CSV</strong> : le fichier « temps.csv » contient une ligne par élève avec tous ses temps, prêt à ouvrir dans un tableur.</li>
</ol>
<h3>Exemples d’utilisation</h3>
<ul>
<li><strong>Demi-fond</strong> : relever les temps au tour d’un 800 m ou d’un 1 000 m et vérifier la régularité de l’allure.</li>
<li><strong>Course de durée</strong> : contrôler qu’un élève tient le temps au tour prévu pour son pourcentage de VMA.</li>
<li><strong>Vitesse et relais</strong> : chronométrer plusieurs couloirs avec un seul téléphone.</li>
<li><strong>Test de Cooper ou demi-Cooper</strong> : compter les tours de chaque élève en touchant son nom à chaque passage.</li>
</ul>
<p class="tg-box">Avec plus de 10 coureurs, confiez la moitié de la classe à un élève observateur qui chronomètre sur un second téléphone : les temps sont plus précis et les élèves apprennent à lire une allure.</p>` },
    { id: 'intervalles', h2: 'Le minuteur d’intervalles', html: `
<p>Le minuteur alterne des phases d’<strong>effort</strong> et de <strong>récupération</strong>, répétées un nombre de fois choisi, avec la possibilité d’enchaîner plusieurs séries séparées par un repos plus long. Un signal sonore marque chaque changement de phase, et l’écran affiche la phase, les secondes restantes et la répétition en cours.</p>
<table><thead><tr><th>Préréglage</th><th>Effort / récupération</th><th>Durée d’une série</th><th>Usage</th></tr></thead><tbody>
<tr><td>Tabata</td><td>20 s / 10 s × 8</td><td>4 min</td><td>Renforcement intense, fin de séance</td></tr>
<tr><td>30-30</td><td>30 s / 30 s × 10</td><td>10 min</td><td>Intermittent à 100 % de la VMA</td></tr>
<tr><td>15-15</td><td>15 s / 15 s × 12</td><td>6 min</td><td>Intermittent court, sports collectifs</td></tr>
<tr><td>45-15</td><td>45 s / 15 s × 8</td><td>8 min</td><td>Circuit training, ateliers</td></tr>
</tbody></table>
<p>Chaque valeur reste modifiable : durée d’effort, durée de récupération, nombre de répétitions, nombre de séries et repos entre les séries. Pour construire les distances de course correspondant à un 30-30 ou un 15-15 selon la VMA de chaque élève, utilisez le <a href="/generateur-intermittent-hiit-cod.html">générateur d’intermittent</a>.</p>` },
    { id: 'pratique', h2: 'Conseils pratiques', html: `
<ul>
<li><strong>Gardez l’écran allumé</strong> : certains téléphones mettent la page en veille et suspendent le son.</li>
<li><strong>Branchez une enceinte</strong> en plein air, sinon les signaux ne s’entendent pas au fond du terrain.</li>
<li><strong>Testez avant la séance</strong> : un premier toucher de l’écran est parfois nécessaire pour que le navigateur autorise le son.</li>
<li>Les noms restent sur votre appareil : rien n’est envoyé ni enregistré en ligne.</li>
</ul>
<p>À lire aussi : <a href="/intermittent-hiit-changement-direction-cod.html">l’intermittent et le HIIT en EPS</a>, <a href="/article-course-duree-eps.html">le cycle de course de durée</a> et le <a href="/convertisseur-allure-vitesse-course.html">convertisseur allure et vitesse</a> pour calculer les temps au tour.</p>` },
  ],
  faq: [
    ['Combien d’élèves peut-on chronométrer en même temps ?', 'Il n’y a pas de limite fixe : chaque nom devient un bouton. Au-delà de 15 à 20 coureurs, il devient difficile de tout relever seul ; partagez la tâche entre deux téléphones.'],
    ['Peut-on enregistrer plusieurs temps pour un même élève ?', 'Oui. Chaque toucher ajoute un temps de passage, ce qui donne les temps intermédiaires d’une course en plusieurs tours.'],
    ['Comment récupérer les temps dans un tableur ?', 'Touchez le bouton CSV : le fichier téléchargé s’ouvre dans Excel, LibreOffice ou Google Sheets, avec une ligne par élève.'],
  ],
};
