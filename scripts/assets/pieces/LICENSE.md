# Caïssio piece set

Copyright (C) 2026 Tristan Bonnal. All rights reserved.

Caïssio's own pieces, from the app repo
(`third_party/chessground/assets/piece_sets/caissio/4.0x/`), resized to 256 px
(WebP, quality 85) for the blog's board diagrams: a 72-unit square stays sharp
up to a 3.5× screen density. They may be used only by the Caïssio app and its
website, caissio.app; copying, modifying or redistributing them needs the
copyright holder's prior written permission. Credited in the legal notice.

To refresh them after the app redraws its pieces:

    node -e "const sharp=require('sharp');for(const p of ['wK','wQ','wR','wB','wN','wP','bK','bQ','bR','bB','bN','bP'])sharp('<app repo>/third_party/chessground/assets/piece_sets/caissio/4.0x/'+p+'.webp').resize(256,256).webp({quality:85,alphaQuality:90,effort:6}).toFile('scripts/assets/pieces/'+p+'.webp')"

then render the diagrams again with `npm run diagram`.
