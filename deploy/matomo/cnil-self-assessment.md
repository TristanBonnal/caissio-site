# Auto-évaluation CNIL : mesure d'audience de caissio.app

Grille suivie : [outil d'auto-évaluation relatif à la mise en œuvre d'une solution de mesure d'audience exemptée de consentement](https://www.cnil.fr/sites/default/files/2025-07/outil_d_auto-evaluation_mesure_d_audience.pdf) (CNIL, juillet 2025), [page de la CNIL sur les outils de mesure d'audience](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-les-outils-de-mesure-daudience).

Solution : Matomo 5 auto-hébergé sur le serveur de caissio.app (`stats.caissio.app`), alimenté par le petit traceur du site (`app/utils/measurement.ts`, `app/plugins/measurement.client.ts`), jamais par `matomo.js`. Conception : `openspec/changes/add-audience-measurement/design.md` (archivé sous `openspec/changes/archive/` une fois en ligne).

D'après cette auto-évaluation, la mesure d'audience de caissio.app respecte les critères établis par la CNIL et peut être mise en œuvre sans consentement, tant que la configuration ci-dessous est en place. Elle se limite à :

- l'analyse des contenus consultés (pages vues, langue, site d'origine) ;
- la détection de problèmes de navigation et l'optimisation de l'ergonomie (quels boutons Google Play sont pressés, et où).

Elle exclut toute mesure à visée marketing (performance de campagnes, canaux d'acquisition, conversion publicitaire, lutte contre la fraude publicitaire) et toute création de cohorte d'utilisateurs.

Éditeur et responsable du traitement : Tristan Bonnal, qui héberge lui-même Matomo. Il n'y a pas de prestataire : les critères « sous-traitance » sont sans objet, aucune donnée ne quitte le serveur.

## Critères

| Objectif | Critère | Mesure technique (CNIL) | Respecté | Action à entreprendre / configuration |
|---|---|---|---|---|
| Finalité unique | Instructions pour désactiver toute fonctionnalité hors cadre | N/A | Oui | Aucun module hors cadre installé (pas de Heatmap & Session Recording, Form Analytics, A/B Testing, Funnels, Media Analytics, Marketing Campaigns Reporting) ; aucun objectif ni e-commerce configuré. Ne pas installer de module du Marketplace sans repasser cette grille. |
| Finalité unique | Données collectées minimisées | En-têtes HTTP minimisés (version majeure du système et du navigateur) | Oui | Le traceur n'envoie que le chemin de la page (sans paramètres ni ancre), son titre, sa langue et le site d'origine, sans la taille de l'écran. Le mode CNIL imposé fait que Matomo ne garde du navigateur et du système que leur version majeure et n'enregistre pas le modèle d'appareil (vérifié le 2026-12-04 sur un hit de test) ; la localisation est déduite de l'adresse déjà tronquée de deux octets (base DB-IP locale), donc approximative. La politique de confidentialité liste ces données. |
| Finalité unique | Au plus trois types d'évènements | Présence sur une page ; utilisation d'une fonctionnalité ; temps de chargement, défilement, temps passé | Oui | Deux types seulement : la page vue et l'évènement « Play Store / press / <emplacement> ». Ni temps de chargement, ni défilement, ni heartbeat. |
| Sous-traitance | Accord de traitement (DPA) au titre de l'article 28 | N/A | Sans objet | Auto-hébergement par l'éditeur, pas de sous-traitant. |
| Sous-traitance | Aucune mise en commun de données brutes de plusieurs clients | N/A | Sans objet | Une seule instance, un seul site (`idsite` 1). |
| Sous-traitance | Aucune réutilisation pour le compte du prestataire | N/A | Sans objet | Pas de prestataire ; Matomo n'envoie aucune donnée de mesure à un tiers. Mise à jour automatique désactivée (mise à jour mensuelle à la main, `deploy/README.md`). |
| Sous-traitance | Point de contact du prestataire | N/A | Sans objet | Contact de l'éditeur : contact@caissio.app, dans la politique de confidentialité et les mentions légales. |
| Pas de suivi hors du site | Aucun import de données externes | Pas de collecte d'identifiant client, d'UTM ou d'identifiant de campagne dans les URL ; référent limité au domaine ; aucune intégration d'outils tiers | Oui | Le traceur retire paramètres et ancre de l'URL de la page, et n'envoie du référent que son origine (`https://site/`). Côté Matomo : Confidentialité › Anonymiser les données › référent « ne garder que le domaine ». Aucune intégration (Google Ads, Search Console, CRM…). |
| Pas de suivi hors du site | Aucun identifiant permettant un suivi sur plusieurs domaines | Cookie first-party seulement ; IP pseudonymisée (au moins le dernier octet) ; empreinte avec composante propre au site et composante temporelle ; aucun marquage récupérant des données personnelles | Oui | Aucun cookie ni identifiant (`cookie=0`, pas de `_id`) et rien dans le navigateur. Adresse IP tronquée de deux octets avant tout enregistrement (Confidentialité › Anonymiser les données). Matomo calcule l'identifiant de visite côté serveur avec l'identifiant du site et un sel renouvelé chaque jour : propre au site, durée de vie d'une journée. Aucun suivi de formulaire. Géolocalisation : fournisseur par défaut (pays déduit de la langue), donc jamais plus précise que la ville. |
| Pas de suivi hors du site | Aucune mesure de couverture (« reach ») unifiée | Désactivation des outils de mesure du reach | Oui | Un seul site mesuré, aucun rapport inter-sites, aucun module de ce type. |
| Statistiques anonymes | Rapports et exports uniquement statistiques et anonymes | Agrégation à la dizaine la plus proche, ou analyse justifiant l'anonymat | Partiel | Matomo présente des nombres exacts dans ses rapports ; le mode CNIL imposé arrondit les données des segments et limite les segments disponibles. Écart à la mesure recommandée, justifié ainsi : aucun identifiant durable, IP tronquée de deux octets, référent réduit au domaine, URL sans paramètre. Le journal des visites et le profil visiteur sont désactivés (imposé par le mode CNIL), seul l'administrateur a accès à l'interface (un seul compte, aucun accès anonyme), et aucun export n'est partagé. |
| Statistiques anonymes | Anonymisation effective quels que soient les critères de sélection | — | Oui, sous condition | Avec le journal des visites et le profil visiteur désactivés, les segments ne donnent que des agrégats ; les seules dimensions sont la page, la langue, le domaine d'origine, le type d'appareil, le navigateur et le système (version majeure), et une localisation approximative, sans identifiant ni adresse complète. |
| Statistiques anonymes | Aucun suivi de la navigation d'un utilisateur unique | Désactivation de tout rejeu de session | Oui | Pas de module Session Recording ; journal des visites et profil visiteur désactivés. |
| Droit d'opposition | Une modalité d'opposition existe | Bouton ou lien dans la politique de confidentialité | Oui | Interrupteur « Mesure d'audience sur ce site » dans la section site web de `/privacy/`, dans les quatre langues, utilisable au clavier et annoncé par les lecteurs d'écran. |
| Droit d'opposition | Le refus est pris en compte dans la durée | Cookie d'opposition, ou empreinte ajoutée à une liste repoussoir | Oui (mesure alternative) | Au lieu d'un cookie, le choix est gardé dans le `localStorage` du navigateur (`caissio:measurement` = `off`), sans limite de durée et jamais envoyé ; le traceur le relit avant chaque envoi. Do Not Track et Global Privacy Control sont aussi respectés. |

## Réglages Matomo à vérifier sur le serveur

Cases à confirmer à l'installation puis à chaque mise à jour mensuelle (installation vérifiée le 2026-12-04) :

- [x] Confidentialité › Conformité : mode CNIL imposé (par `config.ini.php`, section `CnilPolicy`, donc non désactivable depuis l'interface), chaque critère conforme ; seul « Désinscription » est inconnu, traité par les lignes « Droit d'opposition » de ce tableau
- [x] Confidentialité › Anonymiser les données : IP tronquée de 2 octets, aussi pour la géolocalisation ; référent « ne garder que le domaine » ; suppression des données brutes de plus de 13 mois (395 jours)
- [x] Paramètres généraux : journal des visites et profil visiteur désactivés ; archivage déclenché par le navigateur désactivé
- [x] Super-utilisateur unique, aucun accès anonyme ; sans double authentification, par choix de l'éditeur (mot de passe long et unique)
- [x] Aucun module hors cadre installé ou activé (liste ci-dessus)
- [x] Site `https://caissio.app` d'identifiant 1, sans objectif ni e-commerce
