# Alan Ruiseco — Resume

A responsive, single-page resume and portfolio built with React and Vite. It presents professional contact links, a career summary, and an interactive experience timeline with role details.

## Features

- Responsive layout for desktop and mobile
- Email, phone, LinkedIn, GitHub, and portfolio links
- Experience cards with accessible role-detail dialogs
- Resume content managed in JSON

## Tech stack

- React 18
- Vite
- CSS Modules
- React Icons

## Getting started

Install dependencies and start the development server:

```sh
pnpm install
pnpm dev
```

Vite serves the app locally under `/cv-react/`, as configured for the GitHub Pages deployment path.

## Updating resume content

- Edit `src/utils/experience.json` to update the profile summary and work history. Each experience entry includes a company, title, dates, and a list of role details.
- Update the LinkedIn, GitHub, or portfolio URLs passed to `MainHeader` in `src/App.jsx`.
- UI components and their styles are in `src/components/`.

## Build and deploy

```sh
pnpm build
pnpm preview
```

To publish to GitHub Pages, run:

```sh
pnpm deploy
```

The deploy script builds the site and publishes the generated `dist/` directory using `gh-pages`.
