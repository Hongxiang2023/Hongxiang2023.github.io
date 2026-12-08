# Personal academic homepage

A custom static template combining the clear research introduction of Wei Qiu’s homepage with the profile column and publication emphasis of Liran Mao’s homepage. The HTML shell, styling, and navigation are custom; the validated profile renderer is adapted from CV to Homepage. Existing attribution and license files are retained.

## Edit and preview

Edit `site.json` for biography, publications, experience, education, projects, and links. Only include information intended to be public. Add an optional portrait with `avatar: "assets/media/portrait.jpg"` and place that file in the specified path. Publication entries also support optional images and links. Empty sections are omitted.

Run `python3 build.py`, then `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs`.

## Customize the template

- `template.html`: page structure, profile column, navigation, footer.
- `assets/css/personal.css`: colors, typography, spacing, responsive layouts, and print styles.
- `assets/js/personal.js`: mobile menu and current-section indicator.
- `build.py`: profile validation and content markup. Author emphasis uses surname plus given-name initials; adjust for a different publication name convention.

The page loads only personal.css and personal.js; legacy bundled style assets are not used. No npm install, external fonts, or frontend framework is required. Keep the portrait and any publication figures optional; the layout works without them.

## GitHub Pages

The generated `docs` directory is the deployment artifact. Publish from `main:/docs` after confirming the public repository and website address. Repository: https://github.com/Hongxiang2023/Hongxiang2023.github.io
Website: https://hongxiang2023.github.io/
