# Deploying to Vercel

## Prerequisites

1. Vercel account
2. Git repository (GitHub, GitLab, or Bitbucket)
3. EmailJS account (already configured)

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

### 3. Environment Variables (Required)

**IMPORTANT**: Set up these environment variables in Vercel or the contact form will not work:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

**Security Note**: The previous hardcoded EmailJS credentials have been removed for security. You must rotate your EmailJS keys and set these environment variables.

### 4. Deploy

1. Click "Deploy" in Vercel
2. Vercel will automatically:
   - Run `npm install`
   - Execute `npm run build` 
   - Deploy your static files

### 4. Custom Domain (Optional)

1. In Vercel project settings, go to "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions

## Project Structure for Vercel

```
├── client/                # React frontend source
├── dist/public/          # Build output (auto-generated)
├── vercel.json           # Vercel configuration
└── package.json          # Dependencies and scripts
```

## Features Enabled

✅ **Static Site**: React portfolio served via Vercel CDN  
✅ **Email Integration**: EmailJS for contact form (client-side)  
✅ **Auto-deployment**: Deploys on every Git push  
✅ **HTTPS**: Automatic SSL certificates  
✅ **Global CDN**: Fast loading worldwide  

## Important Security Note

⚠️ **EmailJS Credentials**: The current implementation has EmailJS credentials hardcoded in the contact form. For production, you should:

1. Move these to environment variables:
   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

2. Update `client/src/components/contact-section.tsx` to use:
   ```javascript
   await emailjs.send(
     import.meta.env.VITE_EMAILJS_SERVICE_ID,
     import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
     formData,
     import.meta.env.VITE_EMAILJS_PUBLIC_KEY
   );
   ```

3. Rotate your EmailJS keys after making this change

## Troubleshooting

### Build Errors
- Check build logs in Vercel dashboard
- Verify all dependencies are in `package.json`

### Contact Form Not Working
- Check browser console for errors
- Verify EmailJS service is active
- Test the form locally first