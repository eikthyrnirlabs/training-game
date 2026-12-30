import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  PROGRAM_START,
  exercises,
  weeks
} from '../site/js/data.js';
import {
  TOTAL_DAYS,
  TOTAL_QUESTS,
  TOTAL_XP,
  addDays,
  createProgress,
  diffInDays,
  getAchievementStatuses,
  getCurrentDayId,
  getCurrentWeekIndex,
  getDayDate,
  getDayStats,
  getNextDay,
  getQuestPresentation,
  getRank,
  getTotalStats,
  getWeekEnd,
  getWeekIndex,
  getWeekStart,
  getWeekStats,
  normalizeProgress,
  toggleQuest
} from '../site/js/game.js';

const firstQuest = weeks[0].days[0].quests[0];

function completeAllQuests() {
  return weeks.flatMap((week) => week.days).flatMap((day) => day.quests).reduce(
    (progress, quest) => toggleQuest(progress, quest.id),
    createProgress()
  );
}

test('programmet har seks komplette uger og entydige quests', () => {
  assert.equal(weeks.length, 6);
  assert.deepEqual(weeks.map((week) => week.name), [
    'Opvarmning',
    'Basecamp',
    'Furten',
    'Trægrænsen',
    'Toppen',
    'Pisten'
  ]);
  const questIds = [];
  for (const week of weeks) {
    assert.equal(week.days.length, 7);
    for (const day of week.days) {
      assert.ok(day.quests.length > 0);
      for (const quest of day.quests) {
        const presentation = getQuestPresentation(quest);
        questIds.push(quest.id);
        assert.ok(quest.dose.length > 0);
        assert.equal(quest.xp, exercises[quest.exerciseId].xp);
        assert.ok(quest.xp > 0);
        assert.ok(presentation.name.length > 0);
        assert.ok(presentation.steps.length >= 3);
      }
    }
  }
  assert.equal(new Set(questIds).size, questIds.length);
  assert.equal(questIds.length, TOTAL_QUESTS);
  assert.equal(TOTAL_DAYS, 42);
  assert.equal(TOTAL_QUESTS, 103);
  assert.ok(TOTAL_XP > 0);
});

test('alle quests har en lokal illustration', async () => {
  const sprite = await readFile(new URL('../site/assets/exercises.svg', import.meta.url), 'utf8');
  const quests = weeks.flatMap((week) => week.days).flatMap((day) => day.quests);
  for (const quest of quests) {
    const presentation = getQuestPresentation(quest);
    assert.match(sprite, new RegExp(`<symbol id="${presentation.art}"`), presentation.name);
  }
});

test('balance følger en progressiv skater-plan med nedtrapning', () => {
  const expectedNames = [
    'Skater-balance · hoveddrej',
    'Skater-balance · knæløft',
    'Skater-balance · reach',
    'Skater-balance · balancemåtte',
    'Skater-balance · balancemåtte',
    'Skater-balance · rolig kontrol'
  ];
  const expectedArts = ['balance', 'balance-knee', 'balance-reach', 'balance-mat', 'balance-mat', 'balance'];
  for (const [weekIndex, week] of weeks.entries()) {
    const balanceQuests = week.days.flatMap((day) => day.quests).filter((quest) => quest.exerciseId === 'balance');
    assert.equal(balanceQuests.length, 2);
    for (const quest of balanceQuests) {
      const presentation = getQuestPresentation(quest);
      assert.equal(presentation.name, expectedNames[weekIndex]);
      assert.equal(presentation.art, expectedArts[weekIndex]);
      assert.equal(presentation.steps.length, 3);
      assert.ok(presentation.equipment.includes('væg'));
    }
  }
  assert.equal(weeks[1].days[1].quests[0].dose, '3×10 knæløft pr. ben');
  assert.equal(weeks[4].days[1].quests[0].dose, '3×45 sek. pr. ben · hoveddrej og rotation');
  const finalBalanceQuests = weeks[5].days.flatMap((day) => day.quests).filter((quest) => quest.exerciseId === 'balance');
  assert.ok(finalBalanceQuests.every((quest) => quest.dose.startsWith('2×20')));
});

test('aktuelt niveau og ugedag følger programdatoen', () => {
  assert.equal(PROGRAM_START, '2026-12-21');
  assert.equal(getWeekIndex('2026-12-20'), -1);
  assert.equal(getWeekIndex('2026-12-21'), 0);
  assert.equal(getWeekIndex('2026-12-28'), 1);
  assert.equal(getWeekIndex('2027-01-31'), 5);
  assert.equal(getWeekIndex('2027-02-01'), 6);
  assert.equal(getCurrentWeekIndex('2026-12-20'), 0);
  assert.equal(getCurrentWeekIndex('2026-12-30'), 1);
  assert.equal(getCurrentWeekIndex('2027-02-01'), 5);
  assert.equal(getCurrentDayId('2026-12-20'), 'monday');
  assert.equal(getCurrentDayId('2026-12-21'), 'monday');
  assert.equal(getCurrentDayId('2026-12-30'), 'wednesday');
  assert.equal(getCurrentDayId('2027-01-31'), 'sunday');
  assert.equal(getCurrentDayId('2027-02-01'), 'sunday');
});

test('datoberegning håndterer månedsskift og ugens datoer', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2027-01-01', -1), '2026-12-31');
  assert.equal(diffInDays('2027-02-01', '2026-12-21'), 42);
  assert.equal(getWeekStart(1), '2026-12-21');
  assert.equal(getWeekEnd(1), '2026-12-27');
  assert.equal(getWeekStart(6), '2027-01-25');
  assert.equal(getWeekEnd(6), '2027-01-31');
  assert.equal(getDayDate(2, 'wednesday'), '2026-12-30');
  assert.throws(() => addDays('2026-02-30', 1), RangeError);
  assert.throws(() => getWeekStart(7), RangeError);
  assert.throws(() => getDayDate(1, 'funday'), RangeError);
});

test('quests kan slås til og fra uden at miste anden fremdrift', () => {
  const initial = createProgress();
  const completed = toggleQuest(initial, firstQuest.id);
  assert.equal(initial.completed.length, 0);
  assert.deepEqual(completed.completed, [firstQuest.id]);
  assert.equal(getDayStats(completed, 1, 'monday').xp, firstQuest.xp);
  const reopened = toggleQuest(completed, firstQuest.id);
  assert.deepEqual(reopened.completed, []);
  assert.deepEqual(toggleQuest(completed, 'unknown-quest'), completed);
});

test('ugyldig eller beskadiget lagring normaliseres', () => {
  assert.deepEqual(normalizeProgress(null), createProgress());
  assert.deepEqual(normalizeProgress({ version: 2, completed: [firstQuest.id] }), createProgress());
  assert.deepEqual(normalizeProgress({ version: 1, completed: 'no' }), createProgress());
  const normalized = normalizeProgress({
    version: 1,
    completed: [firstQuest.id, firstQuest.id, 'unknown-quest', 42]
  });
  assert.deepEqual(normalized.completed, [firstQuest.id]);
});

test('en gennemført dag låser dagens XP og bedrift op', () => {
  const monday = weeks[0].days[0];
  const progress = monday.quests.reduce(
    (current, quest) => toggleQuest(current, quest.id),
    createProgress()
  );
  const dayStats = getDayStats(progress, 1, 'monday');
  assert.equal(dayStats.complete, true);
  assert.equal(dayStats.completed, dayStats.total);
  assert.equal(dayStats.xp, dayStats.totalXp);
  assert.equal(dayStats.percentage, 100);
  assert.equal(getWeekStats(progress, 1).daysCompleted, 1);
  const achievement = getAchievementStatuses(progress).find((item) => item.id === 'tung-mandag');
  assert.equal(achievement.unlocked, true);
});

test('total fremdrift, rang og alle bedrifter kan gennemføres', () => {
  const progress = completeAllQuests();
  const total = getTotalStats(progress);
  assert.equal(total.completed, TOTAL_QUESTS);
  assert.equal(total.xp, TOTAL_XP);
  assert.equal(total.daysCompleted, TOTAL_DAYS);
  assert.equal(total.complete, true);
  assert.equal(total.percentage, 100);
  assert.equal(getRank(total.xp).name, 'Pisteklar');
  assert.equal(getRank(total.xp).next, null);
  assert.equal(getRank(total.xp).percentage, 100);
  assert.ok(getAchievementStatuses(progress).every((achievement) => achievement.unlocked));
});

test('rangtrin er stigende og viser næste mål', () => {
  const initialRank = getRank(0);
  assert.equal(initialRank.name, 'Basecamp-nybegynder');
  assert.ok(initialRank.next.minXp > 0);
  assert.equal(initialRank.percentage, 0);
  const middleRank = getRank(initialRank.next.minXp);
  assert.equal(middleRank.name, initialRank.next.name);
  assert.ok(middleRank.next.minXp > middleRank.minXp);
  assert.equal(getRank(-100).xp, 0);
  assert.equal(getRank(Number.NaN).xp, 0);
});

test('næste dag går på tværs af uger og stopper efter finalen', () => {
  assert.deepEqual(getNextDay(1, 'monday'), { weekId: 1, dayId: 'tuesday' });
  assert.deepEqual(getNextDay(1, 'sunday'), { weekId: 2, dayId: 'monday' });
  assert.equal(getNextDay(6, 'sunday'), null);
});
