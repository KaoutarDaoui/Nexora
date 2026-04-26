# Nexora Website - Deployment Guide to Vercel

## Prerequisites

- Vercel account (sign up at https://vercel.com)
- Git repository (already initialized in your project)

## Deployment Steps

### Step 1: Push to GitHub

```bash
git add .
git commit -m "Initial commit - Nexora website with React and Vite"
git push origin main
```

### Step 2: Connect to Vercel

You have two options:

#### Option A: Using Vercel CLI (Automatic)

```bash
vercel
```

Follow the prompts to:

- Link to your Vercel account
- Select your git repository
- Configure build settings (defaults should work fine)

#### Option B: Using Vercel Web Dashboard (Manual)

1. Go to https://vercel.com/dashboard
2. Click "Add New..." > "Project"
3. Import your GitHub repository
4. Configure project settings:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Root Directory: (leave as default)
5. Click "Deploy"

## After Deployment

Your site will be live at:

- Production URL: `https://your-project-name.vercel.app`
- Preview URLs: Generated automatically for PR deployments

## Environment Variables (if needed)

To add env variables:

1. Go to Vercel Dashboard
2. Select your project
3. Go to "Settings" > "Environment Variables"
4. Add your variables

## Custom Domain

To add a custom domain:

1. Go to project "Settings" > "Domains"
2. Add your domain
3. Follow DNS setup instructions

## Project Structure for Vercel

✅ Current setup is already optimized:

- `vite.config.js` - Configured for Vite
- `vercel.json` - Vercel deployment config
- `.vercelignore` - Files to exclude from deployment
- `package.json` - Contains all dependencies

## Important Notes

- All your logo images should be in `/public/images/`
- Environment variables are supported in both `.env` and `.env.local`
- Build output is automatically optimized by Vercel

## Troubleshooting

### Build fails

Check that all dependencies are installed:

```bash
npm install
```

### Images not loading

Ensure images are in the `/public` directory and referenced as `/images/filename.ext`

### Custom domain not working

Allow up to 24 hours for DNS propagation

## Redeploy

Any push to your main branch will automatically trigger a new deployment.

---

For more information, visit: https://vercel.com/docs
