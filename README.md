# Hubbub

A personal hub that brings a profile, project dashboard, chat page and contact form together in one website. It is built with HTML and CSS for the Front End Lab, with a layout inspired by Discord. One small JavaScript file checks the contact form (Experiment 6).

![Profile page](docs/screenshots/final-profile.png)

## Getting started

```bash
git clone https://github.com/IshritRai/discord-clone.git
```

Open `index.html` in a browser. No installation is needed.

## Pages

| Page | Purpose |
| --- | --- |
| Profile | Introduction, posts, interests and links |
| Dashboard | Statistics, projects, activity and notifications |
| Chat | Channels with example conversations |
| Connect | Contact form, checked by JavaScript before it is sent |
| Log in | Leads to the dashboard |

The site has no server, so the chat, login and form do not store or send anything. When the form passes every check, it shows a success message instead of sending.

## Structure

```text
.
├── index.html          Profile page
├── pages/              Dashboard, chat, connect, login and thank you pages
├── assets/
│   ├── css/
│   │   ├── base.css        Colours, type and defaults
│   │   ├── layout.css      Frame shared by every page
│   │   ├── components.css  Cards, buttons and fields
│   │   └── ...             One file per page
│   ├── js/
│   │   └── connect.js      Form validation (Experiment 6)
│   └── images/
└── docs/               Wireframe, screenshots and progress
```

## Experiments

| # | Experiment | Status |
| --- | --- | --- |
| 1 | Personal website with HTML and basic CSS | Complete |
| 2 | Semantic HTML | Complete |
| 3 | HTML form | Complete |
| 4 | Responsive design | Complete |
| 5 | Dashboard with Flexbox and Grid | Complete |
| 6 | Client-side form validation with JavaScript | Complete |

Experiments 1 to 5 use CSS for layout only. That version is kept at commit [`77c0e05`](https://github.com/IshritRai/discord-clone/tree/77c0e053499d142df15c451df5dee33732bb6313), and the visual design was added afterwards. The commits for each experiment are listed in [docs/progress.md](docs/progress.md).
