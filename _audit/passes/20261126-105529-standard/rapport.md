# Rapport d’audit

Projet : `lekipdiet-maquette` · 26/11/2026 12:14:03 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **39 échec(s)**
- Passe : `20261126-105529-standard` · version ?v=1
- Échecs : **39**
- À regarder : **17**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (66), balayage (5), films d’ouverture (9), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (15), souris immobile (7), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-101623-rapide-cible | rapide | / | toutes | 18 | 18 | 1 | échecs |
| **20261126-105529-standard** (celle-ci) | standard | toutes | toutes | 39 | 17 | 2 | échecs |

## Échecs

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — section#graines > ul.graines-liste > li.graine:nth-of-type(1) > span.graine-nom « Alimentation » — avec section#graines > ul.graines-liste > li.graine:nth-of-type(2) > span.graine-nom « Mouvement » _(768×1024 normal)_
- **textes qui se chevauchent** — `/ki-sa-nou-le` — div.conteneur.graines-ki-grille > ul.graines-liste > li.graine:nth-of-type(1) > span.graine-nom « Alimentation » — avec div.conteneur.graines-ki-grille > ul.graines-liste > li.graine:nth-of-type(2) > span.graine-nom « Mouvement » _(768×1024 normal)_

### photo faible affichée en grand (6)

- **photo faible affichée en grand** — `/` — div.panneau-media:nth-of-type(1) > figure.media.panneau-photo > picture > img « Des mains d'enfant rangent des fruits péi dans des » — grok/public-enfants (4/5, faible, 28 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/nos-actions` — li#ateliers-ludiques > figure.media.format-photo > picture > img « Un jeu d'atelier : petits pots d'épices à sentir,  » — grok/format-ateliers-ludiques (4/5, faible, 50 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/nos-actions` — li#ateliers-culinaires > figure.media.format-photo > picture > img « Des mains tranchent un ananas Victoria, entourées  » — grok/format-atelier-culinaire (5/5, faible, 50 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/nos-actions` — li#village-sante > figure.media.format-photo > picture > img « Un village santé en plein air : tentes blanches so » — grok/format-village-sante (4/5, faible, 50 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/nos-actions` — li#degustations > figure.media.format-photo > picture > img « Stand Dégustation de Kultiv nout santé : fruits pé » — stand-degustation (3/5, faible, 50 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/nos-actions` — li#depistage > figure.media.format-photo > picture > img « Une table de dépistage : tensiomètre, gants et ver » — grok/format-depistage (4/5, faible, 50 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### contenu inaccessible (1)

- **contenu inaccessible** — `/` — section#formats > div.formats-fenetre:nth-of-type(2) > ul.formats-piste > li.format.format--velo:nth-of-type(5) « Vélo à smoothie On pédale, le blender tourne : le  » — 1 élément(s) de galerie hors de l'écran, sans défilement possible _(1366×768 sansJs)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.ouv-texte:nth-of-type(2) > p.ouv-actions:nth-of-type(2) > a.bouton « Retour à l'accueil » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-actions:nth-of-type(2) > a.bouton « Demander une animation » _(844×390 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.ouv-texte:nth-of-type(2) > p.info-cle:nth-of-type(3) « 0692 62 62 23 · lekipdiet@gmail.com » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/nos-projets` — section#debut > div.ouv-projets-contenu.conteneur > p.info-cle:nth-of-type(3) « En cours : Nutrition Marmay, 2025-2028 » _(1366×768 sansJs)_

### zone tactile sous 44 px (12)

- **zone tactile sous 44 px** — `/contact` — dl.coordonnees > div:nth-of-type(1) > dd > a.coordonnee « 0692 62 62 23 » — 154 × 31 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/contact` — dl.coordonnees > div:nth-of-type(2) > dd > a.coordonnee.coordonnee--email « lekipdiet@gmail.com » — 251 × 31 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste.fx-fini > li.partenaire:nth-of-type(1) > a « Nutrition Marmay » — 322 × 26 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste.fx-fini > li.partenaire:nth-of-type(2) > a « Kultiv nout santé » — 322 × 26 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste.fx-fini > li.partenaire:nth-of-type(3) > a « Artrouv lo gou, Ambassadeurs Santé » — 322 × 26 px _(390×844 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste.fx-fini > li.partenaire:nth-of-type(4) > a « Le Mois du Kèr » — 322 × 26 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste.fx-fini > li.partenaire:nth-of-type(5) > a « Artrouv lo gou » — 322 × 26 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste > li.partenaire:nth-of-type(1) > a « Nutrition Marmay » — 322 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste > li.partenaire:nth-of-type(2) > a « Kultiv nout santé » — 322 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste > li.partenaire:nth-of-type(3) > a « Artrouv lo gou, Ambassadeurs Santé » — 322 × 26 px _(390×844 sansJs)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste > li.partenaire:nth-of-type(4) > a « Le Mois du Kèr » — 322 × 26 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/ki-sa-nou-le` — section#partenaires > ul.partenaires-liste > li.partenaire:nth-of-type(5) > a « Artrouv lo gou » — 322 × 26 px _(390×844 sansJs, 320×568 sansJs)_

### contraste insuffisant (10)

- **contraste insuffisant** — `/contact` — aside.recap > dl > div:nth-of-type(1) > dt « Demande » — 4.27:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/contact` — aside.recap > dl > div:nth-of-type(2) > dt « Public » — 4.27:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/contact` — aside.recap > dl > div:nth-of-type(3) > dt « Formats » — 4.27:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/nos-actions` — li#enfants > div.public-texte > p.panneau-sous:nth-of-type(1) « De la maternelle au lycée » — 1.86:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/nos-actions` — li#grand-public > div.public-texte > p.panneau-sous:nth-of-type(1) « Marchés, quartiers, événements » — 1.86:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/nos-actions` — li#seniors > div.public-texte > p.panneau-sous:nth-of-type(1) « Bien vieillir » — 1.86:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/nos-actions` — li#salaries > div.public-texte > p.panneau-sous:nth-of-type(1) « En entreprise » — 1.86:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/nos-actions` — li#collectivites > div.public-texte > p.panneau-sous:nth-of-type(1) « Communes et structures partenaires » — 1.86:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/nos-projets` — section#nutrition-marmay > div.conteneur.chapitre-grille > div.chapitre-texte:nth-of-type(1) > p.projet-quand:nth-of-type(1) « En cours 2025-2028 » — 1.00:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/nos-projets` — section#ambassadeurs-sante > div.conteneur > div.chapitre-tete:nth-of-type(1) > p.projet-quand:nth-of-type(1) « Au collège » — 1.00:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### accessibilité (axe) : color-contrast (2)

- **accessibilité (axe) : color-contrast** — `/contact` — aside > dl > div:nth-child(1) > dt ; aside > dl > div:nth-child(2) > dt ; div:nth-child(3) > dt — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/nos-actions` — #enfants > .public-texte > .panneau-sous.vu[data-anime=""] ; #grand-public > .public-texte > .panneau-sous.vu[data-anime=""] ; #seniors > .public-texte > .panneau-sous.vu[data-anime=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### texte coupé (1)

- **texte coupé** — `/nos-actions` — ul.mosaique > li.mosaique-tuile.mosaique-tuile--4:nth-of-type(4) > a > span.mosaique-nom « Dégustations » — coupé par section#debut > ul.mosaique > li.mosaique-tuile.mosaique-tuile--4:nth-of-type(4) > a « Dégustations » _(768×1024 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/contact` — page large de 365 px — largeurs : 320, 360 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (5)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `ki-sa-nou-le.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `nos-actions.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `nos-projets.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/nos-projets` — 1240 × 44 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(1366×768)_

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#demande « Votre demande, en trois étapes 1. Pour qui · 2. Qu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#lettre « La lettre de Lékip Diet Actualités et recettes, de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/ki-sa-nou-le` — section#equipe « Une équipe, plusieurs métiers Chaque animation réu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/nos-actions` — section#themes « Les thèmes abordés Tirés de nos projets et de nos  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (4.9 %), voir comparaisons/rechargement-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — ul.formats-piste — rangee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — div.format-velo — velo : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **film de l'ouverture /ki-sa-nou-le 390×844** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 39 min de travail pour 75 min de budget, 61 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 7 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /contact, /ki-sa-nou-le, /nos-actions, /nos-projets.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2882 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2727 ms depuis le premier octet
- Ouverture /ki-sa-nou-le (1366×768) : 2851 ms depuis le premier octet
- film de l'ouverture /ki-sa-nou-le 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /nos-actions (1366×768) : 2897 ms depuis le premier octet
- Ouverture /nos-projets (1366×768) : 2887 ms depuis le premier octet
- Ouverture / (390×844) : 2910 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2768 ms depuis le premier octet
- Ouverture /nos-actions (390×844) : 2910 ms depuis le premier octet
- film de l'ouverture /nos-actions 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /nos-projets (390×844) : 2897 ms depuis le premier octet
- bords de l’écran /ki-sa-nou-le 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 604 images d’intro, 39 de voile et 146 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /ki-sa-nou-le : aucune section épinglée ou plein écran.
- Tient dans l'écran /nos-actions : aucune section épinglée ou plein écran.
- Tient dans l'écran /nos-projets : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 380, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 133, tâche la plus longue 0 ms
- Fluidité /ki-sa-nou-le 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /nos-actions 1366×768 (molette) : 0 % d'images lentes sur 384, tâche la plus longue 0 ms
- Fluidité /nos-projets 1366×768 (molette) : 0 % d'images lentes sur 275, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1356, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1415, tâche la plus longue 0 ms
- Fluidité /ki-sa-nou-le 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /nos-actions 390×844 (doigt) : 0 % d'images lentes sur 1423, tâche la plus longue 0 ms
- Fluidité /nos-projets 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /ki-sa-nou-le : 0.27 s de calcul au chargement (téléphone ralenti).
- Vitesse /nos-actions : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /nos-projets : 0.24 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,films
```
