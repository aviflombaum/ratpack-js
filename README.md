# Ratpack

Modern microsite generator built on Vite + Handlebars.

Generate clean, accessible static microsites with component-based architecture in seconds.

## Features

- Component-based HTML partials with Handlebars
- CSS with BEM methodology and CSS variables
- Vanilla JavaScript with component registry pattern
- Built-in accessibility features (skip links, ARIA, focus management)
- Fast dev server with HMR via Vite
- Production-ready build output
- Git initialization included

## Quick Start

```bash
# Using Bun
bun create ratpack my-site

# Using npm
npx create-ratpack my-site

# Skip prompts with defaults
bun create ratpack my-site --yes
```

Then:

```bash
cd my-site
bun run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## What You Get

Ratpack generates a complete microsite with:

```
my-site/
├── src/
│   ├── index.html              # Main entry point
│   ├── main.js                 # Main JavaScript entry
│   ├── styles/
│   │   ├── main.css           # Imports all CSS
│   │   ├── theme.css          # CSS variables & theme
│   │   ├── reset.css          # CSS reset
│   │   ├── utilities.css      # Utility classes
│   │   └── components/        # Component-specific styles
│   ├── scripts/
│   │   ├── registry.js        # Component auto-initialization
│   │   ├── components/        # Component JavaScript
│   │   └── utils/             # Shared utilities (a11y, helpers, lazy-load)
│   ├── partials/
│   │   ├── components/        # Interactive components (hero, nav, footer)
│   │   └── ui/                # Atomic UI elements (skip-link)
│   └── assets/
│       ├── images/
│       └── fonts/
├── public/                     # Static assets
├── vite.config.js             # Vite configuration
├── package.json
└── .gitignore
```

## Architecture

Ratpack follows a proven architecture for building scalable, maintainable static sites:

### HTML Partials

Use Handlebars partials to compose your pages:

```html
{{> navigation}}
{{> hero}}

<main>
  <!-- Your content -->
</main>

{{> footer}}
```

### Component-Based CSS

BEM methodology with CSS variables:

```css
/* Block */
.hero {
  background: var(--color-primary);
  padding: var(--space-2xl);
}

/* Element */
.hero__title {
  font-size: var(--font-size-4xl);
}

/* Modifier */
.hero--compact {
  padding: var(--space-lg);
}
```

### Component Registry Pattern

Components auto-initialize on page load:

```javascript
import { registerComponent } from '../registry.js'

class MyComponent {
  constructor(element) {
    this.element = element
    this.init()
  }

  init() {
    // Component logic
  }
}

registerComponent('my-component', MyComponent, '[data-component="my-component"]')
```

## Commands

```bash
# Development server
bun run dev

# Production build
bun run build

# Preview production build
bun run preview
```

## CLI Options

```bash
# Show help
bun create ratpack --help

# Show version
bun create ratpack --version

# Skip prompts, use defaults
bun create ratpack my-site --yes
```

## Accessibility

Ratpack includes accessibility features out of the box:

- Skip links for keyboard navigation
- ARIA landmarks and labels
- Screen reader announcements
- Focus management utilities
- Focus trap helpers for modals
- Proper semantic HTML

## Browser Support

Ratpack targets modern browsers with ES modules support:

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Tech Stack

- **Build tool:** Vite 5.x
- **Runtime:** Bun (or Node 20+)
- **HTML composition:** vite-plugin-handlebars
- **Styling:** Vanilla CSS with CSS variables
- **Scripting:** Vanilla JavaScript (ES modules)

## Contributing

Ratpack is open source. Contributions welcome!

Repository: [github.com/avinyc/ratpack-js](https://github.com/avinyc/ratpack-js)

## License

MIT

---

Built by [Avi Flombaum](https://github.com/avinyc)
