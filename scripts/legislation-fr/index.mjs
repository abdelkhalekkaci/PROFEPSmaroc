// Pages françaises « Législation » : une entrée par page, corrections propres à la page.
import inspection from './inspection.mjs';
import absences from './absences.mjs';
import commissions from './commissions.mjs';
import { cahier, qa } from './horaires.mjs';
import { bac, certificat, responsabilite, accident } from './divers.mjs';
export default {
  'inspection-pedagogique-notation-avancement-professeur-eps-maroc.html': inspection,
  'absences-conges-enseignant-eps-maroc-droits-procedures.html': absences,
  'commissions-paritaires-conseil-discipline-enseignant-maroc-droits.html': commissions,
  'cahier-de-textes-obligations-horaires-professeur-eps-maroc.html': cahier,
  'qa-volume-horaire-eps-maroc.html': qa,
  'organisation-epreuves-bac-eps-maroc-candidats-libres-officiels.html': bac,
  'certificat-medical-dispense-eps-maroc-procedure-evaluation.html': certificat,
  'responsabilite-civile-penale-professeur-eps-maroc.html': responsabilite,
  'accident-scolaire-eps-maroc-rapport-procedure.html': accident,
};
