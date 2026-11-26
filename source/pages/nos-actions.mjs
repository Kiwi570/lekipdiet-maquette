/* Nos actions. Ouverture scindée : titre à gauche, mosaïque des formats à droite. Puis les publics (liste),
   les formats en détail, le vélo à smoothie, les thèmes, le dépistage, l'appel. */
import { html } from '../../outils/gabarit.mjs';
import { velo, fruit } from '../gabarits/dessins.mjs';
import { appel, ligne } from '../gabarits/composants.mjs';

export const page = { cle: 'nos-actions', fichier: 'nos-actions', imagePartage: 'grok/format-atelier-culinaire-960.webp' };

export default (c) => {
  const formats = c.donnees.formats.filter((f) => f.image);
  const projets = c.donnees.projets;
  const nomProjet = (cle) => projets.find((p) => p.cle === cle)?.nom || cle;
  const ICONES = { 'ateliers-ludiques': 'letchi', 'ateliers-culinaires': 'ananas', 'village-sante': 'feuille', degustations: 'papaye' };
  return html`
<section class="ouv ouv-nos-actions ecran" id="debut">
  <div class="ouv-texte">
    <h1 class="titre-geant titre-lignes" data-anime="gsap">${ligne(c.t('actions.ouverture.titre1'))}${ligne(c.t('actions.ouverture.titre2'), 'accent')}</h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('actions.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.demander'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="info-cle" data-info-cle data-anime="gsap"><span class="info-pastille" aria-hidden="true"></span>${c.t('actions.ouverture.info')}</p>
  </div>
  <ul class="mosaique">
    ${formats.map((f, i) => html`<li class="mosaique-tuile mosaique-tuile--${i + 1}" data-effet="mosaique">
      <a href="#${f.cle}" data-sans-transition aria-label="${f.nom}">${c.media({ nom: f.image, alt: '', classe: 'mosaique-photo', priorite: i < 2, sizes: '(max-width: 760px) 45vw, 22vw', attrs: i === 0 ? 'data-iris-centre' : '' })}<span class="mosaique-nom">${f.nom}</span></a>
    </li>`)}
    <li class="mosaique-tuile mosaique-tuile--velo" data-effet="mosaique"><a href="#velo-smoothie" data-sans-transition aria-label="${c.s('actions.velo.titre')}"><span class="mosaique-velo" data-visuel>${velo('m')}</span><span class="mosaique-nom">${c.t('actions.velo.titre')}</span></a></li>
  </ul>
</section>

<section class="publics conteneur" id="publics">
  <div class="publics-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('actions.publics.titre')}</h2>
    <p data-anime>${c.t('actions.publics.texte')}</p>
  </div>
  <ol class="publics-liste">
    ${c.donnees.publics.map((p, i) => html`<li class="public public--${i % 2 ? 'd' : 'g'}" id="${p.cle}">
      ${c.media({ nom: p.image, alt: p.alt, classe: 'public-photo', sizes: '(max-width: 760px) 92vw, 26vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
      <div class="public-texte">
        <p class="panneau-sous" data-anime>${p.sous}</p>
        <h3 class="public-titre" data-anime="lignes">${p.nom}</h3>
        <p data-anime>${p.texte}</p>
        <ul class="puces puces--sombre" data-anime="cascade">${p.themes.map((t) => html`<li>${t}</li>`)}</ul>
        ${p.projets.length ? html`<ul class="liens-projets" data-anime><li>${c.t('accueil.pourqui.projets')}</li>${p.projets.map((k) => html`<li>${c.lien('nos-projets', { ancre: k, texte: nomProjet(k) })}</li>`)}</ul>` : ''}
        <p data-anime>${c.lien('contact', { ancre: 'demande', params: 'public=' + p.cle, classe: 'bouton', texte: c.t('accueil.pourqui.demander', { pour: p.pour }) })}</p>
      </div>
    </li>`)}
  </ol>
</section>

<section class="formats-detail bande-lagon" id="formats">
  <div class="conteneur">
    <div class="formats-tete">
      <h2 class="titre-section" data-anime="lignes">${c.t('actions.formats.titre')}</h2>
      <p data-anime>${c.t('actions.formats.texte')}</p>
    </div>
    <ul class="formats-grille">
      ${formats.map((f, i) => html`<li class="format-carte format-carte--${i + 1}" id="${f.cle}">
        <span class="format-icone" data-visuel aria-hidden="true">${fruit(ICONES[f.cle] || 'feuille')}</span>
        <h3 data-anime="lignes">${f.nom}</h3><p>${f.texte}</p>
        ${c.lien('contact', { ancre: 'demande', params: 'format=' + f.cle, classe: 'lien-fleche', texte: c.t('commun.demander') })}
      </li>`)}
      <li class="format-carte format-carte--5" id="depistage">
        ${c.media({ nom: 'grok/format-depistage', alt: c.s('actions.depistage.alt'), classe: 'format-photo format-photo--depistage', sizes: '(max-width: 760px) 40vw, 14vw' })}
        <h3 data-anime="lignes">${c.t('contact.demande.depistage')}</h3><p>${c.t('actions.depistage.texte')}</p>
        ${c.lien('contact', { ancre: 'demande', params: 'format=depistage', classe: 'lien-fleche', texte: c.t('commun.demander') })}
      </li>
    </ul>
  </div>
  <img class="bande-motif" src="/assets/images/motif-lagon-600.webp" alt="" aria-hidden="true" width="600" height="600" loading="lazy">
</section>

<section class="velo conteneur" id="velo-smoothie">
  <div class="velo-scene" data-effet="velo">${velo('b')}</div>
  <div class="velo-texte">
    <h2 class="titre-section" data-anime="lignes">${c.t('actions.velo.titre')}</h2>
    <p data-anime>${c.t('actions.velo.texte')}</p>
    <p class="note" data-anime>${c.t('actions.velo.consigne')}</p>
    <p data-anime>${c.lien('contact', { ancre: 'demande', params: 'format=velo-smoothie', classe: 'bouton', texte: c.t('commun.demander') })}</p>
  </div>
</section>

<section class="themes conteneur" id="themes">
  <h2 class="titre-section" data-anime="lignes">${c.t('actions.themes.titre')}</h2>
  <p data-anime>${c.t('actions.themes.texte')}</p>
  <ul class="themes-nuage" data-visuel>${c.donnees.listes.themes.map((t, i) => html`<li class="theme theme--${(i % 5) + 1}" data-effet="themes">${t}</li>`)}</ul>
</section>

${appel(c)}
`;
};
