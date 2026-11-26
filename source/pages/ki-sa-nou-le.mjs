/* Ki sa nou lé ? (qui sommes-nous). Ouverture : grand titre sur crème, image plein bord à droite qui se découvre en blocs. */
import { html } from '../../outils/gabarit.mjs';
import { pousse, fruit } from '../gabarits/dessins.mjs';
import { appel, ligne } from '../gabarits/composants.mjs';

export const page = { cle: 'ki-sa-nou-le', fichier: 'ki-sa-nou-le', imagePartage: 'grok/ouverture-ki-sa-nou-le-1280.webp' };

const GRAINES = [['alimentation', '#E8C028'], ['mouvement', '#78C0C8'], ['lien', '#D02860'], ['respect', '#B0C038']];
const METIERS = ['dieteticiens', 'infirmiers', 'apa'];

export default (c) => html`
<section class="ouv ouv-ki ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre masque-ecran-tres-bas" data-anime="gsap">${c.t('ki.ouverture.surtitre')}</p>
    <h1 class="titre-geant titre-lignes" data-anime="gsap">${ligne(c.t('ki.ouverture.titre1'))}${ligne(c.t('ki.ouverture.titre2'), 'accent')}</h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('ki.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.demander'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="info-cle" data-info-cle data-anime="gsap"><span class="info-pastille" aria-hidden="true"></span>${c.t('ki.ouverture.info')}</p>
  </div>
  <div class="ouv-ki-visuel">
    ${c.media({ nom: 'grok/ouverture-ki-sa-nou-le', alt: c.s('ki.ouverture.alt'), cadrage: '70% 50%', cadrageMobile: '50% 60%', priorite: true, classe: 'ouv-ki-photo', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
    <span class="ki-bloc ki-bloc--1" data-effet="blocs-image" aria-hidden="true"></span><span class="ki-bloc ki-bloc--2" data-effet="blocs-image" aria-hidden="true"></span><span class="ki-bloc ki-bloc--3" data-effet="blocs-image" aria-hidden="true"></span>
  </div>
</section>

<section class="manifeste conteneur" id="manifeste">
  <span class="manifeste-coeur" data-effet="coucou" aria-hidden="true">${fruit('coeur')}</span>
  <p class="manifeste-titre" data-anime="mots">${c.t('ki.manifeste.titre')}</p>
  <p class="manifeste-texte" data-anime>${c.t('ki.manifeste.texte')}</p>
</section>

<section class="graines graines--ki" id="graines">
  <div class="conteneur graines-ki-grille">
    <div class="graines-texte">
      <h2 class="titre-section" data-anime="lignes">${c.t('ki.graines.titre')}</h2>
      <p data-anime>${c.t('ki.graines.texte')}</p>
    </div>
    <ul class="graines-liste" data-effet="graines">
      ${GRAINES.map(([k, coul], i) => html`<li class="graine">${pousse(coul, i)}<span class="graine-nom">${c.t('graines.' + k)}</span></li>`)}
    </ul>
  </div>
</section>

<section class="equipe equipe--ki conteneur" id="equipe">
  <div class="equipe-texte">
    <h2 class="titre-section" data-anime="lignes">${c.t('ki.equipe.titre')}</h2>
    <p data-anime>${c.t('ki.equipe.texte')}</p>
  </div>
  <ul class="metiers metiers--grand" data-anime="cascade">
    ${METIERS.map((m, i) => html`<li class="metier metier--${i + 1}"><span class="metier-bloc" aria-hidden="true"></span><strong>${c.t('metiers.' + m + '.nom')}</strong><span>${c.t('metiers.' + m + '.texte')}</span></li>`)}
  </ul>
  ${c.media({ nom: 'equipe-stand', alt: c.s('ki.equipe.alt'), cadrage: '52% 40%', classe: 'equipe-photo', sizes: '(max-width: 760px) 92vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
</section>

<section class="facon bande-lagon" id="facon">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('ki.facon.titre')}</h2>
    <ul class="facon-mots" data-visuel>${FACON(c)}</ul>
  </div>
  <img class="bande-motif" src="/assets/images/motif-lagon-600.webp" alt="" aria-hidden="true" width="600" height="600" loading="lazy">
</section>

<section class="partenaires conteneur" id="partenaires">
  <div class="partenaires-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('ki.partenaires.titre')}</h2>
    <p data-anime>${c.t('ki.partenaires.texte')}</p>
    <p class="note" data-anime>${c.t('commun.marmay')}</p>
  </div>
  <ul class="partenaires-liste" data-anime="cascade">
    ${c.donnees.partenaires.map((p) => html`<li class="partenaire">
      ${p.logo ? c.media({ nom: p.logo, alt: '', classe: 'partenaire-logo', sizes: '160px' }) : html`<span class="partenaire-logo partenaire-logo--icone" data-visuel aria-hidden="true">${fruit(p.icone)}</span>`}
      <strong>${p.nom}</strong>
      ${c.lien('nos-projets', { ancre: p.ancre, texte: p.projet })}
    </li>`)}
  </ul>
</section>

${appel(c)}
`;

/* Mots de « notre façon de faire », depuis les textes (tableau). */
function FACON(c) {
  return c.donnees.listes.facon.map((m, i) => html`<li class="facon-mot facon-mot--${(i % 4) + 1}" data-effet="facon">${m}</li>`);
}
