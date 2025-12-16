Project setup & file placement

1) Create the React app (if you haven't):
   npx create-react-app neon-rail-ui
   cd neon-rail-ui

2) Replace/Add files:
   - Replace public/index.html with the provided public/index.html content.
   - Create the following files (create directories if needed):
     src/index.js                     (provided)
     src/App.jsx                       (provided)
     src/styles/variables.css          (provided)
     src/styles/global.css             (provided)
     src/styles/App.css                (provided)
     src/components/Navbar.jsx         (provided)
     src/styles/Navbar.css             (provided)
     src/components/Hero.jsx           (provided)
     src/styles/Hero.css               (provided)
     src/components/FeatureShowcase.jsx(provided)
     src/styles/FeatureShowcase.css    (provided)
     src/components/InfoGrid.jsx       (provided)
     src/styles/InfoGrid.css           (provided)
     src/components/CardStream.jsx     (provided)
     src/styles/CardStream.css         (provided)

3) Images:
   Put placeholder images into public/images (paths referenced in code):
     - public/images/room-placeholder.jpg   (used in FeatureShowcase)
     - public/images/tweet-thumb.jpg        (used in CardStream)
     - public/images/card-1.png             (optional decorative card)
     - public/images/card-2.png             (optional decorative card)
   You can use any images, or download similar ones from Unsplash. The code expects them at /images/... (public/images).

4) Start the app:
   yarn start OR npm start

5) Customization:
   - Fonts are loaded in public/index.html. Change the @font-family in variables.css if desired.
   - Colors are in src/styles/variables.css for quick tuning.

Notes & Implementation details
- All components are functional React components.
- All styling is in external CSS files (no inline styles, no Tailwind).
- The design approximates the strong neon greens, oversized headings, angled cards, and framed image from the reference. For pixel-perfect adjustments, supply the exact images and any specific font files and I will refine spacing, sizes and fine details.