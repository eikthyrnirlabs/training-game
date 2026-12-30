import {
  STORAGE_KEY,
  TRIP_DATE,
  weeks
} from './data.js';
import {
  TOTAL_DAYS,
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
  getWeekStart,
  getWeekStats,
  isQuestComplete,
  normalizeProgress,
  parseDateOnly,
  toggleQuest,
  toDateOnly
} from './game.js';

const byId = (id) => document.getElementById(id);
const today = toDateOnly(new Date());
const currentWeekIndex = getCurrentWeekIndex(today);
const currentWeekId = weeks[currentWeekIndex].id;
const currentDayId = getCurrentDayId(today);
const shortDateFormatter = new Intl.DateTimeFormat('da-DK', { day: 'numeric', month: 'short' });
const fullDateFormatter = new Intl.DateTimeFormat('da-DK', { day: 'numeric', month: 'long' });

let storageOkay = true;
let progress = loadProgress();
let selectedWeekId = currentWeekId;
let selectedDayId = getDefaultDayId(selectedWeekId);
let toastTimer;

function loadProgress() {
  let stored;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    storageOkay = false;
    return createProgress();
  }
  if (!stored) {
    return createProgress();
  }
  try {
    return normalizeProgress(JSON.parse(stored));
  } catch {
    return createProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    storageOkay = true;
  } catch {
    storageOkay = false;
    showToast('Fremskridtet kunne ikke gemmes. Tillad lokal lagring i browseren.');
  }
}

function getSelectedWeek() {
  return weeks.find((week) => week.id === selectedWeekId);
}

function getSelectedDay() {
  return getSelectedWeek().days.find((day) => day.id === selectedDayId);
}

function getDefaultDayId(weekId) {
  if (weekId === currentWeekId) {
    return currentDayId;
  }
  const week = weeks.find((item) => item.id === weekId);
  return week.days.find((day) => !getDayStats(progress, weekId, day.id).complete)?.id || 'monday';
}

function findQuest(questId) {
  for (const week of weeks) {
    for (const day of week.days) {
      const quest = day.quests.find((item) => item.id === questId);
      if (quest) {
        return { week, day, quest };
      }
    }
  }
  return null;
}

function scrollBehavior() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function showToast(message) {
  const toast = byId('toast');
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

function openDialog(dialog) {
  if (dialog.open) {
    return;
  }
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

function closeDialog(dialog) {
  if (!dialog.open) {
    return;
  }
  if (typeof dialog.close === 'function') {
    dialog.close();
  } else {
    dialog.removeAttribute('open');
  }
}

function renderHeader() {
  const total = getTotalStats(progress);
  const rank = getRank(total.xp);
  const daysToTrip = diffInDays(TRIP_DATE, today);
  byId('current-week-label').textContent = `Uge ${currentWeekId} · ${weeks[currentWeekIndex].name}`;
  byId('trip-countdown').textContent = daysToTrip > 0
    ? `${daysToTrip} dage til afrejse`
    : daysToTrip === 0 ? 'Afrejsedag · god tur!' : 'God skiferie!';
  byId('rank-icon').textContent = rank.icon;
  byId('rank-name').textContent = rank.name;
  byId('xp-value').textContent = total.xp.toLocaleString('da-DK');
  byId('rank-progress').style.width = `${rank.percentage}%`;
  byId('rank-progress-track').setAttribute('aria-valuenow', String(rank.percentage));
  byId('rank-caption').textContent = rank.next
    ? `${Math.max(0, rank.next.minXp - total.xp)} XP til ${rank.next.name}`
    : 'Højeste rang er nået';
  byId('day-total').textContent = `${total.daysCompleted}/${TOTAL_DAYS} dage`;
}

function renderWeeks() {
  const weekList = byId('week-list');
  const scrollLeft = weekList.scrollLeft;
  weekList.innerHTML = weeks.map((week) => {
    const stats = getWeekStats(progress, week.id);
    const selected = week.id === selectedWeekId;
    const current = week.id === currentWeekId;
    return `
      <button class="week-button" type="button" data-week-id="${week.id}" aria-pressed="${selected}">
        <span class="week-number">
          <span>Uge ${week.id}</span>
          ${current ? '<span class="week-current-dot" aria-hidden="true"></span><span class="sr-only">Aktuel uge</span>' : ''}
        </span>
        <strong class="week-name">${week.name}</strong>
        <span class="week-mini-track" aria-hidden="true"><span style="width: ${stats.percentage}%"></span></span>
        <span class="week-progress-copy">${stats.daysCompleted}/7 dage · ${stats.xp} XP</span>
      </button>
    `;
  }).join('');
  weekList.scrollLeft = scrollLeft;
}

function renderWeekSummary() {
  const week = getSelectedWeek();
  const stats = getWeekStats(progress, week.id);
  const start = shortDateFormatter.format(parseDateOnly(getWeekStart(week.id)));
  const end = shortDateFormatter.format(parseDateOnly(getWeekEnd(week.id)));
  const relationship = week.id === currentWeekId ? 'Aktuel uge' : week.id < currentWeekId ? 'Tidligere uge' : 'Kommende uge';
  byId('week-summary').innerHTML = `
    <div class="week-summary-card">
      <div class="week-summary-top">
        <div>
          <p class="eyebrow eyebrow-dark">Niveau ${week.id} · ${relationship}</p>
          <h2>${week.name}</h2>
        </div>
        <span class="week-badge">${stats.daysCompleted}/7 dage</span>
      </div>
      <p>${week.focus}</p>
      <span class="week-date">${start}–${end} · ${stats.xp}/${stats.totalXp} XP</span>
      <div class="week-total-progress">
        <div class="progress-track" role="progressbar" aria-label="Fremdrift i ${week.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stats.percentage}">
          <span style="width: ${stats.percentage}%"></span>
        </div>
        <strong>${stats.percentage}%</strong>
      </div>
    </div>
  `;
}

function renderDayList() {
  const week = getSelectedWeek();
  const dayList = byId('day-list');
  const scrollLeft = dayList.scrollLeft;
  dayList.innerHTML = week.days.map((day) => {
    const stats = getDayStats(progress, week.id, day.id);
    const selected = day.id === selectedDayId;
    return `
      <button class="day-button${stats.complete ? ' is-complete' : ''}" id="day-tab-${day.id}" type="button" role="tab" data-day-id="${day.id}" aria-selected="${selected}" aria-controls="day-panel" tabindex="${selected ? '0' : '-1'}">
        <span>${day.short}</span>
        <span class="day-status" aria-hidden="true">${stats.complete ? '✓' : stats.completed > 0 ? '•' : ''}</span>
        <span class="sr-only">${day.name}${stats.complete ? ', gennemført' : `, ${stats.completed} af ${stats.total} quests`}</span>
      </button>
    `;
  }).join('');
  dayList.scrollLeft = scrollLeft;
}

function renderDayPanel() {
  const week = getSelectedWeek();
  const day = getSelectedDay();
  const stats = getDayStats(progress, week.id, day.id);
  const next = getNextDay(week.id, day.id);
  const nextDay = next ? weeks.find((item) => item.id === next.weekId).days.find((item) => item.id === next.dayId) : null;
  const panel = byId('day-panel');
  panel.setAttribute('aria-labelledby', `day-tab-${day.id}`);
  panel.innerHTML = `
    <article class="day-card">
      <header class="day-card-header">
        <div>
          <h3>${day.title}</h3>
          <p>${day.name} · ${fullDateFormatter.format(parseDateOnly(getDayDate(week.id, day.id)))} · ${stats.completed}/${stats.total} quests</p>
        </div>
        <span class="day-xp-badge">${stats.xp}/${stats.totalXp} XP</span>
      </header>
      <ul class="quest-list">
        ${day.quests.map((quest) => {
          const presentation = getQuestPresentation(quest);
          const done = isQuestComplete(progress, quest.id);
          return `
            <li class="quest-item${done ? ' is-done' : ''}">
              <label class="quest-toggle">
                <input type="checkbox" data-quest-toggle="${quest.id}" aria-label="Markér ${presentation.name} som ${done ? 'ikke gennemført' : 'gennemført'}" ${done ? 'checked' : ''}>
                <span class="quest-copy">
                  <strong>${presentation.name}</strong>
                  <small>${quest.dose} · ${presentation.equipment}</small>
                </span>
                <span class="quest-xp">+${quest.xp} XP</span>
              </label>
              <button class="info-button" type="button" data-info-quest="${quest.id}" aria-label="Se teknik for ${presentation.name}">i</button>
            </li>
          `;
        }).join('')}
      </ul>
      ${stats.complete ? '<div class="day-complete"><span aria-hidden="true">🎉</span><span>Dag gennemført! Du har samlet dagens XP.</span></div>' : ''}
      ${next ? `
        <footer class="day-card-footer">
          <button class="button button-secondary" type="button" data-next-week="${next.weekId}" data-next-day="${next.dayId}">Næste: ${nextDay.name} <span aria-hidden="true">→</span></button>
        </footer>
      ` : ''}
    </article>
  `;
}

function renderAchievements() {
  const statuses = getAchievementStatuses(progress);
  const unlocked = statuses.filter((achievement) => achievement.unlocked).length;
  byId('achievements-summary').textContent = `${unlocked} af ${statuses.length} bedrifter låst op`;
  byId('achievement-list').innerHTML = statuses.map((achievement) => `
    <div class="achievement-item${achievement.unlocked ? '' : ' is-locked'}">
      <span class="achievement-icon" aria-hidden="true">${achievement.icon}</span>
      <div>
        <strong>${achievement.name}</strong>
        <small>${achievement.description}</small>
      </div>
      <span class="achievement-state">${achievement.unlocked ? 'Opnået ✓' : `${achievement.current}/${achievement.target}`}</span>
    </div>
  `).join('');
}

function renderAll() {
  renderHeader();
  renderWeeks();
  renderWeekSummary();
  renderDayList();
  renderDayPanel();
  if (byId('achievements-dialog').open) {
    renderAchievements();
  }
}

function selectWeek(weekId, shouldScroll = false) {
  selectedWeekId = weekId;
  selectedDayId = getDefaultDayId(weekId);
  renderAll();
  if (shouldScroll) {
    document.querySelector(`[data-week-id="${weekId}"]`).scrollIntoView({
      behavior: scrollBehavior(),
      block: 'nearest',
      inline: 'center'
    });
  }
}

function selectDay(dayId, shouldFocus = false) {
  selectedDayId = dayId;
  renderWeekSummary();
  renderDayList();
  renderDayPanel();
  if (shouldFocus) {
    byId(`day-tab-${dayId}`).focus();
  }
}

function toggleQuestById(questId) {
  const entry = findQuest(questId);
  if (!entry) {
    return;
  }
  const wasComplete = isQuestComplete(progress, questId);
  const dayWasComplete = getDayStats(progress, entry.week.id, entry.day.id).complete;
  progress = toggleQuest(progress, questId);
  saveProgress();
  renderAll();
  const dayIsComplete = getDayStats(progress, entry.week.id, entry.day.id).complete;
  if (!wasComplete && dayIsComplete && !dayWasComplete) {
    showToast(`Dag gennemført! +${entry.day.quests.reduce((sum, quest) => sum + quest.xp, 0)} XP i dag.`);
  } else {
    showToast(wasComplete ? 'Fluebenet er fjernet.' : `+${entry.quest.xp} XP · ${getQuestPresentation(entry.quest).name}`);
  }
}

function openExercise(quest) {
  const presentation = getQuestPresentation(quest);
  const done = isQuestComplete(progress, quest.id);
  byId('exercise-content').innerHTML = `
    <svg class="exercise-illustration" viewBox="0 0 320 180" role="img" aria-label="Illustration af ${presentation.name}">
      <use href="assets/exercises.svg#${presentation.art}"></use>
    </svg>
    <div class="exercise-heading">
      <p class="eyebrow eyebrow-dark">Quest-detaljer</p>
      <h2 id="exercise-dialog-title">${presentation.name}</h2>
    </div>
    <div class="exercise-meta">
      <span>${quest.dose}</span>
      <span>${presentation.equipment}</span>
      <span>+${quest.xp} XP</span>
    </div>
    <ol class="technique-list">
      ${presentation.steps.map((step) => `<li><span>${step}</span></li>`).join('')}
    </ol>
    <div class="exercise-actions">
      <button class="button ${done ? 'button-secondary' : 'button-primary'}" type="button" data-dialog-quest="${quest.id}">${done ? 'Fjern flueben' : `Gennemfør quest · +${quest.xp} XP`}</button>
      ${presentation.source ? `<a class="source-link" href="${presentation.source.url}" target="_blank" rel="noreferrer">${presentation.source.label} ↗</a>` : ''}
    </div>
  `;
  openDialog(byId('exercise-dialog'));
}

function openAchievements() {
  renderAchievements();
  openDialog(byId('achievements-dialog'));
}

byId('week-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-week-id]');
  if (button) {
    selectWeek(Number(button.dataset.weekId), true);
  }
});

byId('day-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-day-id]');
  if (button) {
    selectDay(button.dataset.dayId);
  }
});

byId('day-list').addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
    return;
  }
  event.preventDefault();
  const days = getSelectedWeek().days;
  const currentIndex = days.findIndex((day) => day.id === selectedDayId);
  const nextIndex = event.key === 'Home'
    ? 0
    : event.key === 'End'
      ? days.length - 1
      : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + days.length) % days.length;
  selectDay(days[nextIndex].id, true);
});

byId('day-panel').addEventListener('change', (event) => {
  const input = event.target.closest('[data-quest-toggle]');
  if (!input) {
    return;
  }
  const questId = input.dataset.questToggle;
  toggleQuestById(questId);
  document.querySelector(`[data-quest-toggle="${questId}"]`)?.focus({ preventScroll: true });
});

byId('day-panel').addEventListener('click', (event) => {
  const infoButton = event.target.closest('[data-info-quest]');
  if (infoButton) {
    const entry = findQuest(infoButton.dataset.infoQuest);
    if (entry) {
      openExercise(entry.quest);
    }
    return;
  }
  const nextButton = event.target.closest('[data-next-week]');
  if (nextButton) {
    selectedWeekId = Number(nextButton.dataset.nextWeek);
    selectedDayId = nextButton.dataset.nextDay;
    renderAll();
    byId('quests').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }
});

byId('exercise-content').addEventListener('click', (event) => {
  const button = event.target.closest('[data-dialog-quest]');
  if (!button) {
    return;
  }
  const questId = button.dataset.dialogQuest;
  toggleQuestById(questId);
  const entry = findQuest(questId);
  if (entry) {
    openExercise(entry.quest);
    document.querySelector(`[data-dialog-quest="${questId}"]`)?.focus();
  }
});

byId('open-achievements').addEventListener('click', openAchievements);
byId('open-reset').addEventListener('click', () => openDialog(byId('reset-dialog')));

byId('confirm-reset').addEventListener('click', () => {
  progress = createProgress();
  saveProgress();
  selectedWeekId = currentWeekId;
  selectedDayId = getDefaultDayId(selectedWeekId);
  renderAll();
  closeDialog(byId('reset-dialog'));
  showToast('Spillet er nulstillet. En ny bestigning venter.');
});

document.querySelectorAll('[data-close-dialog]').forEach((button) => {
  button.addEventListener('click', () => closeDialog(byId(button.dataset.closeDialog)));
});

document.querySelector('.bottom-nav').addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) {
    return;
  }
  if (button.dataset.action === 'today') {
    selectedWeekId = currentWeekId;
    selectedDayId = currentDayId;
    renderAll();
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }
  if (button.dataset.action === 'weeks') {
    byId('weeks').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }
  if (button.dataset.action === 'achievements') {
    openAchievements();
  }
});

window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) {
    return;
  }
  try {
    progress = event.newValue ? normalizeProgress(JSON.parse(event.newValue)) : createProgress();
    renderAll();
  } catch {
    showToast('Fremskridt fra en anden fane kunne ikke læses.');
  }
});

renderAll();
if (!storageOkay) {
  showToast('Browseren blokerer lokal lagring. Fremskridt gemmes kun, mens siden er åben.');
}
