import { ArabicSituationExplanation } from '../types';
import { AR_HANDBALL } from './arHandball';
import { AR_BASKETBALL } from './arBasketball';
import { AR_VOLLEYBALL } from './arVolleyball';
import { AR_FOOTBALL } from './arFootball';
import { AR_RUGBY } from './arRugby';
import { AR_BADMINTON } from './arBadminton';
import { AR_GYMNASTIQUE } from './arGymnastique';
import { AR_VITESSE } from './arVitesse';
import { AR_RELAIS } from './arRelais';
import { AR_DUREE } from './arDuree';
import { AR_LONGUEUR } from './arLongueur';
import { AR_HAUTEUR } from './arHauteur';
import { AR_POIDS } from './arPoids';
import { AR_PPG } from './arPpg';
import { AR_JEUX } from './arJeux';

export const ARABIC_EXPLANATIONS: Record<string, ArabicSituationExplanation> = {
  ...AR_HANDBALL,
  ...AR_BASKETBALL,
  ...AR_VOLLEYBALL,
  ...AR_FOOTBALL,
  ...AR_RUGBY,
  ...AR_BADMINTON,
  ...AR_GYMNASTIQUE,
  ...AR_VITESSE,
  ...AR_RELAIS,
  ...AR_DUREE,
  ...AR_LONGUEUR,
  ...AR_HAUTEUR,
  ...AR_POIDS,
  ...AR_PPG,
  ...AR_JEUX,
};
