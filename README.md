# Site Nexa Conseil

Site vitrine statique (HTML / CSS / JS), sans dépendance ni build.

## Contenu
- `index.html`, `services.html`, `realisations.html`, `a-propos.html`, `contact.html`, `mentions-legales.html`, `404.html`
- `css/style.css` : design complet et responsive
- `js/main.js` : menu mobile, animations, filtres, validation du formulaire, bannière cookies
- `sitemap.xml`, `robots.txt`, favicon et image de partage

## À personnaliser
1. Remplacer « Nexa Conseil », textes, chiffres, témoignages, équipe et coordonnées (rechercher `nexa-conseil.fr`).
2. Remplacer le domaine `https://www.nexa-conseil.fr` dans les balises canonical, og:url, sitemap.xml et robots.txt.
3. Formulaire : renseigner l'attribut `action` de `<form id="contact-form">` avec votre endpoint (Formspree, Netlify Forms…). Sans cela, un e-mail pré-rempli s'ouvre (mailto).
4. Compléter les mentions légales (SIREN, hébergeur…).
5. Couleurs : variables CSS en haut de `css/style.css`.

## Mise en ligne
Déposer le dossier chez n'importe quel hébergeur statique (OVH, Netlify, Vercel, GitHub Pages…).
