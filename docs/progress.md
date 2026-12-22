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
