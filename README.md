# Free Minecraft Servers - Landing Page

A modern, accessible landing page for a free Minecraft server hosting service, built with vanilla HTML, CSS, and JavaScript.

## Features

- ✨ Modern, clean design with glassmorphism effects
- 🎨 Complete design system with CSS custom properties
- ♿ Fully accessible (WCAG AA compliant)
- 📱 Responsive design (mobile-first approach)
- 🌙 Dark mode support
- ⚡ Performance optimized
- 🎯 No UX anti-patterns

## UX Best Practices Implemented

This website was built following best practices to avoid common UX anti-patterns:

### ✅ What We Did Right

**Navigation & Clarity**
- Clear text labels on all navigation items (no mystery meat)
- Sticky header for easy navigation
- Skip to main content link for keyboard users
- Smooth scrolling with proper offset for sticky header

**Accessibility**
- Minimum 44x44px touch targets for all interactive elements
- Proper color contrast (WCAG AA compliant)
- Semantic HTML throughout
- Keyboard navigation support
- ARIA labels and roles where appropriate
- Focus indicators on all interactive elements

**Forms & Interactions**
- Clear loading states on button clicks
- No disabled buttons without explanation
- Proper feedback with notification system
- No premature validation
- No auto-playing media

**Content & Trust**
- Transparent pricing (no hidden costs)
- No dark patterns (confirmshaming, fake urgency, etc.)
- Clear value proposition above the fold
- Scannable content with proper hierarchy
- FAQ with expandable details elements

**Performance**
- Debounced scroll handlers
- Lazy loading ready
- Minimal dependencies (no frameworks)
- Optimized CSS with design tokens

**Mobile Experience**
- Touch-friendly targets (44px minimum)
- No horizontal scrolling
- Responsive grid layouts
- Proper viewport meta tags

## Project Structure

```
.
├── index.html          # Main HTML file
├── style.css          # Styles with design system tokens
├── script.js          # Interactive functionality
├── .nojekyll          # GitHub Pages configuration
└── README.md          # This file
```

## Design System

The website uses a comprehensive design system with:

- **Color Tokens**: Primary, secondary, semantic colors, grayscale (50-900)
- **Spacing Scale**: 4px base (1, 2, 3, 4, 6, 8, 12, 16, 24)
- **Typography Scale**: Modular scale from xs to 5xl
- **Border Radius**: sm, base, lg, xl, full
- **Shadows**: 5 levels from sm to xl
- **Transitions**: Fast (150ms), base (200ms), slow (300ms)

## Local Development

Simply open `index.html` in a web browser:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## Deployment to GitHub Pages

This site is configured for GitHub Pages deployment:

1. Push to your repository
2. Go to Settings → Pages
3. Select source: "Deploy from branch"
4. Select branch: `main` (or your branch)
5. Select folder: `/` (root)
6. Click Save

Your site will be available at: `https://[username].github.io/[repo-name]`

### Using GitHub Actions (Alternative)

For automated deployments, you can use the GitHub Actions workflow already configured in `.github/workflows/deploy.yml`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this template for your own projects!

## Acknowledgments

- Built using UX best practices from Nielsen Norman Group
- Design inspired by modern SaaS landing pages
- Accessibility guidelines from WCAG 2.1

---

**Note**: This is a demo/template. The "Create Server" functionality is simulated for demonstration purposes.
