# Vase Sports

A dynamic sports management agency website built with React, Vite, and React Router.

## Overview

This is the official website for Vase Sports, a sports management agency based in Accra, Ghana. The site showcases services, team information, projects, and provides a contact form for athlete applications.

## Technology Stack

- React 19.2.8
- React Router DOM 7.18.1
- Vite 8.1.5
- Pure CSS (no frameworks)

## Project Structure

```
src/
  components/
    Navbar.jsx          - Navigation component with mobile menu
    Footer.jsx          - Footer component with links and contact info
    ScrollReveal.jsx    - Animation wrapper component
  pages/
    Home.jsx           - Homepage with hero, services, and about section
    Home.css
    About.jsx          - About page with team info and service details
    About.css
    CEO.jsx            - CEO biography page
    CEO.css
    Projects.jsx       - Projects showcase page
    Projects.css
    Contact.jsx        - Contact form page
    Contact.css
  App.jsx             - Main application with routing
  App.css             - Global styles
  main.jsx            - Application entry point

public/
  images/
    vase-sports-logo.png
    ceo-portrait.webp
    fifa-agent-license.jpg
    team-photo.webp
    u19-team.jpg
```

## Development

### Prerequisites

- Node.js 18 or higher
- npm

### Installation

```bash
npm install
```

### Running Development Server

```bash
npm run dev
```

The application will be available at http://localhost:5173

### Building for Production

```bash
npm run build
```

Build output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Environment Variables

Create a `.env.local` file in the root directory:

```
VITE_FORMSPREE_ID=your_formspree_form_id
```

The contact form uses Formspree for form submissions. Replace `your_formspree_form_id` with your actual Formspree form ID.

## Deployment

### Render Deployment

1. Push code to GitHub repository
2. Create new Static Site on Render
3. Configure build settings:
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
4. Add environment variables if needed
5. Deploy

### Other Platforms

The application can be deployed to any static hosting service that supports Node.js builds:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## Routes

- `/` - Home page
- `/about` - About page
- `/ceo` - CEO biography
- `/projects` - Projects showcase
- `/contact` - Contact form

## Features

- Responsive design for all screen sizes
- Mobile navigation menu
- Animated sections with scroll reveal
- Interactive service accordion on home page
- Contact form with validation
- Client-side routing

## Contact Information

- Email: thevasesports@gmail.com
- Phone: +233 27 598 7137
- Location: Accra, Ghana

## License

All rights reserved. Copyright 2025 Vase Sports.
