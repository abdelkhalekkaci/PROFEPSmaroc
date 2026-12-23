// inspection-pedagogique-notation-avancement-professeur-eps-maroc.html
// Sources : décret 2.24.140 (BO 7277), art. 47-54 ; décret 2.05.1367 (notation, régime général).
const RYTHMES = `<p>Depuis le <strong>décret n° 2.24.140</strong> (statut particulier des fonctionnaires de l'éducation nationale, BO n° 7277 du 26 février 2024), l'avancement d'échelon suit les durées fixées par l'<strong>article 49</strong> : « تتم الترقية من رتبة إلى الرتبة الموالية وفق الأنساق التالية ». Le rythme applicable (rapide, moyen ou lent) dépend du résultat de l'évaluation annuelle (art. 53-54).</p>
                <div class="table-container">
                <table>
                    <thead><tr><th>Passage d'échelon (الرتبة)</th><th>Rythme rapide (السريع)</th><th>Rythme moyen (المتوسط)</th><th>Rythme lent (البطيء)</th></tr></thead>
                    <tbody>
                        <tr><td>1 → 2</td><td>1 an</td><td>1 an</td><td>1 an</td></tr>
                        <tr><td>2 → 3</td><td>1 an</td><td>1 an 6 mois</td><td>2 ans</td></tr>
                        <tr><td>3 → 4</td><td>2 ans</td><td>2 ans 6 mois</td><td>3 ans</td></tr>
                        <tr><td>4 → 5 et 5 → 6</td><td>2 ans</td><td>2 ans 6 mois</td><td>3 ans 6 mois</td></tr>
                        <tr><td>6 → 7, 7 → 8, 8 → 9, 9 → 10</td><td>2 ans</td><td>3 ans</td><td>4 ans</td></tr>
                        <tr><td><strong>Durée totale jusqu'à l'échelon 10</strong></td><td><strong>16 ans</strong></td><td><strong>22 ans</strong></td><td><strong>29 ans</strong></td></tr>
                    </tbody>
                </table>
                </div>
                <ul>
                    <li><strong>Échelons 10 → 11 → 12 → 13 :</strong> tous les 2 ans (art. 49).</li>
                    <li><strong>Échelon exceptionnel (الرتبة الاستثنائية) :</strong> au choix, après 2 ans à l'échelon 10, dans la limite de 10 % des postes budgétaires.</li>
                    <li><strong>Grade d'excellence (الدرجة الممتازة) :</strong> un échelon tous les 3 ans.</li>
                </ul>
                <p style="font-size:0.92rem;color:#475569;">Repère pratique hérité du régime général (décret 2.05.1367) : une note élevée ouvre le rythme rapide, une note moyenne le rythme moyen, une note faible le rythme lent. Les seuils exacts sont fixés par les textes d'application de l'évaluation (art. 53) : vérifiez-les auprès de votre direction provinciale.</p>`;

export default [
  // SEO
  ['<title>Inspection Pédagogique, Notation (/20), Avancement & | ProfEPS</title>',
   '<title>Notation, Avancement & Salaire Prof EPS Maroc (Statut 2024) | ProfEPS</title>'],
  [`<meta name="description" content="Guide officiel de l'inspection pédagogique, grille de notation administrative (/20), rythmes d'avancement d'échelon (الرتبة) et de grade (الدرجة).">`,
   `<meta name="description" content="Professeur d'EPS au Maroc : évaluation (art. 53-54 du décret 2.24.140), durées d'avancement d'échelon (16/22/29 ans), quotas de grade 14 %, 22 % et 36 %, titularisation et salaire.">`],
  // Bandeau et sommaire
  ['⚖️ Carrière &amp; Législation EPS · Décret 2.05.1367 · ENS Fès Ch. 3-5 &amp; MEN p. 58-59',
   '⚖️ Carrière &amp; Législation EPS · Décret 2.24.140 (art. 47-54) · Décret 2.05.1367'],
  ['⚖️ Référentiel : Décret n° 2.05.1367 · Statut MENPS · Cours ENS Fès (Ch. 3, 4, 5) & Guide MEN (p. 58-59)',
   '⚖️ Référentiel : Décret n° 2.24.140 (statut 2024, BO 7277) · Décret n° 2.05.1367 · Cours ENS Fès (Ch. 3, 4, 5) & Guide MEN (p. 58-59)'],
  // Notation : contexte du statut 2024
  [`selon <strong>5 critères réglementaires précis</strong> :</p>`,
   `selon <strong>5 critères réglementaires précis</strong> :</p>
            <div class="info-box" id="evaluation-statut-2024">
                <p style="margin:0;"><strong>📌 Ce qui a changé avec le statut 2024 :</strong> pour les enseignants, l'évaluation relève désormais des <strong>articles 53 et 54 du décret 2.24.140</strong>. L'article 53 prévoit quatre éléments d'évaluation et des fiches d'auto-évaluation facultatives ; les fiches et grilles sont fixées par arrêté du ministre de l'éducation nationale, visé par l'autorité chargée de la fonction publique. Selon l'article 54, l'enseignant est évalué par le <strong>directeur de l'établissement</strong> et par l'<strong>inspecteur</strong>. La grille sur 20 du décret 2.05.1367 ci-dessous reste la référence du régime général de la fonction publique : elle aide à comprendre la logique de la notation, mais ce n'est plus la grille propre aux enseignants.</p>
            </div>`],
  // Rythmes d'échelon
  [`<p>Le passage d'un échelon au suivant dépend de la moyenne des notes obtenues :</p>`, RYTHMES],
  [`                <ul>
                    <li><strong>Rythme Rapide (النسق السريع) :</strong> Moyenne <strong>&ge; 16/20</strong> (ou &ge; 14/20 selon grilles d'application ministérielles). Passage en 1 an (échelons 1-&gt;2, 2-&gt;3), puis 2 ans (échelons 3-&gt;4, 4-&gt;5, 5-&gt;6), puis 3 ans (échelons 6-&gt;7 à 9-&gt;10).</li>
                    <li><strong>Rythme Moyen (النسق المتوسط) :</strong> Moyenne comprise entre <strong>10 et &lt;16/20</strong> (1 an, puis 2 ans et demi, puis 3 ans et demi).</li>
                    <li><strong>Rythme Lent (النسق البطيء) :</strong> Moyenne <strong>&lt; 10/20</strong> (1 an, puis 3 ans, puis 4 ans). L'passage de l'échelon 10 à l'échelon exceptionnel (الرتبة الاستثنائية) s'effectue après 2 ans d'ancienneté à l'échelon 10 dans la limite du quota de 10%.</li>
                </ul>
`, ''],
  // Grade (art. 50-51)
  [`dans la limite d'un quota annuel de <strong>13%</strong> (ou 14% selon accords sectoriels) des candidats remplissant la condition.</li>`,
   `ancienneté appréciée au 31 décembre de l'année de l'examen (art. 51), dans la limite d'un quota de <strong>14 %</strong> des candidats remplissant la condition (art. 50).</li>`],
  [`(ou 5 ans à l'échelon 7 pour l'accès au Hors Échelle / الدرجة الممتازة), dans la limite du quota annuel réglementaire après avis de la Commission Administrative Paritaire (CAP).</li>
                </ul>`,
   `, dans la limite d'un quota de <strong>22 %</strong>, après avis de la commission administrative paritaire (CAP).</li>
                    <li><strong>3. Accès au grade d'excellence (الدرجة الممتازة) :</strong> depuis le 1er grade, au choix, pour les fonctionnaires ayant atteint au moins l'<strong>échelon 7</strong> et justifiant de <strong>5 ans d'ancienneté dans le grade</strong>, dans la limite de <strong>36 %</strong>.</li>
                    <li><strong>Sans quota :</strong> les fonctionnaires non promus après leur <strong>4e inscription</strong> au tableau d'avancement sont promus hors quota. Si l'application des quotas ne donne aucune possibilité de promotion, une possibilité est accordée. Critères de classement : ancienneté dans le grade, ancienneté générale, note professionnelle (art. 50).</li>
                </ul>`],
  // Titularisation (art. 47-48)
  [`<p>Après son année de stage (التدريب), le professeur stagiaire passe l'examen de certification / titularisation devant une commission présidée par l'Inspecteur pédagogique d'EPS :</p>`,
   `<p>Le stage dure <strong>un an, renouvelable une seule fois</strong> (art. 47 du décret 2.24.140). La titularisation est prononcée sur la base d'un <strong>rapport de la commission</strong> chargée de l'évaluation du stagiaire (art. 48). Le décret ne fixe pas le format des épreuves : en pratique, la commission, présidée par l'inspecteur d'EPS, procède généralement ainsi :</p>`],
  ['<li>En cas d\'échec, le stage peut être prolongé d\'une seconde et dernière année.</li>',
   '<li>En cas d\'échec, le stage peut être renouvelé une seule fois, pour une année (art. 47).</li>'],
  [`Il comporte deux séances pratiques d'EPS devant le jury d'inspection`, `En pratique, il comporte généralement deux séances pratiques d'EPS devant le jury d'inspection`],
  // Salaire
  [`<strong>25%</strong> du traitement de base (provinces sahariennes et zones éloignées classées A).</li>`,
   `<strong>25 %</strong> du traitement de base.</li>`],
  [`<strong>10%</strong> du traitement de base (grandes agglomérations urbaines).</li>
                    </ul>`,
   `<strong>10 %</strong> du traitement de base.</li>
                    </ul>
                    <p style="font-size:0.92rem;color:#475569;margin:0.4rem 0 0;">La zone dépend de la commune d'affectation, selon le classement officiel des localités : vérifiez la vôtre sur votre bulletin de paie (TGR).</p>`],
  [`(التعويض عن التأطير — à partir du 1er Grade / Échelle 11 et Hors Échelle).</li>`,
   `(التعويض عن التأطير) : montants fixés par grade dans le tableau de l'<strong>article 59 du décret 2.24.140</strong>.</li>`],
  [`(<strong>300 DH</strong> par enfant pour les 3 premiers selon la revalorisation récente / historiquement 200 DH pour les 2 premiers et 36 DH suivants dans le texte de base p. 59) + Prime de naissance (منحة الازدياد : <strong>150 DH</strong> au 1er enfant).</li>`,
   `: <strong>300 DH</strong> par enfant pour les 3 premiers et <strong>36 DH</strong> du 4e au 6e. S'y ajoute une prime de naissance (منحة الازدياد), versée sur demande.</li>`],
  [`(<strong>CNOPS / MGEN — التعاضدية العامة للتربية الوطنية</strong>).</li>`,
   `(<strong>CNOPS / MGEN — التعاضدية العامة للتربية الوطنية</strong>). Selon la loi n° 54.23, la gestion de l'AMO des fonctionnaires passe de la CNOPS à la CNSS à partir du 1er février 2027.</li>`],
  // Résumé arabe
  [`(في حدود حصيص 13%/14%)، أو عن طريق <strong>الاختيار</strong> بعد التسجيل في جدول الترقي لمالكي أقدمية <strong>10 سنوات</strong> في الدرجة (أو 5 سنوات في الرتبة 7 للولوج إلى الدرجة الممتازة خارج السلم).</li>`,
   `(في حدود حصيص <strong>14%</strong>)، أو عن طريق <strong>الاختيار</strong> بعد التسجيل في جدول الترقي لمالكي أقدمية <strong>10 سنوات</strong> في الدرجة (في حدود حصيص <strong>22%</strong>). وتتم الترقية إلى <strong>الدرجة الممتازة</strong> لمن بلغ <strong>الرتبة 7</strong> على الأقل وقضى <strong>5 سنوات</strong> في الدرجة الأولى (حصيص <strong>36%</strong>)، وبدون حصيص بعد التقييد الرابع (المادة 50 من المرسوم 2.24.140).</li>
                    <li><strong>التقييم في النظام الأساسي 2024:</strong> يُقيَّم الأستاذ من طرف مدير المؤسسة والمفتش (المادتان 53 و54 من المرسوم 2.24.140)، وتبقى شبكة المرسوم 2.05.1367 مرجع النظام العام للوظيفة العمومية.</li>`],
  ['🏅 B. Les 2 Voies d\'Avancement de Grade', '🏅 B. Les Voies d\'Avancement de Grade'],
];
