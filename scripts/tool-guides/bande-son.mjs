export default {
  slug: 'bande-son-vameval-luc-leger',
  updated: '2026-12-22',
  updatedLabel: '22 décembre 2026',
  sections: [
    { id: 'principe', h2: 'À quoi sert la bande son d’un test de VMA ?', html: `
<p>Le VAMEVAL et le test de Luc Léger sont des <strong>tests progressifs et maximaux</strong> : la vitesse de course augmente par paliers, et l’élève court jusqu’à ce qu’il ne puisse plus tenir l’allure imposée. Ce sont les bips qui imposent cette allure. Sans bande son fiable, le test ne mesure plus rien : un professeur qui siffle à la main décale les passages de quelques dixièmes de seconde, et l’erreur s’accumule à chaque palier.</p>
<p>L’outil de cette page produit les bips directement dans le navigateur, au rythme exact de chaque palier. Il affiche en même temps le palier en cours, la vitesse, le temps écoulé, le nombre de plots franchis et la distance parcourue, ce qui permet de suivre le test d’un coup d’œil depuis le bord de la piste.</p>` },
    { id: 'vameval', h2: 'Organiser un test VAMEVAL avec la bande son', html: `
<h3>Le matériel</h3>
<ul>
<li>Une piste ou un terrain où l’on peut tracer un circuit, idéalement de 200 ou 400 m ;</li>
<li>des plots posés tous les 20 m (la distance se règle dans l’outil si votre circuit impose un autre écart) ;</li>
<li>une enceinte Bluetooth ou une sono : le son d’un téléphone ne suffit pas en plein air ;</li>
<li>une fiche de relevé ou la liste des élèves saisie dans l’outil.</li>
</ul>
<h3>Le déroulement</h3>
<ol>
<li><strong>Échauffez</strong> la classe pendant 10 à 15 minutes : course lente, gammes, quelques accélérations. Un test maximal à froid fausse les résultats et augmente le risque de blessure.</li>
<li><strong>Expliquez les signaux</strong> avant le départ : à chaque bip simple, l’élève doit se trouver à hauteur d’un plot ; trois bips montants annoncent un nouveau palier.</li>
<li><strong>Lancez la bande son</strong> : le premier palier se court à 8,5 km/h, puis la vitesse augmente de 0,5 km/h chaque minute.</li>
<li>Un élève qui n’est plus à hauteur du plot au bip <strong>deux fois de suite</strong>, ou qui s’arrête, termine son test. Touchez son nom dans la liste : son palier et son temps sont notés automatiquement.</li>
<li>Faites <strong>marcher</strong> les élèves qui ont terminé pendant quelques minutes avant de les asseoir.</li>
</ol>
<p class="tg-box">Avec une grande classe, faites passer le test en <strong>deux groupes</strong> : pendant que le premier court, chaque élève du second observe un camarade et compte ses plots. C’est plus fiable et cela rend les élèves acteurs de l’évaluation.</p>` },
    { id: 'leger', h2: 'Le test de Luc Léger : la navette de 20 mètres', html: `
<p>Le Luc Léger se court en <strong>aller-retour entre deux lignes distantes de 20 m</strong>. À chaque bip, l’élève doit avoir atteint la ligne opposée ; il fait demi-tour et repart. Il demande très peu de place, ce qui en fait le test de VMA le plus pratique dans une cour d’établissement ou une salle de sport.</p>
<p>Les demi-tours rendent l’effort plus coûteux qu’une course en ligne. À palier égal, un élève obtient donc une vitesse finale plus basse qu’au VAMEVAL, et le palier atteint ne se lit pas directement comme une VMA : utilisez le <a href="/calculateur-vma.html">calculateur VMA</a>, qui fait la conversion et propose les allures d’entraînement.</p>` },
    { id: 'resultats', h2: 'Lire et utiliser les résultats', html: `
<p>Pour le VAMEVAL, la <strong>VMA</strong> correspond à peu près à la vitesse du dernier palier terminé. Un élève qui termine le palier à 12 km/h et s’arrête pendant le suivant a une VMA proche de 12 km/h. Cette valeur sert ensuite à individualiser le travail en <a href="/article-course-duree-eps.html">course de durée</a> : chaque élève court à un pourcentage de sa propre VMA, au lieu de suivre le même rythme que toute la classe.</p>
<table><thead><tr><th>Intensité</th><th>Usage en séance</th><th>Exemple pour une VMA de 12 km/h</th></tr></thead><tbody>
<tr><td>60 à 70 % de la VMA</td><td>Échauffement, récupération active</td><td>7,2 à 8,4 km/h</td></tr>
<tr><td>75 à 85 % de la VMA</td><td>Course de durée, endurance</td><td>9 à 10,2 km/h</td></tr>
<tr><td>90 à 100 % de la VMA</td><td>Fractionné court, intermittent</td><td>10,8 à 12 km/h</td></tr>
</tbody></table>
<p>À la fin du test, téléchargez les résultats au format CSV : le fichier s’ouvre dans un tableur pour calculer les allures, comparer deux passages dans l’année ou préparer la saisie des notes. Pour noter sur papier, les <a href="/fiche-releve-vameval-luc-leger-pdf.html">fiches de relevé VAMEVAL et Luc Léger</a> accueillent une classe de 32 élèves.</p>` },
    { id: 'conseils', h2: 'Conseils de sécurité et erreurs fréquentes', html: `
<ul>
<li><strong>Vérifiez les dispenses</strong> et les certificats médicaux avant la séance ; un élève qui revient de maladie ne passe pas un test maximal.</li>
<li><strong>Testez le son</strong> avant l’arrivée des élèves : volume, portée, batterie de l’enceinte.</li>
<li><strong>Gardez l’écran allumé</strong> pendant toute la durée du test, ou utilisez le MP3 téléchargeable sur une sono.</li>
<li><strong>Ne comparez pas</strong> un VAMEVAL et un Luc Léger sans conversion : les deux tests ne donnent pas les mêmes paliers.</li>
<li>Notez les <strong>conditions</strong> (heure, chaleur, vent, surface) : elles expliquent souvent un écart entre deux tests.</li>
</ul>
<p>Pour aller plus loin : le <a href="/article-test-vameval-vma.html">protocole complet du VAMEVAL</a>, le <a href="/article-test-cooper-12-minutes.html">test de Cooper</a> et le <a href="/article-test-demi-cooper-vma.html">demi-Cooper</a>, deux tests de VMA sans bande son.</p>` },
  ],
  faq: [
    ['Combien de temps dure un test VAMEVAL ?', 'Cela dépend du niveau des élèves : chaque palier dure une minute et chaque minute ajoute 0,5 km/h. Un élève qui atteint 12 km/h en partant de 8,5 km/h a couru 8 minutes. La bande son MP3 complète dure 22 minutes.'],
    ['Faut-il une connexion internet pour utiliser la bande son ?', 'Il faut la connexion pour ouvrir la page. Ensuite, les bips sont produits par le navigateur. Pour un terrain sans réseau, téléchargez les MP3 à l’avance.'],
    ['À quel palier commence le test ?', 'Par défaut à 8,5 km/h, mais vous pouvez choisir un palier de départ plus élevé avec des élèves entraînés, pour raccourcir le test.'],
  ],
};
