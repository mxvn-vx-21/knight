# Knight's Armour Gaming - Developer Quick Reference

Quick lookup guide for common customizations and code snippets.

## 🎨 Customization Quick Reference

### Change Brand Colors

**Location:** `App.jsx` - Lines 20-30

```javascript
const colors = {
  primary: '#00bfff',      // Main cyan color
  primaryDark: '#0099cc',
  white: '#ffffff',
  bg: '#0a0e27',
  bgLight: '#131829',
  bgLighter: '#1a1f3a',
  accent: '#00ff88',       // Green accent
  text: '#e0e0e0',
  textMuted: '#808080',
};
```

**Change to your colors:**
```javascript
const colors = {
  primary: '#FF6B6B',      // Your primary color
  accent: '#4ECDC4',       // Your accent color
  // ... etc
};
```

### Update Community Name

**Search & Replace:**
```bash
grep -r "Knight's Armour" src/
```

Then replace in these locations:
- App.jsx - NavBar component (line ~320)
- HomePage component (line ~180)
- All footer sections
- index.html - title and meta tags

**Key locations:**
```javascript
// NavBar
<GradientText>⚔️ Knight's Armour</GradientText>

// HomePage Hero
<h1>Welcome to <GradientText>Knight's Armour</GradientText></h1>

// Footer
<p>&copy; 2026 Knight's Armour Gaming. All rights reserved.</p>
```

### Update Discord Server

**Location:** HomePage component (line ~450)

```javascript
// Change invite link
<motion.a
  href="https://discord.gg/YOUR_INVITE_CODE"
  target="_blank"
  rel="noopener noreferrer"
>
```

**Change widget ID** (two locations):

1. **Home page iframe:**
```javascript
<iframe
  src="https://discord.com/widget?id=YOUR_SERVER_ID&theme=dark"
  // ... rest of props
/>
```

2. **Get your server ID:**
   - Enable Developer Mode in Discord (Settings → Advanced → Developer Mode)
   - Right-click server name → Copy ID

---

## 📝 Adding Content

### Add a Tournament

**Programmatically:**
```javascript
// In admin panel, fill the form:
// Tournament Name: "My Tournament"
// Prize Pool: "$1,000"
// Teams: 16
// Status: upcoming
// Start Date: 2026-06-01
// End Date: 2026-06-07
// Click "Add Tournament"
```

**Directly in code:**
```javascript
// In initializeDataStore() function:
tournaments: [
  {
    id: 4,
    game: 'SmashKarts',
    name: 'My Tournament',
    prizePool: '$1,000',
    teams: 16,
    status: 'upcoming',
    startDate: '2026-06-01',
    endDate: '2026-06-07',
  },
  // ... existing tournaments
]
```

### Add a Giveaway

**Via Admin Panel:**
1. Go to Giveaways page
2. Click "Create Giveaway"
3. Fill in details:
   - Title: "Prize Name"
   - Description: "Prize description"
   - End Date: Pick a date
   - Requirements: "How to enter"
   - Winners: Number of winners

**In Code:**
```javascript
giveaways: [
  {
    id: 3,
    title: 'Gaming Mouse',
    description: 'High-performance gaming mouse',
    endsAt: '2026-06-30',
    status: 'active',
    requirements: 'Follow on Twitter + Discord member',
    winners: 5,
  },
  // ... existing giveaways
]
```

### Add a Player to Leaderboard

**Via Admin Panel:**
1. Go to Leaderboards page
2. Fill in form:
   - Player Name: "YourName"
   - Wins: 42
   - Kills: 1248
   - Points: 8500
3. Click "Add Player"
4. Auto-ranks by points

**In Code:**
```javascript
leaderboard: [
  { rank: 11, player: 'NewPlayer', wins: 15, kills: 450, points: 4500 },
  // ... will be auto-ranked and re-numbered
]
```

### Add Announcements

**Location:** `initializeDataStore()` function

```javascript
announcements: [
  {
    id: 1,
    title: 'Announcement Title',
    content: 'Your announcement content here. Can be multiple paragraphs.',
    date: '2026-05-24',
  },
  {
    id: 2,
    title: 'Another Announcement',
    content: 'More content...',
    date: '2026-05-25',
  },
]
```

---

## 🔧 Code Snippets

### Add a New Page

```jsx
const NewPage = ({ data, setData, isAdmin }) => {
  return (
    <div className="pt-24 pb-20 px-6" style={{ background: colors.bg }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-black" style={{ color: colors.white }}>
            <GradientText>Page Title</GradientText>
          </h1>
          <p style={{ color: colors.textMuted }}>Page description</p>
        </motion.div>

        {/* Your page content */}
      </div>

      <Footer />
    </div>
  );
};
```

**Add to navigation:**

In `NavBar` component:
```javascript
{[
  { name: 'Home', page: 'home' },
  { name: 'New Page', page: 'newpage' },  // Add this
  { name: 'Tournaments', page: 'tournaments' },
  // ...
]}
```

In main `App` component:
```jsx
{currentPage === 'newpage' && (
  <NewPage data={data} setData={setData} isAdmin={isAdmin} />
)}
```

### Create a Reusable Component

**Example - Stat Card:**
```jsx
const StatCard = ({ label, value, icon }) => (
  <motion.div
    whileHover={{ y: -5 }}
    transition={{ duration: 0.3 }}
  >
    <GlassCard className="p-8 text-center h-full flex flex-col items-center justify-center">
      <div className="text-4xl mb-4">{icon}</div>
      <p style={{ color: colors.textMuted }} className="text-sm mb-2">
        {label}
      </p>
      <p className="text-3xl font-bold" style={{ color: colors.primary }}>
        {value}
      </p>
    </GlassCard>
  </motion.div>
);
```

**Usage:**
```jsx
<StatCard label="Active Players" value="2,500+" icon="👥" />
```

### Add Hover Animations

```jsx
<motion.div
  whileHover={{ 
    scale: 1.05,
    y: -5,
    boxShadow: `0 0 30px ${colors.primary}`
  }}
  transition={{ duration: 0.3 }}
>
  Your content
</motion.div>
```

### Add Page Transitions

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.5 }}
>
  Page content
</motion.div>
```

---

## 🔐 Change Admin Password

**Location:** `App.jsx` - AdminLoginPage component (line ~1840)

```javascript
const handleLogin = () => {
  // Change 'admin123' to your password
  if (password === 'YOUR_NEW_PASSWORD') {
    onLogin();
    setPassword('');
    setError('');
  } else {
    setError('Invalid password');
    setPassword('');
  }
};
```

**Security Note:** For production, use proper authentication!

---

## 💾 Data Management

### Export All Data

```javascript
const exportData = () => {
  const data = localStorage.getItem('knightsArmourData');
  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(data));
  element.setAttribute('download', 'knights-armour-data.json');
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
```

### Import Data

```javascript
const importData = (jsonData) => {
  try {
    const parsed = JSON.parse(jsonData);
    localStorage.setItem('knightsArmourData', JSON.stringify(parsed));
    window.location.reload();
  } catch (error) {
    console.error('Invalid JSON');
  }
};
```

### Reset All Data

```javascript
const resetAllData = () => {
  if (window.confirm('Reset all data? This cannot be undone.')) {
    localStorage.removeItem('knightsArmourData');
    window.location.reload();
  }
};
```

---

## 🎬 Animation Presets

### Stagger Animation Group

```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

<motion.div variants={containerVariants} initial="hidden" animate="visible">
  <motion.div variants={itemVariants}>Item 1</motion.div>
  <motion.div variants={itemVariants}>Item 2</motion.div>
</motion.div>
```

### Scroll-triggered Animation

```jsx
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  Content appears when scrolled into view
</motion.div>
```

---

## 🔍 Common Selectors

### Edit Text Color

Replace `colors.white` with:
- `colors.primary` - Cyan
- `colors.accent` - Green
- `colors.text` - Light gray
- `colors.textMuted` - Darker gray

### Edit Background Color

Replace `colors.bg` with:
- `colors.bgLight` - Slightly lighter
- `colors.bgLighter` - Even lighter
- `colors.primary` - Cyan (for highlights)

---

## 📱 Responsive Design Tips

### Make Mobile-Friendly

```jsx
// Adjust grid for mobile
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Content */}
</div>

// Responsive text
<h1 className="text-2xl md:text-4xl lg:text-5xl">Title</h1>

// Hide on mobile
<div className="hidden md:block">Desktop only</div>
```

---

## 🧪 Testing Checklist

Before deploying changes:

- [ ] All pages load without errors
- [ ] Navigation works correctly
- [ ] Admin login still works
- [ ] Can create/edit/delete items
- [ ] Data saves and persists
- [ ] Discord widget loads
- [ ] Animations play smoothly
- [ ] Colors display correctly
- [ ] No console errors
- [ ] Links work correctly

---

## 🐛 Debugging Tips

### Check Console
```javascript
// Open browser Developer Tools (F12)
// Go to Console tab
// Look for red errors
```

### Debug Data
```javascript
// In browser console:
JSON.parse(localStorage.getItem('knightsArmourData'))
// Shows all stored data
```

### Test Components
```javascript
// Add console logs:
console.log('Component mounted', data);
console.log('Data updated:', newData);
```

---

## 📚 Useful Resources

- **React Docs**: react.dev
- **Framer Motion**: framer.com/motion
- **TailwindCSS**: tailwindcss.com
- **Lucide Icons**: lucide.dev
- **Discord API**: discord.com/developers/docs

---

## 🚀 Performance Tips

1. **Avoid unnecessary re-renders:**
   ```javascript
   // Use useCallback and useMemo when needed
   const memoizedValue = useMemo(() => computeValue(a, b), [a, b]);
   ```

2. **Lazy load images:**
   ```jsx
   <img loading="lazy" src="..." alt="..." />
   ```

3. **Code split pages:**
   ```javascript
   // Only load page code when needed
   const LazyPage = React.lazy(() => import('./pages/Page'));
   ```

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**For**: Knight's Armour Gaming
