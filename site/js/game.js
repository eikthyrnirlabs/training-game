import {
  PROGRAM_START,
  achievements,
  exercises,
  ranks,
  weekdays,
  weeks
} from './data.js';

const questIndex = new Map();
const dayIndex = new Map();
const flatDays = [];

for (const week of weeks) {
  for (const day of week.days) {
    const entry = { week, day };
    dayIndex.set(`${week.id}:${day.id}`, entry);
    flatDays.push({ weekId: week.id, dayId: day.id });
    for (const quest of day.quests) {
      questIndex.set(quest.id, { week, day, quest });
    }
  }
}

export const TOTAL_QUESTS = questIndex.size;
export const TOTAL_DAYS = flatDays.length;
export const TOTAL_XP = [...questIndex.values()].reduce((sum, entry) => sum + entry.quest.xp, 0);

export function getQuestPresentation(quest) {
  const exercise = exercises[quest.exerciseId];
  return {
    name: quest.name ?? exercise.name,
    equipment: quest.equipment ?? exercise.equipment,
    art: quest.art ?? exercise.art,
    steps: quest.steps ?? exercise.steps,
    source: quest.source ?? exercise.source
  };
}

export function toDateOnly(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateOnly(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    throw new RangeError(`Ugyldig dato: ${value}`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (toDateOnly(date) !== value) {
    throw new RangeError(`Ugyldig dato: ${value}`);
  }
  return date;
}

function utcTimestamp(value) {
  parseDateOnly(value);
  const [year, month, day] = value.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

export function diffInDays(later, earlier) {
  return Math.round((utcTimestamp(later) - utcTimestamp(earlier)) / 86400000);
}

export function addDays(value, amount) {
  const date = parseDateOnly(value);
  date.setDate(date.getDate() + amount);
  return toDateOnly(date);
}

export function getWeekIndex(value) {
  return Math.floor(diffInDays(value, PROGRAM_START) / 7);
}

export function getCurrentWeekIndex(value) {
  return Math.min(weeks.length - 1, Math.max(0, getWeekIndex(value)));
}

export function getCurrentDayId(value) {
  const relativeDay = Math.max(0, Math.min(TOTAL_DAYS - 1, diffInDays(value, PROGRAM_START)));
  return weekdays[relativeDay % 7].id;
}

export function getWeekStart(weekId) {
  if (!weeks.some((week) => week.id === weekId)) {
    throw new RangeError(`Ugyldig uge: ${weekId}`);
  }
  return addDays(PROGRAM_START, (weekId - 1) * 7);
}

export function getWeekEnd(weekId) {
  return addDays(getWeekStart(weekId), 6);
}

export function getDayDate(weekId, dayId) {
  const dayPosition = weekdays.findIndex((weekday) => weekday.id === dayId);
  if (dayPosition === -1) {
    throw new RangeError(`Ugyldig ugedag: ${dayId}`);
  }
  return addDays(getWeekStart(weekId), dayPosition);
}

export function createProgress() {
  return { version: 1, completed: [] };
}

export function normalizeProgress(value) {
  if (!value || value.version !== 1 || !Array.isArray(value.completed)) {
    return createProgress();
  }
  const completed = value.completed.filter((questId) => (
    typeof questId === 'string' && questIndex.has(questId)
  ));
  return { version: 1, completed: [...new Set(completed)] };
}

export function isQuestComplete(progress, questId) {
  return Array.isArray(progress?.completed) && progress.completed.includes(questId);
}

export function toggleQuest(progress, questId) {
  const current = normalizeProgress(progress);
  if (!questIndex.has(questId)) {
    return current;
  }
  const completed = current.completed.includes(questId)
    ? current.completed.filter((id) => id !== questId)
    : [...current.completed, questId];
  return { version: 1, completed };
}

function percentage(completed, total) {
  return total === 0 ? 0 : Math.round((completed / total) * 100);
}

export function getDayStats(progress, weekId, dayId) {
  const entry = dayIndex.get(`${weekId}:${dayId}`);
  if (!entry) {
    return { completed: 0, total: 0, xp: 0, totalXp: 0, complete: false, percentage: 0 };
  }
  const completedQuests = new Set(Array.isArray(progress?.completed) ? progress.completed : []);
  const total = entry.day.quests.length;
  const completed = entry.day.quests.filter((quest) => completedQuests.has(quest.id)).length;
  const xp = entry.day.quests
    .filter((quest) => completedQuests.has(quest.id))
    .reduce((sum, quest) => sum + quest.xp, 0);
  const totalXp = entry.day.quests.reduce((sum, quest) => sum + quest.xp, 0);
  return {
    completed,
    total,
    xp,
    totalXp,
    complete: total > 0 && completed === total,
    percentage: percentage(completed, total)
  };
}

export function getWeekStats(progress, weekId) {
  const week = weeks.find((item) => item.id === weekId);
  if (!week) {
    return { completed: 0, total: 0, xp: 0, totalXp: 0, complete: false, percentage: 0, daysCompleted: 0 };
  }
  const stats = week.days.map((day) => getDayStats(progress, weekId, day.id));
  const completed = stats.reduce((sum, day) => sum + day.completed, 0);
  const total = stats.reduce((sum, day) => sum + day.total, 0);
  const daysCompleted = stats.filter((day) => day.complete).length;
  return {
    completed,
    total,
    xp: stats.reduce((sum, day) => sum + day.xp, 0),
    totalXp: stats.reduce((sum, day) => sum + day.totalXp, 0),
    complete: total > 0 && completed === total,
    percentage: percentage(completed, total),
    daysCompleted
  };
}

export function getTotalStats(progress) {
  const stats = weeks.map((week) => getWeekStats(progress, week.id));
  const completed = stats.reduce((sum, week) => sum + week.completed, 0);
  const total = stats.reduce((sum, week) => sum + week.total, 0);
  const daysCompleted = stats.reduce((sum, week) => sum + week.daysCompleted, 0);
  return {
    completed,
    total,
    xp: stats.reduce((sum, week) => sum + week.xp, 0),
    totalXp: stats.reduce((sum, week) => sum + week.totalXp, 0),
    complete: total > 0 && completed === total,
    percentage: percentage(completed, total),
    daysCompleted,
    totalDays: TOTAL_DAYS
  };
}

export function getRank(xp) {
  const safeXp = Number.isFinite(xp) ? Math.max(0, xp) : 0;
  const thresholds = ranks.map((rank) => ({
    ...rank,
    minXp: Math.round(TOTAL_XP * rank.threshold)
  }));
  let currentIndex = 0;
  for (let index = 1; index < thresholds.length; index += 1) {
    if (safeXp >= thresholds[index].minXp) {
      currentIndex = index;
    }
  }
  const current = thresholds[currentIndex];
  const next = thresholds[currentIndex + 1] || null;
  const rankPercentage = next
    ? Math.min(100, Math.round(((safeXp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return {
    name: current.name,
    icon: current.icon,
    minXp: current.minXp,
    next,
    xp: safeXp,
    percentage: Math.max(0, rankPercentage)
  };
}

export function getAchievementStatuses(progress) {
  const completed = new Set(Array.isArray(progress?.completed) ? progress.completed : []);
  const totalStats = getTotalStats(progress);
  return achievements.map((achievement) => {
    let current = 0;
    if (achievement.type === 'day') {
      current = getDayStats(progress, achievement.weekId, achievement.dayId).complete ? 1 : 0;
    }
    if (achievement.type === 'exercise' || achievement.type === 'equipment') {
      current = [...questIndex.values()].filter((entry) => {
        if (!completed.has(entry.quest.id)) {
          return false;
        }
        if (achievement.type === 'exercise') {
          return entry.quest.exerciseId === achievement.exerciseId;
        }
        return exercises[entry.quest.exerciseId].equipment
          .toLowerCase()
          .includes(achievement.equipment);
      }).length;
    }
    if (achievement.type === 'dayKind') {
      current = weeks.reduce((count, week) => count + week.days.filter((day) => (
        day.kind === achievement.kind && getDayStats(progress, week.id, day.id).complete
      )).length, 0);
    }
    if (achievement.type === 'allDays') {
      current = totalStats.daysCompleted;
    }
    return {
      ...achievement,
      current: Math.min(current, achievement.target),
      unlocked: current >= achievement.target
    };
  });
}

export function getNextDay(weekId, dayId) {
  const currentIndex = flatDays.findIndex((day) => day.weekId === weekId && day.dayId === dayId);
  return flatDays[currentIndex + 1] || null;
}
