# Kishan K — Personal Website

A responsive, multi-page college Web Technology Programming Assignment 1 website using HTML5, CSS3, JavaScript, and jQuery.

## Pages

- `index.html` — Resume page shown at the GitHub Pages project root, matching the reference URL style (`...github.io/Resume/`).
- `home.html` — Home, introduction, selected academic projects, skills, and contact links.
- `resume.html` — Resume with education, projects, skills, and achievements. Use **Print / save as PDF** to export it.
- `biodata.html` — Separate Bio-data page. Fields marked “Add your details” are intentionally left for you to complete.
- `assets/css/styles.css` — Shared responsive styles, layouts, animations, and print rules.
- `assets/css/resume.css` — Custom resume layout, responsive styles, and print rules.
- `assets/js/main.js` — jQuery mobile navigation, scroll reveal, smooth in-page navigation, and dynamic year.
- `assets/images/profile.jpeg` — Profile photo shown in the resume header.

The resume page uses the details from the supplied resume. Review the information before publishing. Update the sample/placeholder fields and profile URLs as needed. jQuery and Google Fonts are loaded from their CDNs, so those enhancements need an internet connection; the browser still renders the site's content and local styles without them.

## Run locally

Open `index.html` in a browser. For a local web server, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>. If Python isn't installed, VS Code's Live Server extension can serve the folder.

## Publish this existing repository with GitHub Pages

The public repository `kishank2006/resume` already exists. Its current branch is `main`; the resume site is prepared to replace the old root contents while preserving the repository's other existing files. The root `index.html` is the resume, so the project URL opens directly to it.

1. Sign in to GitHub as `kishank2006` and open the repository: <https://github.com/kishank2006/resume>.
2. Push the prepared commit to the existing `main` branch. The local deployment checkout is `work/deploy-Resume` in the project workspace; if redoing this manually, clone the repository and copy the site files into its root before committing and pushing.
3. In the repository, select **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then click **Save**.
5. Wait for the deployment to finish. GitHub will show the public URL in **Settings → Pages**. It should follow this project-site pattern:

   `https://kishank2006.github.io/resume/`

   Use the exact URL displayed in Pages settings if GitHub formats the repository path differently.
6. Open that URL and check that the resume appears at the root, then visit `home.html` and `biodata.html` from the navigation.

If the site returns 404, confirm the `main` branch and `/(root)` source are selected in Pages settings, make sure `index.html` is present at the repository root, and check the Pages deployment status in the **Actions** tab.
