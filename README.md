# Mohamed Wahby - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features a working contact form using EmailJS, project showcases, and professional presentation.

## 🚀 Live Site
- **Vercel Deployment**: [Your live portfolio URL will appear here after deployment]
- **Contact Form**: Fully functional - sends emails directly to m.wahby26@gmail.com

## 📋 Making Changes to Your Portfolio

This guide explains how to modify your portfolio code in Replit and deploy the changes to your live website.

### Step 1: Making Code Changes in Replit

#### **Editing Components**
- **Header/Navigation**: Edit `client/src/components/header.tsx`
- **About Section**: Edit `client/src/components/about-section.tsx`
- **Projects**: Edit `client/src/components/projects-section.tsx`
- **Contact Form**: Edit `client/src/components/contact-section.tsx`
- **Timeline**: Edit `client/src/components/timeline-section.tsx`
- **Skills**: Edit `client/src/components/skills-section.tsx`

#### **Adding Images**
1. Upload new images to the `attached_assets/` folder
2. Import them in your component: `import newImage from "@assets/your-image.jpg"`
3. Use in JSX: `<img src={newImage} alt="description" />`

#### **Styling Changes**
- **Global styles**: Edit `client/src/index.css`
- **Tailwind config**: Edit `tailwind.config.ts`
- **Component styles**: Use Tailwind classes directly in components

#### **Testing Changes**
1. The preview automatically updates as you type
2. Check the browser preview to see your changes
3. Use the browser developer tools to debug if needed

### Step 2: Reviewing Your Changes

#### **Using the Git Pane (Recommended)**
1. **Open Git Pane**: Click the Git icon in the left sidebar
2. **Review Changes**: 
   - See all modified files in the "Review Changes" section
   - Click on files to see what changed (green = added, red = removed)
   - Review your changes before committing

#### **Using Command Line (Alternative)**
```bash
# See what files changed
git status

# See detailed changes
git diff

# See changes for a specific file
git diff client/src/components/header.tsx
```

### Step 3: Committing Your Changes

#### **Using Git Pane (Recommended)**
1. **Stage Files**: Check the boxes next to files you want to include
2. **Write Commit Message**: 
   - Use descriptive messages like:
     - "Update project descriptions"
     - "Add new project to portfolio"
     - "Fix contact form validation"
     - "Update skills section with new technologies"
3. **Commit**: Click the "Commit" button

#### **Using Command Line (Alternative)**
```bash
# Stage all changes
git add .

# Or stage specific files
git add client/src/components/header.tsx

# Commit with message
git commit -m "Update header navigation"
```

### Step 4: Deploying Changes to Your Live Site

#### **Push to GitHub**
1. **Using Git Pane**: Click the "Push" button after committing
2. **Using Command Line**: `git push origin main`

#### **Automatic Deployment**
- **Vercel automatically detects** the GitHub push
- **Builds your site** using the configuration in `vercel.json`
- **Deploys the changes** (usually takes 1-3 minutes)
- **Your live site updates** automatically!

#### **Monitor Deployment**
1. Go to your Vercel dashboard at [vercel.com](https://vercel.com)
2. Click on your project
3. See deployment status and logs
4. Get notifications when deployment completes

### Step 5: Verification

#### **Check Your Live Site**
1. Visit your live portfolio URL
2. Verify changes appear correctly
3. Test functionality (especially contact form)
4. Check on different devices/browsers

#### **Troubleshooting**
- **Changes not showing?** 
  - Check Vercel deployment logs
  - Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
  - Wait a few minutes for CDN propagation

- **Build failing?**
  - Check for TypeScript errors in Replit
  - Review Vercel build logs
  - Ensure all imports are correct

## 🔄 Typical Workflow Example

Here's a complete example of updating your portfolio:

```bash
# 1. Make changes to your code in Replit editor
# 2. Test changes in preview

# 3. Review changes
git status

# 4. Stage and commit
git add .
git commit -m "Add new React project to portfolio"

# 5. Push to GitHub
git push origin main

# 6. Check Vercel for deployment status
# 7. Verify changes on live site
```

## 📁 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   └── lib/           # Utilities and configurations
├── server/                # Backend Express server (not used in Vercel)
├── shared/               # Shared TypeScript types
├── attached_assets/      # Images and static assets
├── vercel.json          # Vercel deployment configuration
└── README.md            # This file
```

## ⚡ Quick Tips

### **Frequent Changes**
- **Projects**: Update `projects-section.tsx` to add/remove projects
- **Skills**: Modify `skills-section.tsx` to update your tech stack
- **Contact Info**: Change email/phone in `contact-section.tsx`

### **Performance**
- **Optimize images** before uploading (use WebP format when possible)
- **Keep components small** and focused
- **Test on mobile** devices regularly

### **Git Best Practices**
- **Commit frequently** with descriptive messages
- **Review changes** before committing
- **Test locally** in Replit preview before pushing
- **Use descriptive branch names** if working on major features

## 🛠️ Technical Details

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Build Tool**: Vite
- **Deployment**: Vercel (Static)
- **Email Service**: EmailJS (no backend required)
- **Version Control**: Git + GitHub
- **Development**: Replit IDE

## 📧 Contact Form Configuration

The contact form uses EmailJS and is configured to send emails to `m.wahby26@gmail.com`. If you need to change the email address or service configuration:

1. Edit `client/src/components/contact-section.tsx`
2. Update the EmailJS service configuration
3. Test the form after deployment

---

**Need Help?** 
- Check the Replit console for errors
- Review the Vercel deployment logs
- Test changes in Replit preview first
- Commit changes regularly to avoid losing work

Your portfolio is now ready for easy updates and automatic deployments! 🚀