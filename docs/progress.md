# Progress against the lab manual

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
