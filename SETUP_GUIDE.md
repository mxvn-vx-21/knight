# Knight's Armour Gaming - Premium Gaming Community Website

A premium, minimalistic gaming community platform built with React, Framer Motion, and TailwindCSS. Features tournaments, giveaways, leaderboards, and a secure admin panel.

## 🎮 Features

### Public Pages
- **Home**: Stunning hero section with animated background, Discord widget integration, community stats
- **Tournaments**: Display active, upcoming, and completed tournaments with registration
- **Giveaways**: Interactive giveaway cards with countdown timers
- **Leaderboards**: SmashKarts player rankings with wins, kills, and tournament points

### Admin Panel
- Secure authentication system (Password: `admin123`)
- Tournament management (create, edit, delete)
- Giveaway management with countdown timers
- Leaderboard updates
- Announcement management
- Beautiful admin dashboard with statistics

### Design
- Modern, minimalistic aesthetic
- Primary colors: Cyan (#00bfff), White (#ffffff), Dark backgrounds
- Smooth animations with Framer Motion
- Glassmorphism UI elements
- Desktop-first responsive design
- Premium feel without clichéd gaming elements

## 🚀 Quick Start

### Installation

1. **Create a new React app or use Vite:**
```bash
# Using Create React App
npx create-react-app knights-armour
cd knights-armour

# Or using Vite (recommended for faster development)
npm create vite@latest knights-armour -- --template react
cd knights-armour
```

2. **Install dependencies:**
```bash
npm install framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. **Configure TailwindCSS** (if using Vite, update `tailwind.config.js`):
```js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

4. **Add to your `src/index.css`:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto Oxide', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

5. **Replace `src/App.jsx`** with the provided `knights-armour-gaming.jsx` code

6. **Update `src/main.jsx` or `src/index.js`:**
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

7. **Run the development server:**
```bash
npm run dev
```

Visit `http://localhost:5173` (Vite) or `http://localhost:3000` (CRA)

## 🔑 Admin Access

### Login Credentials
- **Password**: `admin123`

### Access Admin Panel
1. Click the ⚙️ button in the bottom-right corner
2. Enter the password: `admin123`
3. Access the admin dashboard

### Admin Features
- **Tournaments**: Create, edit, and delete tournaments
- **Giveaways**: Manage giveaways with countdown timers
- **Leaderboards**: Update player stats and rankings
- **Dashboard**: View statistics and manage all sections

## 📱 Discord Integration

The website includes Discord widget integration:

- **Server ID**: `1504867283242193059`
- **Widget JSON API**: `https://discord.com/api/guilds/1504867283242193059/widget.json`
- **Embedded Widget**: Shows live member count and activity

### Customize Discord Link
Update the Discord invite link in the Home page:
```jsx
// In HomePage component
<motion.a
  href="https://discord.gg/YOUR_INVITE_CODE"
  target="_blank"
  rel="noopener noreferrer"
>
```

## 🎨 Design System

### Colors
```javascript
const colors = {
  primary: '#00bfff',      // Cyan
  primaryDark: '#0099cc',  // Darker cyan
  white: '#ffffff',        // White
  bg: '#0a0e27',          // Dark blue background
  bgLight: '#131829',     // Lighter background
  bgLighter: '#1a1f3a',   // Even lighter
  accent: '#00ff88',      // Green accent
  text: '#e0e0e0',        // Light text
  textMuted: '#808080',   // Muted text
};
```

### Components
- **GradientText**: Cyan to green gradient text
- **GlassCard**: Glassmorphism cards with hover effects
- **NavBar**: Fixed navigation with smooth animations
- **Footer**: Links and copyright information

## 📊 Data Persistence

All data is stored in `localStorage`:
- Tournaments
- Giveaways
- Leaderboard
- Announcements

Data persists across browser sessions automatically.

## 🛠️ Customization Guide

### Update Community Name
Search for "Knight's Armour" and replace with your community name throughout the code.

### Change Colors
Modify the `colors` object at the top of the component:
```javascript
const colors = {
  primary: '#00bfff',  // Change to your primary color
  // ... etc
};
```

### Add More Games
In the tournaments/leaderboards, add game selection:
```javascript
const games = ['SmashKarts', 'YourGameHere', 'AnotherGame'];
```

### Customize Announcements
Edit the default announcements in `initializeDataStore()`:
```javascript
announcements: [
  {
    id: 1,
    title: 'Your announcement',
    content: 'Your content',
    date: new Date().toISOString().split('T')[0],
  },
]
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload the 'dist' folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json:
# "homepage": "https://yourusername.github.io/knights-armour",
# "predeploy": "npm run build",
# "deploy": "gh-pages -d build"
npm run deploy
```

## 📱 Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Security Notes

⚠️ **Important**: The admin password is hardcoded for demonstration. For production:

1. Use a backend authentication system
2. Use environment variables for credentials
3. Implement proper JWT/session management
4. Use HTTPS only
5. Add rate limiting
6. Validate all inputs server-side

## 📦 Dependencies

- **react**: UI library
- **react-dom**: React rendering
- **framer-motion**: Animations
- **lucide-react**: Icons
- **tailwindcss**: Styling

## 🎯 File Structure

```
src/
├── App.jsx                 # Main application component
├── index.css              # Tailwind styles
└── main.jsx               # Entry point
```

## 🤝 Contributing

To extend the platform:
1. Add new game types in leaderboards
2. Create additional tournament formats
3. Implement team management
4. Add match statistics
5. Create bracket systems

## 📝 License

This website template is provided as-is for Knight's Armour Gaming community.

## 🆘 Troubleshooting

### Discord Widget not showing
- Verify server ID is correct
- Ensure your Discord server settings allow widget
- Check browser console for CORS errors

### Animations not smooth
- Update Framer Motion: `npm update framer-motion`
- Check browser hardware acceleration settings
- Use Chrome DevTools Performance tab

### Data not persisting
- Check if localStorage is enabled
- Clear browser cache and try again
- Check browser console for errors

## 📞 Support

For issues or questions, please contact the development team or visit the Discord server.

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Created for**: Knight's Armour Gaming Community
