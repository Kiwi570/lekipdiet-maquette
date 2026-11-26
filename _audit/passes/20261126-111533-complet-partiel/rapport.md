# Rapport d’audit

Projet : `lekipdiet-maquette` · 26/11/2026 12:21:26 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261126-111533-complet-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-101623-rapide-cible | rapide | / | toutes | 18 | 18 | 1 | échecs |
| 20261126-105529-standard | standard | toutes | toutes | 39 | 17 | 2 | échecs |
| **20261126-111533-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 1 | 1 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-actions:nth-of-type(2) > a.bouton « Demander une animation » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

## À regarder

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#demande « Votre demande, en trois étapes 1. Pour qui · 2. Qu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /ki-sa-nou-le : aucune section épinglée ou plein écran.
- Tient dans l'écran /nos-actions : aucune section épinglée ou plein écran.
- Tient dans l'écran /nos-projets : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/contact --seulement=fichiers,mesures
```
