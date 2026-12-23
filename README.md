# Shah Saad — Portfolio Website

A multi-page personal portfolio built with **HTML, CSS, and vanilla JavaScript**. No framework, build tools, paid services, backend, or package installation is required. It is designed to run locally and on **GitHub Pages**.

## 1. Put your profile photo here

After extracting the ZIP, open:

`saad-portfolio/assets/images/`

Your portrait is already installed in this ZIP. The exact file is `saad-portfolio/assets/images/profile.jpg`, and the Home and About pages already load it. You do not need to copy or rename anything.

To change it later, replace that same `profile.jpg` file with another portrait and keep the filename unchanged. A vertical photo works best; the page crops it automatically with `object-fit: cover`. Keep the other SVG files in the folder — those are project illustrations.

## 2. Preview the website

1. Extract the ZIP.
2. Open the extracted `saad-portfolio` folder.
3. Double-click `index.html` to open the home page in your browser.
4. Use the navigation to open About, Skills, Projects, Journey, and Contact.

All local links use relative paths, so the site works as a GitHub Pages project site too.

## 3. Publish free on GitHub Pages

1. Create a new **public** GitHub repository, for example `shahsaad-portfolio`.
2. Extract the ZIP and upload the **contents** of the `saad-portfolio` folder to the repository root. Do not upload only the ZIP itself, and do not put the whole folder inside an extra nested folder.
3. Confirm that `index.html` is visible in the repository root alongside `about.html`, `projects.html`, and the `assets` folder.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/(root)`, then save.
7. Wait for the Pages deployment to finish. GitHub will show the published URL in the Pages section.

For a personal site at `https://YOUR-USERNAME.github.io`, name the repository `YOUR-USERNAME.github.io`. For a project site, use any repository name; its URL will include that repository name.

## 4. What's included

- `index.html` — home / landing page
- `about.html` — biography and personal values
- `skills.html` — programming, data, development, and soft skills
- `projects.html` — project cards with working category filters
- `journey.html` — education, internship, teaching, and leadership timeline
- `contact.html` — LinkedIn, GitHub, TikTok, Facebook, copy-name, and share-portfolio controls
- `assets/css/style.css` — all layout, colors, responsive rules, and animations
- `assets/js/main.js` — scroll progress, mobile navigation, reveal animation, project filters and search, theme preference, share action, copy interaction, counters, and back-to-top control
- `assets/images/profile.jpg` — your portrait is already included; replace this file only when you want to change it
- `assets/images/project-*.svg` — locally stored project art
- `assets/icons/favicon.svg` — browser tab icon

## 5. Design features

- Thin animated scroll-progress line at the very top of every page
- Rich high-contrast midnight palette with lime, cyan, violet, coral, amber, blue, and pink accents
- Responsive desktop, tablet, and mobile layouts
- Animated page entrance and scroll-triggered reveal choreography
- Floating portrait composition, orbital elements, ambient glow, and moving ticker
- Hover / magnetic button micro-interactions, animated light sweeps, pointer glow, and subtle 3D card tilt
- Mobile menu with keyboard Escape support
- Project filters combined with live search and an accessible no-results message
- Persistent light / dark theme toggle (saved in this browser)
- Contact-page copy-name and share-portfolio actions
- TikTok and Facebook contact cards with your supplied profile URLs
- Floating back-to-top control
- Reduced-motion support for visitors who request less animation
- Semantic landmarks, skip link, descriptive page titles, meta descriptions, and image alt text


## 6. Your TikTok and Facebook links are configured

The Contact page is already connected to the exact links you supplied:

- TikTok: `https://www.tiktok.com/@shahsaaddotani725`
- Facebook: `https://www.facebook.com/share/1J146RNqP2/`

Visitors can open either profile from its Contact-page card. To change a link later, edit the matching `href` in `contact.html`.


## 7. Project buttons and exact destinations

The Projects page has eleven distinct work cards. Each card has its own custom SVG illustration, and each action button is mapped to the matching project destination. The artwork is purpose-made concept illustration, not a screenshot of the actual app or a claim that the depicted sample chart values are project results.

| Project | Main / primary destination | Additional destination |
|---|---|---|
| Tic Tac Toe — Android | [Correct Google Drive APK folder](https://drive.google.com/drive/folders/1Pa09c4pBj7MWEwIgb1G6ZWdD1xeWGE_U) | [TicTacToe source repository](https://github.com/Shahsaad725/TicTacToe) |
| SAعDO Cipher Studio | [Correct Google Drive APK folder](https://drive.google.com/drive/folders/1vMlslr-kafVLMP-chDx14dqtHGxRpjUK) | [Cipher Studio source repository](https://github.com/Shahsaad725/SA-DO-Cipher-) |
| PROGREE Task 01 — LinkedIn Post | [LinkedIn post](https://lnkd.in/p/dmb-qQbf) | [Task 01 files](https://github.com/Shahsaad725/PROGREE-Data-Science-Internship/tree/main/Task01_LinkedIn_Post) |
| PROGREE Task 02 — Web Scraping | [Task 02 repository folder](https://github.com/Shahsaad725/PROGREE-Data-Science-Internship/tree/main/Task02_Web_Scraping) | — |
| PROGREE Task 03 — Customer Segmentation | [Task 03 repository folder](https://github.com/Shahsaad725/PROGREE-Data-Science-Internship/tree/main/Task03_Customer_Segmentation) | — |
| PROGREE Task 04 — Time-Series Forecasting | [Task 04 repository folder](https://github.com/Shahsaad725/PROGREE-Data-Science-Internship/tree/main/Task04_Time_Series_Forecasting) | — |
| Bubble Sort | [Ascending source](https://github.com/Shahsaad725/C-Codes/blob/main/bubble%20sort(ascending).c) | [Descending source](https://github.com/Shahsaad725/C-Codes/blob/main/bubble%20sort(descending).c) |
| Insertion Sort | [Ascending source](https://github.com/Shahsaad725/C-Codes/blob/main/INSERTION%20SORT(ascending).c) | [Descending source](https://github.com/Shahsaad725/C-Codes/blob/main/INSERTION%20SORT(descending).c) |
| Linear Search | [Exact source file](https://github.com/Shahsaad725/C-Codes/blob/main/Linear%20Search.c.cpp) | — |
| Binary Search | [After Bubble Sort](https://github.com/Shahsaad725/C-Codes/blob/main/binary%20search%20via%20bubble%20sort.c) | [After Insertion Sort](https://github.com/Shahsaad725/C-Codes/blob/main/binary%20search%20via%20insertion%20sort.c) |
| SAADO Exports | [Hosted application URL](https://mhumcq1b-django-saado-exports.apps-5.websson.cloud/) | [Source repository](https://github.com/Shahsaad725/SAADO-EXPORTS-MANAGEMENT) |

**APK note:** The supplied Google Drive destinations are folder links, not direct APK-file links. Visitors land in the relevant project folder and select the APK file. The two folder IDs above have been corrected so Tic Tac Toe and SAعDO Cipher Studio are not interchanged.

**Link-verification note:** GitHub repositories, task folders, and code-file destinations were checked against the public repository contents. The Drive folders, LinkedIn short link, and hosted SAADO Exports URL could not be independently opened by the available link checker, so their URLs are retained as supplied rather than being described as uptime-verified. The two Binary Search links are different source files. The Bubble Sort-preparation file contains Bubble Sort logic, although its first comment line currently says “via insertion sort”; that source comment was not changed in this portfolio update. For the standalone Bubble Sort descending button, the portfolio uses the repository’s bounded-loop C implementation rather than the similarly named `.cpp` variant, whose loop can read `arr[j+1]` past the final element.

## 8. Personal details you may want to edit

The profile is populated with details already shared by Shah Saad, but review it before publishing:

- **Name / wording:** the site uses “Shah Saad” for the display name and “Shah Saad Dotani” in the footer.
- **Education:** BS Data Science, University of the Punjab, Lahore; first semester; expected graduation 2030.
- **Academic results:** FBISE Matric 987/1100 (89.73%) and FSc Computer Science 959/1100 (87.18%).
- **Experience:** PROGREE Data Science Internship (completed) and two months teaching Maths and Physics at Cambridge Secondary High School, Quetta.
- **Projects:** Tic Tac Toe Android app, SAعDO Cipher Studio, four individual PROGREE internship tasks, four sorting/searching algorithm implementations, and SAADO Exports.
- **Profiles:** GitHub `Shahsaad725`; LinkedIn profile URL is the one previously supplied.

Project buttons are configured with the destinations in section 7. Recheck the Drive folders if you replace an APK, and confirm the hosted SAADO Exports URL is reachable before presenting it as a live demo.

## 9. Safe editing tips

- Change text in the relevant `.html` file.
- Change colors near the top of `assets/css/style.css` in the `:root` variables.
- Change animation timing in `assets/css/style.css`; do not remove the `prefers-reduced-motion` block.
- Keep the `assets` folder and its internal paths unchanged unless you also update the references in the HTML.
- No email address was added because a confirmed public email address was not available. Add one only when you are ready to publish it.

## 10. Technology / hosting note

This site is static: HTML + CSS + browser JavaScript. It does not need Python, PHP, Node.js, a database, environment variables, or a paid host. GitHub Pages can publish it directly from the repository.
