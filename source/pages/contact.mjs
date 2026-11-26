/* Contact. Ouverture scindée : titre, téléphone et e-mail en grand, photo. Demande en trois étapes avec récapitulatif
   (préremplie par l'adresse : ?public=…, ?format=…, ?sujet=…), lettre d'information. */
import { html } from '../../outils/gabarit.mjs';
import { fruit } from '../gabarits/dessins.mjs';
import { lettre, ligne } from '../gabarits/composants.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-960.webp' };

export default (c) => {
  const D = (k) => c.t('contact.demande.' + k);
  const sujets = ['animation', 'ambassadeurs', 'marmay', 'livret', 'projet'];
  const formats = [...c.donnees.formats.map((f) => [f.cle, f.nom]), ['depistage', c.s('contact.demande.depistage')]];
  return html`
<section class="ouv ouv-contact ecran" id="debut">
  <div class="ouv-texte">
    <h1 class="titre-geant titre-lignes" data-anime="gsap">${ligne(c.t('contact.ouverture.titre'))}</h1>
    <p class="ouv-intro" data-anime="gsap">${c.t('contact.ouverture.texte')}</p>
    <dl class="coordonnees" data-anime="gsap">
      <div><dt>${c.t('contact.ouverture.telephone')}</dt><dd><a class="coordonnee" href="tel:${c.site.contact.telephoneLien}" data-info-cle>${c.site.contact.telephone}</a></dd></div>
      <div><dt>${c.t('contact.ouverture.email')}</dt><dd><a class="coordonnee coordonnee--email" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
    </dl>
    <p class="ouv-actions" data-anime="gsap"><a class="bouton" href="#demande" data-action-principale data-sans-transition>${c.t('commun.demander')}</a></p>
  </div>
  <div class="ouv-contact-visuel">
    ${c.media({ nom: 'grok/contact', alt: c.s('contact.ouverture.alt'), cadrage: '50% 55%', priorite: true, classe: 'ouv-contact-photo', sizes: '(max-width: 760px) 92vw, 38vw', attrs: 'data-iris-centre data-fx="zoom" data-fx-force="8"' })}
    <span class="contact-fruit contact-fruit--1" aria-hidden="true" data-effet="fruits-contact">${fruit('papaye')}</span>
    <span class="contact-fruit contact-fruit--2" aria-hidden="true">${fruit('coeur')}</span>
  </div>
</section>

<section class="demande conteneur" id="demande" data-masque-barre>
  <div class="demande-tete">
    <h2 class="titre-section" data-anime="lignes">${D('titre')}</h2>
    <ol class="etapes-annonce" data-etapes-annonce data-anime>
      <li data-pour-etape="1" aria-current="step"><span class="etape-num" aria-hidden="true">1</span> ${D('etape1')}</li>
      <li data-pour-etape="2"><span class="etape-num" aria-hidden="true">2</span> ${D('etape2')}</li>
      <li data-pour-etape="3"><span class="etape-num" aria-hidden="true">3</span> ${D('etape3')}</li>
    </ol>
  </div>
  <div class="demande-grille">
    <form class="formulaire" data-formulaire data-etapes action="#" novalidate>
      <fieldset class="etape-form" data-etape="1">
        <legend><span class="etape-num" aria-hidden="true">1</span> ${D('etape1')}</legend>
        <div class="champ"><label for="f-sujet">${D('sujet')}</label>
          <select id="f-sujet" name="sujet">${sujets.map((s) => html`<option value="${s}">${c.t('contact.demande.sujets.' + s)}</option>`)}</select></div>
        <fieldset class="choix" data-pour-sujet="animation">
          <legend>${D('public')}</legend>
          <div class="choix-grille">${c.donnees.publics.map((p, i) => html`<label class="choix-carte"><input type="radio" name="public" value="${p.cle}"${i === 0 ? ' checked' : ''}><span>${p.nom}</span></label>`)}</div>
        </fieldset>
        <fieldset class="choix" data-pour-sujet="livret" hidden>
          <legend>${D('livretVersion')}</legend>
          <div class="choix-grille"><label class="choix-carte"><input type="radio" name="version" value="ebook" checked><span>${D('ebook')}</span></label><label class="choix-carte"><input type="radio" name="version" value="papier"><span>${D('papier')}</span></label></div>
        </fieldset>
        <p class="etape-nav"><button type="button" class="bouton" data-suivant>${D('suivant')}</button></p>
      </fieldset>
      <fieldset class="etape-form" data-etape="2">
        <legend><span class="etape-num" aria-hidden="true">2</span> ${D('etape2')}</legend>
        <fieldset class="choix">
          <legend>${D('formats')}</legend>
          <div class="choix-grille">${formats.map(([k, n]) => html`<label class="choix-carte"><input type="checkbox" name="format" value="${k}"><span>${n}</span></label>`)}<label class="choix-carte"><input type="checkbox" name="format" value="nsp"><span>${D('nsp')}</span></label></div>
        </fieldset>
        <div class="champs-ligne">
          <div class="champ"><label for="f-commune">${D('commune')}</label><input id="f-commune" name="commune" autocomplete="address-level2"></div>
          <div class="champ"><label for="f-periode">${D('periode')}</label><input id="f-periode" name="periode" aria-describedby="f-periode-aide"><p class="champ-aide" id="f-periode-aide">${D('periodeAide')}</p></div>
          <div class="champ"><label for="f-participants">${D('participants')}</label><input id="f-participants" name="participants" type="number" min="1" inputmode="numeric"></div>
        </div>
        <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${D('precedent')}</button><button type="button" class="bouton" data-suivant>${D('suivant')}</button></p>
      </fieldset>
      <fieldset class="etape-form" data-etape="3">
        <legend><span class="etape-num" aria-hidden="true">3</span> ${D('etape3')}</legend>
        <div class="champs-ligne">
          <div class="champ"><label for="f-nom">${D('nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
          <div class="champ"><label for="f-structure">${D('structure')}</label><input id="f-structure" name="structure" autocomplete="organization"></div>
          <div class="champ"><label for="f-email">${D('email')}</label><input id="f-email" name="email-contact" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="f-tel">${D('tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
        </div>
        <div class="champ"><label for="f-message">${D('message')}</label><textarea id="f-message" name="message" rows="4"></textarea></div>
        <p class="mention-donnees">${D('donnees')}</p>
        <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-precedent>${D('precedent')}</button><button type="submit" class="bouton">${D('envoyer')}</button></p>
      </fieldset>
      <p data-message-envoi data-texte="${c.s('contact.demande.envoye')}" role="status" tabindex="-1" hidden></p>
    </form>
    <aside class="recap" aria-live="polite" data-recap>
      <p class="recap-titre">${D('recap')}</p>
      <dl>
        <div><dt>${D('recapSujet')}</dt><dd data-recap-sujet>${c.t('contact.demande.sujets.animation')}</dd></div>
        <div><dt>${D('recapPublic')}</dt><dd data-recap-public>${c.donnees.publics[0].nom}</dd></div>
        <div><dt>${D('recapFormats')}</dt><dd data-recap-formats>${D('recapVide')}</dd></div>
      </dl>
      <p class="recap-tel">${c.t('accueil.appel.ou')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </aside>
  </div>
</section>

<section class="contact-lettre bande-lagon" id="lettre">
  <div class="conteneur contact-lettre-grille">
    <div class="appel-avocat" data-effet="coucou" aria-hidden="true"><img src="/assets/images/logo/avocat.png" alt="" width="311" height="369" loading="lazy"></div>
    ${lettre(c, 'lettre-contact')}
    <div class="contact-reseaux">
      <h2 class="titre-section titre-section--petit" data-anime="lignes">${c.t('commun.reseaux')}</h2>
      <ul data-anime="cascade">${(c.site.reseaux || []).map((r) => html`<li><a class="bouton bouton--clair" href="${r.url}" target="_blank" rel="noopener">${r.nom}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></li>`)}</ul>
    </div>
  </div>
  <img class="bande-motif" src="/assets/images/motif-lagon-600.webp" alt="" aria-hidden="true" width="600" height="600" loading="lazy">
</section>
`;
};
