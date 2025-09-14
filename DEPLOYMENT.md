# Deploying to Vercel

## Prerequisites

1. Vercel account
2. Git repository (GitHub, GitLab, or Bitbucket)
3. Neon Database account (already configured)
4. EmailJS account (already configured)

## Deployment Steps

### 1. Push to Git Repository

Make sure your code is pushed to your Git repository:

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### 2. Connect to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Vercel will automatically detect this as a Vite project

### 3. Environment Variables

In your Vercel project settings, add these environment variables:

```
DATABASE_URL=your_neon_database_url
VITE_EMAILJS_SERVICE_ID=service_6160i5n
VITE_EMAILJS_TEMPLATE_ID=template_ngon6bb
VITE_EMAILJS_PUBLIC_KEY=DGGbmjxSiZiwIzZZW
NODE_ENV=production
```

### 4. Deploy

1. Click "Deploy" in Vercel
2. Vercel will automatically:
   - Run `npm install`
   - Execute `npm run build` 
   - Deploy your static files
   - Set up serverless API functions

### 5. Custom Domain (Optional)

1. In Vercel project settings, go to "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions

## Project Structure for Vercel

```
├── api/                    # Serverless API functions
│   └── contact.ts         # Contact form endpoint
├── client/                # React frontend
├── dist/public/          # Build output (auto-generated)
├── vercel.json           # Vercel configuration
└── package.json          # Dependencies and scripts
```

## Features Enabled

✅ **Static Site**: React frontend served via Vercel CDN  
✅ **Serverless APIs**: Contact form backend  
✅ **Email Integration**: EmailJS for contact form  
✅ **Database**: Neon PostgreSQL (serverless)  
✅ **Auto-deployment**: Deploys on every Git push  
✅ **HTTPS**: Automatic SSL certificates  
✅ **Global CDN**: Fast loading worldwide  

## Troubleshooting

### Build Errors
- Check build logs in Vercel dashboard
- Verify all dependencies are in `package.json`
- Ensure environment variables are set

### API Issues
- Check function logs in Vercel dashboard
- Verify API endpoints in `api/` directory
- Check CORS configuration

### Contact Form Not Working
- Verify EmailJS environment variables
- Check browser console for errors
- Test API endpoint directly