/* Composants communs aux pages : appel final (bande lagon), lettre d'information, pastilles. */
import { html, brut } from '../../outils/gabarit.mjs';
import { fruit } from './dessins.mjs';

/** Lettre d'information (inscription simulée). */
export const lettre = (c, id = 'lettre') => html`<form class="lettre" id="${id}" data-formulaire data-lettre action="#" novalidate>
  <p class="lettre-titre">${c.t('lettre.titre')}</p>
  <p class="lettre-texte">${c.t('lettre.texte')}</p>
  <div class="lettre-ligne">
    <div class="champ"><label for="${id}-email" class="visuellement-cache">${c.t('lettre.champ')}</label><input id="${id}-email" name="email" type="email" autocomplete="email" placeholder="${c.s('lettre.champ')}" required></div>
    <button type="submit" class="bouton bouton--clair">${c.t('lettre.bouton')}</button>
  </div>
  <p class="lettre-donnees">${c.t('lettre.donnees')}</p>
  <p data-message-envoi data-texte="${c.s('lettre.envoye')}" role="status" tabindex="-1" hidden></p>
</form>`;

/** Appel final en bande lagon : l'avocat du logo fait coucou, demande d'animation, contact, lettre. */
export const appel = (c, { titre, texte, sujet = '' } = {}) => html`<section class="appel bande-lagon" id="appel">
  <div class="conteneur appel-grille">
    <div class="appel-texte">
      <div class="appel-avocat" data-effet="coucou" aria-hidden="true"><img src="/assets/images/logo/avocat.png" alt="" width="311" height="369" loading="lazy"></div>
      <h2 class="appel-titre" data-anime="lettres">${titre || c.t('accueil.appel.titre')}</h2>
      <p data-anime>${texte || c.t('accueil.appel.texte')}</p>
      <p class="appel-actions" data-anime>
        ${c.lien('contact', { ancre: 'demande', params: sujet, classe: 'bouton bouton--clair', texte: c.t('commun.demander'), attrs: 'data-survol="magnetique"' })}
        <span class="appel-ou">${c.t('accueil.appel.ou')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></span>
      </p>
    </div>
    ${lettre(c, 'lettre-' + c.page.cle)}
  </div>
  <div class="appel-fruits" aria-hidden="true">${fruit('ananas', 'appel-fruit appel-fruit--1')}${fruit('letchi', 'appel-fruit appel-fruit--2')}${fruit('feuille', 'appel-fruit appel-fruit--3')}</div>
</section>`;

/** Ligne d'un titre animé par le projet (masque en clip-path, état de départ posé en CSS). */
export const ligne = (contenu, classe = '') => html`<span class="tl-masque"><span class="tl ${classe}">${contenu}</span></span>`;

export { brut };
