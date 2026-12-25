/**
 * privacy-account-section.mjs — adds the "Compte ProfEPS / Mon espace" section to politique-confidentialite.html
 * (member space, 2026-12-25). Idempotent (marker PRIVACY_ACCOUNT).  node scripts/privacy-account-section.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'public/politique-confidentialite.html');
const H2 = 'class="text-xl font-bold text-sky-400 mb-2"';
const SECTION = `<!-- PRIVACY_ACCOUNT -->
  <section id="compte"><h2 ${H2}>4. Votre Compte ProfEPS (Mon espace)</h2>
    <p>Le compte est <strong>facultatif</strong> : tout le site reste accessible sans compte. Si vous en créez un, voici ce qui est enregistré et pourquoi.</p>
    <ul class="list-disc pl-5 space-y-1 mt-2">
      <li><strong>Identifiants :</strong> votre adresse e-mail et votre nom. Le mot de passe est géré par Google Firebase Authentication : ProfEPS ne le voit jamais et ne le stocke pas. Avec « Continuer avec Google », nous recevons votre nom, votre e-mail et votre photo de profil Google.</li>
      <li><strong>Informations de profil (facultatives) :</strong> statut, matière, cycle, établissement, ville, région, années d’expérience, concours visé et sa date.</li>
      <li><strong>Mes classes :</strong> nom de la classe, niveau, année, établissement et liste des élèves (code Massar, nom et prénom, sexe). Si vous importez un fichier Massar, ce fichier est gardé tel quel pour pouvoir y exporter vos notes : il contient aussi les dates de naissance des élèves, les informations de l’établissement et les notes déjà saisies.</li>
      <li><strong>Favoris et préparation au concours :</strong> les pages que vous enregistrez et vos résultats aux QCM (score, nombre d’essais, date).</li>
    </ul>
    <p class="mt-2"><strong>Utilisation :</strong> ces données servent uniquement à faire fonctionner votre espace. Elles ne sont ni vendues, ni partagées, ni utilisées pour la publicité. Les pages Connexion et Mon espace n’affichent aucune annonce.</p>
    <p class="mt-2"><strong>Hébergement et sécurité :</strong> les données sont stockées chez Google Firebase (Google Cloud), sur des serveurs qui peuvent se trouver hors du Maroc. Des règles de sécurité limitent l’accès : chaque compte ne peut lire et modifier que ses propres données. L’administrateur technique du site peut y accéder pour la maintenance, sans les consulter ni les exploiter.</p>
    <p class="mt-2"><strong>Données des élèves :</strong> en important une liste de classe, l’enseignant reste responsable de ces données, qu’il utilise dans le cadre de ses fonctions. Nous vous conseillons de ne garder que les classes de l’année en cours.</p>
    <p class="mt-2"><strong>Durée de conservation :</strong> jusqu’à ce que vous supprimiez l’élément ou votre compte. Dans <a href="/mon-espace.html#infos" class="text-sky-400 underline">Mon espace › Mes informations</a>, vous pouvez <strong>télécharger toutes vos données</strong> et <strong>supprimer définitivement votre compte</strong>, avec vos classes, favoris et résultats.</p>
    <p class="mt-2"><strong>Dans votre navigateur :</strong> le site garde aussi un petit indicateur de connexion, la liste de vos favoris et, dans le calculateur de note, une copie du fichier Massar importé. Ces éléments restent sur votre appareil et disparaissent si vous effacez les données du site dans votre navigateur.</p>
  </section>
<!-- /PRIVACY_ACCOUNT -->
  `;

let h = fs.readFileSync(FILE, 'utf8');
if (h.includes('PRIVACY_ACCOUNT')) {
  h = h.replace(/<!-- PRIVACY_ACCOUNT -->[\s\S]*?<!-- \/PRIVACY_ACCOUNT -->\s*/, () => SECTION);
} else {
  const anchor = `<section><h2 ${H2}>4. Vos Droits & Signalement</h2>`;
  if (!h.includes(anchor)) throw new Error('anchor missing');
  h = h.replace(anchor, () => SECTION + `<section><h2 ${H2}>5. Vos Droits & Signalement</h2>`);
}
h = h.replace('Dernière mise à jour : 16 Novembre 2026', 'Dernière mise à jour : 25 décembre 2026');
h = h.replace(/(<section><h2 [^>]*>5\. Vos Droits & Signalement<\/h2><p>[\s\S]*?)(<\/p><\/section>)/, (m, a, b) =>
  a.includes('Mon espace') ? m : `${a} Si vous avez un compte, vous pouvez aussi télécharger ou supprimer vous-même toutes vos données dans <a href="/mon-espace.html#infos" class="text-sky-400 underline">Mon espace</a>.${b}`);
fs.writeFileSync(FILE, h);
console.log('privacy policy updated');
