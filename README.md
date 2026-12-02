
# Astrocade $100K Creator Tracker

An unofficial community dashboard for tracking the publicly listed creators in the 2026 Astrocade $100K Creator Contest.

## Features

- 25 preloaded creators
- Direct Astrocade profile links where available
- Social account search shortcuts
- Creator search and sorting
- Community leaderboard
- Manual plays and views tracking
- Activity history with timestamps
- Delete individual activity entries
- JSON backup export and import
- Automatic browser storage using localStorage
- Responsive desktop and mobile layout
- Official contest information and rules links

## Project structure

```text
astrocade-tracker/
├── index.html
├── styles.css
├── app.js
├── creators.json
├── README.md
├── .nojekyll
└── assets/
    └── favicon.svg
```

## Run locally

1. Download or clone this repository.
2. Open `index.html` in your browser.
3. Start entering observations in the activity section.

No installation or build process is required.

## Deploy with GitHub Pages

1. Create a public GitHub repository.
2. Upload all project files to the repository's main folder.
3. Make sure `index.html` is in the main folder, not inside another folder.
4. Open the repository's **Settings**.
5. Select **Pages** in the sidebar.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select the `main` branch.
8. Select `/(root)` as the folder.
9. Click **Save**.
10. Wait for GitHub Pages to publish the website.

Your website will be available at:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

Replace the placeholders with your GitHub username and repository name.

## Data storage

The tracker saves activity in your browser using localStorage.

- Data is not automatically shared with other visitors.
- Different browsers and devices have separate saved data.
- Use Export JSON to create a backup.
- Use Import JSON to restore a backup.

## Important limitations

This project is an unofficial community tracker.

- Plays and views must be entered manually.
- Social links open public search pages; they do not verify account ownership.
- The tracker does not access private Astrocade contest statistics.
- Its leaderboard is not an official contest ranking.
- Official Astrocade records and rules determine contest results.

## Official links

- [Astrocade $100K Creator Contest](https://www.astrocade.com/contests/100k-creator-contest-2026)
- [Official contest rules](https://www.astrocade.com/contests/100k-creator-contest-2026/rules)

---

Made as an unofficial community project.
