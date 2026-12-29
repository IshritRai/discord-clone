# Progress against the lab manual

Experiments 1 to 5 describe the code as it was at each stage, available at commit [`77c0e05`](https://github.com/IshritRai/discord-clone/tree/77c0e053499d142df15c451df5dee33732bb6313).

## Groundwork (October 2026)

These commits were made before the experiments were split into branches. They are mapped here to the experiments they contributed to.

| Commit | Change | Relates to |
| --- | --- | --- |
| `fc42e4e` | HTML boilerplate | Experiment 1: setup |
| `ef44563` | Server list, channels, chat area and members | Experiment 1: layout. Its `nav`, `main`, `header` and `aside` elements also relate to Experiment 2 |
| `03212c7` | Merge `chat-layout` | Git workflow |
| `de9efa5` | Login page with labelled inputs | Experiment 3: early form work |
| `175ca75` | Flexbox stylesheet for the chat page | Experiment 1: layout CSS |
| `0d4b20b` | Merge `login-page` | Git workflow |

## Experiment 1: personal website with HTML and basic CSS

Branch: `feature/exp1-profile-page`

| Manual instruction | Where | Commits |
| --- | --- | --- |
| 1. Reference website | Discord's column layout | |
| 2. Wireframe | [exp1-profile-page.svg](wireframes/exp1-profile-page.svg) | `4db1c6a` |
| 3. Profile webpage | [index.html](../index.html) | `040fbbd` |
| 4. Navigation links | Header, spaces rail, sidebar | `478f660`, `423bf8b` |
| 4. Name, picture, bio | Profile section (placeholders) | `a80f717` |
| 4. Posts | Posts section (samples) | `d85751f` |
| 4. Interests | Side panel | `51bef35` |
| 5. Layout-only CSS | [profile.css](../assets/css/profile.css) | `073da9e`, `724b712`, `d34a6bc` |
| 6. No decorative styling | No colours, shadows, animations or custom fonts in `profile.css` | |
| 7. Screenshot | [exp1-profile-page.png](screenshots/exp1-profile-page.png) | `1d231ed` |

Project structure was tidied on the same branch: `9ad60df`, `7c1be23`, `4424c3c`, `84042bd`.

## Experiment 2: semantic HTML

Branch: `feature/exp2-semantic-html`

| Before | After | Commit |
| --- | --- | --- |
| `div.header`, `div.header-links` | `header`, `nav` | `1e094d4` |
| `div.spaces`, `div.sidebar` | `nav` | `23b90ae` |
| `div.content`, `div.profile`, `div.posts` | `main`, `section` | `fe957fa` |
| `div.post` | `article` | `02aabcc` |
| Plain text dates | `time` | `dbe6f36` |
| `div.side-panel` and its groups | `aside`, `section` | `7f486d3` |
| `div.footer` | `footer` | `732935a` |

Two `div` elements remain. They only group content for grid and flexbox, so no semantic element fits them.

The existing layout rules are unchanged. Screenshot: [exp2-semantic-html.png](screenshots/exp2-semantic-html.png) (`554fa90`).

## Experiment 3: form with semantic elements

Branch: `feature/exp3-connect-form`

| Manual instruction | Where | Commits |
| --- | --- | --- |
| 1. Separate form page | [connect.html](../pages/connect.html) | `6f2004a`, `768c89f` |
| 2 to 4. Personal details | Fieldset with legend | `43ba847` |
| 2 to 4. Contact information | Fieldset with legend | `96ea4c3` |
| 2 to 4. Academic details | Fieldset with legend | `34356da` |
| 2 to 4. Interests | Fieldset with legend | `b33eaa2` |
| 2 to 4. Purpose of contact | Fieldset with legend | `5dd72cb` |
| 2 to 4. Additional information | Fieldset with legend | `d0761e6` |
| 5. Input, select, textarea, radio and checkbox | Used across the fieldsets | `43ba847` to `d0761e6` |
| 6. Labels | Every field has a label | `43ba847` to `d0761e6` |
| 7. Layout-only CSS | [connect.css](../assets/css/connect.css) | `5c1eca2`, `435789f` |
| 8. Submit and Reset | Buttons and [thanks.html](../pages/thanks.html) | `d0761e6`, `fa5ddad` |

Screenshot: [exp3-connect-form.png](screenshots/exp3-connect-form.png) (`9061ba0`)

## Experiment 4: responsive layout

Branch: `feature/exp4-responsive`

| Manual instruction | Where | Commits |
| --- | --- | --- |
| 1 to 3. Desktop, tablet and mobile with media queries | Breakpoints at 1024px and 640px | `3b0ec6f`, `aa4832d`, `09334c4`, `83a5d34` |
| 4. Navigation menus | Menus become wrapping rows | `dc6e1eb`, `83a5d34` |
| 5. Sections, sidebars, images and forms | Stacked sections, shrinking images, labels above fields | `b69a14c`, `d804824`, `b1b7802` |
| 6. Flexbox or grid | Grid areas on the profile, flexbox on the chat | `3b0ec6f`, `83a5d34` |
| 7 and 8. No overflow, tested | All pages checked in Chromium from 320px to 1280px wide | `bb5ebc7` |

Screenshots: [profile, mobile](screenshots/exp4-profile-mobile.png), [profile, tablet](screenshots/exp4-profile-tablet.png), [form, mobile](screenshots/exp4-connect-mobile.png), [chat, mobile](screenshots/exp4-chat-mobile.png)

## Experiment 5: dashboard with Flexbox and Grid

Branch: `feature/exp5-dashboard`

| Manual instruction | Where | Commits |
| --- | --- | --- |
| 1. Dashboard page | [dashboard.html](../pages/dashboard.html) | `335adf9`, `3556216` |
| 2. Header, navigation, sidebar, main content | Page areas | `335adf9`, `e44e0a1` |
| 3. Flexbox for menus and headers | [dashboard.css](../assets/css/dashboard.css) | `943dfe1` |
| 4. Grid for cards, statistics and sections | [dashboard.css](../assets/css/dashboard.css) | `178c536`, `913026d` |
| 5. Dashboard components | Statistics, profile summary, activity, notifications, projects | `f300ca3`, `8c04514`, `ade925a`, `7ef1a6e`, `ff0f279` |
| 6. Flexbox and grid properties | [dashboard.css](../assets/css/dashboard.css) | `943dfe1`, `913026d` |
| 7. Responsive | Breakpoints at 1024px and 640px | `412ad2b`, `29156f3` |

Screenshots: [desktop](screenshots/exp5-dashboard-desktop.png), [tablet](screenshots/exp5-dashboard-tablet.png), [mobile](screenshots/exp5-dashboard-mobile.png) (`bb28015`)

## Experiment 6: client-side form validation with JavaScript

Branch: `feature/exp6-form-validation`

This is the only experiment that uses JavaScript. The script is [connect.js](../assets/js/connect.js), and only the connect page loads it.

| Manual instruction | Where | Commits |
| --- | --- | --- |
| 1. Use the Experiment 3 form | [connect.html](../pages/connect.html) | |
| 2. Mandatory name, email and phone | Phone made required. Name, email, phone and reason are checked for empty values | `dd4b3c2`, `cfc3fa7` |
| 3. Email format | Regular expression: text, `@`, domain, dot, ending of at least two letters | `9ad9962` |
| 4. Phone digits | Exactly 10 digits, allowing spaces, hyphens and `+91` | `d634144` |
| 5. Password fields | The connect form has no password field, so this does not apply | |
| 6. Error messages | A message under each field, with a red border and `aria-invalid` | `29896b9`, `cfc3fa7` |
| 7. Success message | Thanks the visitor by name, then empties the form | `7593963` |
| 8. Events and DOM, no reload | `submit`, `blur`, `input` and `reset` listeners; `preventDefault()` keeps the page from reloading; messages are written with `textContent` | `cfc3fa7`, `7593963`, `ba45165` |

The browser's own pop-up checks are turned off by the script (`form.noValidate = true`), so the `required` attributes still protect the form if JavaScript is off.

Tested in headless Chrome: an empty form, wrong and correct email addresses and phone numbers, the success message, Reset, and the layout at 375px, 768px and 1280px with messages showing.

Screenshots: [errors, desktop](screenshots/exp6-errors-desktop.png), [errors, mobile](screenshots/exp6-errors-mobile.png), [success](screenshots/exp6-success.png) (`c692709`)

## Final version

The version submitted for Experiments 1 to 5, with layout-only CSS, is commit [`77c0e05`](https://github.com/IshritRai/discord-clone/tree/77c0e053499d142df15c451df5dee33732bb6313).

The visual design was added afterwards on `feature/site-design` and `feature/clear-identity`. Every page now shares one frame, and the profile, dashboard, chat and form link to each other.

Screenshots: [profile](screenshots/final-profile.png), [profile, mobile](screenshots/final-profile-mobile.png), [dashboard](screenshots/final-dashboard.png), [chat](screenshots/final-chat.png), [connect](screenshots/final-connect.png)
