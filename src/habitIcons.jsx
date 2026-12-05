import React from 'react';
import {
  Dumbbell, Footprints, BookOpen, Leaf, Palette, Laptop, Music, Sprout, Hammer, PenLine,
  NotebookPen, Brain, Heart, Zap, Target, Flame, Rocket, Ban, Moon, Coffee, Smartphone,
  Camera, Bike, Apple, Droplet, Sun, Timer, Star, Pill, Languages, Code, Headphones,
} from 'lucide-react';

// Each habit stores the key of one of these icons.
export const HABIT_ICONS = {
  notebook: { label: 'Notes', Icon: NotebookPen },
  dumbbell: { label: 'Workout', Icon: Dumbbell },
  footprints: { label: 'Walk', Icon: Footprints },
  bike: { label: 'Cycling', Icon: Bike },
  book: { label: 'Reading', Icon: BookOpen },
  languages: { label: 'Language', Icon: Languages },
  code: { label: 'Coding', Icon: Code },
  laptop: { label: 'Work', Icon: Laptop },
  pen: { label: 'Writing', Icon: PenLine },
  palette: { label: 'Creative', Icon: Palette },
  music: { label: 'Music', Icon: Music },
  headphones: { label: 'Audio', Icon: Headphones },
  hammer: { label: 'Build', Icon: Hammer },
  leaf: { label: 'Mindful', Icon: Leaf },
  sprout: { label: 'Growth', Icon: Sprout },
  brain: { label: 'Focus', Icon: Brain },
  heart: { label: 'Health', Icon: Heart },
  pill: { label: 'Medicine', Icon: Pill },
  apple: { label: 'Nutrition', Icon: Apple },
  droplet: { label: 'Water', Icon: Droplet },
  sun: { label: 'Morning', Icon: Sun },
  moon: { label: 'Evening', Icon: Moon },
  coffee: { label: 'Coffee', Icon: Coffee },
  camera: { label: 'Photo', Icon: Camera },
  phone: { label: 'Phone', Icon: Smartphone },
  ban: { label: 'Avoid', Icon: Ban },
  timer: { label: 'Timer', Icon: Timer },
  zap: { label: 'Energy', Icon: Zap },
  target: { label: 'Goal', Icon: Target },
  flame: { label: 'Streak', Icon: Flame },
  rocket: { label: 'Launch', Icon: Rocket },
  star: { label: 'Favorite', Icon: Star },
};

export const DEFAULT_HABIT_ICON = 'notebook';

// Habits saved before the switch stored emoji; map them to the matching icon so they keep their look.
const LEGACY_EMOJI_TO_ICON = {
  '🚶': 'footprints', '🏃': 'footprints', '🚫': 'ban', '🔨': 'hammer', '💪': 'dumbbell',
  '📚': 'book', '🧘': 'leaf', '🎨': 'palette', '💻': 'laptop', '🎵': 'music', '🌱': 'sprout',
  '✍️': 'pen', '🧠': 'brain', '❤️': 'heart', '⚡': 'zap', '🎯': 'target', '🔥': 'flame',
  '🚀': 'rocket', '📝': 'notebook',
};

export function resolveHabitIcon(value) {
  if (value && HABIT_ICONS[value]) return value;
  if (value && LEGACY_EMOJI_TO_ICON[value]) return LEGACY_EMOJI_TO_ICON[value];
  return DEFAULT_HABIT_ICON;
}

export default function HabitIcon({ name, className = 'w-6 h-6' }) {
  const { Icon } = HABIT_ICONS[resolveHabitIcon(name)];
  return <Icon className={className} />;
}
