KIAN WEBB THEATRE PORTFOLIO — PAGES CMS UPDATE

This package adds Pages CMS editing while preserving the existing website design.

FILES TO UPLOAD TO THE ROOT OF YOUR GITHUB REPOSITORY (main branch):
- .pages.yml       Pages CMS editor configuration (hidden dot-file)
- portfolio.json   Editable portfolio content
- script.js        Updated site script that reads portfolio.json
- index.html       Updated page script reference

Do not replace style.css. Keep the images folder. The old portfolio.js is no longer used; it can remain in the repository harmlessly.

GITHUB UPLOAD STEPS
1. Open https://github.com/KianWebb955/kian-webb-theatre-portfolio
2. Click Add file, then Upload files.
3. Drag in the four files listed above. Make sure .pages.yml is included (it starts with a dot).
4. Commit directly to main.
5. Wait for Cloudflare to deploy the new commit.

PAGES CMS
Open https://app.pagescms.org, open this repository, and select Portfolio content. You can edit the introduction, contact details, education, productions, credits, descriptions, skills, and upload/select production photos. Saving in Pages CMS commits to GitHub; Cloudflare should redeploy after the push.

IMAGE NOTE
Pages CMS uploads photos into the repository's images folder and saves their public /images/... paths in portfolio.json. The website displays the first image on each project card and all selected images in its project detail view.
