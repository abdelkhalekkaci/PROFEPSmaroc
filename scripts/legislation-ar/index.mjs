// Une entrée par page : corrections communes (common.mjs) + corrections propres à la page.
import common from './common.mjs';
import tawidat from './tawidat-59.mjs';
import hayatTadris from './hayat-tadris.mjs';
import darajaMomtaza from './daraja-momtaza.mjs';
import tarqiya from './tarqiya.mjs';
import maYamnaoho from './ma-yamnaoho.mjs';
import saatAmal from './saat-amal.mjs';
import idara from './idara.mjs';
import idmaj from './idmaj.mjs';
import taqyim from './taqyim.mjs';
import tawdif from './tawdif.mjs';
import { tgr, ir, cnops, fm6, irNote } from './admin-pages.mjs';
import seo from './seo.mjs';
const own = {
  'ar-jadwal-taawidat-ziyada-ojour-mada-59-statut-2024.html': tawidat,
  'ar-otour-hayat-tadris-darajat-ostad-mobarraz-statut-2024.html': hayatTadris,
  'ar-daraja-momtaza-kharij-salam-chorout-statut-2024.html': darajaMomtaza,
  'ar-idara-tarbawiya-taftich-assatida-bahitin-statut-2024.html': idara,
  'ar-idmaj-otour-jadida-molhaq-momawin-mostachar-statut-2024.html': idmaj,
  'ar-ma-yamnaoho-nidam-assassi-dorous-khossoussiya-statut-2024.html': maYamnaoho,
  'ar-saat-amal-osbouiya-saat-idafiya-takwin-mostamir-statut-2024.html': saatAmal,
  'ar-taqyim-adaa-oqoubat-otla-haraka-intiqaliya-statut-2024.html': taqyim,
  'ar-tarqiya-rotba-daraja-ansaq-ihada-tartib-statut-2024.html': tarqiya,
  'ar-tawdif-tarsim-motadarribin-tarqiya-chahadat-master-statut-2024.html': tawdif,
  'ar-tgr-eservices-tafil-cnie-shahadat-ojra-maroc.html': tgr,
  'ar-istirjaa-dariba-ir-asatida-maroc.html': [...ir, ...irNote],
  'ar-inkhirat-moassassat-mohammed-6-fm6-wataiq-imtiyazat.html': fm6,
  'ar-tasjil-taadodiya-cnops-mgen-wataiq-taawidat.html': cnops,
};
// Les corrections communes (simulateur, encadré PDF) ne concernent que les pages du statut 2024.
export default Object.fromEntries(Object.entries(own).map(([f, p]) => [f, [...(seo[f] || []), ...p, ...(f.endsWith('-statut-2024.html') ? common : [])]]));
