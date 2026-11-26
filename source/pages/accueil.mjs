/* Accueil : « Salut zot toute ! ». Plan : ouverture, ruban, Pour qui ?, Planter des graines, équipe, formats,
   projets, livret, appel final. Chaque section a un effet au défilement (contrôlé par l'audit). */
import { html } from '../../outils/gabarit.mjs';
import { fruit, velo, pousse, ile, badge, coeurKer } from '../gabarits/dessins.mjs';
import { appel, ligne } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-atelier-1280.webp' };

const GRAINES = [['alimentation', '#E8C028'], ['mouvement', '#78C0C8'], ['lien', '#D02860'], ['respect', '#B0C038']];
const METIERS = ['dieteticiens', 'infirmiers', 'apa'];

export default (c) => {
  const projets = c.donnees.projets;
  const nomProjet = (cle) => projets.find((p) => p.cle === cle)?.nom || cle;
  return html`
<section class="ouv ouv-accueil ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="titre-geant titre-lignes" data-anime="gsap">${ligne(c.t('accueil.hero.titre1'))}${ligne(c.t('accueil.hero.titre2'), 'accent')}</h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.demander'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('ki-sa-nou-le', { classe: 'lien-fleche', texte: c.t('commun.pezIci') })}
    </p>
    <p class="info-cle" data-info-cle data-anime="gsap"><span class="info-pastille" aria-hidden="true"></span>${c.t('accueil.hero.info')}</p>
  </div>
  <div class="ouv-visuel">
    ${c.media({ nom: 'accueil-atelier', alt: c.s('accueil.hero.alt'), cadrage: '50% 55%', priorite: true, classe: 'ouv-photo', sizes: '(max-width: 760px) 92vw, 42vw', attrs: 'data-iris-centre data-fx="zoom" data-fx-force="8"' })}
    <div class="fruits" data-effet="fruits" data-souris aria-hidden="true">
      <span class="fruit-pos fruit-pos--1" data-profondeur="1.6"><span class="fruit-flotte">${fruit('ananas')}</span></span>
      <span class="fruit-pos fruit-pos--2" data-profondeur="0.8"><span class="fruit-flotte">${fruit('letchi')}</span></span>
      <span class="fruit-pos fruit-pos--3" data-profondeur="1.2"><span class="fruit-flotte">${fruit('avocat')}</span></span>
      <span class="fruit-pos fruit-pos--4" data-profondeur="0.6"><span class="fruit-flotte">${fruit('chouchou')}</span></span>
      <span class="fruit-pos fruit-pos--5" data-profondeur="1.4"><span class="fruit-flotte">${fruit('feuille')}</span></span>
      <span class="fruit-pos fruit-pos--6" data-profondeur="1"><span class="fruit-flotte">${fruit('banane')}</span></span>
    </div>
  </div>
</section>

<div class="ruban-section">
  <div class="ruban" id="ruban" data-boucle-css data-ruban><p aria-hidden="true">${c.t('accueil.ruban')} ${c.t('accueil.ruban')}</p><p class="visuellement-cache">${c.t('accueil.ruban')}</p></div>
  <button type="button" class="ruban-pause" data-pause-pour="ruban" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
</div>

<section class="pourqui bande-lagon" id="pour-qui">
  <div class="conteneur">
    <div class="pourqui-tete">
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.pourqui.titre')}</h2>
      <p data-anime>${c.t('accueil.pourqui.texte')}</p>
    </div>
    <div class="pourqui-outil" data-onglets>
      <div class="onglets" role="tablist" aria-label="${c.s('accueil.pourqui.onglets')}" data-anime="cascade">
        ${c.donnees.publics.map((p, i) => html`<button type="button" class="onglet" role="tab" id="onglet-${p.cle}" aria-controls="public-${p.cle}" aria-selected="${i === 0 ? 'true' : 'false'}" tabindex="${i === 0 ? '0' : '-1'}" data-public="${p.cle}">${p.nom}</button>`)}
      </div>
      <div class="pourqui-panneaux">
        ${c.donnees.publics.map((p, i) => html`<article class="panneau" role="tabpanel" id="public-${p.cle}" aria-labelledby="onglet-${p.cle}" data-panneau="${p.cle}"${i === 0 ? '' : ' data-inactif'}>
          <div class="panneau-media" data-effet="pour-qui">${c.media({ nom: p.image, alt: p.alt, classe: 'panneau-photo', sizes: '(max-width: 760px) 92vw, 34vw' })}</div>
          <div class="panneau-texte">
            <p class="panneau-sous">${p.sous}</p>
            <h3 class="panneau-titre">${p.nom}</h3>
            <p>${p.texte}</p>
            <ul class="puces">${p.themes.map((t) => html`<li>${t}</li>`)}</ul>
            ${p.projets.length ? html`<ul class="liens-projets"><li>${c.t('accueil.pourqui.projets')}</li>${p.projets.map((k) => html`<li>${c.lien('nos-projets', { ancre: k, texte: nomProjet(k) })}</li>`)}</ul>` : html`<p class="panneau-projets">${c.t('accueil.pourqui.aucun')}</p>`}
            ${c.lien('contact', { ancre: 'demande', params: 'public=' + p.cle, classe: 'bouton bouton--clair', texte: c.t('accueil.pourqui.demander', { pour: p.pour }) })}
          </div>
        </article>`)}
      </div>
    </div>
  </div>
  <img class="bande-motif" src="/assets/images/motif-lagon-600.webp" alt="" aria-hidden="true" width="600" height="600" loading="lazy">
</section>

<section class="graines conteneur" id="graines">
  <div class="graines-texte">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.graines.titre')}</h2>
    <p data-anime>${c.t('accueil.graines.texte')}</p>
    <p class="citation" data-anime="mots">${c.t('accueil.graines.citation')}</p>
    <p class="graines-facon" data-anime>${c.t('accueil.graines.facon')}</p>
  </div>
  <ul class="graines-liste" data-effet="graines">
    ${GRAINES.map(([k, coul], i) => html`<li class="graine">${pousse(coul, i)}<span class="graine-nom">${c.t('graines.' + k)}</span></li>`)}
  </ul>
</section>

<section class="equipe conteneur" id="equipe">
  ${c.media({ nom: 'equipe-stand', alt: c.s('ki.equipe.alt'), cadrage: '52% 40%', classe: 'equipe-photo', sizes: '(max-width: 760px) 92vw, 38vw', attrs: 'data-anime="rideau"' })}
  <div class="equipe-texte">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.equipe.titre')}</h2>
    <p data-anime>${c.t('accueil.equipe.texte')}</p>
    <ul class="metiers" data-anime="cascade">
      ${METIERS.map((m, i) => html`<li class="metier metier--${i + 1}"><span class="metier-bloc" aria-hidden="true"></span><strong>${c.t('metiers.' + m + '.nom')}</strong><span>${c.t('metiers.' + m + '.texte')}</span></li>`)}
    </ul>
    <p class="note" data-anime>${c.t('accueil.equipe.tabac')}</p>
    <p data-anime>${c.lien('ki-sa-nou-le', { classe: 'lien-fleche', texte: c.t('commun.pezIci') })}</p>
  </div>
</section>

<section class="formats" id="formats">
  <div class="conteneur formats-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.formats.titre')}</h2>
    <p data-anime>${c.t('accueil.formats.texte')}</p>
  </div>
  <div class="formats-fenetre" tabindex="0" role="region" aria-label="${c.s('accueil.formats.region')}">
    <ul class="formats-piste" data-galerie data-effet="rangee">
      ${c.donnees.formats.map((f) => f.cle === 'velo-smoothie'
        ? html`<li class="format format--velo">
            <div class="format-velo" data-effet="velo">${velo()}</div>
            <h3>${f.nom}</h3><p>${f.texte}</p>
            ${c.lien('nos-actions', { ancre: f.cle, classe: 'lien-fleche', texte: c.t('accueil.formats.tous') })}
          </li>`
        : html`<li class="format">
            ${c.media({ nom: f.image, alt: f.alt, classe: 'format-photo', sizes: '(max-width: 760px) 70vw, 24vw' })}
            <h3>${f.nom}</h3><p>${f.texte}</p>
            ${c.lien('nos-actions', { ancre: f.cle, classe: 'lien-fleche', texte: c.t('accueil.formats.tous') })}
          </li>`)}
    </ul>
  </div>
  <p class="glisser conteneur" aria-hidden="true">${c.t('commun.glisser')}</p>
</section>

<section class="projets conteneur" id="projets">
  <div class="projets-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.projets.titre')}</h2>
    <p data-anime>${c.t('accueil.projets.texte')}</p>
  </div>
  <ul class="projets-grille" data-anime="cascade">
    ${projets.map((p) => p.cle === 'nutrition-marmay'
      ? html`<li class="projet projet--marmay">
          <div class="projet-ile" data-effet="ile">${ile(c.s('projets.marmay.nord'), c.s('projets.marmay.carte'))}</div>
          <div><p class="projet-quand"><span class="etiquette etiquette--vif">${p.statut}</span> ${p.quand}</p>
          <h3>${p.nom}</h3><p>${p.court}</p><p class="projet-part">${p.partenaires}</p>
          ${c.lien('nos-projets', { ancre: p.cle, classe: 'lien-fleche', texte: c.t('commun.voirProjet') })}</div>
        </li>`
      : html`<li class="projet">
          ${p.cle === 'ambassadeurs-sante' ? html`<div class="projet-photo projet-badge" data-visuel data-effet="badge">${badge()}</div>` : p.cle === 'mois-du-ker' ? html`<div class="projet-photo projet-coeur" data-visuel data-effet="battement">${coeurKer()}</div>` : c.media({ nom: p.image, alt: p.alt, classe: 'projet-photo', sizes: '(max-width: 760px) 92vw, 22vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
          <p class="projet-quand">${p.statut ? html`<span class="etiquette">${p.statut}</span> ` : ''}${p.quand}</p>
          <h3>${p.nom}</h3><p>${p.court}</p>
          ${c.lien('nos-projets', { ancre: p.cle, classe: 'lien-fleche', texte: c.t('commun.voirProjet') })}
        </li>`)}
  </ul>
</section>

<section class="livret" id="livret">
  <div class="conteneur livret-grille">
    <div class="livret-objet" data-effet="livret">
      <div class="livret-incline" data-survol="incline" data-survol-force="6">${c.media({ nom: 'livret-couverture', alt: c.s('projets.ker.alt'), classe: 'livret-couv', sizes: '(max-width: 760px) 60vw, 26vw' })}</div>
    </div>
    <div class="livret-texte">
      <p class="surtitre" data-anime>${c.t('accueil.livret.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.livret.titreA')} <span class="accent">${c.t('accueil.livret.titreB')}</span></h2>
      <p class="livret-sous" data-anime>${c.t('accueil.livret.sous')}</p>
      <ul class="prix-liste" data-anime="cascade">
        <li><span>${c.t('accueil.livret.ebook')}</span><strong data-prix>5,90 €</strong></li>
        <li><span>${c.t('accueil.livret.papier')}</span><strong data-prix>10 €</strong></li>
      </ul>
      <p data-anime>${c.lien('contact', { ancre: 'demande', params: 'sujet=livret', classe: 'bouton', texte: c.t('accueil.livret.commander'), attrs: 'data-survol="magnetique"' })}</p>
      <p class="note" data-anime>${c.t('accueil.livret.simule')}</p>
    </div>
  </div>
</section>

${appel(c)}
`;
};
