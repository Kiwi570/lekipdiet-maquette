/* Effets propres à Lékip Diet. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et les effets génériques (lignes, mots, cascade, rideau, parallaxe, zoom, magnétique, incline).
   Effets du plan (data-effet) : blocs (intro), fruits, pour-qui, graines, rangee, velo, livret, coucou,
   mosaique, blocs-image, facon, themes, ile, etapes, fruits-contact. */
import { demarrer, boucle, versObjet } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sourisFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const grandEcran = () => window.matchMedia('(min-width: 761px)').matches;

/* ---------- Ouverture de chaque page : titre par lignes, textes, objets du premier écran ---------- */
function ouvertureTimeline(tl, t0) {
  const h1 = $('.ouv .titre-lignes');
  if (h1) {
    tl.set(h1, { opacity: 1 }, 0);
    tl.fromTo($$('.tl', h1), { yPercent: 140, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' }, t0);
  }
  const autres = $$('.ouv [data-anime="gsap"]:not(.titre-lignes)');
  if (autres.length) tl.fromTo(autres, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out' }, t0 + 0.15);
  const fruits = $$('.ouv .fruit-pos');
  if (fruits.length) tl.fromTo(fruits, { scale: 0 }, { scale: 1, duration: 0.7, stagger: 0.06, ease: 'back.out(2)' }, t0 + 0.1);
  const tuiles = $$('.mosaique-tuile');
  if (tuiles.length) tl.fromTo(tuiles, { y: 26, scale: 0.94 }, { y: 0, scale: 1, duration: 0.8, stagger: 0.06, ease: 'power3.out' }, t0);
  const blocs = $$('.ki-bloc');
  if (blocs.length) tl.fromTo(blocs, { yPercent: -160, rotation: -12 }, { yPercent: 0, rotation: 0, duration: 0.7, stagger: 0.08, ease: 'back.out(1.8)' }, t0 + 0.1);
  const pastilles = $$('.sommaire-projets li');
  if (pastilles.length) tl.fromTo(pastilles, { y: 16, scale: 0.9 }, { y: 0, scale: 1, duration: 0.5, stagger: 0.05, ease: 'back.out(2)' }, t0 + 0.3);
  return tl;
}

function etatFinalOuverture() {
  if (!gsap) return;
  $$('.ouv .titre-lignes').forEach((h) => { h.classList.add('titre-pose'); gsap.set(h, { opacity: 1 }); });
  gsap.set($$('.ouv .titre-lignes .tl'), { yPercent: 0, y: 0 });
  gsap.set($$('.ouv [data-anime="gsap"]:not(.titre-lignes)'), { y: 0, opacity: 1 });
  gsap.set($$('.ouv .fruit-pos, .mosaique-tuile, .sommaire-projets li'), { scale: 1, y: 0 });
  gsap.set($$('.ki-bloc'), { yPercent: 0, rotation: 0 });
}

/* ---------- Intro « blocs » : les lettres du logo tombent et s'emboîtent, l'avocat fait coucou ---------- */
function introBlocs(tl) {
  const panneau = $('[data-ouverture]');
  if (!panneau) return;
  const ordre = ['l', 'e', 'k', 'i', 'p', 'd', 'e2', 't'];
  const pieces = ordre.map((n) => $(`.piece--${n}`, panneau)).filter(Boolean);
  tl.fromTo(pieces, { yPercent: -220, rotation: (i) => (i % 2 ? 10 : -8), opacity: 1 },
    { yPercent: 0, rotation: 0, opacity: 1, duration: 0.5, stagger: 0.065, ease: 'back.out(1.5)' }, 0.08);
  const coeur = $('.piece--coeur', panneau), avocat = $('.piece--avocat', panneau);
  if (coeur) tl.fromTo(coeur, { scale: 0, opacity: 1, transformOrigin: '50% 90%' }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(3)' }, 0.72);
  if (avocat) {
    tl.fromTo(avocat, { xPercent: 30, opacity: 0, rotation: 14, transformOrigin: '50% 100%' }, { xPercent: 0, opacity: 1, rotation: 0, duration: 0.5, ease: 'back.out(1.7)' }, 0.55);
    tl.to(avocat, { rotation: -7, duration: 0.14, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 1.0);
  }
  tl.fromTo('.ouverture-ligne', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.6)
    .to('.ouverture-ligne', { opacity: 0, duration: 0.2 }, 1.25);
}

/* ---------- Fruits de l'ouverture : profondeur au défilement et à la souris, petite respiration ---------- */
function fruits() {
  const zone = $('[data-effet="fruits"]');
  if (!zone) return;
  const items = $$('.fruit-pos', zone).map((el, i) => ({ el, inner: $('.fruit-flotte', el), p: +el.dataset.profondeur || 1, x: 0, y: 0, phase: i * 1.7 }));
  let mx = 0, my = 0;
  if (sourisFine) window.addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
  boucle(zone, (dt, t) => {
    const k = 1 - Math.exp(-dt * 6);
    const defil = Math.min(window.scrollY, innerHeight);
    items.forEach((f) => {
      const tx = mx * 14 * f.p, ty = my * 10 * f.p - defil * 0.12 * f.p;
      f.x += (tx - f.x) * k; f.y += (ty - f.y) * k;
      gsap.set(f.el, { x: f.x, y: f.y });
      if (f.inner) gsap.set(f.inner, { y: Math.sin(t * 1.3 + f.phase) * 10, rotation: Math.sin(t * 0.9 + f.phase) * 9 });
    });
  });
}

/* ---------- Pour qui ? : onglets, la carte se recompose ---------- */
function pourQui() {
  const outil = $('[data-onglets]');
  if (!outil) return;
  outil.classList.add('actif');
  const onglets = $$('[role="tab"]', outil);
  const panneaux = $$('[role="tabpanel"]', outil);
  const choisir = (i, focus = false) => {
    onglets.forEach((o, j) => { o.setAttribute('aria-selected', j === i ? 'true' : 'false'); o.tabIndex = j === i ? 0 : -1; });
    panneaux.forEach((p, j) => { if (j === i) p.removeAttribute('data-inactif'); else p.setAttribute('data-inactif', ''); p.toggleAttribute('inert', j !== i); });
    if (focus) onglets[i].focus();
    const p = panneaux[i];
    gsap.fromTo($('.panneau-media', p), { clipPath: 'inset(0 0 0 100% round 22px)' }, { clipPath: 'inset(0 0 0 0% round 22px)', duration: 0.7, ease: 'power3.inOut' });
    gsap.fromTo($$('.panneau-texte > *', p), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' });
  };
  panneaux.forEach((p, j) => p.toggleAttribute('inert', j !== 0));
  onglets.forEach((o, i) => {
    o.addEventListener('click', () => choisir(i));
    o.addEventListener('keydown', (e) => {
      const n = onglets.length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); choisir((i + 1) % n, true); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); choisir((i - 1 + n) % n, true); }
      if (e.key === 'Home') { e.preventDefault(); choisir(0, true); }
      if (e.key === 'End') { e.preventDefault(); choisir(n - 1, true); }
    });
  });
  $$('[data-effet="pour-qui"] img', outil).forEach((img) => {
    gsap.fromTo(img, { scale: 1.1 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: outil, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Planter des graines : les pousses sortent de terre au défilement ---------- */
function graines() {
  $$('[data-effet="graines"]').forEach((liste) => {
    const tl = gsap.timeline({ paused: true });
    $$('.graine', liste).forEach((g, i) => {
      const t = i * 0.22;
      tl.fromTo($('.pousse-tige', g), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' }, t)
        .fromTo($$('.pousse-feuille', g), { scale: 0 }, { scale: 1, duration: 0.45, stagger: 0.1, ease: 'back.out(2.2)' }, t + 0.45)
        .fromTo($('.pousse-bouton', g), { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, t + 0.7);
    });
    ST.create({ trigger: liste, start: 'top 82%', once: true, onEnter: () => tl.play() });
  });
}

/* ---------- Formats : la rangée glisse à l'horizontale pendant le passage de la section (sans épinglage) ---------- */
function rangee() {
  const piste = $('[data-effet="rangee"]');
  if (!piste) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const fenetre = piste.parentElement;
    gsap.fromTo(piste, { x: 0 }, {
      x: () => -Math.max(0, piste.scrollWidth - fenetre.clientWidth),
      ease: 'none',
      scrollTrigger: { trigger: piste, start: 'top 75%', end: 'bottom 15%', scrub: 0.4, invalidateOnRefresh: true },
    });
  });
}

/* ---------- Vélo à smoothie : la roue tourne avec la vitesse du défilement, le smoothie monte ---------- */
function velos() {
  $$('.velo-svg').forEach((svg) => {
    const roue = $('.velo-roue', svg), pedalier = $('.velo-pedalier', svg), liquide = $('.velo-liquide', svg), bulles = $('.velo-bulles', svg);
    let vitesse = 0, angle = 0, niveau = 0.25;
    const st = ST.create({ trigger: svg, start: 'top bottom', end: 'bottom top', onUpdate: (self) => { vitesse = Math.abs(self.getVelocity()); niveau = 0.2 + 0.8 * self.progress; } });
    let v = 0, n = 0.2;
    gsap.set(roue, { svgOrigin: '80 200' });
    gsap.set(pedalier, { svgOrigin: '210 196' });
    gsap.set(liquide, { transformOrigin: '50% 100%' });
    boucle(svg, (dt, t) => {
      const cible = 40 + Math.min(vitesse, 4000) * 0.35;
      v += (cible - v) * (1 - Math.exp(-dt * 4));
      vitesse *= Math.exp(-dt * 3);
      angle = (angle + v * dt) % 360;
      n += (niveau - n) * (1 - Math.exp(-dt * 3));
      gsap.set(roue, { rotation: angle });
      gsap.set(pedalier, { rotation: angle * 0.6 });
      gsap.set(liquide, { scaleY: n });
      if (bulles) gsap.set(bulles, { y: -((t * 30) % 40) });
    });
    void st;
  });
}

/* ---------- Livret : la couverture se redresse en 3D au défilement ---------- */
function livret() {
  $$('[data-effet="livret"]').forEach((el) => {
    gsap.fromTo(el, { rotationY: -30, rotationX: 8, y: 30 }, { rotationY: -6, rotationX: 0, y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center 45%', scrub: 0.5 } });
  });
}

/* ---------- Coucou : l'avocat salue (et le cœur bat), seulement à l'écran ---------- */
function coucou() {
  $$('[data-effet="coucou"]').forEach((el, i) => {
    boucle(el, (dt, t) => {
      const cycle = (t + i * 0.7) % 3.2;
      const r = cycle < 1.2 ? Math.sin(cycle / 1.2 * Math.PI * 3) * 9 * Math.sin(cycle / 1.2 * Math.PI) : 0;
      gsap.set(el, { rotation: r, transformOrigin: '50% 100%' });
    });
  });
}

/* ---------- Mosaïque (Nos actions) : les tuiles glissent à des vitesses différentes ---------- */
function mosaique() {
  $$('[data-effet="mosaique"]').forEach((tuile, i) => {
    gsap.fromTo(tuile, { scale: 1 }, { scale: 0.94 - (i % 3) * 0.02, ease: 'none', scrollTrigger: { trigger: tuile.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Ki sa nou lé : blocs colorés en parallaxe ---------- */
function blocsImage() {
  $$('[data-effet="blocs-image"]').forEach((b, i) => {
    gsap.fromTo(b, { y: 0 }, { y: -40 - i * 30, ease: 'none', scrollTrigger: { trigger: b.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Notre façon de faire : les mots tombent comme les lettres du logo ---------- */
function facon() {
  const mots = $$('[data-effet="facon"]');
  if (!mots.length) return;
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(mots, { yPercent: -140, rotation: (i) => (i % 2 ? 8 : -8), opacity: 0 }, { yPercent: 0, rotation: 0, opacity: 1, duration: 0.6, stagger: 0.09, ease: 'back.out(1.6)' });
  ST.create({ trigger: mots[0].closest('section'), start: 'top 75%', once: true, onEnter: () => tl.play() });
}

/* ---------- Thèmes : le nuage dérive doucement au défilement ---------- */
function themes() {
  const els = $$('[data-effet="themes"]');
  if (!els.length) return;
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(els, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(2.4)' });
  ST.create({ trigger: els[0].closest('section'), start: 'top 78%', once: true, onEnter: () => tl.play() });
}

/* ---------- Île : flotte au défilement ---------- */
function ile() {
  $$('[data-effet="ile"]').forEach((el) => {
    gsap.fromTo(el, { y: 24, rotation: -3 }, { y: -24, rotation: 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Mois du Kèr : le cœur bat, le pouls défile ---------- */
function battement() {
  $$('[data-effet="battement"]').forEach((el) => {
    const coeur = $('.coeur-bat', el), pouls = $('.coeur-pouls', el);
    gsap.set(coeur, { svgOrigin: '100 90' });
    const L = pouls.getTotalLength();
    gsap.set(pouls, { strokeDasharray: `${L * 0.45} ${L}` });
    boucle(el, (dt, t) => {
      const c = t % 1.1;
      const s = 1 + (c < 0.12 ? c / 0.12 : c < 0.3 ? 1 - (c - 0.12) / 0.18 : 0) * 0.08 + (c > 0.3 && c < 0.42 ? (1 - Math.abs(c - 0.36) / 0.06) * 0.05 : 0);
      gsap.set(coeur, { scale: s });
      gsap.set(pouls, { strokeDashoffset: -((t * 160) % (L * 1.45)) });
    });
  });
}

/* ---------- Badge des ambassadeurs : tourne un peu au défilement ---------- */
function badgeTourne() {
  $$('[data-effet="badge"] svg').forEach((el) => {
    gsap.fromTo(el, { rotation: -14, scale: 0.9 }, { rotation: 10, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Ambassadeurs : la ligne des étapes se trace ---------- */
function etapes() {
  $$('[data-effet="etapes"]').forEach((el) => {
    gsap.fromTo(el, { '--progres': 0 }, { '--progres': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 60%', scrub: 0.5 } });
  });
}

/* ---------- Contact : fruits qui respirent ---------- */
function fruitsContact() {
  const els = $$('.contact-fruit');
  if (!els.length) return;
  boucle(els[0], (dt, t) => {
    els.forEach((el, i) => gsap.set(el, { y: Math.sin(t * 1.2 + i * 2) * 8, rotation: Math.sin(t * 0.8 + i) * 6 }));
  });
}

/* ---------- Demande en trois étapes, avec récapitulatif ---------- */
function demande() {
  const f = $('form[data-etapes]');
  if (!f) return;
  const etapesF = $$('[data-etape]', f);
  let courante = 0;
  f.classList.add('etapes-actives');
  const montrer = (i, focus) => {
    courante = i;
    etapesF.forEach((e, j) => e.classList.toggle('etape-active', j === i));
    $$('[data-etapes-annonce] li').forEach((li, j) => { if (j === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.classList.toggle('etape-faite', j < i); });
    const e = etapesF[i];
    gsap.fromTo(e, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' });
    if (focus) {
      const l = $('legend', e); l.tabIndex = -1; l.focus({ preventScroll: true });
      const r = e.getBoundingClientRect(), haut = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 70) + 16;
      if (r.top < haut || r.top > innerHeight * 0.4) window.scrollTo({ top: window.scrollY + r.top - haut, behavior: 'smooth' });
    }
  };
  $$('[data-suivant]', f).forEach((b) => b.addEventListener('click', () => montrer(Math.min(courante + 1, etapesF.length - 1), true)));
  $$('[data-precedent]', f).forEach((b) => b.addEventListener('click', () => montrer(Math.max(courante - 1, 0), true)));
  const sujet = $('[name="sujet"]', f);
  const recap = $('[data-recap]');
  const txt = (input) => input?.closest('label')?.querySelector('span')?.textContent || '';
  const maj = () => {
    const s = sujet.value;
    $$('[data-pour-sujet]', f).forEach((fs) => {
      const pour = fs.dataset.pourSujet;
      const visible = pour === 'livret' ? s === 'livret' : !['livret', 'ambassadeurs'].includes(s);
      fs.hidden = !visible;
    });
    if (!recap) return;
    $('[data-recap-sujet]', recap).textContent = sujet.options[sujet.selectedIndex].textContent;
    const pub = s === 'livret' ? $('[name="version"]:checked', f) : ['ambassadeurs'].includes(s) ? null : $('[name="public"]:checked', f);
    $('[data-recap-public]', recap).textContent = pub ? txt(pub) : '–';
    const formats = $$('[name="format"]:checked', f).map(txt);
    $('[data-recap-formats]', recap).textContent = formats.length ? formats.join(', ') : recap.dataset.vide || $('[data-recap-formats]', recap).dataset.vide || 'Rien de choisi pour l’instant.';
  };
  const vide = $('[data-recap-formats]', recap);
  if (vide) vide.dataset.vide = vide.textContent;
  f.addEventListener('change', maj);
  maj();
  montrer(0, false);
}

demarrer({
  preparer() {
    if (!gsap) return;
    [fruits, pourQui, graines, rangee, velos, livret, coucou, mosaique, blocsImage, facon, themes, ile, etapes, fruitsContact, demande, badgeTourne, battement]
      .forEach((f) => { try { f(); } catch (err) { console.error('[site]', f.name, err); } });
  },
  /* Intro complète (moins de 3 s) : les lettres du logo s'emboîtent, puis le logo glisse jusqu'à l'objet
     d'ouverture de la page et le panneau s'ouvre en cercle depuis lui (versObjet, fin vers 2,4 s). */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    introBlocs(tl);
    versObjet(tl, { a: 1.3, duree: 0.45, ouverture: 0.65, echelleMin: 0.25, echelleMax: 0.9 });
    ouvertureTimeline(tl, 1.75);
    return tl;
  },
  etatFinal() { etatFinalOuverture(); },
  /* Arrivée par un lien interne : le premier écran se met en place pendant que le voile se retire. */
  arrivee() {
    if (!gsap) return;
    ouvertureTimeline(gsap.timeline({ delay: 0.12 }), 0);
  },
});
