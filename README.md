# Coders Cafe

Coders Cafe is a visually focused React single-page application for a coffee and lifestyle brand. The page combines a dark product hero section with animated content, a coffee menu carousel, a global purchase/order section, and a multi-column footer.

![Coders Cafe coffee workspace](src/assets/coffee-cover.jpg)

## Features

### Product-focused hero section

- Presents the **Blvck Tumbler** as the primary product.
- Uses a dark, modern visual theme with a matte tumbler product image.
- Includes supporting product copy about the tumbler's design and everyday use.
- Uses layered backgrounds, oversized typography, color accents, a circular decorative ring, and drop shadows to create a product landing-page layout.
- Animates the heading, product image, supporting text, and decorative elements when the page loads.

### Animated navigation

- Displays the `CODERS CAFE.` brand mark.
- Includes a hamburger button that opens and closes a side panel.
- Animates the navigation entrance with Motion.
- Animates the side panel with an enter and exit transition.
- Includes animated Facebook, Instagram, and Twitter icons with hover scaling.

### Coffee showcase carousel

- Displays a section titled **Fresh and Tasty Coffee**.
- Uses Swiper with a coverflow-style presentation for an interactive product carousel.
- Includes coffee selections such as:
  - Black Coffee
  - Hot Coffee
  - Cold Coffee
- Shows product imagery, product names, prices, and layered card content.
- Uses Motion for section entrance animations and interactive card transitions.
- Uses Swiper modules for coverflow effects, pagination, navigation, and autoplay support.

### Global purchase section

- Includes a world map visual to support the global ordering theme.
- Provides fields for:
  - Name
  - Email
  - Country
  - Pincode
- Includes an **Order Now** call-to-action button.
- Animates the map and order form as they enter the viewport.

> The current order form is a presentation layer. It does not yet submit data to an API or process payments.

### Footer and brand links

- Provides grouped navigation areas for:
  - Merchandise
  - Franchise
  - About Us
  - Follow Us
- Includes merchandise and franchise categories such as T-shirts, caps, coffee outlets, and vending machines.
- Includes animated social links for Instagram, Facebook, Twitter, and Pinterest.
- Uses a dark coffee-toned gradient background.

### Visual design and interaction

- Tailwind CSS utility classes are used for layout, spacing, colors, typography, sizing, responsive grids, hover states, and backgrounds.
- Motion provides entrance, hover, scale, slide, and viewport-triggered animations.
- React Icons provides the social media icon set.
- Google Fonts supplies the Andika and Sahitya typefaces.
- Static image assets are imported from `src/assets` so Vite can optimize and bundle them.

## Technology stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based UI development |
| React DOM 19 | Rendering React into the browser |
| Vite 7 | Development server and production bundler |
| JavaScript with JSX | Application language and component syntax |
| Tailwind CSS 4 | Utility-first styling |
| Motion | UI and scroll-based animations |
| Swiper | Coffee product carousel |
| React Icons | Social and interface icons |
| ESLint 9 | Code quality and linting |

## Project structure

```text
My-Project/
├── public/                  # Public files served directly by Vite
├── src/
│   ├── assets/              # Product, background, map, and store graphics
│   ├── Components/
│   │   ├── footer/
│   │   │   └── Footer.jsx
│   │   ├── hero section/
│   │   │   └── Hero.jsx
│   │   ├── navbar section/
│   │   │   └── Navbar.jsx
│   │   ├── service/
│   │   │   └── Service.jsx
│   │   └── wheretobuy/
│   │       └── Wheretobuy.jsx
│   ├── App.jsx              # Composes the page sections
│   ├── index.css            # Tailwind import and global styles
│   └── main.jsx             # React application entry point
├── eslint.config.js         # ESLint configuration
├── index.html               # Vite HTML entry point
├── package.json             # Scripts and dependencies
└── vite.config.js           # Vite, React, and Tailwind configuration
```

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/CodeWithRavi28/Coder-cafe.git
   ```

2. Open the project directory:

   ```bash
   cd Coder-cafe/My-Project
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Run the development server

```bash
npm run dev
```

Vite will print a local development URL in the terminal. Open that URL in a browser to view the application. Vite's Hot Module Replacement updates the page while editing source files.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint across the project |

## Assets

The project includes the following visual assets in `src/assets`:

- `bgImage.png` - dark hero background
- `black.png` - Blvck Tumbler product image
- `coffee1.png` - coffee product artwork
- `coffee3.png` - coffee product artwork
- `coffee-cover.jpg` - README/project cover image
- `world-map.png` - location section map
- `banner.jpg` - banner artwork
- `credit-cards.webp` - payment brand artwork
- `app_store.png` and `play_store.png` - app store badges

## Application flow

The page is assembled in `src/App.jsx` in this order:

1. `Hero` renders the branded hero area and includes `Navbar`.
2. `Service` renders the coffee carousel.
3. `Wheretobuy` renders the map and order form.
4. `Footer` renders category links and social links.

## Current limitations and possible improvements

- Connect the order form to a backend or form service.
- Add client-side validation and submission feedback.
- Connect the Order Now button to an actual checkout or ordering workflow.
- Replace placeholder navigation items with real routes or external links.
- Add accessible labels and keyboard behavior to the hamburger menu and form controls.
- Add responsive refinements for very small screens and large desktop widths.
- Add automated component and end-to-end tests.

## License

No license file is currently included. Add a license before distributing or reusing the project publicly.
