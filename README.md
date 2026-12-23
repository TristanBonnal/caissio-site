# caissio.app

Site vitrine de [Caïssio](https://play.google.com/store/apps/details?id=fr.tristan.caissio), l'application Android d'entraînement aux ouvertures d'échecs. Site statique en cinq langues : français (`/`), anglais (`/en/`), espagnol (`/es/`), portugais du Brésil (`/pt-br/`), allemand (`/de/`). L'app n'existe qu'en quatre langues : les pages allemandes le disent à côté de chaque bouton Google Play, citent les libellés anglais de l'app et renvoient les Nouveautés vers `/en/whats-new/`.

## Stack

- Nuxt 4 en génération statique (`nuxt generate`), sortie dans `.output/public`, servable par n'importe quel serveur de fichiers (nginx, Raspberry Pi…).
- Tailwind CSS 4, polices Lexend et Nunito auto-hébergées (`@nuxt/fonts`).
- `@nuxtjs/i18n`, `@nuxt/content` (blog et pages légales), `@nuxt/image` (AVIF/WebP générés au build).
- SEO : `@nuxtjs/sitemap`, `@nuxtjs/robots`, `nuxt-schema-org`, `nuxt-seo-utils`, `nuxt-og-image` (images Open Graph générées au build).
- Aucun traceur, cookie ni ressource tierce.

## Commandes

Node 22 ou plus.

```bash
npm install
npm run dev            # développement, http://localhost:3000
npm run preview        # build statique puis service de .output/public, http://localhost:4173
npm run generate       # build statique seul (lance d'abord check:content)
npm run lint
npm run typecheck
npm run check:content  # clés de traduction manquantes, typographie française, notes de version
npm run import:screens -- ../caissio   # copie les captures du dépôt de l'app (tool/store_screens.sh l'appelle)
npm run import:changelog               # importe les notes de version de l'app
npm run import:starters                # importe les répertoires prêts de l'app (lignes, noms, notes, flèches), puis les données du finder
npm run import:openings                # données du finder d'ouvertures seules (public/tools/openings.json)
```

## Où vit le contenu

| Contenu | Fichier | Reflète, dans le dépôt de l'app |
|---|---|---|
| Textes du site (accueil, FAQ, menus, métadonnées) | `i18n/locales/{fr,en,es,pt-br,de}.json` | `docs/store-listing.md` |
| Prix, essai, identifiant Play Store, éditeur, hébergeur | `app/app.config.ts` | écran Pro et écran À propos |
| Profils publics de l'auteur (`publisher.profiles`) et de Caïssio (`app.profiles`), repris par la page À propos et le JSON-LD (`sameAs`) | `app/app.config.ts` | — |
| Page À propos (`/a-propos/`, `/en/about/`, `/es/acerca-de/`, `/pt-br/sobre/`, `/de/ueber/`) : texte, section auteur dans `::author-section` | `content/pages/<langue>/about.md` ; chemins traduits dans `app/pages/about.vue` | `README.md` et `docs/store-listing.md` pour les faits sur l'app |
| Liste des fonctionnalités, tableau Gratuit/Pro, captures associées | `app/utils/siteContent.ts` | quotas et fonctions Pro de l'app |
| Politique de confidentialité | `content/pages/<langue>/privacy.md` | ancien `privacy.html` (dans `legacy/`) |
| Articles de blog, dont leurs 3 à 5 points clés (`takeaways`) | `content/blog/<langue>/<slug>.md` | `docs/srs-simulation.md` pour l'article FSRS |
| Captures d'écran | `public/screens/{fr,en,es,pt-br}/` | `docs/store/screens/<langue>/` (rendues depuis l'app par `tool/store_screens.sh`, l'éventail des thèmes dans `docs/store/themes-<langue>.png`) via `npm run import:screens` ; les pages allemandes montrent les captures anglaises |
| Page Nouveautés (`/whats-new/`) | `app/data/changelog.json` | `lib/features/settings/changelog.dart` et `lib/core/l10n/app_{fr,en,es,pt}.arb` via `npm run import:changelog` |
| Pages d'ouvertures : lignes, noms des chapitres, notes, flèches, idée en une ligne | `app/data/starters.json` | `assets/starters/*.pgn`, `lib/core/chess/starter_repertoires.dart`, `lib/features/repertoires/starter_repertoires_screen.dart` et `lib/core/l10n/app_{fr,en,es,pt}.arb` via `npm run import:starters` |
| Outils gratuits (`/outils/`, `/en/tools/`, `/es/herramientas/`, `/pt-br/ferramentas/`, `/de/tools/`) : texte de chaque outil, questions | `content/tools/<langue>/{quiz,finder,plan,elo}.md` ; introduction dans `content/pages/<langue>/tools.md` ; chemins traduits dans `app/pages/tools/index.vue` et `app/utils/tools.ts` ; règles dans `app/utils/{quiz,training-plan,elo}.ts` | — |
| Finder d'ouvertures : noms par position (lichess chess-openings, CC0), noms traduits, positions des répertoires prêts | `public/tools/openings.json` | `assets/openings/openings.tsv` et `assets/openings/starter_names.tsv` via `npm run import:starters` (ou `import:openings`) |
| Coups qui définissent chaque ouverture (diagramme du hub, répertoire d'une position du finder) | `definingMoves` dans `scripts/starters.mjs` | — |
| Badges Google Play | `public/badges/` | — |
| Icône du site : `favicon.svg` (source), `favicon.ico` (16, 32 et 48 px, régénéré par `npm run build:favicon` quand le SVG change) | `public/favicon.svg`, `public/favicon.ico` | — |

Un article traduit garde le même `translationKey` dans chaque langue ; le sélecteur de langue et les balises hreflang ne pointent que vers les traductions existantes, sinon vers le blog de la langue.

`/privacy.html` (URL déclarée dans la Play Console) redirige vers `/privacy/` : redirection 301 sur le serveur, page de rafraîchissement ailleurs. L'ancienne adresse GitHub Pages, `https://tristanbonnal.github.io/caissio-site/privacy.html`, encore ouverte par les versions publiées de l'app, est le seul fichier que publie GitHub Pages : `github-pages/privacy.html`, déployé par `.github/workflows/pages.yml`. Tout le reste du dépôt y répond 404, pour qu'aucune copie des pages du site n'y soit indexée.

## Nouveautés

À chaque nouvelle version de l'app, lancer `npm run import:changelog`, vérifier le diff de `app/data/changelog.json`, puis commiter et publier. Le script lit le dépôt de l'app dans `CAISSIO_APP_DIR` (par défaut `../caissio`), par exemple `CAISSIO_APP_DIR=~/dev/caissio npm run import:changelog`. Il échoue si une version n'a pas ses notes dans une des quatre langues ; `npm run check:content` refuse aussi une version sans notes dans une langue.

## Répertoires prêts

Quand les répertoires prêts de l'app changent (lignes, chapitres, notes ou flèches), lancer `npm run import:starters`, relire le diff de `app/data/starters.json` (les chapitres dont la ligne ou les notes ont changé sont ceux dont le paragraphe est à relire), puis commiter. Comme l'import des nouveautés, le script lit le dépôt de l'app dans `CAISSIO_APP_DIR` (par défaut `../caissio`). Il rejoue chaque ligne avec `chess.js` et échoue, en nommant le fichier et la clé, sur un coup illégal ou un nom de chapitre ou une note sans texte dans une des quatre langues de l'app. Les textes allemands viennent de `i18n/starters-de.json`, maintenu à la main : l'import échoue si une clé y manque et signale les clés que l'app a retirées.

Le même import réécrit ensuite `public/tools/openings.json`, les données du finder d'ouvertures : le nom et le code ECO de chaque position nommée de la liste de l'app, les noms traduits par l'app, et pour chaque position d'une ligne d'un répertoire prêt la clé de ce répertoire (celui dont la ligne suit le plus loin les `definingMoves`). Il échoue si le fichier dépasse 150 Ko compressé.

## Outils gratuits

Les règles des outils sont des modules purs testés par `node --test` : le quiz (`app/utils/quiz.ts`, table de règles revue avec le mainteneur, voir le design de `add-free-tools`), le plan d'entraînement (`app/utils/training-plan.ts`, d'après la semaine type du guide pour progresser), le calcul Elo (`app/utils/elo.ts`) et la lecture du finder (`app/utils/finder.ts`). Changer une réponse du quiz ou une règle du plan, c'est changer le module et ses tests, puis le texte de la page qui l'explique dans les cinq langues.

**Chaque année, en janvier** : vérifier sur le [handbook FIDE](https://handbook.fide.com/) si une nouvelle édition du règlement des classements (chapitre B02) est entrée en vigueur. Le calculateur suit l'édition du 1er mars 2024 modifiée au 1er octobre 2025 (`fideEdition` dans `app/utils/elo.ts`). Si une nouvelle édition change les tables 8.1.1 et 8.1.2, la règle des 400 points ou les coefficients K, mettre à jour le module et ses tests, puis l'édition nommée dans les cinq pages `content/tools/<langue>/elo.md` et dans `tools.elo.source` des fichiers `i18n/locales/*.json`.

## Étude sur la sortie de théorie

L'étude « À quel coup sort-on de la théorie ? » se reconstruit depuis un mois de la [base ouverte de lichess](https://database.lichess.org/) (CC0) :

```bash
npm run study:opening-depth -- 2026-11                     # lit le mois en streaming depuis database.lichess.org
npm run study:opening-depth -- 2026-11 --file <mois>.pgn.zst  # ou une copie locale du même fichier
```

Le script (`scripts/study/`, tests `node --test` dans le même dossier) lit le fichier pzstd bloc par bloc, sans rien écrire sur le disque, rejoue les parties dans un thread par cœur et n'écrit qu'à la fin `content/data/opening-depth-<mois>.json`, les agrégats d'où viennent tous les chiffres de l'article. Deux passes sur le même mois donnent le même fichier. Un mois complet (une trentaine de Go compressés) prend environ une heure sur 16 cœurs et quelques Go de mémoire ; rien ne tourne en CI. `--book-threshold` change le seuil du livre (50 par défaut) ; les seuils 25 et 100 sont toujours calculés dans `sensitivity`. Les définitions (filtres, livre, tranches, échantillon d'une partie sur 11, cellules de moins de 2 000 parties marquées « trop peu de parties ») sont dans le design de `publish-opening-depth-study` et dans la section méthode de l'article.

**Chaque année** : relancer le script sur un mois plus récent, garder l'URL de l'article, mettre à jour sa date et son mois, et ajouter les nouveaux CSV à côté de ceux de l'édition précédente.
