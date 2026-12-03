# goit-markup-hw-06

A responsive one-page website for a fictional digital agency, **WebStudio**.
This is a homework project for the GoIT markup course: it practises semantic
HTML, modular CSS, responsive (mobile first) layout, and basic vanilla
JavaScript for interactive components.

> **Note:** this repository is a course assignment (homework #06 of the GoIT
> markup course). It is a learning project, not a real commercial website, and
> the content (company, team, portfolio) is purely illustrative.

## Features

- Responsive layout for three breakpoints: mobile (320px), tablet (768px) and
  desktop (1158px).
- Sections: Hero, Features, Our Team, Portfolio and Footer.
- Mobile menu (burger menu) that opens full-screen on screens narrower than
  768px.
- Modal window with a callback request form, opened with the **Order Service**
  button.
- Retina-ready images (`1x` / `2x` via `srcset`) and an SVG icon sprite.
- Smooth scrolling to page sections and hover/focus states for all interactive
  elements.

## Mobile menu and modal behaviour

Both components are controlled by `js/main.js` and are connected to the markup
with `data-*` attributes (`data-menu-open`, `data-menu-close`, `data-menu`,
`data-modal-open`, `data-modal-close`, `data-modal`). Visibility is toggled with
the `is-open` CSS class.

| Action                                                    | Result                               |
| --------------------------------------------------------- | ------------------------------------ |
| Click the burger button in the header                     | Opens the mobile menu                |
| Click the close button / a link in the menu               | Closes the mobile menu               |
| Click **Order Service** in the hero                       | Opens the modal window               |
| Click the close button, the dark backdrop, or press `Esc` | Closes the modal window              |
| Resize the window to 768px or wider                       | Closes the mobile menu automatically |

### Scroll handling

- While the menu or the modal is open, the page behind it is **locked** (the
  `no-scroll` class is added to `<body>`), so it does not scroll underneath.
- The scrollbar width is compensated with `padding-right`, so the layout does
  not jump on desktop.
- The modal overlay and the mobile menu have `overflow-y: auto`, so their
  content stays reachable on short screens (for example, a phone in landscape
  mode).
- The scroll lock is released only when no window is open any more.
- `html { scroll-behavior: smooth; }` enables smooth scrolling for anchor links
  (it is disabled for users with `prefers-reduced-motion`).

### Accessibility

- Buttons have `aria-label`, the burger button also has `aria-expanded` and
  `aria-controls`.
- The modal has `role="dialog"` and `aria-modal="true"`.
- Focus moves into the opened window and returns to the button that opened it
  after closing.

## Tech stack

- HTML5
- CSS3 (split into modules, `@import` in `css/main.css`)
- JavaScript (ES6+, no libraries)
- [modern-normalize](https://github.com/sindresorhus/modern-normalize)
- Google Fonts: Raleway and Roboto
- Prettier for code formatting (see `.prettierrc`)

## Project structure

```text
goit-markup-hw-06/
├── css/
│   ├── main.css          # imports all other stylesheets
│   ├── common.css        # base styles, container, utilities
│   ├── header.css
│   ├── hero.css
│   ├── features.css
│   ├── team.css
│   ├── portfolio.css
│   ├── footer.css
│   ├── mobile-menu.css
│   └── modal.css
├── images/               # photos (1x / 2x) and icons.svg sprite
├── js/
│   └── main.js           # mobile menu + modal logic
├── index.html
└── README.md
```

## Getting started

No build step is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/nazariisaul/goit-markup-hw-06.git
   cd goit-markup-hw-06
   ```

2. Open `index.html` in a browser, or serve the folder with any static server,
   for example:

   ```bash
   npx serve .
   ```
