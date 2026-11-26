/* Nos projets. Ouverture plein cadre (potager d'école), sommaire des cinq projets en pastilles,
   puis un chapitre par projet, chacun avec sa composition. Le Mois du Kèr est présenté comme passé. */
import { html } from '../../outils/gabarit.mjs';
import { ile } from '../gabarits/dessins.mjs';
import { appel, ligne } from '../gabarits/composants.mjs';

export const page = { cle: 'nos-projets', fichier: 'nos-projets', imagePartage: 'grok/ouverture-nos-projets-1280.webp' };

export default (c) => {
  const P = Object.fromEntries(c.donnees.projets.map((p) => [p.cle, p]));
  const L = c.donnees.listes;
  const tete = (p) => html`<p class="projet-quand">${p.statut ? html`<span class="etiquette${p.statut === 'En cours' ? ' etiquette--vif' : ''}">${p.statut}</span> ` : ''}${p.quand}</p>
      <h2 class="titre-section" data-anime="lignes">${p.nom}</h2>`;
  return html`
<section class="ouv ouv-projets" id="debut">
  ${c.media({ nom: 'grok/ouverture-nos-projets', alt: c.s('projets.ouverture.alt'), cadrage: '60% 55%', cadrageMobile: '55% 60%', priorite: true, classe: 'ouv-projets-photo', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="ouv-projets-contenu conteneur">
    <h1 class="titre-geant titre-lignes" data-anime="gsap">${ligne(c.t('projets.ouverture.titre'))}</h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('projets.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('contact', { ancre: 'demande', params: 'sujet=projet', classe: 'bouton', texte: c.t('projets.ouverture.proposer'), attrs: 'data-action-principale' })}</p>
    <p class="info-cle" data-info-cle data-anime="gsap"><span class="info-pastille" aria-hidden="true"></span>${c.t('projets.ouverture.info')}</p>
    <nav class="sommaire-projets" aria-label="${c.s('projets.ouverture.sommaire')}" data-sommaire data-iris-centre>
      <ul>${c.donnees.projets.map((p, i) => html`<li style="--i:${i}"><a href="#${p.cle}">${p.nom}</a></li>`)}</ul>
    </nav>
  </div>
</section>

<section class="chapitre chapitre--marmay bande-lagon" id="nutrition-marmay">
  <div class="conteneur chapitre-grille">
    <div class="chapitre-texte">
      ${tete(P['nutrition-marmay'])}
      <p data-anime>${c.t('projets.marmay.texte')}</p>
      <p data-anime>${c.t('projets.marmay.role')}</p>
      <p class="projet-part" data-anime>${P['nutrition-marmay'].partenaires}</p>
      <p class="chapitre-actions" data-anime>
        ${c.lien('contact', { ancre: 'demande', params: 'sujet=marmay', classe: 'bouton bouton--clair', texte: c.t('projets.marmay.demander') })}
        <a class="lien-fleche" href="https://www.nutritionmarmay.re" target="_blank" rel="noopener">${c.t('projets.marmay.plateforme')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
      </p>
      <p class="note" data-anime>${c.t('projets.marmay.source')}</p>
    </div>
    <div class="chapitre-ile" data-effet="ile">${ile(c.s('projets.marmay.nord'), c.s('projets.marmay.carte'))}</div>
  </div>
  <img class="bande-motif" src="/assets/images/motif-lagon-600.webp" alt="" aria-hidden="true" width="600" height="600" loading="lazy">
</section>

<section class="chapitre chapitre--kns conteneur" id="kultiv-nout-sante">
  <div class="chapitre-texte">
    ${c.media({ nom: 'logo-kns', alt: c.donnees.images['logo-kns'].alt, classe: 'chapitre-logo', sizes: '240px' })}
    ${tete(P['kultiv-nout-sante'])}
    <p data-anime>${c.t('projets.kns.texte')}</p>
    <p class="note" data-anime>${c.t('projets.kns.pnns')}</p>
    <p class="projet-part" data-anime>${P['kultiv-nout-sante'].partenaires}</p>
  </div>
  <div class="chapitre-photos">
    ${c.media({ nom: 'kns-presentation', alt: P['kultiv-nout-sante'].alt, classe: 'chapitre-photo chapitre-photo--grande', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
    ${c.media({ nom: 'stand-degustation', alt: c.s('projets.kns.alt2'), classe: 'chapitre-photo chapitre-photo--petite', sizes: '(max-width: 760px) 60vw, 18vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  </div>
</section>

<section class="chapitre chapitre--artrouv" id="artrouv-lo-gou">
  <div class="conteneur chapitre-grille chapitre-grille--inverse">
    <div class="chapitre-photos chapitre-photos--pile">
      ${c.media({ nom: 'artrouv-jeunes', alt: P['artrouv-lo-gou'].alt, classe: 'chapitre-photo', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}
      ${c.media({ nom: 'equipe-stand', alt: c.s('projets.artrouv.alt1'), cadrage: '52% 40%', classe: 'chapitre-photo chapitre-photo--portrait', sizes: '(max-width: 760px) 50vw, 16vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
    </div>
    <div class="chapitre-texte">
      ${tete(P['artrouv-lo-gou'])}
      <p data-anime>${c.t('projets.artrouv.texte')}</p>
      <ul class="liste-ronde" data-anime="cascade">${L.artrouv.map((a) => html`<li>${a}</li>`)}</ul>
      <p class="note" data-anime>${c.t('projets.artrouv.merci')}</p>
      ${c.media({ nom: 'artrouv-questions', alt: c.donnees.images['artrouv-questions'].alt, classe: 'chapitre-vignette', sizes: '280px' })}
    </div>
  </div>
</section>

<section class="chapitre chapitre--ambassadeurs bande-lagon" id="ambassadeurs-sante">
  <div class="conteneur">
    <div class="chapitre-tete">
      ${tete(P['ambassadeurs-sante'])}
      <p data-anime>${c.t('projets.ambassadeurs.texte')}</p>
    </div>
    <ol class="etapes" data-effet="etapes">${L.ambassadeurs.map((e, i) => html`<li class="etape"><span class="etape-num" aria-hidden="true">${i + 1}</span><p>${e}</p></li>`)}</ol>
    <div class="chapitre-bas">
      <div>
        <p class="note" data-anime>${c.t('projets.ambassadeurs.financement')}</p>
        <p data-anime>${c.lien('contact', { ancre: 'demande', params: 'sujet=ambassadeurs', classe: 'bouton bouton--clair', texte: c.t('projets.ambassadeurs.candidater') })}</p>
      </div>
      <figure class="documents" aria-label="${c.s('projets.ambassadeurs.documents')}">
        <ul class="documents-liste" data-anime="cascade">
          <li>${c.media({ nom: 'ambassadeurs-affiche', alt: c.donnees.images['ambassadeurs-affiche'].alt, classe: 'document', sizes: '160px' })}</li>
          <li>${c.media({ nom: 'ambassadeurs-charte', alt: c.donnees.images['ambassadeurs-charte'].alt, classe: 'document', sizes: '160px' })}</li>
          <li>${c.media({ nom: 'ambassadeurs-kit', alt: c.donnees.images['ambassadeurs-kit'].alt, classe: 'document', sizes: '160px' })}</li>
        </ul>
        <figcaption>${c.t('projets.ambassadeurs.documents')}</figcaption>
      </figure>
    </div>
  </div>
  <img class="bande-motif" src="/assets/images/motif-lagon-600.webp" alt="" aria-hidden="true" width="600" height="600" loading="lazy">
</section>

<section class="chapitre chapitre--ker conteneur" id="mois-du-ker">
  <div class="chapitre-texte">
    ${c.media({ nom: 'logo-mois-du-ker', alt: c.donnees.images['logo-mois-du-ker'].alt, classe: 'chapitre-logo chapitre-logo--large', sizes: '320px' })}
    ${tete(P['mois-du-ker'])}
    <p data-anime>${c.t('projets.ker.texte')}</p>
  </div>
  <div class="livret-carte" id="livret">
    <div class="livret-objet" data-effet="livret">
      <div class="livret-incline" data-survol="incline" data-survol-force="6">${c.media({ nom: 'livret-couverture', alt: c.s('projets.ker.alt'), classe: 'livret-couv', sizes: '(max-width: 760px) 60vw, 20vw' })}</div>
    </div>
    <div>
      <p class="surtitre">${c.t('accueil.livret.surtitre')}</p>
      <h3 class="livret-titre">${c.t('accueil.livret.titreA')} <span class="accent">${c.t('accueil.livret.titreB')}</span></h3>
      <p>${c.t('accueil.livret.sous')}</p>
      <ul class="prix-liste">
        <li><span>${c.t('accueil.livret.ebook')}</span><strong data-prix>5,90 €</strong></li>
        <li><span>${c.t('accueil.livret.papier')}</span><strong data-prix>10 €</strong></li>
      </ul>
      <p>${c.lien('contact', { ancre: 'demande', params: 'sujet=livret', classe: 'bouton', texte: c.t('accueil.livret.commander') })}</p>
      <p class="note">${c.t('accueil.livret.simule')}</p>
    </div>
  </div>
</section>

${appel(c, { sujet: 'sujet=projet' })}
`;
};
