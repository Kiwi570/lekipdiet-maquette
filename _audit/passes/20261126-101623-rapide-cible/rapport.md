# Rapport d’audit

Projet : `lekipdiet-maquette` · 26/11/2026 11:21:56 · 6 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /

## Résumé

- Statut : **18 échec(s)**
- Passe : `20261126-101623-rapide-cible` · version ?v=1
- Échecs : **18**
- À regarder : **18**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (16), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (14), souris immobile (3), vitesse (1), captures (1)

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

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `ki-sa-nou-le.html` — fichier introuvable : /assets/partage/ki-sa-nou-le-fr.jpg
- **image de partage** — `nos-actions.html` — fichier introuvable : /assets/partage/nos-actions-fr.jpg
- **image de partage** — `nos-projets.html` — fichier introuvable : /assets/partage/nos-projets-fr.jpg

### textes qui se chevauchent (8)

- **textes qui se chevauchent** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.surtitre.masque-ecran-tres-bas:nth-of-type(1) « Promotion et prévention santé à La Réunion » — avec div.ouv-texte:nth-of-type(1) > h1.titre-geant.titre-lignes > span.tl-masque:nth-of-type(1) > span.tl « Salut zot » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **textes qui se chevauchent** — `/` — div.ouv-texte:nth-of-type(1) > h1.titre-geant.titre-lignes > span.tl-masque:nth-of-type(1) > span.tl « Salut zot » — avec div.ouv-texte:nth-of-type(1) > h1.titre-geant.titre-lignes > span.tl-masque:nth-of-type(2) > span.tl.accent « toute ! » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — article#public-enfants > div.panneau-texte:nth-of-type(2) > p.panneau-sous:nth-of-type(1) « De la maternelle au lycée » — avec article#public-enfants > div.panneau-texte:nth-of-type(2) > h3.panneau-titre « Enfants » _(1366×768 normal, 844×390 normal)_
- **textes qui se chevauchent** — `/` — ul.projets-grille.fx-fini > li.projet.projet--marmay:nth-of-type(1) > div:nth-of-type(2) > p.projet-quand:nth-of-type(1) « En cours 2025-2028 » — avec ul.projets-grille.fx-fini > li.projet.projet--marmay:nth-of-type(1) > div:nth-of-type(2) > h3 « Nutrition Marmay » _(1366×768 normal)_
- **textes qui se chevauchent** — `/` — section#livret > div.conteneur.livret-grille > div.livret-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « Le livret du Mois du Kèr » — avec section#livret > div.conteneur.livret-grille > div.livret-texte:nth-of-type(2) > h2.titre-section « Mange pou ton kèr » _(1366×768 normal)_
- **textes qui se chevauchent** — `/` — article#public-enfants > div.panneau-texte:nth-of-type(2) > p.panneau-projets:nth-of-type(3) > strong « Déjà fait : » — avec article#public-enfants > div.panneau-texte:nth-of-type(2) > p.panneau-projets:nth-of-type(3) > a:nth-of-type(2) « Les Ambassadeurs Santé » _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — article#public-enfants > div.panneau-texte:nth-of-type(2) > p.panneau-projets:nth-of-type(3) > a:nth-of-type(1) « Kultiv nout santé » — avec article#public-enfants > div.panneau-texte:nth-of-type(2) > p.panneau-projets:nth-of-type(3) > a:nth-of-type(2) « Les Ambassadeurs Santé » _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — article#public-enfants > div.panneau-texte:nth-of-type(2) > p.panneau-projets:nth-of-type(3) > a:nth-of-type(2) « Les Ambassadeurs Santé » — avec article#public-enfants > div.panneau-texte:nth-of-type(2) > p.panneau-projets:nth-of-type(3) > a:nth-of-type(3) « Le Mois du Kèr » _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### contraste insuffisant (2)

- **contraste insuffisant** — `/` — ul.projets-grille.fx-fini > li.projet.projet--marmay:nth-of-type(1) > div:nth-of-type(2) > p.projet-part:nth-of-type(3) « ARS La Réunion, Promotion Santé Réunion » — 4.43:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/` — ul.projets-grille > li.projet.projet--marmay:nth-of-type(1) > div:nth-of-type(2) > p.projet-part:nth-of-type(3) « ARS La Réunion, Promotion Santé Réunion » — 4.43:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — section#equipe > figure.media.equipe-photo > picture > img « Trois membres de Lékip Diet en t-shirt citron derr » — equipe-stand (3/5, faible, 26 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — .projet-part — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal, 390×844 normal)_

### accessibilité (axe) : listitem (1)

- **accessibilité (axe) : listitem** — `/` — .format:nth-child(1) ; .format:nth-child(2) ; .format:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(1366×768 normal, 390×844 normal)_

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

### texte de contenu sous 13 px (ordinateur) (4)

- **texte de contenu sous 13 px (ordinateur)** — `/` — article#public-enfants > div.panneau-media:nth-of-type(1) > figure.media.panneau-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.formats-piste > li.format:nth-of-type(1) > figure.media.format-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.formats-piste > li.format:nth-of-type(2) > figure.media.format-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.formats-piste > li.format:nth-of-type(3) > figure.media.format-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### typographie française (1)

- **typographie française** — `/` — article#public-enfants > div.panneau-texte:nth-of-type(2) > p.panneau-projets:nth-of-type(3) > strong « Déjà fait : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 65 ms (différence 22 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (4.8 %), voir comparaisons/rechargement-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — ul.formats-piste — rangee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — div.format-velo — velo : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 1 étape(s) notée(s), 10 min de travail pour 20 min de budget, 12 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2887 ms depuis le premier octet
- Ouverture / (390×844) : 2911 ms depuis le premier octet
- Bords de l’écran : 105 images d’intro, 5 de voile et 23 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 374, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1416, tâche la plus longue 0 ms
- Vitesse / : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
