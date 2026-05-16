# Vina Doliente — Personal Portfolio

Personal portfolio website for Vina Doliente, WordPress & Elementor Specialist based in Baguio, Philippines.

## Structure

```
index.html          Main HTML file
css/style.css       All styles (design tokens, components, responsive)
js/main.js          Interactions: nav, scroll-reveal, form, animations
assets/             Place images here:
  profile.jpg       → Hero profile photo
  portfolio-1.jpg   → Inanna Beauty project screenshot
  portfolio-2.jpg   → ABHN Plus project screenshot
  portfolio-3.jpg   → Serenity Stories project screenshot
```

## Customization

- **Profile photo**: Add your photo as `assets/profile.jpg` (recommended size: 800×960px)
- **Portfolio images**: Add project screenshots as `assets/portfolio-1.jpg`, `portfolio-2.jpg`, `portfolio-3.jpg` (recommended: 1200×760px)
- **Contact form**: Connect to a form service (e.g., Formspree, EmailJS) by updating the form submission handler in `js/main.js`
- **Colors**: Edit CSS custom properties at the top of `css/style.css` under `:root`

## Deployment

This site is static HTML/CSS/JS — deploy anywhere:
- **GitHub Pages**: Enable in repository Settings → Pages → Deploy from main branch
- **Netlify / Vercel**: Drag and drop or connect the repository
- **Any web host**: Upload all files to your public directory
