# Lékip Diet : maquette

Maquette du futur site de Lékip Diet, association réunionnaise de promotion et de prévention santé.
Adresse prévue : https://lekipdiet-maquette.vercel.app

Direction « Salut zot toute » : crème coco, bandes lagon, framboise pour l'action, titres Baloo 2 et texte Figtree, couleurs vives du logo réservées au logo, aux fruits dessinés et aux pastilles.

## Pages
- Accueil : intro où les lettres du logo s'emboîtent, Pour qui ? (5 publics), Planter des graines, l'équipe, les formats (vélo à smoothie animé), les projets, le livret Mange pou ton kèr, appel final.
- Ki sa nou lé : qui est l'association, les quatre graines, l'équipe, sa façon de faire, ses partenaires.
- Nos actions : les publics, les six façons d'animer, le vélo à smoothie, les thèmes, le dépistage.
- Nos projets : Nutrition Marmay, Kultiv nout santé, Artrouv lo gou, Les Ambassadeurs Santé, Le Mois du Kèr (septembre 2025, terminé) et le livret.
- Contact : demande d'animation en trois étapes (préremplie depuis les autres pages), lettre d'information, réseaux.
- 404.

Pages du site actuel non reprises en page à part : les sous-pages Kultiv nout santé, Artrouv lo gou, Les Ambassadeurs Santé et Mois du Ker sont devenues des chapitres de Nos projets. Elles peuvent redevenir des pages dédiées en v2.

## À fournir par le client (à compléter)
- Mentions légales : nom officiel de l'association, numéro RNA ou SIRET, adresse du siège, responsable de la publication.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse relevée dans les conditions d’utilisation de Vercel en novembre 2026).
- Politique de confidentialité (formulaire de demande, lettre d'information).
- Adresse postale ou zone d'intervention précise : absente du site actuel ; la maquette dit seulement « La Réunion » et « opérateur Nord de Nutrition Marmay ».
- Horaires : absents du site actuel, aucun horaire n'est affiché.
- Tarifs des animations : absents, la maquette n'en affiche aucun (seuls les prix du livret, 5,90 € et 10 €, viennent du site actuel).
- Noms et photos de l'équipe : absents, la maquette parle des métiers seulement.
- Le document gratuit du Mois du Kèr pour les enseignants : à fournir pour le mettre en téléchargement.
- Crédits des illustrations générées : chaque image créée par IA porte la mention « Illustration générée », à garder sur le site final.
- Lien LinkedIn : celui du site actuel mène à l'espace d'administration ; fournir l'adresse publique de la page.

## Points à vérifier avec le client
- Nutrition Marmay : la maquette cite le communiqué de l'ARS La Réunion du 2 avril 2026 (Lékip Diet opérateur pour le Nord). Information publique, absente du site actuel : à confirmer.
- « AUT » (thèmes des Ambassadeurs Santé) est lu comme « aliments ultra-transformés ».
- Le livret s'appelle « manzé pou lo ker » sur le site actuel et « Mange pou ton kèr » sur sa couverture : la maquette suit la couverture.
- Le pied de page du site actuel dit « ©2021 par Mangeons mieux » : ancien nom ?
- Le Mois du Ker de septembre 2025 était encore présenté comme à venir.
- Photos de jeunes (Artrouv lo gou, Kultiv nout santé) : reprises du site actuel ; vérifier les autorisations de diffusion.

## Simulé dans la maquette
Demande d'animation, inscription à la lettre, commande du livret : rien n'est envoyé, et le message le dit.

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), formulaires et commande simulés, mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette
- Textes : `donnees/textes/fr.json` ; données (publics, formats, projets, partenaires, listes) : `donnees/*.json`.
- Pages : `source/pages/*.mjs`, gabarits communs `source/gabarits/`, style `assets/css/site.css`, effets `assets/js/site.js`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les pages HTML à la main).
- Images : `plan-images.json`, produites par le pipeline de la bibliothèque des maquettes.
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
