# New Works Gallery

A beautiful, minimalist portfolio website for contemporary artists, featuring a clean design with full-width hero images and an elegant gallery layout.

## Features

- Modern, responsive design
- Four main pages: Home, New Work (Gallery), About, Contact
- Smooth navigation with active page indicators
- Mobile-friendly layout
- Hero sections with background imagery
- Grid-based gallery display
- Contact form

## Tech Stack

- React 18
- React Router for navigation
- Vite for build tooling
- CSS for styling

## Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

## Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Sign in to [Netlify](https://netlify.com)
3. Click "Add new site" > "Import an existing project"
4. Connect your GitHub repository
5. Build settings are automatically detected from `netlify.toml`
6. Click "Deploy site"

### Deploy to GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings > Pages
3. Under "Build and deployment", select "GitHub Actions" as the source
4. The workflow in `.github/workflows/deploy.yml` will automatically deploy your site
5. Your site will be available at `https://yourusername.github.io/repository-name/`

Note: For GitHub Pages, update `vite.config.js` and set `base: '/repository-name/'` to match your repository name.

## Customization

### Images
Replace the Pexels URLs in the components with your own artwork images.

### Content
- Update artist bio in `src/pages/About.jsx`
- Modify contact information in `src/pages/Contact.jsx`
- Add your artwork to the gallery in `src/pages/NewWork.jsx`

### Colors & Typography
- Main font: Raleway (Google Fonts)
- Modify colors in individual CSS files
- Adjust spacing and layout in component-specific stylesheets

## License

MIT
