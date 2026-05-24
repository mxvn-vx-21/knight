# Knight's Armour Gaming - Deployment Guide

Quick deployment instructions for popular hosting platforms.

## 🚀 Quick Deploy Options

### 1. **Vercel** (Recommended - Easiest)

**Method A: Using Vercel CLI**
```bash
npm install -g vercel
vercel
```
Follow the interactive prompts. Your site will be live in seconds.

**Method B: GitHub Integration**
1. Push your code to GitHub
2. Go to vercel.com and sign in
3. Click "New Project"
4. Select your repository
5. Click "Deploy"

**Environment Variables:**
- No configuration needed for the default version
- Add Discord ID if customizing

### 2. **Netlify**

**Using Netlify CLI:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

**Using GitHub Integration:**
1. Push to GitHub
2. Go to netlify.com
3. Click "New site from Git"
4. Connect your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Deploy!

### 3. **GitHub Pages**

**Setup:**
```bash
npm install --save-dev gh-pages
```

**Update package.json:**
```json
{
  "homepage": "https://yourusername.github.io/knights-armour",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

**Deploy:**
```bash
npm run deploy
```

### 4. **AWS S3 + CloudFront**

**Steps:**
1. Create S3 bucket
2. Upload `dist` folder
3. Set S3 bucket as public
4. Create CloudFront distribution pointing to S3
5. Update DNS to CloudFront URL

**Via AWS CLI:**
```bash
npm run build
aws s3 sync dist/ s3://your-bucket-name/
```

### 5. **Traditional Hosting (cPanel/VPS)**

**Deployment:**
1. Build the project: `npm run build`
2. Upload `dist` folder to your hosting via FTP/SFTP
3. Update DNS/domain settings
4. Point domain to your server

**With SCP:**
```bash
npm run build
scp -r dist/* user@yourserver.com:/public_html/
```

### 6. **Docker Deployment**

**Create Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=0 /app/dist dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Deploy:**
```bash
docker build -t knights-armour .
docker run -p 3000:3000 knights-armour
```

---

## 📋 Pre-Deployment Checklist

- [ ] Update community name if needed
- [ ] Update Discord server ID and invite link
- [ ] Customize colors if desired
- [ ] Test all pages work correctly
- [ ] Test admin login (password: admin123)
- [ ] Test tournaments, giveaways, leaderboards
- [ ] Check responsive design (if desktop-first is okay)
- [ ] Verify Discord widget loads
- [ ] Test localhost before deploying: `npm run dev`
- [ ] Build successfully: `npm run build`
- [ ] Update favicon if needed
- [ ] Set up custom domain (if using free tier)

---

## 🔍 Post-Deployment Checklist

- [ ] Site loads without errors
- [ ] Navigation works on all pages
- [ ] Discord widget displays correctly
- [ ] Admin login works (⚙️ button)
- [ ] Can create/edit/delete tournaments
- [ ] Can create/edit/delete giveaways
- [ ] Can add/edit/delete players
- [ ] Data persists on page refresh
- [ ] Animations load smoothly
- [ ] Images/icons display correctly
- [ ] Mobile rendering (if applicable)
- [ ] Performance metrics are good

---

## 🌐 Custom Domain Setup

### For Vercel/Netlify:
1. Go to project settings
2. Find "Domains" section
3. Add your custom domain
4. Follow DNS instructions
5. Update nameservers at registrar

### For GitHub Pages:
1. Go to repository Settings → Pages
2. Enable GitHub Pages
3. Set custom domain in settings
4. Update nameservers at registrar

### For AWS:
1. Use Route 53 for DNS
2. Create record pointing to CloudFront
3. Or point to S3 bucket directly

---

## 🔒 Security Recommendations

Before going live:

1. **Change Admin Password**
   - Update password in App.jsx
   - For production, use backend authentication

2. **HTTPS/SSL**
   - All hosting platforms above support HTTPS
   - Enable automatic HTTPS in settings

3. **Environment Variables**
   - Use `.env` files for sensitive data
   - Never commit `.env` to git
   - Use `.env.example` as template

4. **Update Dependencies**
   ```bash
   npm audit
   npm audit fix
   npm update
   ```

5. **Remove Demo Data** (Optional)
   - Clear default tournaments/giveaways
   - Start with fresh database

---

## 📊 Performance Optimization

### Before Deploying:

1. **Optimize Images**
   ```bash
   npm install -D imagemin imagemin-jpegoptim imagemin-pngquant
   ```

2. **Check Bundle Size**
   ```bash
   npm install -D source-map-explorer
   npm run build
   npx source-map-explorer 'dist/**/*.js'
   ```

3. **Enable Compression**
   - Most hosting platforms do this automatically

4. **Minification**
   - Enabled by default in build

### Monitoring:

- Use Google Analytics (optional)
- Set up error tracking (Sentry)
- Monitor performance (Web Vitals)

---

## 🐛 Troubleshooting

### Site shows blank page
- Check browser console for errors
- Ensure React is loading
- Clear browser cache
- Check `index.html` is being served

### Discord widget not loading
- Verify server ID is correct
- Check if server allows widget
- Look for CORS errors in console
- Try incognito window

### Animations don't work
- Update Framer Motion: `npm update framer-motion`
- Check browser supports CSS animations
- Disable browser extensions

### Data not saving
- Check localStorage is enabled
- Check browser privacy settings
- Look for storage quota errors
- Try different browser

### Build fails
- Clear `node_modules`: `rm -rf node_modules && npm install`
- Check Node version: `node --version` (should be 16+)
- Check for syntax errors
- Review build logs

---

## 📱 Environment Variables for Deployment

Set these in your hosting platform's environment settings:

```
VITE_DISCORD_SERVER_ID=1504867283242193059
VITE_APP_NAME=Knight's Armour Gaming
VITE_APP_URL=https://yourdomain.com
```

---

## 💾 Backup & Recovery

### Backup Your Site:
```bash
# Backup entire project
tar -czf knights-armour-backup.tar.gz .

# Backup just built files
tar -czf knights-armour-dist-backup.tar.gz dist/

# Backup data (if using backend)
# Export database from your hosting
```

### Restore:
```bash
# Restore from backup
tar -xzf knights-armour-backup.tar.gz

# Reinstall dependencies
npm install

# Rebuild
npm run build
```

---

## 🆘 Getting Help

**For deployment issues:**
1. Check the SETUP_GUIDE.md
2. Review platform-specific documentation
3. Check browser console for errors
4. Look at application logs (if available)
5. Try on a different browser

**Common hosting support:**
- Vercel: vercel.com/support
- Netlify: netlify.com/support
- AWS: aws.amazon.com/support
- GitHub: github.com/support

---

## 📈 Scaling Tips

As your community grows:

1. **Move to Backend**
   - Replace localStorage with database
   - Implement user authentication
   - Add real-time updates

2. **Add Payment Processing**
   - Stripe integration for tournament fees
   - Sponsorship management

3. **Implement Analytics**
   - Track user behavior
   - Monitor tournament activity
   - Analyze giveaway participation

4. **Scale Infrastructure**
   - Use CDN for assets
   - Implement caching strategies
   - Consider edge computing

5. **Add Moderation Tools**
   - Community guidelines enforcement
   - Report system
   - Moderation dashboard

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Created for**: Knight's Armour Gaming Community
