# Sky Serpent: Meteor Rush (iPhone)

The game lives in `www/` (same game as Android). `ios/` is the iPhone app around it.
Codemagic builds it from this repository using `codemagic.yaml` and uploads it to TestFlight.

To update the game: replace `www/index.html` with the new version and start a new Codemagic build.
