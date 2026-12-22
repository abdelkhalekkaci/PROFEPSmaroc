export default {
  slug: 'convertisseur-allure-vitesse-course',
  updated: '2026-12-22',
  updatedLabel: '22 décembre 2026',
  sections: [
    { id: 'pourquoi', h2: 'Allure ou vitesse : deux façons de dire la même chose', html: `
<p>En course à pied, on parle tantôt de <strong>vitesse</strong> (en kilomètres par heure), tantôt d’<strong>allure</strong> (en minutes et secondes par kilomètre). Les tests de VMA donnent une vitesse ; les montres de course et les plans d’entraînement affichent une allure ; sur une piste, ce qui compte est le temps au tour. Passer de l’un à l’autre de tête est source d’erreurs, surtout en pleine séance.</p>
<p>Le convertisseur fait le calcul dans les deux sens : tapez une allure, la vitesse s’affiche, et inversement. Il donne en même temps le <strong>temps par tour</strong> pour la longueur de piste choisie, l’allure en minutes par mile et un tableau des temps de passage du 100 m au marathon.</p>` },
    { id: 'formules', h2: 'Les formules utilisées', html: `
<ul>
<li><strong>Vitesse (km/h) = 60 ÷ allure</strong> (allure en minutes décimales par km). Une allure de 4:30 min/km, soit 4,5 minutes, correspond à 60 ÷ 4,5 = 13,3 km/h.</li>
<li><strong>Allure (min/km) = 60 ÷ vitesse.</strong> À 10 km/h, on court un kilomètre en 6 minutes.</li>
<li><strong>Temps par tour = allure × longueur du tour ÷ 1 000.</strong> À 6:00 min/km sur un tour de 200 m, un tour prend 1 min 12 s.</li>
<li><strong>Allure par mile = allure par km × 1,609.</strong> Utile pour lire les plans d’entraînement en anglais.</li>
</ul>
<table><thead><tr><th>Vitesse</th><th>Allure</th><th>Tour de 400 m</th><th>Tour de 200 m</th></tr></thead><tbody>
<tr><td>8 km/h</td><td>7:30 min/km</td><td>3:00</td><td>1:30</td></tr>
<tr><td>10 km/h</td><td>6:00 min/km</td><td>2:24</td><td>1:12</td></tr>
<tr><td>12 km/h</td><td>5:00 min/km</td><td>2:00</td><td>1:00</td></tr>
<tr><td>15 km/h</td><td>4:00 min/km</td><td>1:36</td><td>0:48</td></tr>
</tbody></table>` },
    { id: 'eps', h2: 'Utiliser le convertisseur en cours d’EPS', html: `
<h3>Individualiser la course de durée</h3>
<p>Après un test de VMA, chaque élève court à un pourcentage de sa vitesse maximale aérobie. Un élève dont la VMA est de 11 km/h et qui doit courir à 80 % vise 8,8 km/h. Tapez 8,8 dans le champ vitesse, choisissez la longueur de votre circuit : vous obtenez le temps qu’il doit mettre pour chaque tour. C’est ce temps, et non une vitesse abstraite, que l’élève peut contrôler avec un chronomètre ou avec des plots et un coup de sifflet.</p>
<h3>Construire des repères sur un terrain non standard</h3>
<p>Peu d’établissements disposent d’une piste de 400 m. Le champ « longueur de piste » accepte n’importe quelle valeur : 150 m autour d’un terrain de handball, 250 m autour de la cour. Le calcul reste juste tant que la longueur est mesurée correctement.</p>
<h3>Préparer un fractionné</h3>
<p>Pour un 30-30 à 100 % de la VMA, l’élève doit parcourir en 30 secondes la distance correspondant à sa vitesse. À 12 km/h, cela représente 100 m : les plots se placent tous les 100 m. Le <a href="/generateur-intermittent-hiit-cod.html">générateur d’intermittent</a> prépare ces distances pour toute une classe.</p>` },
    { id: 'prediction', h2: 'Prédire un temps de course', html: `
<p>La seconde partie de l’outil estime le temps qu’on peut espérer sur d’autres distances à partir d’une course réalisée. Elle utilise la <strong>formule de Riegel</strong> : temps prédit = temps réalisé × (distance visée ÷ distance courue)<sup>1,06</sup>. L’exposant 1,06 traduit le fait qu’on ne peut pas tenir la même allure quand la distance augmente.</p>
<p>La prédiction est fiable entre le 1 500 m et le semi-marathon pour un coureur qui s’entraîne pour la distance visée. Elle devient optimiste au marathon, où l’endurance et la gestion de l’énergie pèsent davantage. Pour une méthode plus fine, fondée sur la VMA, voir <a href="/article-predict-race-times-from-mas-vma.html">la prédiction des temps à partir de la VMA</a> et la <a href="/methode-vdot-jack-daniels-calcul-allures.html">méthode VDOT de Jack Daniels</a>.</p>
<p class="tg-box">Tout le calcul se fait dans votre navigateur : aucune donnée n’est envoyée, et la page fonctionne sur téléphone au bord de la piste.</p>` },
    { id: 'liens', h2: 'Outils complémentaires', html: `
<ul>
<li><a href="/calculateur-vma.html">Calculateur VMA</a> : VMA à partir d’un test (Cooper, VAMEVAL, Luc Léger, demi-Cooper) et allures d’entraînement.</li>
<li><a href="/article-calcul-allures-vma.html">Calcul des allures à partir de la VMA</a> : la méthode expliquée pas à pas.</li>
<li><a href="/bande-son-vameval-luc-leger.html">Bande son VAMEVAL et Luc Léger</a> : pour faire passer le test de VMA.</li>
<li><a href="/chronometre-minuteur-eps.html">Chronomètre multi-coureurs</a> : pour relever les temps au tour de toute une classe.</li>
</ul>` },
  ],
  faq: [
    ['Quelle allure correspond à 12 km/h ?', '5:00 min/km, soit 2:00 au tour de 400 m et 1:00 au tour de 200 m.'],
    ['Comment calculer l’allure d’un élève à partir de sa VMA ?', 'Multipliez la VMA par le pourcentage visé (par exemple 12 km/h × 80 % = 9,6 km/h), puis tapez cette vitesse dans le convertisseur pour obtenir l’allure et le temps par tour.'],
    ['Le convertisseur fonctionne-t-il pour la marche ?', 'Oui : les formules sont les mêmes. À 5 km/h, l’allure est de 12:00 min/km.'],
  ],
};
