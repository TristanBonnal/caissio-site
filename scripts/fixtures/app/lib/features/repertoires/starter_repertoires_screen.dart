// Call sites come before the definitions, as in the app.
final study = localizedStarter(pgn, chapter: (key) => starterChapterName(l10n, key), note: (key) => starterNote(l10n, key));
final title = starterName(l10n, starter); final hint = starterHint(l10n, starter);

String starterName(AppLocalizations l10n, StarterRepertoire starter) =>
    switch (starter) {
      StarterRepertoire.caroKann => l10n.starterCaroKann,
    };

String starterHint(AppLocalizations l10n, StarterRepertoire starter) =>
    switch (starter) {
      StarterRepertoire.caroKann => l10n.starterCaroKannHint,
    };

String starterNote(AppLocalizations l10n, String key) => switch (key) {
  'caroC6' => l10n.starterNoteCaroC6,
  'caroBf5' => l10n.starterNoteCaroBf5,
  'caroH5' => l10n.starterNoteCaroH5,
  _ => key,
};

String starterChapterName(AppLocalizations l10n, String key) => switch (key) {
  'advance' => l10n.starterChapterAdvance,
  'exchange' => l10n.starterChapterExchange,
  _ => key,
};
