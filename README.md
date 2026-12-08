# Research portfolio

A static academic website served by GitHub Pages. No build tools are needed.

## Updating the website

The five HTML files and this README belong in the repository root. The shared stylesheet belongs in `assets/css/style.css`, the shared script in `assets/js/main.js`, and the public CV in `documents/Talha-Mukhtar-CV.pdf`. Keep the existing `images/` directory and any other files. Upload these replacement files to their matching paths on the `main` branch; do not upload the ZIP itself or a containing folder. Check the GitHub Actions deployment, then reload the website.

## Images

Images use the existing repository paths, except the copper proposal cover: `images/scholarly-work/copper-proposal-redacted.jpg`. The previous `paper-presentation.jpg` was a copper proposal cover and contained student identifiers. Remove it from public access; upload a copy with the identifiers removed permanently under the new filename if desired. No image is needed for the coursework paper presentation. Missing images are hidden rather than replaced with filename placeholders. Confirm captions and permission to publish each photograph.

## Updating the CV

Replace `documents/Talha-Mukhtar-CV.pdf` with a public-safe PDF using the same filename. All CV links use this path. Keep private application documents and scorecards out of the public repository. Review the sharing permissions of linked research documents.

## Editing content

Open the relevant HTML file on GitHub, choose Edit, make the change and commit it. Navigation, styles and image viewer are shared across the five pages. For a local preview, open `index.html` in a browser after keeping the files in the same directory structure.
