# Deployment Guide

## Prerequisites

- Git installed and configured
- GitHub account
- Render account (or other hosting platform)

## Deploying to Render

### Step 1: Push to GitHub

The code is already pushed to: https://github.com/ikaydreams-dev/VaseSports.git

If you need to push updates:

```bash
git add .
git commit -m "Your commit message"
git push origin main
```

### Step 2: Create Static Site on Render

1. Log in to your Render dashboard at https://dashboard.render.com
2. Click "New +" and select "Static Site"
3. Connect your GitHub account if not already connected
4. Select the VaseSports repository
5. Configure the following settings:
   - Name: vase-sports (or your preferred name)
   - Branch: main
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
6. Click "Create Static Site"

### Step 3: Configure Environment Variables (Optional)

If you want to use Formspree for the contact form:

1. Go to your site's Environment tab in Render
2. Add the following environment variable:
   - Key: `VITE_FORMSPREE_ID`
   - Value: Your Formspree form ID
3. Trigger a manual deploy to apply changes

### Step 4: Custom Domain (Optional)

1. Go to Settings in your Render dashboard
2. Scroll to Custom Domain section
3. Add your domain name
4. Update your DNS records as instructed by Render
5. Wait for DNS propagation (can take up to 48 hours)

## Deploying to Other Platforms

### Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts to deploy.

### Netlify

1. Install Netlify CLI: `npm install -g netlify-cli`
2. Run: `netlify deploy`
3. Follow prompts and select `dist` as publish directory

### GitHub Pages

Add to package.json scripts:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Install gh-pages: `npm install --save-dev gh-pages`

Deploy: `npm run deploy`

## Environment Variables

The application uses the following environment variables:

- `VITE_FORMSPREE_ID` - Formspree form ID for contact form submissions

To set up locally, create a `.env.local` file:

```
VITE_FORMSPREE_ID=your_form_id_here
```

## Testing Before Deployment

Always test the production build locally before deploying:

```bash
npm run build
npm run preview
```

Visit http://localhost:4173 to test the production build.

## Post-Deployment Checklist

After deployment, verify:

- All pages load correctly
- Navigation works on all pages
- Images display properly
- Mobile menu functions
- Contact form submits (if Formspree is configured)
- All links work
- Site is responsive on mobile devices

## Troubleshooting

### Build Fails

- Check that all dependencies are in package.json
- Verify Node.js version is 18 or higher
- Run `npm install` locally and test build
- Check build logs for specific errors

### Images Not Loading

- Verify images are in `public/images/` directory
- Check image paths start with `/images/` in code
- Ensure image files were committed to git

### Routes Return 404

- For Render: Should handle automatically
- For other platforms: Configure redirects to index.html
- Create `_redirects` file in public folder if needed

### Form Not Working

- Verify VITE_FORMSPREE_ID is set in environment variables
- Check Formspree dashboard for submissions
- Test form in production (some services block localhost)
- Check browser console for errors

## Updating the Site

To deploy updates:

1. Make changes to code
2. Test locally with `npm run dev`
3. Test production build with `npm run build && npm run preview`
4. Commit changes: `git add . && git commit -m "Description"`
5. Push to GitHub: `git push origin main`
6. Render will automatically rebuild and deploy

## Build Information

- Build command: `npm install && npm run build`
- Output directory: `dist`
- Estimated build time: 1-2 minutes
- Estimated bundle size: ~290 KB

## Support

For deployment issues:

- Render documentation: https://render.com/docs
- Vite documentation: https://vitejs.dev/guide/
- React Router documentation: https://reactrouter.com/

For site-specific questions:

- Email: thevasesports@gmail.com
- Phone: +233 27 598 7137
