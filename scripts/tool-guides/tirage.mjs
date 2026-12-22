export default {
  slug: 'tirage-au-sort-equipes',
  updated: '2026-12-22',
  updatedLabel: '22 décembre 2026',
  sections: [
    { id: 'pourquoi', h2: 'Pourquoi former les équipes avec un outil ?', html: `
<p>Composer des équipes est un moment délicat en EPS. Quand les élèves choisissent eux-mêmes, les plus forts se regroupent et les mêmes élèves sont toujours désignés en dernier. Quand le professeur compose à la main, cela prend du temps sur la séance et peut être perçu comme injuste. Un tirage au sort transparent, fait devant la classe, règle les deux problèmes : il est rapide et personne ne peut contester le hasard.</p>
<p>Mais le hasard pur produit parfois des équipes très déséquilibrées, ce qui ruine l’intérêt du match et la motivation des élèves. C’est pourquoi l’outil propose deux méthodes : le <strong>hasard complet</strong> et le <strong>tirage équilibré</strong>, qui tient compte du niveau et de la mixité.</p>` },
    { id: 'saisie', h2: 'Saisir la liste des joueurs', html: `
<p>Écrivez un joueur par ligne. Le nom suffit pour un tirage au hasard. Pour un tirage équilibré, ajoutez après le nom, séparés par des points-virgules, un <strong>niveau de 1 à 5</strong> et le <strong>genre</strong> (F ou G) :</p>
<p><code>Salma;3;F</code><br><code>Youssef;5;G</code><br><code>Imane;2;F</code></p>
<p>Un joueur sans niveau est compté au niveau 3. Vous pouvez préparer la liste de chaque classe dans un fichier texte et la coller en début de séance. Choisissez ensuite le nombre d’équipes, de 2 à 12, puis touchez <strong>Tirer au sort</strong>.</p>` },
    { id: 'methode', h2: 'Comment fonctionne le tirage équilibré', html: `
<ol>
<li>L’outil sépare les filles et les garçons, pour que chaque équipe reçoive des deux.</li>
<li>Dans chaque groupe, il mélange les joueurs au hasard, puis les classe du niveau le plus élevé au plus bas.</li>
<li>Il donne chaque joueur, l’un après l’autre, à l’équipe dont le <strong>total de niveaux est le plus faible</strong> à ce moment-là ; à égalité, l’équipe qui compte le moins de joueurs passe en premier.</li>
</ol>
<p>Le résultat affiche chaque équipe dans une couleur, avec ses joueurs, leur nombre et le niveau total. Les totaux sont proches, et comme le mélange est refait à chaque tirage, deux tirages successifs ne donnent pas les mêmes équipes : vous pouvez relancer si une composition ne convient pas, par exemple pour séparer deux élèves.</p>
<p class="tg-box">Les niveaux sont une aide pour le professeur, pas une étiquette pour l’élève : saisissez-les vous-même, avant la séance, et affichez seulement les équipes.</p>` },
    { id: 'usages', h2: 'Idées d’utilisation en EPS', html: `
<ul>
<li><strong>Sports collectifs</strong> : équipes de football, handball, basketball ou volleyball pour un cycle, avec un niveau mis à jour après les premières séances.</li>
<li><strong>Tournois</strong> : former 6 à 8 équipes pour une rencontre de classe ou d’association sportive ; le résultat s’imprime pour l’afficher au gymnase.</li>
<li><strong>Ateliers et circuits</strong> : répartir la classe en groupes de travail de taille égale.</li>
<li><strong>Rôles sociaux</strong> : tirer au sort les arbitres, les marqueurs et les chronométreurs d’une rencontre.</li>
</ul>
<p>Pour gérer le score des matchs ainsi formés, utilisez les tables de marque en ligne : <a href="/table-de-marque-handball-eps.html">handball</a>, <a href="/table-de-marque-basketball-eps.html">basketball</a>, <a href="/table-de-marque-volleyball-eps.html">volleyball</a>, <a href="/table-de-marque-futsal-football-eps.html">futsal</a>, <a href="/table-de-marque-badminton-eps.html">badminton</a> et <a href="/table-de-marque-rugby-scolaire-eps.html">rugby</a>. Pour organiser un tournoi complet (poules, élimination directe), voir <a href="/article-competition-scolaire.html">organiser une compétition scolaire</a>.</p>` },
    { id: 'confidentialite', h2: 'Confidentialité', html: `
<p>La liste des élèves n’est ni envoyée ni enregistrée : le tirage se fait entièrement dans votre navigateur, et la liste disparaît quand vous fermez la page. Vous pouvez donc utiliser les vrais noms des élèves sans risque.</p>` },
    { id: 'duree', h2: 'Garder des équipes justes tout au long du cycle', html: `
<p>Un tirage équilibré n’est juste que si les niveaux saisis reflètent la réalité. Au début d’un cycle, attribuez un niveau provisoire à partir d’une situation de référence ou de l’observation de la première séance. Après deux ou trois séances, corrigez les niveaux des élèves qui ont progressé ou qui étaient mal évalués, puis refaites le tirage.</p>
<p>Deux autres habitudes améliorent l’équité : conserver les mêmes équipes pendant plusieurs séances, pour que les élèves apprennent à jouer ensemble et construisent une stratégie commune, et changer les équipes à chaque nouveau cycle, pour que chacun joue avec tout le monde dans l’année. Pour un tournoi, notez la composition imprimée : elle sert aussi à remplir les feuilles de match.</p>` },
  ],
  faq: [
    ['Que se passe-t-il si le nombre de joueurs ne se divise pas par le nombre d’équipes ?', 'Certaines équipes ont un joueur de plus. Le tirage équilibré compense en tenant compte du niveau total de chaque équipe.'],
    ['Peut-on faire un tirage sans indiquer de niveau ?', 'Oui. Choisissez « Hasard complet », ou laissez les niveaux vides : chaque joueur est alors compté au niveau 3.'],
    ['Comment afficher les équipes au gymnase ?', 'Touchez Imprimer : la page des équipes s’imprime ou s’enregistre en PDF pour être affichée ou projetée.'],
  ],
};
