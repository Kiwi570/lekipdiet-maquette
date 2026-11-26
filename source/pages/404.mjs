/* Page 404 : l'avocat du logo cherche son chemin. Une seule version (langue par défaut). */
import { html } from '../../outils/gabarit.mjs';
import { fruit } from '../gabarits/dessins.mjs';
import { ligne } from '../gabarits/composants.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouv ouv-404 ecran" id="debut">
  <div class="introuvable-visuel" data-visuel data-iris-centre aria-hidden="true">
    <span class="introuvable-avocat" data-effet="coucou"><img src="/assets/images/logo/avocat.png" alt="" width="311" height="369"></span>
    <span class="introuvable-fruit introuvable-fruit--1">${fruit('ananas')}</span>
    <span class="introuvable-fruit introuvable-fruit--2">${fruit('letchi')}</span>
  </div>
  <div class="ouv-texte">
    <h1 class="titre-geant titre-lignes" data-anime="gsap">${ligne(c.t('introuvable.titre'))}</h1>
    <p class="ouv-intro" data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    <p class="info-cle" data-info-cle data-anime="gsap">${c.site.contact.telephone} · ${c.site.contact.email}</p>
    <ul class="introuvable-liens" data-anime="gsap">${c.site.navigation.filter((k) => k !== 'accueil').map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
  </div>
</section>
`;
