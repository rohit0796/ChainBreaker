import { Footprints, Shield, Scroll, Sword, Target, ShieldCheck, Wand2, Hammer, Mountain, Eye, Flame, Bolt, Crown, Orbit, Coins, Gem, Landmark, Infinity, Sparkles, Zap, Moon, Cpu, Anchor, Sun, Star, Medal, Castle, Gamepad2, Dices, Activity, Gauge, Flag, Crosshair, Trophy, Swords, Skull, Award } from 'lucide-react';

// Achievement definitions.
// IDs of the original achievements are kept so previously unlocked badges stay unlocked.
// Rank titles unlocked by level (100 XP per level, 10 XP per completed habit).
export const RANKS = [
  { level: 1, title: 'Wanderer', icon: Footprints, flavor: 'Every legend starts on a dirt road.' },
  { level: 2, title: 'Squire', icon: Shield, flavor: 'You carry the shield. Now learn to swing the sword.' },
  { level: 3, title: 'Apprentice of the Grind', icon: Scroll, flavor: 'The basics are becoming muscle memory.' },
  { level: 5, title: 'Iron Vanguard', icon: Sword, flavor: 'First into the fight, every single morning.' },
  { level: 8, title: 'Shadow Ranger', icon: Target, flavor: 'Quiet, consistent, impossible to stop.' },
  { level: 12, title: 'Knight of Discipline', icon: ShieldCheck, flavor: 'Sworn to keep promises to yourself.' },
  { level: 16, title: 'Battlemage', icon: Wand2, flavor: 'Willpower turned into raw power.' },
  { level: 20, title: 'Warlord of Habits', icon: Hammer, flavor: 'Your routines march under your banner.' },
  { level: 25, title: 'Dragon Slayer', icon: Mountain, flavor: 'The beast called Procrastination lies defeated.' },
  { level: 30, title: 'Archmage of Focus', icon: Eye, flavor: 'Distraction has no spell that works on you.' },
  { level: 40, title: 'Phoenix Reborn', icon: Flame, flavor: 'Burned down the old you. Rose stronger.' },
  { level: 50, title: 'Ascended Titan', icon: Bolt, flavor: 'Mortals call it motivation. You call it Tuesday.' },
  { level: 75, title: 'Eternal Sovereign', icon: Crown, flavor: 'You rule your days. Your days do not rule you.' },
  { level: 100, title: 'Mythic Immortal', icon: Orbit, flavor: 'They will tell stories about this chain.' },
];

export function getRank(level) {
  let current = RANKS[0];
  let next = null;
  for (const rank of RANKS) {
    if (level >= rank.level) current = rank;
    else { next = rank; break; }
  }
  return { current, next };
}

export const ACHIEVEMENT_CATEGORIES = {
  rank: 'Rank Ascension',
  xp: 'XP Hoard',
  streak: 'Unbroken Chains',
  perfect: 'Flawless Runs',
  consistency: 'Iron Will',
  volume: 'Battle Count',
};

// None of these depend on a specific habit, so they work with any set of habits.
// Some IDs from earlier versions are reused so already-earned badges stay unlocked.
export const ACHIEVEMENTS = [
  // Rank ascension (level)
  ...RANKS.filter(r => r.level > 1).map(r => ({
    id: r.level === 5 ? 'level_5' : r.level === 25 ? 'level_25' : `rank_${r.level}`,
    category: 'rank',
    name: `Rank Up: ${r.title}`,
    icon: r.icon,
    description: `Reach level ${r.level}. ${r.flavor}`,
    requirement: r.level,
    type: 'level',
  })),

  // XP milestones
  { id: 'xp_100', category: 'xp', name: 'First Loot Drop', icon: Coins, description: 'Earn 100 XP.', requirement: 100, type: 'xp' },
  { id: 'xp_500', category: 'xp', name: 'Treasure Hunter', icon: Gem, description: 'Earn 500 XP.', requirement: 500, type: 'xp' },
  { id: 'xp_1000', category: 'xp', name: 'Gold Hoarder', icon: Gem, description: 'Earn 1,000 XP.', requirement: 1000, type: 'xp' },
  { id: 'xp_2500', category: 'xp', name: 'Dragon’s Vault', icon: Landmark, description: 'Earn 2,500 XP.', requirement: 2500, type: 'xp' },
  { id: 'xp_5000', category: 'xp', name: 'King’s Ransom', icon: Crown, description: 'Earn 5,000 XP.', requirement: 5000, type: 'xp' },
  { id: 'xp_10000', category: 'xp', name: 'Infinite Power', icon: Infinity, description: 'Earn 10,000 XP.', requirement: 10000, type: 'xp' },

  // Streaks (show up with at least one habit every day)
  { id: 'streak_3', category: 'streak', name: 'Spark Ignited', icon: Sparkles, description: 'Show up 3 days in a row.', requirement: 3, type: 'best_streak' },
  { id: 'streak_5', category: 'streak', name: 'Kindled Flame', icon: Flame, description: 'Show up 5 days in a row.', requirement: 5, type: 'best_streak' },
  { id: 'streak_10', category: 'streak', name: 'Blazing Trail', icon: Zap, description: 'Show up 10 days in a row.', requirement: 10, type: 'best_streak' },
  { id: 'streak_21', category: 'streak', name: 'Forged in Fire', icon: Hammer, description: 'Show up 21 days in a row.', requirement: 21, type: 'best_streak' },
  { id: 'streak_30', category: 'streak', name: 'Moonlit Vigil', icon: Moon, description: 'Show up 30 days in a row.', requirement: 30, type: 'best_streak' },
  { id: 'streak_66', category: 'streak', name: 'Autopilot Unlocked', icon: Cpu, description: 'Show up 66 days in a row — the average time for a habit to become automatic.', requirement: 66, type: 'best_streak' },
  { id: 'streak_100', category: 'streak', name: 'The Unbreakable Chain', icon: Anchor, description: 'Show up 100 days in a row.', requirement: 100, type: 'best_streak' },
  { id: 'streak_365', category: 'streak', name: 'Year of the Legend', icon: Sun, description: 'Show up 365 days in a row.', requirement: 365, type: 'best_streak' },

  // Perfect days (every active habit done)
  { id: 'perfect_1', category: 'perfect', name: 'Flawless Victory', icon: Star, description: 'Complete every habit in a single day.', requirement: 1, type: 'perfect_days' },
  { id: 'week_warrior', category: 'perfect', name: 'Seven-Star General', icon: Medal, description: 'Have 7 days where you complete every habit.', requirement: 7, type: 'perfect_days' },
  { id: 'perfect_30', category: 'perfect', name: 'Untouchable', icon: Shield, description: 'Have 30 days where you complete every habit.', requirement: 30, type: 'perfect_days' },
  { id: 'perfect_100', category: 'perfect', name: 'Hall of Legends', icon: Castle, description: 'Have 100 days where you complete every habit.', requirement: 100, type: 'perfect_days' },
  { id: 'perfect_streak_3', category: 'perfect', name: 'Combo x3', icon: Gamepad2, description: 'Complete every habit 3 days in a row.', requirement: 3, type: 'perfect_streak' },
  { id: 'perfect_streak_7', category: 'perfect', name: 'Perfect Week Combo', icon: Dices, description: 'Complete every habit 7 days in a row.', requirement: 7, type: 'perfect_streak' },
  { id: 'perfect_streak_30', category: 'perfect', name: 'God Mode', icon: Orbit, description: 'Complete every habit 30 days in a row.', requirement: 30, type: 'perfect_streak' },

  // Monthly consistency (only counts from day 14 of the month)
  { id: 'month_60', category: 'consistency', name: 'Steady Blade', icon: Activity, description: 'Hold a 60%+ completion rate this month (from day 14 onward).', requirement: 60, type: 'monthly_rate', minDays: 14 },
  { id: 'consistency', category: 'consistency', name: 'Iron Will', icon: Target, description: 'Hold an 80%+ completion rate this month (from day 14 onward).', requirement: 80, type: 'monthly_rate', minDays: 14 },
  { id: 'month_95', category: 'consistency', name: 'Adamantium Resolve', icon: Gauge, description: 'Hold a 95%+ completion rate this month (from day 14 onward).', requirement: 95, type: 'monthly_rate', minDays: 14 },

  // Total completions
  { id: 'first_step', category: 'volume', name: 'Quest Accepted', icon: Flag, description: 'Complete your very first habit.', requirement: 1, type: 'total_completions' },
  { id: 'total_25', category: 'volume', name: 'Monster Hunter', icon: Crosshair, description: 'Complete 25 habits in total.', requirement: 25, type: 'total_completions' },
  { id: 'century', category: 'volume', name: 'Centurion', icon: Trophy, description: 'Complete 100 habits in total.', requirement: 100, type: 'total_completions' },
  { id: 'total_250', category: 'volume', name: 'Slayer of Excuses', icon: Swords, description: 'Complete 250 habits in total.', requirement: 250, type: 'total_completions' },
  { id: 'total_500', category: 'volume', name: 'Raid Boss', icon: Skull, description: 'Complete 500 habits in total.', requirement: 500, type: 'total_completions' },
  { id: 'total_1000', category: 'volume', name: 'Thousand-Battle Veteran', icon: Award, description: 'Complete 1,000 habits in total.', requirement: 1000, type: 'total_completions' },
];

function nextDayKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d + 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// Longest run of consecutive date keys among those matching the predicate.
function longestRun(completions, predicate) {
  const keys = Object.keys(completions || {}).filter(k => predicate(completions[k] || {}, k)).sort();
  let best = 0;
  let run = 0;
  let prev = null;
  keys.forEach(key => {
    run = prev && nextDayKey(prev) === key ? run + 1 : 1;
    best = Math.max(best, run);
    prev = key;
  });
  return best;
}

// Computes { current, target } for every achievement from the user's data.
export function computeAchievementProgress({ stats, completions, habits, level, xp }) {
  const cache = {};
  const memo = (key, fn) => (key in cache ? cache[key] : (cache[key] = fn()));

  const bestShowUpStreak = () => memo('showUp', () =>
    longestRun(completions, day => Object.values(day).some(Boolean)));
  const perfectStreak = () => memo('perfectStreak', () => {
    const startKey = (h) => {
      const date = h.createdAt ? new Date(h.createdAt) : new Date();
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    };
    return longestRun(completions, (day, key) => {
      const active = (habits || []).filter(h => startKey(h) <= key);
      return active.length > 0 && active.every(h => day[h.id]);
    });
  });

  const progress = {};
  ACHIEVEMENTS.forEach(a => {
    let current = 0;
    switch (a.type) {
      case 'total_completions':
        current = stats.totalCompletions || 0;
        break;
      case 'best_streak':
        current = Math.max(bestShowUpStreak(), stats.currentStreak || 0);
        break;
      case 'perfect_days':
        current = stats.perfectDays || 0;
        break;
      case 'perfect_streak':
        current = perfectStreak();
        break;
      case 'xp':
        current = xp || 0;
        break;
      case 'monthly_rate': {
        const dayOfMonth = new Date().getDate();
        current = dayOfMonth >= (a.minDays || 0) ? Math.round(stats.currentMonthRate || 0) : 0;
        break;
      }
      case 'level':
        current = level || 1;
        break;
      default:
        current = 0;
    }
    progress[a.id] = { current: Math.min(current, a.requirement), target: a.requirement };
  });
  return progress;
}

