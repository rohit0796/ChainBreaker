import React from 'react';
import { Trophy, Flame, CheckCircle2, Star, Target, XCircle } from 'lucide-react';
import StatCard from '../components/StatCard.jsx';

const StatsView = React.memo(function StatsView({ achievements, stats, level, xp, allAchievements, progress = {}, categories = {}, ranks = [] }) {
  const currentRank = [...ranks].reverse().find(r => level >= r.level) || ranks[0];
  const nextRank = ranks.find(r => r.level > level);
  const xpToNextRank = nextRank ? Math.max(0, (nextRank.level - 1) * 100 - xp) : 0;

  const unlockedAchievements = allAchievements.filter(a => achievements.includes(a.id));
  const lockedAchievements = allAchievements.filter(a => !achievements.includes(a.id));
  const ratio = (a) => {
    const p = progress[a.id];
    return p && p.target > 0 ? p.current / p.target : 0;
  };
  // Closest to unlocking first; ties go to the easier (smaller) goal.
  const upNext = [...lockedAchievements]
    .sort((a, b) => ratio(b) - ratio(a) || a.requirement - b.requirement)
    .slice(0, 3);
  const upNextIds = upNext.map(a => a.id);
  const lockedByCategory = Object.keys(categories)
    .map(key => ({
      key,
      label: categories[key],
      items: lockedAchievements.filter(a => a.category === key && !upNextIds.includes(a.id)),
    }))
    .filter(group => group.items.length > 0);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard 
          icon={<Trophy className="w-6 h-6 text-yellow-400" />}
          label="Achievements"
          value={`${unlockedAchievements.length}/${allAchievements.length}`}
          color="from-yellow-500 to-orange-500"
        />
        <StatCard 
          icon={<Flame className="w-6 h-6 text-orange-400" />}
          label="Best Streak"
          value={stats.maxStreak}
          subtitle="days"
          color="from-orange-500 to-red-500"
        />
        <StatCard 
          icon={<CheckCircle2 className="w-6 h-6 text-green-400" />}
          label="Perfect Days"
          value={stats.perfectDays}
          color="from-green-500 to-emerald-500"
        />
        <StatCard 
          icon={<Star className="w-6 h-6 text-purple-400" />}
          label={`Level ${level}`}
          value={currentRank ? <currentRank.icon className="w-8 h-8" /> : level}
          subtitle={currentRank ? `${currentRank.title} · ${xp} XP` : `${xp} XP`}
          color="from-purple-500 to-pink-500"
        />
      </div>

      {/* Shame Stats - Show total misses */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
          <div className="text-center">
            <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-green-400" />
            <div className="text-3xl font-bold text-green-400">{stats.totalCompletions}</div>
            <div className="text-sm text-slate-400 mt-1">Total Completions</div>
          </div>
        </div>
        <div className="bg-red-900/20 backdrop-blur rounded-2xl p-6 border border-red-700">
          <div className="text-center">
            <XCircle className="w-8 h-8 mx-auto mb-2 text-red-400" />
            <div className="text-3xl font-bold text-red-400">{stats.totalMisses}</div>
            <div className="text-sm text-slate-400 mt-1">Missed Targets</div>
            {stats.currentMissStreak > 0 && (
              <div className="text-xs text-red-400 mt-2 font-bold">
                {stats.currentMissStreak} week miss streak!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rank Ladder */}
      {currentRank && (
        <div className="bg-gradient-to-br from-indigo-900/50 to-slate-800/50 backdrop-blur rounded-2xl p-6 border border-indigo-500/50">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-14 h-14 rounded-xl bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center"><currentRank.icon className="w-7 h-7 text-indigo-200" /></span>
            <div>
              <div className="text-xs uppercase tracking-wider text-indigo-300">Current Rank · Level {level}</div>
              <h2 className="text-2xl font-bold">{currentRank.title}</h2>
              <p className="text-sm text-slate-300 italic">{currentRank.flavor}</p>
              {nextRank && (
                <p className="text-sm text-indigo-200 mt-1">
                  Next: <span className="font-semibold">{nextRank.title}</span> at level {nextRank.level} — {xpToNextRank} XP to go
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {ranks.map(rank => {
              const reached = level >= rank.level;
              const isCurrent = rank === currentRank;
              return (
                <div
                  key={rank.level}
                  title={`${rank.title} — level ${rank.level}`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border ${
                    isCurrent
                      ? 'bg-indigo-500/40 border-indigo-300 text-white font-semibold'
                      : reached
                        ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-100'
                        : 'bg-slate-800/60 border-slate-700 text-slate-500'
                  }`}
                >
                  <rank.icon className={`w-3.5 h-3.5 ${reached ? '' : 'opacity-40'}`} />
                  <span>Lv{rank.level} {rank.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Up Next */}
      {upNext.length > 0 && (
        <div className="bg-gradient-to-br from-purple-900/40 to-slate-800/50 backdrop-blur rounded-2xl p-6 border border-purple-500/50">
          <h2 className="text-xl font-semibold mb-1 flex items-center gap-2">
            <Target className="w-6 h-6 text-purple-400" />
            Up Next
          </h2>
          <p className="text-sm text-slate-400 mb-4">The achievements you're closest to. Go get them.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {upNext.map(achievement => (
              <AchievementCard key={achievement.id} achievement={achievement} progress={progress[achievement.id]} highlight />
            ))}
          </div>
        </div>
      )}

      {/* Unlocked Achievements */}
      <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400" />
          Unlocked Achievements
        </h2>
        {unlockedAchievements.length === 0 ? (
          <p className="text-slate-400 text-center py-8">Complete your first habit to unlock your first achievement!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {unlockedAchievements.map(achievement => (
              <div key={achievement.id} className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-lg bg-yellow-500/15 border border-yellow-500/40 flex items-center justify-center shrink-0"><achievement.icon className="w-5 h-5 text-yellow-300" /></span>
                  <div>
                    <h3 className="font-semibold text-lg">{achievement.name}</h3>
                    <p className="text-sm text-slate-300">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Locked Achievements */}
      {lockedByCategory.length > 0 && (
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-slate-400" />
            Locked Achievements
          </h2>
          <div className="space-y-6">
            {lockedByCategory.map(group => (
              <div key={group.key}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">{group.label}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {group.items.map(achievement => (
                    <AchievementCard key={achievement.id} achievement={achievement} progress={progress[achievement.id]} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});

function AchievementCard({ achievement, progress, highlight = false }) {
  const current = progress?.current ?? 0;
  const target = progress?.target ?? achievement.requirement;
  const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
  const unit = achievement.type === 'monthly_rate' ? '%' : '';
  const remaining = Math.max(0, target - current);
  return (
    <div className={`rounded-xl p-4 border ${highlight ? 'bg-slate-800/70 border-purple-500/40' : 'bg-slate-700/30 border-slate-600'}`}>
      <div className="flex items-start gap-3">
        <span className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${highlight ? 'bg-purple-500/20 border-purple-400/50' : 'bg-slate-800 border-slate-600'}`}><achievement.icon className={`w-5 h-5 ${highlight ? 'text-purple-200' : 'text-slate-400'}`} /></span>
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold text-lg ${highlight ? 'text-white' : 'text-slate-300'}`}>{achievement.name}</h3>
          <p className="text-sm text-slate-400">{achievement.description}</p>
          <div className="mt-3">
            <div className="h-2 bg-slate-900/60 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${highlight ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-slate-400'}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>{current}{unit} / {target}{unit}</span>
              <span>{unit ? `${remaining}% short` : `${remaining} to go`}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsView;
