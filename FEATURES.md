# Knight's Armour Gaming - Complete Feature Documentation

## 📖 Table of Contents
1. [General Features](#general-features)
2. [Home Page](#home-page)
3. [Tournaments Page](#tournaments-page)
4. [Giveaways Page](#giveaways-page)
5. [Leaderboards Page](#leaderboards-page)
6. [Admin Panel](#admin-panel)
7. [Technical Features](#technical-features)

---

## General Features

### Navigation
- **Responsive Navigation Bar**: Fixed at top, shows current page
- **Logo Link**: Click "Knight's Armour" to return home
- **Page Navigation**: Links to all main pages
- **Admin Logout**: One-click logout from admin panel

### Footer
- **Links Section**: Community, Organization, Esports, Legal
- **Copyright Notice**: Year automatically updates
- **Consistent Design**: Appears on all pages

### Data Persistence
- **localStorage Integration**: All data saved automatically
- **Session Persistence**: Data survives browser refresh
- **Initialization**: Default data loads on first visit

---

## Home Page

### Hero Section
**Features:**
- Large animated background with cyan and green gradients
- Eye-catching headline with gradient text
- Tagline: "Where Champions Rise & Legends Are Made"
- Descriptive text about the community
- Dual CTA buttons:
  - "Join Discord Server" (primary button)
  - "View Tournaments" (secondary button)

**Animations:**
- Staggered fade-in animations
- Smooth color transitions
- Floating gradient orbs in background

### Discord Widget Section
**Features:**
- Embedded Discord widget
- Shows real-time member count
- Live activity feed
- Server ID: 1504867283242193059
- Glassmorphic container
- "Join Server" call-to-action

**Customization:**
```jsx
// Change Discord invite link
href="https://discord.gg/YOUR_INVITE_CODE"

// Or customize widget appearance
<iframe src="https://discord.com/widget?id=YOUR_SERVER_ID&theme=dark" />
```

### Community Stats Section
**Displays:**
- Active Players: 2,500+
- Tournaments: 45+
- Prize Pool: $50K+
- Discord Members: 8,500+

**Features:**
- Animated stat cards
- Hover lift effect
- Icon and counter layout
- Cyan accent styling

### Featured Announcements
**Features:**
- Two-column grid layout
- Announcement cards with:
  - Title
  - Content
  - Date posted
- Hover animations
- Glassmorphic design

**Example Announcements:**
```javascript
{
  id: 1,
  title: 'Season 1 Championship Live Now!',
  content: 'Join us for the most exciting tournament...',
  date: '2026-05-24',
}
```

---

## Tournaments Page

### Tournament Display
**Each Tournament Shows:**
- Tournament name
- Status badge (Upcoming, Live, Completed)
- Prize pool amount
- Number of teams
- Start date
- Register button
- (Admin) Delete button

**Status Colors:**
- Live: Green (#00ff88)
- Upcoming: Cyan (#00bfff)
- Completed: Gray (#808080)

### Tournament Cards
- Three-column grid layout
- Hover lift animation
- Glassmorphic design
- Icon indicators for each field

### Admin Features (When Logged In)

**Add Tournament Form:**
```javascript
{
  game: 'SmashKarts',
  name: 'Tournament Name',
  prizePool: '$5,000',
  teams: 16,
  status: 'upcoming', // upcoming | live | completed
  startDate: '2026-05-31',
  endDate: '2026-06-07',
}
```

**Available Actions:**
- Create new tournaments
- Auto-increments tournament IDs
- Delete tournaments (Trash icon)
- Update status and details
- All changes saved to localStorage

### Default Tournaments
The app comes with 3 sample tournaments:
1. Season 1 Championship (Live)
2. Weekly Tournament #45 (Upcoming)
3. Spring Grand Finals (Completed)

---

## Giveaways Page

### Giveaway Cards
**Each Giveaway Displays:**
- Giveaway title
- Description
- Countdown timer (auto-calculating)
- Entry requirements
- Number of winners
- Enter button
- (Admin) Delete button

**Countdown Format:** "5d 23h remaining"

### Countdown Timer
```javascript
const calculateTimeLeft = (endsAt) => {
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  return `${days}d ${hours}h`;
};
```

### Admin Features

**Add Giveaway Form:**
```javascript
{
  title: '$100 Steam Gift Card',
  description: 'Join our Discord to enter',
  endsAt: '2026-05-31',
  status: 'active', // active | ended
  requirements: 'Discord member for 7 days',
  winners: 1,
}
```

**Available Actions:**
- Create new giveaways
- Auto-increments giveaway IDs
- Delete giveaways
- Edit requirements
- Modify end dates
- All changes saved automatically

### Default Giveaways
The app comes with 2 sample giveaways:
1. $100 Steam Gift Card (ends 2026-05-31)
2. Premium Game Bundle (ends 2026-06-15)

---

## Leaderboards Page

### Leaderboard Display
**For SmashKarts Game**

**Columns:**
- Rank (with medal emoji: 🥇 🥈 🥉)
- Player name
- Wins
- Kills
- Tournament Points (sortable by points)

### Player Cards
- 10 default players included
- Auto-ranked by points
- Hover highlight effect
- Icon indicators

### Medal System
```javascript
const getMedalEmoji = (rank) => {
  switch (rank) {
    case 1: return '🥇'; // Gold
    case 2: return '🥈'; // Silver
    case 3: return '🥉'; // Bronze
    default: return '⚔️'; // Sword
  }
};
```

### Admin Features

**Add/Update Player Form:**
```javascript
{
  player: 'ShadowKnight',
  wins: 42,
  kills: 1248,
  points: 8500,
}
```

**Available Actions:**
- Add new players
- Auto-ranking by points
- Delete players
- Update stats
- All changes auto-save and re-rank

### Default Players
10 pre-loaded players:
1. ShadowKnight - 42 wins, 1248 kills, 8500 points
2. VortexX - 38 wins, 1105 kills, 8200 points
... and 8 more

---

## Admin Panel

### Authentication

**Login:**
- Password-protected access
- Button on bottom-right (⚙️)
- Default password: `admin123`

**Security Note:**
⚠️ For production, implement:
- Backend authentication
- JWT tokens
- Secure password hashing
- Rate limiting

### Admin Dashboard

**Overview Statistics:**
- Total tournaments
- Total giveaways
- Total players
- Total announcements

**Quick Access Links:**
- Manage Tournaments
- Manage Giveaways
- Manage Leaderboards
- Edit Announcements

### Admin Features by Section

#### Tournaments Management
- View all tournaments
- Add new tournaments
- Delete tournaments
- Update all fields
- Status management

#### Giveaways Management
- View all giveaways
- Create giveaways
- Delete giveaways
- Edit details
- Change end dates

#### Leaderboards Management
- View all players
- Add new players
- Delete players
- Update stats
- Auto-ranking

#### Announcements Management
- Currently shows announcement list
- Can be extended for editing

### Logout
- Click "Logout" button in navbar
- Returns to public site
- Admin access button remains available

---

## Technical Features

### Architecture
- **Framework**: React 18+
- **Animation**: Framer Motion
- **Styling**: TailwindCSS + Custom CSS
- **Icons**: Lucide React
- **State**: React Hooks (useState, useEffect)
- **Storage**: localStorage API

### Data Structure

```javascript
{
  tournaments: [
    {
      id: 1,
      game: 'SmashKarts',
      name: 'Tournament Name',
      prizePool: '$5,000',
      teams: 16,
      status: 'upcoming',
      startDate: '2026-05-31',
      endDate: '2026-06-07',
    },
  ],
  giveaways: [
    {
      id: 1,
      title: 'Prize Name',
      description: 'Description',
      endsAt: '2026-05-31',
      status: 'active',
      requirements: 'Entry requirements',
      winners: 1,
    },
  ],
  leaderboard: [
    {
      rank: 1,
      player: 'PlayerName',
      wins: 42,
      kills: 1248,
      points: 8500,
    },
  ],
  announcements: [
    {
      id: 1,
      title: 'Title',
      content: 'Content',
      date: '2026-05-24',
    },
  ],
}
```

### Component Hierarchy
```
App
├── NavBar
├── HomePage
│   ├── GradientText
│   ├── GlassCard
│   ├── Discord Widget
│   └── Announcements
├── TournamentsPage
│   ├── GlassCard
│   └── Tournament Cards
├── GiveawaysPage
│   ├── GlassCard
│   └── Giveaway Cards
├── LeaderboardsPage
│   ├── Leaderboard Table
│   └── Admin Controls
├── AdminLoginPage
│   └── Login Form
├── AdminDashboard
│   └── Statistics
└── Footer
```

### Animations
- **Framer Motion**:
  - Page transitions
  - Staggered animations
  - Hover effects
  - Scroll animations
  
- **CSS Animations**:
  - Background gradients
  - Smooth color transitions
  - Floating elements

### Color System
```javascript
const colors = {
  primary: '#00bfff',      // Cyan - main brand color
  primaryDark: '#0099cc',  // Darker cyan
  white: '#ffffff',        // White - text
  bg: '#0a0e27',          // Dark blue - main background
  bgLight: '#131829',     // Slightly lighter background
  bgLighter: '#1a1f3a',   // Even lighter
  accent: '#00ff88',      // Green - accent color
  text: '#e0e0e0',        // Light gray - body text
  textMuted: '#808080',   // Darker gray - muted text
};
```

### Responsive Design
- Desktop-first approach
- Fixed layouts (no mobile optimization in v1)
- Smooth scrolling
- Gesture support via Framer Motion

### Performance
- Component code splitting
- Lazy loading with Framer Motion
- Optimized animations
- LocalStorage for instant load
- No external API calls (standalone version)

### Browser Support
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Future Enhancement Ideas

1. **Backend Integration**
   - User authentication with database
   - Real-time tournament updates
   - Player profile pages

2. **Additional Games**
   - Multiple game support
   - Game-specific leaderboards
   - Unified tournament system

3. **Advanced Features**
   - Team management system
   - Match bracket visualization
   - Streaming integration
   - Payment system integration

4. **Community Features**
   - User profiles
   - Community chat
   - Stream scheduling
   - Blog/News section

5. **Analytics**
   - Tournament statistics
   - Player performance tracking
   - Community growth metrics
   - Revenue tracking

6. **Mobile Optimization**
   - Responsive design
   - Touch-friendly controls
   - Native app (React Native)

---

## Configuration

### Change Community Name
Replace all instances of "Knight's Armour" with your community name:
```bash
grep -r "Knight's Armour" src/
# Then replace in the main App component
```

### Update Colors
Edit the `colors` object in App.jsx:
```javascript
const colors = {
  primary: '#YOUR_COLOR',
  // ... etc
};
```

### Discord Configuration
Update in HomePage component:
```javascript
// Discord invite link
href="https://discord.gg/YOUR_INVITE"

// Widget ID (in Discord Widget iframe)
id=YOUR_SERVER_ID
```

### Default Data
Edit `initializeDataStore()` function to add custom tournaments, giveaways, players, and announcements.

---

## Support

For issues or questions about specific features, refer to the SETUP_GUIDE.md file or contact the development team.

Last Updated: May 2026  
Version: 1.0.0
