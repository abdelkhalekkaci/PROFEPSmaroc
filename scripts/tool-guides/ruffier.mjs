export default {
  slug: 'test-ruffier-dickson-calcul',
  updated: '2026-12-22',
  updatedLabel: '22 décembre 2026',
  sections: [
    { id: 'principe', h2: 'Ce que mesure le test de Ruffier-Dickson', html: `
<p>Le test de Ruffier-Dickson observe la façon dont le cœur réagit à un <strong>effort court et standardisé</strong> (30 flexions de jambes en 45 secondes), puis la vitesse à laquelle il revient au calme. Un cœur bien adapté à l’effort accélère modérément et récupère vite ; un cœur peu entraîné monte plus haut et redescend plus lentement.</p>
<p>Le test ne demande ni piste ni matériel : un chronomètre, ou le minuteur intégré à cette page, et la mesure du pouls suffisent. Il se fait en salle, en cinq minutes, ce qui le rend utile en début d’année, pour un élève qui revient d’une dispense, ou quand la météo empêche de courir.</p>` },
    { id: 'pouls', h2: 'Bien mesurer le pouls', html: `
<p>La précision du test dépend entièrement de la mesure du pouls. Trois méthodes sont possibles :</p>
<ul>
<li><strong>Au poignet</strong> (pouls radial) : deux doigts posés à la base du pouce, côté intérieur. Ne pas utiliser le pouce, qui a son propre pouls.</li>
<li><strong>Au cou</strong> (pouls carotidien) : deux doigts posés doucement sur le côté du cou, sans appuyer fort.</li>
<li><strong>Avec un cardiofréquencemètre</strong> ou une montre : plus simple, mais vérifiez que la valeur est stable avant de la noter.</li>
</ul>
<p>Comptez les battements pendant <strong>15 secondes</strong> et multipliez par 4. Entraînez les élèves à cette mesure lors d’une séance précédente : c’est un apprentissage en soi, utile pour toute la scolarité en EPS.</p>` },
    { id: 'calcul', h2: 'Les deux indices et leur lecture', html: `
<p><strong>Indice de Ruffier = (P0 + P1 + P2 − 200) ÷ 10</strong></p>
<p><strong>Indice de Dickson = ((P1 − 70) + 2 × (P2 − P0)) ÷ 10</strong></p>
<p>Exemple : un élève a un pouls de 70 au repos (P0), 130 juste après les flexions (P1) et 85 une minute après (P2). Son indice de Ruffier vaut (70 + 130 + 85 − 200) ÷ 10 = 8,5 ; son indice de Dickson vaut ((130 − 70) + 2 × (85 − 70)) ÷ 10 = 9.</p>
<table><thead><tr><th>Indice de Ruffier</th><th>Lecture</th><th>Indice de Dickson</th><th>Lecture</th></tr></thead><tbody>
<tr><td>0 ou moins</td><td>Très bon</td><td>0 ou moins</td><td>Excellent</td></tr>
<tr><td>0 à 5</td><td>Bon</td><td>0 à 2</td><td>Très bon</td></tr>
<tr><td>5 à 10</td><td>Moyen</td><td>2 à 4</td><td>Bon</td></tr>
<tr><td>10 à 15</td><td>Faible</td><td>4 à 6</td><td>Moyen</td></tr>
<tr><td>plus de 15</td><td>Insuffisant</td><td>6 à 8 / plus de 8</td><td>Faible / insuffisant</td></tr>
</tbody></table>
<p>L’indice de Dickson donne un poids double à la récupération (P2 − P0) et soustrait une valeur fixe à P1 : il pénalise moins un élève dont le pouls de repos est naturellement élevé. Comparer les deux indices aide à interpréter un résultat surprenant.</p>` },
    { id: 'eps', h2: 'Utiliser le test en cours d’EPS', html: `
<ul>
<li><strong>Suivi dans l’année</strong> : refaites le test au début et à la fin d’un cycle d’endurance, dans les mêmes conditions (même heure, même salle). Une baisse de l’indice traduit une meilleure adaptation à l’effort.</li>
<li><strong>Éducation à la santé</strong> : le test est un support concret pour expliquer la fréquence cardiaque, la récupération et l’effet de l’entraînement, en lien avec les <a href="/formule-karvonen-zones-cardiaques-fc-reserve.html">zones cardiaques de Karvonen</a>.</li>
<li><strong>Travail en binôme</strong> : un élève réalise les flexions, l’autre mesure le pouls et note les valeurs. Les rôles s’inversent ensuite.</li>
</ul>
<p class="tg-box">Le test ne remplace pas un avis médical et ne sert pas à noter un élève. Arrêtez-le en cas de malaise, d’essoufflement anormal ou de douleur, et orientez l’élève vers l’infirmerie ou un médecin.</p>
<p>Pour mesurer l’aptitude aérobie, utilisez plutôt un test de course : <a href="/bande-son-vameval-luc-leger.html">VAMEVAL ou Luc Léger avec la bande son</a>, puis le <a href="/calculateur-vma.html">calculateur VMA</a>. Pour la composition corporelle, voir le <a href="/calculateur-imc-sportif-masse-grasse.html">calculateur d’IMC sportif</a>.</p>` },
  ],
  faq: [
    ['Le minuteur de la page sert à quoi ?', 'Il émet un bip toutes les 1,5 seconde pendant 45 secondes, soit 30 bips : l’élève fait une flexion complète à chaque bip et garde ainsi le rythme imposé par le protocole.'],
    ['À quel âge peut-on faire passer le test de Ruffier ?', 'Il est utilisé couramment avec des collégiens et des lycéens, chez qui les repères restent indicatifs. Avec de jeunes enfants, privilégiez des activités de découverte de la fréquence cardiaque.'],
    ['Pourquoi mon indice est-il négatif ?', 'Un indice de Ruffier négatif signifie que la somme des trois pouls est inférieure à 200 : c’est le signe d’une très bonne adaptation à l’effort, fréquent chez les élèves sportifs.'],
  ],
};
