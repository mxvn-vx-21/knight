import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogOut, LogIn, Plus, Edit2, Trash2, Clock, Users, Trophy, Zap } from 'lucide-react';

// ============================================================================
// STYLES & CONFIG
// ============================================================================

const colors = {
  primary: '#00bfff',
  primaryDark: '#0099cc',
  white: '#ffffff',
  bg: '#0a0e27',
  bgLight: '#131829',
  bgLighter: '#1a1f3a',
  accent: '#00ff88',
  text: '#e0e0e0',
  textMuted: '#808080',
};

// ============================================================================
// DATA STORE (SIMULATED DATABASE)
// ============================================================================

const initializeDataStore = () => {
  const defaultData = {
    tournaments: [
      {
        id: 1,
        game: 'SmashKarts',
        name: 'Season 1 Championship',
        prizePool: '$5,000',
        teams: 16,
        status: 'live',
        startDate: '2026-05-24',
        endDate: '2026-06-07',
      },
      {
        id: 2,
        game: 'SmashKarts',
        name: 'Weekly Tournament #45',
        prizePool: '$500',
        teams: 32,
        status: 'upcoming',
        startDate: '2026-05-31',
        endDate: '2026-05-31',
      },
      {
        id: 3,
        game: 'SmashKarts',
        name: 'Spring Grand Finals',
        prizePool: '$2,500',
        teams: 24,
        status: 'completed',
        startDate: '2026-05-10',
        endDate: '2026-05-17',
      },
    ],
    giveaways: [
      {
        id: 1,
        title: '$100 Steam Gift Card',
        description: 'Join our Discord to enter',
        endsAt: '2026-05-31',
        status: 'active',
        requirements: 'Discord member for 7 days',
        winners: 1,
      },
      {
        id: 2,
        title: 'Premium Game Bundle',
        description: 'Exclusive gaming bundle',
        endsAt: '2026-06-15',
        status: 'active',
        requirements: 'Follow on Twitter',
        winners: 3,
      },
    ],
    leaderboard: [
      { rank: 1, player: 'ShadowKnight', wins: 42, kills: 1248, points: 8500 },
      { rank: 2, player: 'VortexX', wins: 38, kills: 1105, points: 8200 },
      { rank: 3, player: 'EchoStrike', wins: 35, kills: 987, points: 7850 },
      { rank: 4, player: 'NeonFury', wins: 32, kills: 923, points: 7400 },
      { rank: 5, player: 'CrimsonRage', wins: 28, kills: 856, points: 6950 },
      { rank: 6, player: 'IcePhantom', wins: 25, kills: 742, points: 6500 },
      { rank: 7, player: 'ThunderBolt', wins: 22, kills: 698, points: 6100 },
      { rank: 8, player: 'SilentHunter', wins: 20, kills: 634, points: 5800 },
      { rank: 9, player: 'PhoenixRising', wins: 18, kills: 589, points: 5400 },
      { rank: 10, player: 'NovaStorm', wins: 15, kills: 512, points: 4950 },
    ],
    announcements: [
      {
        id: 1,
        title: 'Season 1 Championship Live Now!',
        content: 'Join us for the most exciting tournament of the year. Watch top players compete for the championship title.',
        date: '2026-05-24',
      },
      {
        id: 2,
        title: 'New Community Guidelines Released',
        content: 'We\'ve updated our community guidelines to ensure a safe and respectful environment for all members.',
        date: '2026-05-20',
      },
    ],
  };

  const stored = localStorage.getItem('knightsArmourData');
  if (!stored) {
    localStorage.setItem('knightsArmourData', JSON.stringify(defaultData));
    return defaultData;
  }
  return JSON.parse(stored);
};

// ============================================================================
// UTILITY COMPONENTS
// ============================================================================

const GradientText = ({ children, className = '' }) => (
  <span
    className={className}
    style={{
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 100%)`,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    }}
  >
    {children}
  </span>
);

const GlassCard = ({ children, className = '', hover = true }) => (
  <div
    className={`${className} backdrop-blur-md rounded-xl border border-opacity-10 border-white`}
    style={{
      background: `rgba(0, 191, 255, 0.05)`,
      transition: 'all 0.3s ease',
      ...(hover && {
        cursor: 'pointer',
      }),
    }}
    onMouseEnter={(e) => {
      if (hover) {
        e.currentTarget.style.background = `rgba(0, 191, 255, 0.1)`;
        e.currentTarget.style.borderColor = `rgba(0, 191, 255, 0.3)`;
      }
    }}
    onMouseLeave={(e) => {
      if (hover) {
        e.currentTarget.style.background = `rgba(0, 191, 255, 0.05)`;
        e.currentTarget.style.borderColor = `rgba(255, 255, 255, 0.1)`;
      }
    }}
  >
    {children}
  </div>
);

const NavBar = ({ currentPage, setCurrentPage, isAdmin, adminLogout }) => (
  <motion.nav
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-opacity-10 border-white"
    style={{ background: `rgba(10, 14, 39, 0.8)` }}
  >
    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <motion.div
        className="text-2xl font-bold"
        whileHover={{ scale: 1.05 }}
        onClick={() => setCurrentPage('home')}
        style={{ cursor: 'pointer' }}
      >
        <GradientText>⚔️ Knight's Armour</GradientText>
      </motion.div>

      <div className="flex items-center gap-8">
        {!isAdmin && (
          <div className="flex gap-6">
            {[
              { name: 'Home', page: 'home' },
              { name: 'Tournaments', page: 'tournaments' },
              { name: 'Giveaways', page: 'giveaways' },
              { name: 'Leaderboards', page: 'leaderboards' },
            ].map((item) => (
              <motion.button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className="text-sm font-medium transition-all"
                style={{
                  color: currentPage === item.page ? colors.primary : colors.text,
                  borderBottom: currentPage === item.page ? `2px solid ${colors.primary}` : 'none',
                  paddingBottom: '2px',
                }}
                whileHover={{ color: colors.primary }}
              >
                {item.name}
              </motion.button>
            ))}
          </div>
        )}

        {isAdmin && (
          <motion.button
            onClick={adminLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm"
            style={{ background: colors.primary, color: colors.bg }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut size={16} /> Logout
          </motion.button>
        )}
      </div>
    </div>
  </motion.nav>
);

const Footer = () => (
  <footer
    className="border-t border-opacity-10 border-white py-12 px-6"
    style={{ background: colors.bg }}
  >
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-4 gap-12 mb-8">
        <div>
          <h3 className="font-bold mb-4" style={{ color: colors.primary }}>
            Community
          </h3>
          <div className="space-y-2 text-sm" style={{ color: colors.textMuted }}>
            <p>Discord</p>
            <p>Twitter</p>
            <p>YouTube</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-4" style={{ color: colors.primary }}>
            Organization
          </h3>
          <div className="space-y-2 text-sm" style={{ color: colors.textMuted }}>
            <p>About</p>
            <p>Contact</p>
            <p>Careers</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-4" style={{ color: colors.primary }}>
            Esports
          </h3>
          <div className="space-y-2 text-sm" style={{ color: colors.textMuted }}>
            <p>Tournaments</p>
            <p>Teams</p>
            <p>Rules</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-4" style={{ color: colors.primary }}>
            Legal
          </h3>
          <div className="space-y-2 text-sm" style={{ color: colors.textMuted }}>
            <p>Privacy</p>
            <p>Terms</p>
            <p>Disclaimer</p>
          </div>
        </div>
      </div>
      <div
        className="border-t border-opacity-10 border-white pt-8 text-center text-sm"
        style={{ color: colors.textMuted }}
      >
        <p>&copy; 2026 Knight's Armour Gaming. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// ============================================================================
// HOME PAGE
// ============================================================================

const HomePage = ({ data, setCurrentPage }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{ background: colors.bg }}
      >
        {/* Animated background */}
        <div className="absolute inset-0">
          <div
            className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl opacity-20"
            style={{ background: colors.primary }}
          />
          <div
            className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl opacity-20"
            style={{ background: colors.accent }}
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <motion.h1
            variants={itemVariants}
            className="text-7xl font-black mb-6"
            style={{ color: colors.white }}
          >
            Welcome to <GradientText>Knight's Armour</GradientText>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-2xl mb-8"
            style={{ color: colors.text }}
          >
            Where Champions Rise & Legends Are Made
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg mb-12"
            style={{ color: colors.textMuted }}
          >
            Join the most elite gaming community. Compete in tournaments, claim victory, and become a legend.
          </motion.p>

          <motion.div variants={itemVariants} className="flex gap-6 justify-center">
            <motion.a
              href="https://discord.gg/1504867283242193059"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-lg font-bold text-lg"
              style={{ background: colors.primary, color: colors.bg }}
              whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${colors.primary}` }}
              whileTap={{ scale: 0.95 }}
            >
              Join Discord Server
            </motion.a>
            <motion.button
              onClick={() => setCurrentPage('tournaments')}
              className="px-8 py-4 rounded-lg font-bold text-lg border-2"
              style={{ borderColor: colors.primary, color: colors.primary }}
              whileHover={{ background: `rgba(0, 191, 255, 0.1)`, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Tournaments
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Discord Widget Section */}
      <section
        className="py-20 px-6"
        style={{ background: colors.bgLight }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: colors.white }}>
              Join Our <GradientText>Community</GradientText>
            </h2>
            <p style={{ color: colors.textMuted }}>
              Connect with thousands of competitive players
            </p>
          </div>

          <div className="flex justify-center">
            <GlassCard className="p-1">
              <iframe
                src="https://discord.com/widget?id=1504867283242193059&theme=dark"
                width="350"
                height="500"
                allowtransparency="true"
                frameBorder="0"
                sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                style={{ borderRadius: '10px' }}
              />
            </GlassCard>
          </div>
        </motion.div>
      </section>

      {/* Community Stats */}
      <section className="py-20 px-6" style={{ background: colors.bg }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-4 gap-6">
            {[
              { label: 'Active Players', value: '2,500+', icon: '👥' },
              { label: 'Tournaments', value: '45+', icon: '🏆' },
              { label: 'Prize Pool', value: '$50K+', icon: '💰' },
              { label: 'Discord Members', value: '8,500+', icon: '⚡' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="p-8 text-center h-full flex flex-col items-center justify-center">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <p style={{ color: colors.textMuted }} className="text-sm mb-2">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold" style={{ color: colors.primary }}>
                    {stat.value}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Announcements */}
      <section className="py-20 px-6" style={{ background: colors.bgLight }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: colors.white }}>
            Latest <GradientText>Announcements</GradientText>
          </h2>

          <div className="grid grid-cols-2 gap-6">
            {data.announcements.map((announcement) => (
              <motion.div
                key={announcement.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="p-8 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold" style={{ color: colors.white }}>
                      {announcement.title}
                    </h3>
                    <span style={{ color: colors.primary }} className="text-xs font-mono">
                      {announcement.date}
                    </span>
                  </div>
                  <p style={{ color: colors.text }} className="leading-relaxed">
                    {announcement.content}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

// ============================================================================
// TOURNAMENTS PAGE
// ============================================================================

const TournamentsPage = ({ data, setData, isAdmin }) => {
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    game: 'SmashKarts',
    name: '',
    prizePool: '',
    teams: '',
    status: 'upcoming',
    startDate: '',
    endDate: '',
  });

  const handleAddTournament = () => {
    if (!formData.name || !formData.prizePool) return;

    const newTournament = {
      id: Math.max(...data.tournaments.map((t) => t.id), 0) + 1,
      ...formData,
      teams: parseInt(formData.teams) || 0,
    };

    const updated = [...data.tournaments, newTournament];
    setData({ ...data, tournaments: updated });
    setFormData({
      game: 'SmashKarts',
      name: '',
      prizePool: '',
      teams: '',
      status: 'upcoming',
      startDate: '',
      endDate: '',
    });
  };

  const handleDeleteTournament = (id) => {
    setData({
      ...data,
      tournaments: data.tournaments.filter((t) => t.id !== id),
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return colors.accent;
      case 'upcoming':
        return colors.primary;
      case 'completed':
        return colors.textMuted;
      default:
        return colors.text;
    }
  };

  return (
    <div className="pt-24 pb-20 px-6" style={{ background: colors.bg, minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-black mb-4" style={{ color: colors.white }}>
            <GradientText>Tournaments</GradientText>
          </h1>
          <p style={{ color: colors.textMuted }}>
            Compete in elite tournaments and fight for glory
          </p>
        </motion.div>

        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: colors.white }}>
                Add Tournament
              </h2>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Tournament Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
                <input
                  type="text"
                  placeholder="Prize Pool"
                  value={formData.prizePool}
                  onChange={(e) => setFormData({ ...formData, prizePool: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
                <input
                  type="number"
                  placeholder="Teams"
                  value={formData.teams}
                  onChange={(e) => setFormData({ ...formData, teams: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
              </div>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="live">Live</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <motion.button
                onClick={handleAddTournament}
                className="px-6 py-2 rounded-lg font-bold flex items-center gap-2"
                style={{ background: colors.primary, color: colors.bg }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus size={18} /> Add Tournament
              </motion.button>
            </GlassCard>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-3 gap-6"
        >
          {data.tournaments.map((tournament) => (
            <motion.div
              key={tournament.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold" style={{ color: colors.white }}>
                      {tournament.name}
                    </h3>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold uppercase"
                      style={{
                        background: getStatusColor(tournament.status),
                        color:
                          tournament.status === 'completed'
                            ? colors.white
                            : colors.bg,
                      }}
                    >
                      {tournament.status}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6" style={{ color: colors.text }}>
                    <div className="flex items-center gap-3">
                      <Trophy size={16} style={{ color: colors.primary }} />
                      <span>{tournament.prizePool}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users size={16} style={{ color: colors.primary }} />
                      <span>{tournament.teams} Teams</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={16} style={{ color: colors.primary }} />
                      <span>{tournament.startDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    className="flex-1 py-2 rounded-lg font-bold"
                    style={{ background: colors.primary, color: colors.bg }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Register
                  </motion.button>
                  {isAdmin && (
                    <>
                      <motion.button
                        onClick={() => handleDeleteTournament(tournament.id)}
                        className="p-2 rounded-lg"
                        style={{ background: `rgba(255, 50, 50, 0.1)`, color: '#ff3232' }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Trash2 size={18} />
                      </motion.button>
                    </>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

// ============================================================================
// GIVEAWAYS PAGE
// ============================================================================

const GiveawaysPage = ({ data, setData, isAdmin }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    endsAt: '',
    requirements: '',
    winners: '',
    status: 'active',
  });

  const handleAddGiveaway = () => {
    if (!formData.title || !formData.endsAt) return;

    const newGiveaway = {
      id: Math.max(...data.giveaways.map((g) => g.id), 0) + 1,
      ...formData,
      winners: parseInt(formData.winners) || 1,
    };

    const updated = [...data.giveaways, newGiveaway];
    setData({ ...data, giveaways: updated });
    setFormData({
      title: '',
      description: '',
      endsAt: '',
      requirements: '',
      winners: '',
      status: 'active',
    });
  };

  const handleDeleteGiveaway = (id) => {
    setData({
      ...data,
      giveaways: data.giveaways.filter((g) => g.id !== id),
    });
  };

  const calculateTimeLeft = (endsAt) => {
    const now = new Date();
    const end = new Date(endsAt);
    const diff = end - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    return `${days}d ${hours}h`;
  };

  return (
    <div className="pt-24 pb-20 px-6" style={{ background: colors.bg, minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-black mb-4" style={{ color: colors.white }}>
            <GradientText>Giveaways</GradientText>
          </h1>
          <p style={{ color: colors.textMuted }}>
            Win amazing prizes and support our community
          </p>
        </motion.div>

        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: colors.white }}>
                Create Giveaway
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Giveaway Title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
                <input
                  type="date"
                  value={formData.endsAt}
                  onChange={(e) => setFormData({ ...formData, endsAt: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
              </div>
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 rounded-lg text-white outline-none mb-4"
                style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                rows="3"
              />
              <input
                type="text"
                placeholder="Requirements (e.g., Follow on Twitter)"
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                className="w-full px-4 py-2 rounded-lg text-white outline-none mb-4"
                style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
              />
              <input
                type="number"
                placeholder="Number of Winners"
                value={formData.winners}
                onChange={(e) => setFormData({ ...formData, winners: e.target.value })}
                className="px-4 py-2 rounded-lg text-white outline-none"
                style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
              />
              <motion.button
                onClick={handleAddGiveaway}
                className="mt-4 px-6 py-2 rounded-lg font-bold flex items-center gap-2"
                style={{ background: colors.primary, color: colors.bg }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus size={18} /> Create Giveaway
              </motion.button>
            </GlassCard>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-2 gap-6"
        >
          {data.giveaways.map((giveaway) => (
            <motion.div
              key={giveaway.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-8 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: colors.white }}>
                    {giveaway.title}
                  </h3>

                  <div className="mb-6">
                    <p style={{ color: colors.text }} className="mb-4">
                      {giveaway.description}
                    </p>
                    <div
                      className="p-4 rounded-lg mb-4"
                      style={{ background: `rgba(0, 191, 255, 0.1)` }}
                    >
                      <p
                        className="text-sm font-mono"
                        style={{ color: colors.primary }}
                      >
                        ⏱️ {calculateTimeLeft(giveaway.endsAt)} remaining
                      </p>
                    </div>
                    <p style={{ color: colors.textMuted }} className="text-sm mb-2">
                      <strong>Requirements:</strong> {giveaway.requirements}
                    </p>
                    <p style={{ color: colors.textMuted }} className="text-sm">
                      <strong>Winners:</strong> {giveaway.winners} Prize(s)
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    className="flex-1 py-2 rounded-lg font-bold"
                    style={{ background: colors.primary, color: colors.bg }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Enter Giveaway
                  </motion.button>
                  {isAdmin && (
                    <motion.button
                      onClick={() => handleDeleteGiveaway(giveaway.id)}
                      className="p-2 rounded-lg"
                      style={{ background: `rgba(255, 50, 50, 0.1)`, color: '#ff3232' }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Trash2 size={18} />
                    </motion.button>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

// ============================================================================
// LEADERBOARDS PAGE
// ============================================================================

const LeaderboardsPage = ({ data, setData, isAdmin }) => {
  const [formData, setFormData] = useState({
    player: '',
    wins: '',
    kills: '',
    points: '',
  });

  const handleAddPlayer = () => {
    if (!formData.player) return;

    const newPlayer = {
      rank: data.leaderboard.length + 1,
      player: formData.player,
      wins: parseInt(formData.wins) || 0,
      kills: parseInt(formData.kills) || 0,
      points: parseInt(formData.points) || 0,
    };

    const updated = [...data.leaderboard, newPlayer].sort(
      (a, b) => b.points - a.points
    );

    const reranked = updated.map((p, i) => ({ ...p, rank: i + 1 }));
    setData({ ...data, leaderboard: reranked });
    setFormData({ player: '', wins: '', kills: '', points: '' });
  };

  const handleDeletePlayer = (rank) => {
    const updated = data.leaderboard
      .filter((p) => p.rank !== rank)
      .map((p, i) => ({ ...p, rank: i + 1 }));
    setData({ ...data, leaderboard: updated });
  };

  const getMedalEmoji = (rank) => {
    switch (rank) {
      case 1:
        return '🥇';
      case 2:
        return '🥈';
      case 3:
        return '🥉';
      default:
        return '⚔️';
    }
  };

  return (
    <div className="pt-24 pb-20 px-6" style={{ background: colors.bg, minHeight: '100vh' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-black mb-4" style={{ color: colors.white }}>
            <GradientText>SmashKarts Leaderboard</GradientText>
          </h1>
          <p style={{ color: colors.textMuted }}>
            Top ranked players competing for supremacy
          </p>
        </motion.div>

        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: colors.white }}>
                Add/Update Player
              </h2>
              <div className="grid grid-cols-4 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Player Name"
                  value={formData.player}
                  onChange={(e) => setFormData({ ...formData, player: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
                <input
                  type="number"
                  placeholder="Wins"
                  value={formData.wins}
                  onChange={(e) => setFormData({ ...formData, wins: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
                <input
                  type="number"
                  placeholder="Kills"
                  value={formData.kills}
                  onChange={(e) => setFormData({ ...formData, kills: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
                <input
                  type="number"
                  placeholder="Points"
                  value={formData.points}
                  onChange={(e) => setFormData({ ...formData, points: e.target.value })}
                  className="px-4 py-2 rounded-lg text-white outline-none"
                  style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
                />
              </div>
              <motion.button
                onClick={handleAddPlayer}
                className="px-6 py-2 rounded-lg font-bold flex items-center gap-2"
                style={{ background: colors.primary, color: colors.bg }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus size={18} /> Add Player
              </motion.button>
            </GlassCard>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="overflow-hidden rounded-xl border border-opacity-10 border-white" style={{ background: `rgba(0, 191, 255, 0.05)` }}>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: `1px solid rgba(255, 255, 255, 0.1)` }}>
                  <th className="px-6 py-4 text-left font-bold" style={{ color: colors.primary }}>
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left font-bold" style={{ color: colors.primary }}>
                    Player
                  </th>
                  <th className="px-6 py-4 text-center font-bold" style={{ color: colors.primary }}>
                    Wins
                  </th>
                  <th className="px-6 py-4 text-center font-bold" style={{ color: colors.primary }}>
                    Kills
                  </th>
                  <th className="px-6 py-4 text-right font-bold" style={{ color: colors.primary }}>
                    Points
                  </th>
                  {isAdmin && (
                    <th className="px-6 py-4 text-center font-bold" style={{ color: colors.primary }}>
                      Action
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {data.leaderboard.map((player, idx) => (
                  <motion.tr
                    key={player.rank}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ background: `rgba(0, 191, 255, 0.1)` }}
                    style={{
                      borderBottom: `1px solid rgba(255, 255, 255, 0.05)`,
                      cursor: 'pointer',
                    }}
                  >
                    <td className="px-6 py-4" style={{ color: colors.white }}>
                      <span className="text-xl font-bold mr-2">
                        {getMedalEmoji(player.rank)}
                      </span>
                      #{player.rank}
                    </td>
                    <td className="px-6 py-4" style={{ color: colors.white }}>
                      <span className="font-bold">{player.player}</span>
                    </td>
                    <td className="px-6 py-4 text-center" style={{ color: colors.text }}>
                      {player.wins}
                    </td>
                    <td className="px-6 py-4 text-center" style={{ color: colors.text }}>
                      {player.kills}
                    </td>
                    <td className="px-6 py-4 text-right" style={{ color: colors.primary }}>
                      <span className="font-bold">{player.points}</span>
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-4 text-center">
                        <motion.button
                          onClick={() => handleDeletePlayer(player.rank)}
                          className="p-2 rounded-lg inline-block"
                          style={{ background: `rgba(255, 50, 50, 0.1)`, color: '#ff3232' }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Trash2 size={16} />
                        </motion.button>
                      </td>
                    )}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

// ============================================================================
// ADMIN LOGIN PAGE
// ============================================================================

const AdminLoginPage = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    // Simple password: "admin123"
    if (password === 'admin123') {
      onLogin();
      setPassword('');
      setError('');
    } else {
      setError('Invalid password');
      setPassword('');
    }
  };

  return (
    <div
      className="h-screen flex items-center justify-center"
      style={{ background: colors.bg }}
    >
      <div className="absolute inset-0">
        <div
          className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: colors.primary }}
        />
        <div
          className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: colors.accent }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md"
      >
        <GlassCard className="p-12">
          <h1 className="text-3xl font-black text-center mb-2" style={{ color: colors.white }}>
            Admin <GradientText>Panel</GradientText>
          </h1>
          <p className="text-center mb-8" style={{ color: colors.textMuted }}>
            Knight's Armour Gaming
          </p>

          <div className="mb-6">
            <input
              type="password"
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              className="w-full px-4 py-3 rounded-lg text-white outline-none"
              style={{ background: colors.bgLight, border: `1px solid ${colors.primary}` }}
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-sm mb-4"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            onClick={handleLogin}
            className="w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 text-white"
            style={{ background: colors.primary }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogIn size={18} /> Login
          </motion.button>

          <p className="text-center text-xs mt-6" style={{ color: colors.textMuted }}>
            Hint: Default password is "admin123"
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
};

// ============================================================================
// ADMIN DASHBOARD
// ============================================================================

const AdminDashboard = ({ data, setCurrentPage }) => {
  return (
    <div className="pt-24 pb-20 px-6" style={{ background: colors.bg, minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-black mb-4" style={{ color: colors.white }}>
            Admin <GradientText>Dashboard</GradientText>
          </h1>
          <p style={{ color: colors.textMuted }}>
            Manage tournaments, giveaways, and leaderboards
          </p>
        </motion.div>

        <div className="grid grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Tournaments', value: data.tournaments.length, icon: Trophy },
            { label: 'Giveaways', value: data.giveaways.length, icon: Zap },
            { label: 'Players', value: data.leaderboard.length, icon: Users },
            { label: 'Announcements', value: data.announcements.length, icon: Clock },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="p-8 text-center h-full flex flex-col items-center justify-center">
                  <Icon size={32} style={{ color: colors.primary, marginBottom: '16px' }} />
                  <p style={{ color: colors.textMuted }} className="text-sm mb-2">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold" style={{ color: colors.primary }}>
                    {stat.value}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-6">
          {[
            { label: 'Manage Tournaments', page: 'tournaments' },
            { label: 'Manage Giveaways', page: 'giveaways' },
            { label: 'Manage Leaderboards', page: 'leaderboards' },
            { label: 'Edit Announcements', page: 'home' },
          ].map((item) => (
            <motion.button
              key={item.page}
              onClick={() => setCurrentPage(item.page)}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-8 h-full text-center hover:bg-opacity-20">
                <h3 className="text-xl font-bold" style={{ color: colors.white }}>
                  {item.label}
                </h3>
                <p className="mt-4" style={{ color: colors.primary }}>
                  Click to manage →
                </p>
              </GlassCard>
            </motion.button>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [data, setData] = useState(() => {
    const loaded = localStorage.getItem('knightsArmourData');
    return loaded ? JSON.parse(loaded) : initializeDataStore();
  });

  useEffect(() => {
    localStorage.setItem('knightsArmourData', JSON.stringify(data));
  }, [data]);

  if (isAdmin && currentPage !== 'login') {
    return (
      <>
        <NavBar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          isAdmin={true}
          adminLogout={() => setIsAdmin(false)}
        />
        {currentPage === 'admin-dashboard' && (
          <AdminDashboard data={data} setCurrentPage={setCurrentPage} />
        )}
        {currentPage === 'tournaments' && (
          <TournamentsPage data={data} setData={setData} isAdmin={true} />
        )}
        {currentPage === 'giveaways' && (
          <GiveawaysPage data={data} setData={setData} isAdmin={true} />
        )}
        {currentPage === 'leaderboards' && (
          <LeaderboardsPage data={data} setData={setData} isAdmin={true} />
        )}
      </>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <NavBar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          isAdmin={false}
        />
        {currentPage === 'home' && (
          <HomePage data={data} setCurrentPage={setCurrentPage} />
        )}
        {currentPage === 'tournaments' && (
          <TournamentsPage data={data} setData={setData} isAdmin={false} />
        )}
        {currentPage === 'giveaways' && (
          <GiveawaysPage data={data} setData={setData} isAdmin={false} />
        )}
        {currentPage === 'leaderboards' && (
          <LeaderboardsPage data={data} setData={setData} isAdmin={false} />
        )}
        {currentPage === 'login' && (
          <AdminLoginPage
            onLogin={() => {
              setIsAdmin(true);
              setCurrentPage('admin-dashboard');
            }}
          />
        )}

        {currentPage !== 'login' && (
          <motion.button
            onClick={() => setCurrentPage('login')}
            className="fixed bottom-6 right-6 p-4 rounded-full z-40 font-bold text-sm"
            style={{
              background: colors.primary,
              color: colors.bg,
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Admin Login"
          >
            ⚙️
          </motion.button>
        )}
      </>
    );
  }
}
