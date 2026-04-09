# Tech Stack

This project is a React single-page application built with Vite and styled with Tailwind CSS. It also uses a few focused UI libraries for animation, icons, and carousel behavior.

## Core Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Runtime UI | React 19 | Builds the component-based user interface. |
| DOM rendering | React DOM 19 | Mounts the app into the browser. |
| Build tool | Vite 7 | Provides the fast dev server, hot reload, and production build pipeline. |
| Language | JavaScript with JSX | The app is written in `.jsx` components rather than TypeScript. |

## Styling

| Technology | Purpose |
| --- | --- |
| Tailwind CSS 4 | Utility-first styling system used across the app. |
| `@tailwindcss/vite` | Vite plugin that connects Tailwind CSS 4 to the build process. |
| Custom CSS | Additional global styles live in `src/index.css`. |
| Google Fonts | `Andika` and `Sahitya` are imported through CSS for typography. |

## UI Libraries

| Technology | Purpose |
| --- | --- |
| Motion | Animation library used for page and component transitions. |
| Swiper | Carousel and slider functionality in the service section. |
| React Icons | Icon set used for social links and UI decorations. |

## Tooling

| Technology | Purpose |
| --- | --- |
| ESLint 9 | Linting and code quality checks. |
| `eslint-plugin-react-hooks` | Validates React hook usage. |
| `eslint-plugin-react-refresh` | Supports fast refresh-friendly component patterns. |
| `@vitejs/plugin-react` | Enables React support in Vite. |

## Project Structure

- `src/main.jsx` is the app entry point.
- `src/App.jsx` composes the main page sections.
- `src/Components/` contains the UI sections for the hero, navbar, services, where-to-buy, and footer.
- `src/index.css` contains the Tailwind import and global styling.

## Summary

The project stack is intentionally lightweight: React 19 for the UI, Vite for development and builds, Tailwind CSS for styling, Motion for animation, Swiper for sliders, and React Icons for iconography.