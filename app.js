/**
 * LPU RESIDENTIAL DINING SCHEDULE - ARCHITECTURE CONTROLLER
 * Anti-AI-Slop Compliant • Precision SVG Iconography • Zero Toy Emojis
 */

(function () {
  'use strict';

  // --- ARCHITECTURAL STATE ---
  const state = {
    currentWeek: 1,           // Active rotation being viewed (1 or 2)
    selectedDayId: 'sun1',    // Selected day index
    selectedSeason: 'nov-feb',// Active winter dietary regime
    cuisineFilter: 'all',     // 'all', 'north', 'south'
    cadenceMode: 'auto',      // 'auto', 'holiday', 'regular'
    lastObservedDayNumber: null, // Day of month (1-31) for midnight shift detection
    lastDateKey: null,        // 'YYYY-MM-DD'
    starredDishes: [],
    theme: 'dark',
    activeTab: 'tab-today',
    deferredInstallPrompt: null
  };

  const DAY_PREFIXES = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // --- ACADEMIC & GAZETTED HOLIDAY REGISTRY (2025 - 2027) ---
  const LPU_HOLIDAYS_TABLE = [
    // 2025
    { date: '2025-01-13', name: 'Lohri' },
    { date: '2025-01-26', name: 'Republic Day' },
    { date: '2025-02-26', name: 'Maha Shivratri' },
    { date: '2025-03-14', name: 'Holi' },
    { date: '2025-03-31', name: 'Id-ul-Fitr' },
    { date: '2025-04-06', name: 'Ram Navami' },
    { date: '2025-04-10', name: 'Mahavir Jayanti' },
    { date: '2025-04-14', name: 'Dr. B.R. Ambedkar Jayanti / Baisakhi' },
    { date: '2025-04-18', name: 'Good Friday' },
    { date: '2025-05-12', name: 'Buddha Purnima' },
    { date: '2025-06-07', name: 'Id-ul-Zuha (Bakrid)' },
    { date: '2025-07-06', name: 'Muharram' },
    { date: '2025-08-15', name: 'Independence Day' },
    { date: '2025-08-16', name: 'Janmashtami' },
    { date: '2025-09-05', name: 'Milad-un-Nabi' },
    { date: '2025-10-02', name: 'Mahatma Gandhi Jayanti' },
    { date: '2025-10-02', name: 'Dussehra' },
    { date: '2025-10-20', name: 'Diwali' },
    { date: '2025-10-21', name: 'Govardhan Puja' },
    { date: '2025-10-22', name: 'Bhai Dooj' },
    { date: '2025-11-05', name: 'Guru Nanak Jayanti' },
    { date: '2025-12-25', name: 'Christmas' },
    // 2026
    { date: '2026-01-13', name: 'Lohri' },
    { date: '2026-01-26', name: 'Republic Day' },
    { date: '2026-02-15', name: 'Maha Shivratri' },
    { date: '2026-03-03', name: 'Holi' },
    { date: '2026-03-20', name: 'Id-ul-Fitr' },
    { date: '2026-03-27', name: 'Ram Navami' },
    { date: '2026-04-03', name: 'Good Friday' },
    { date: '2026-04-14', name: 'Dr. Ambedkar Jayanti / Baisakhi' },
    { date: '2026-05-01', name: 'Buddha Purnima' },
    { date: '2026-05-27', name: 'Id-ul-Zuha (Bakrid)' },
    { date: '2026-06-25', name: 'Muharram' },
    { date: '2026-08-15', name: 'Independence Day' },
    { date: '2026-09-04', name: 'Janmashtami' },
    { date: '2026-09-24', name: 'Milad-un-Nabi' },
    { date: '2026-10-02', name: 'Mahatma Gandhi Jayanti' },
    { date: '2026-10-20', name: 'Dussehra' },
    { date: '2026-11-08', name: 'Diwali' },
    { date: '2026-11-09', name: 'Govardhan Puja' },
    { date: '2026-11-10', name: 'Bhai Dooj' },
    { date: '2026-11-24', name: 'Guru Nanak Jayanti' },
    { date: '2026-12-25', name: 'Christmas' },
    // 2027
    { date: '2027-01-13', name: 'Lohri' },
    { date: '2027-01-26', name: 'Republic Day' },
    { date: '2027-03-22', name: 'Holi' },
    { date: '2027-04-14', name: 'Baisakhi' },
    { date: '2027-08-15', name: 'Independence Day' },
    { date: '2027-10-02', name: 'Mahatma Gandhi Jayanti' },
    { date: '2027-10-28', name: 'Diwali' },
    { date: '2027-11-14', name: 'Guru Nanak Jayanti' },
    { date: '2027-12-25', name: 'Christmas' }
  ];

  // --- PRECISION SVG GLYPH GENERATOR (Zero Emojis) ---
  const GLYPHS = {
    star: (filled = false) => `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    `,
    soup: () => `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
        <path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"></path>
        <path d="M7 8V4"></path>
        <path d="M12 8V2"></path>
        <path d="M17 8V4"></path>
      </svg>
    `,
    package: () => `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
        <path d="m7.5 4.27 9 5.15"></path>
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
        <path d="m3.3 7 8.7 5 8.7-5"></path>
        <path d="M12 22V12"></path>
      </svg>
    `,
    truck: () => `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path>
        <path d="M15 18H9"></path>
        <path d="M19 18h2a1 1 0 0 0 1-1v-5l-3-4h-5v10Z"></path>
        <circle cx="7" cy="18" r="2"></circle>
        <circle cx="17" cy="18" r="2"></circle>
      </svg>
    `,
    flower: () => `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
        <path d="M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z"></path>
        <path d="M12 2v4"></path>
        <path d="M12 18v4"></path>
        <path d="M4.93 4.93l2.83 2.83"></path>
        <path d="M16.24 16.24l2.83 2.83"></path>
        <path d="M2 12h4"></path>
        <path d="M18 12h4"></path>
        <path d="M4.93 19.07l2.83-2.83"></path>
        <path d="M16.24 7.76l2.83-2.83"></path>
      </svg>
    `,
    water: () => `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path>
      </svg>
    `
  };

  // --- INITIALIZATION ---
  function init() {
    registerServiceWorker();
    loadPreferences();
    autoDetectSeason();
    setCurrentWeekAndDay();
    setupPwaInstall();
    renderDayStrip();
    renderTodayView();
    renderWeekPlanTab();
    renderServicesTab();
    setupEventListeners();
    setupFloatingQuickBtn();
    setupVibeCheck();
    setupMealReminders();
    syncWeekUI();
    updateLiveClockAndStatus();
    setInterval(updateLiveClockAndStatus, 1000);
  }

  // --- PWA SERVICE WORKER REGISTRATION ---
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' })
          .then((reg) => {
            console.log('PWA ServiceWorker initialized:', reg.scope);
            reg.update(); // Proactively check for SW updates
          })
          .catch((err) => console.warn('PWA initialization error:', err));
      });
    }
  }

  // --- PWA INSTALL CAPTURE ---
  function setupPwaInstall() {
    const installBanner = document.getElementById('installBanner');
    const bannerInstallBtn = document.getElementById('bannerInstallBtn');
    const dismissBannerBtn = document.getElementById('dismissBannerBtn');
    const installAppBtn = document.getElementById('installAppBtn');
    const installGuideModal = document.getElementById('installGuideModal');
    const closeInstallGuideBtn = document.getElementById('closeInstallGuideBtn');
    const gotItInstallBtn = document.getElementById('gotItInstallBtn');

    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    if (isStandalone && installAppBtn) {
      installAppBtn.style.display = 'none';
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      if (installAppBtn) installAppBtn.classList.add('has-prompt');
      if (installBanner) installBanner.style.display = 'none';
    });

    if (bannerInstallBtn) {
      bannerInstallBtn.addEventListener('click', () => {
        if (state.deferredInstallPrompt) {
          state.deferredInstallPrompt.prompt();
          state.deferredInstallPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
              showToast('Mess App added to your device!');
            }
            state.deferredInstallPrompt = null;
            if (installBanner) installBanner.style.display = 'none';
          });
        }
      });
    }

    if (dismissBannerBtn) {
      dismissBannerBtn.addEventListener('click', () => {
        if (installBanner) installBanner.style.display = 'none';
      });
    }

    const triggerPwaInstall = () => {
      if (state.deferredInstallPrompt) {
        state.deferredInstallPrompt.prompt();
        state.deferredInstallPrompt.userChoice.then((choiceResult) => {
          if (choiceResult?.outcome === 'accepted') {
            showToast('Mess App added to your device!');
          }
          state.deferredInstallPrompt = null;
          if (installBanner) installBanner.style.display = 'none';
        });
        return 'prompted';
      }
      if (installGuideModal) installGuideModal.style.display = 'flex';
      return 'guide';
    };
    window.lpuDining.triggerPwaInstall = triggerPwaInstall;
    window.lpuDining.hasNativeInstallPrompt = () => Boolean(state.deferredInstallPrompt);

    if (installAppBtn) {
      installAppBtn.addEventListener('click', triggerPwaInstall);
    }

    if (closeInstallGuideBtn) {
      closeInstallGuideBtn.addEventListener('click', () => {
        if (installGuideModal) installGuideModal.style.display = 'none';
      });
    }
    if (gotItInstallBtn) {
      gotItInstallBtn.addEventListener('click', () => {
        if (installGuideModal) installGuideModal.style.display = 'none';
      });
    }
  }

  // --- PREFERENCES & PERSISTENCE ---
  function loadPreferences() {
    try {
      const savedTheme = localStorage.getItem('lpu_dining_theme');
      if (savedTheme) {
        applyTheme(savedTheme);
      } else {
        applyTheme('light'); // Vibrant, appetizing default
      }

      const savedCadence = localStorage.getItem('lpu_dining_cadence_mode');
      if (savedCadence && ['auto', 'holiday', 'regular'].includes(savedCadence)) {
        state.cadenceMode = savedCadence;
      }

      const savedFavs = localStorage.getItem('lpu_dining_favs');
      if (savedFavs) {
        state.starredDishes = JSON.parse(savedFavs);
        updateFavoritesCount();
      }
    } catch (e) {
      console.warn(e);
    }
  }

  function applyTheme(theme) {
    state.theme = theme;
    if (theme === 'light') {
      document.body.classList.remove('theme-dark');
      document.body.classList.add('theme-light');
    } else {
      document.body.classList.remove('theme-light');
      document.body.classList.add('theme-dark');
    }
    localStorage.setItem('lpu_dining_theme', theme);
  }

  function autoDetectSeason() {
    const month = new Date().getMonth() + 1;
    if ([11, 12, 1, 2].includes(month)) {
      state.selectedSeason = 'nov-feb';
    } else if ([3, 4, 5].includes(month)) {
      state.selectedSeason = 'mar-may';
    } else {
      state.selectedSeason = 'aug-oct';
    }

    const tSeason = document.getElementById('telemetrySeason');
    if (tSeason) {
      tSeason.textContent = state.selectedSeason === 'nov-feb' ? 'WINTER (NOV-FEB)' : 'SUMMER';
    }
  }

  // --- CADENCE RESOLUTION & HOLIDAY ENGINE ---
  function getISODateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getCadenceForDate(dateObj) {
    const isSunday = (dateObj.getDay() === 0);
    const isoKey = getISODateKey(dateObj);
    const holidayEntry = LPU_HOLIDAYS_TABLE.find(h => h.date === isoKey);

    if (state.cadenceMode === 'holiday') {
      return {
        isHoliday: true,
        mode: 'manual',
        name: 'Manual Override',
        badgeText: 'SUNDAY/HOLIDAY (MANUAL)',
        telemetryText: 'HOLIDAY (MANUAL)'
      };
    } else if (state.cadenceMode === 'regular') {
      return {
        isHoliday: false,
        mode: 'manual',
        name: 'Manual Override',
        badgeText: 'REGULAR (MANUAL)',
        telemetryText: 'REGULAR (MANUAL)'
      };
    }

    if (isSunday) {
      return {
        isHoliday: true,
        mode: 'auto',
        name: 'Sunday',
        badgeText: 'SUNDAY TIMINGS',
        telemetryText: 'AUTO: SUNDAY'
      };
    }

    if (holidayEntry) {
      return {
        isHoliday: true,
        mode: 'auto',
        name: holidayEntry.name,
        badgeText: `HOLIDAY (${holidayEntry.name})`,
        telemetryText: `AUTO: ${holidayEntry.name.toUpperCase()}`
      };
    }

    return {
      isHoliday: false,
      mode: 'auto',
      name: 'Working Day',
      badgeText: 'REGULAR TIMINGS',
      telemetryText: 'AUTO: REGULAR'
    };
  }

  function getTimingSchedule(isHoliday) {
    if (isHoliday) {
      return {
        breakfast: { start: 8 * 60, end: 10 * 60, label: '08:00 — 10:00', name: 'Breakfast' },
        lunch: { start: 12 * 60 + 30, end: 15 * 60, label: '12:30 — 15:00', name: 'Lunch' },
        tea: { start: 17 * 60, end: 18 * 60 + 30, label: '17:00 — 18:30', name: 'Evening Snacks & Tea' },
        dinner: { start: 19 * 60 + 30, end: 21 * 60 + 30, label: '19:30 — 21:30', name: 'Dinner' }
      };
    } else {
      return {
        breakfast: { start: 7 * 60 + 30, end: 9 * 60 + 30, label: '07:30 — 09:30', name: 'Breakfast' },
        lunch: { start: 11 * 60 + 30, end: 15 * 60, label: '11:30 — 15:00', name: 'Lunch' },
        tea: { start: 17 * 60, end: 18 * 60 + 30, label: '17:00 — 18:30', name: 'Evening Snacks & Tea' },
        dinner: { start: 19 * 60 + 30, end: 21 * 60 + 30, label: '19:30 — 21:30', name: 'Dinner' }
      };
    }
  }

  function formatHHMMSS(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hours = String(Math.floor(s / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const seconds = String(s % 60).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }

  function cycleCadenceMode() {
    const now = new Date();
    const autoCadence = getCadenceForDate(now);

    if (state.cadenceMode === 'auto') {
      state.cadenceMode = autoCadence.isHoliday ? 'regular' : 'holiday';
    } else if (state.cadenceMode === 'holiday') {
      state.cadenceMode = 'regular';
    } else {
      state.cadenceMode = 'auto';
    }

    localStorage.setItem('lpu_dining_cadence_mode', state.cadenceMode);

    if (state.cadenceMode === 'holiday') {
      showToast('Switched to Sunday / Holiday Timings (8:00 AM Breakfast, 12:30 PM Lunch)');
    } else if (state.cadenceMode === 'regular') {
      showToast('Switched to Regular Timings (7:30 AM Breakfast, 11:30 AM Lunch)');
    } else {
      showToast('Switched to Automatic Timetable Detection');
    }

    renderTodayView();
    updateLiveClockAndStatus();
  }

  // --- DYNAMIC 2-WEEK ROTATION ENGINE ---
  // Calculates whether any calendar date falls in Week 1 or Week 2 of LPU dining cycle.
  // Anchor: Sunday, Nov 8, 2026 was Week 1. Cycle flips every Sunday at 00:00:00 IST.
  function getAutoWeekNumber(date = new Date()) {
    const anchorSunday = new Date(2026, 10, 8, 0, 0, 0); // Sun, Nov 8, 2026 (Week 1)
    const targetDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0);
    const targetSunday = new Date(targetDate);
    targetSunday.setDate(targetDate.getDate() - targetDate.getDay());
    const weeksDiff = Math.round((targetSunday.getTime() - anchorSunday.getTime()) / (7 * 24 * 3600 * 1000));
    return (((weeksDiff % 2) + 2) % 2 === 0) ? 1 : 2;
  }

  function setCurrentWeekAndDay() {
    const now = new Date();
    const autoWeek = getAutoWeekNumber(now);
    state.currentWeek = autoWeek;
    const dayOfWeek = now.getDay();
    state.selectedDayId = `${DAY_PREFIXES[dayOfWeek]}${autoWeek}`;
    state.lastObservedDayNumber = now.getDate();
    state.lastDateKey = getISODateKey(now);
  }

  function updateRotationTabLabels(autoWeek) {
    const w1Text = document.getElementById('week1Text');
    const w2Text = document.getElementById('week2Text');
    if (w1Text && w2Text) {
      if (autoWeek === 1) {
        w1Text.textContent = 'WEEK 1 MENU (CURRENT)';
        w2Text.textContent = 'WEEK 2 MENU (NEXT WEEK)';
      } else {
        w1Text.textContent = 'WEEK 1 MENU (NEXT WEEK)';
        w2Text.textContent = 'WEEK 2 MENU (CURRENT)';
      }
    }
  }

  function syncWeekUI() {
    const now = new Date();
    const autoWeek = getAutoWeekNumber(now);
    updateRotationTabLabels(autoWeek);

    const w1Btn = document.getElementById('week1Btn');
    const w2Btn = document.getElementById('week2Btn');
    if (w1Btn && w2Btn) {
      w1Btn.classList.toggle('active', state.currentWeek === 1);
      w2Btn.classList.toggle('active', state.currentWeek === 2);
    }

    const tCycle = document.getElementById('telemetryCycle');
    if (tCycle) {
      tCycle.textContent = `MENU: WEEK ${state.currentWeek} OF 2`;
    }

    const weekPlanCaption = document.getElementById('weekPlanCaption');
    if (weekPlanCaption) {
      weekPlanCaption.textContent = `Complete 7-day breakfast, lunch, snacks & dinner menu for Week ${state.currentWeek}`;
    }
  }

  function handleDateRollover(now) {
    const currentDayNum = now.getDate();
    const currentDateKey = getISODateKey(now);
    if (state.lastObservedDayNumber !== null && state.lastObservedDayNumber !== currentDayNum) {
      console.log('Midnight Transition detected:', state.lastDateKey, '->', currentDateKey);
      state.lastObservedDayNumber = currentDayNum;
      state.lastDateKey = currentDateKey;

      const autoWeek = getAutoWeekNumber(now);
      state.currentWeek = autoWeek;
      const newDayIndex = now.getDay();
      state.selectedDayId = `${DAY_PREFIXES[newDayIndex]}${autoWeek}`;
      syncWeekUI();
      renderDayStrip();
      renderTodayView();
      renderWeekPlanTab();
      showToast(`New day! Loaded ${DAY_NAMES[newDayIndex]}'s menu (Week ${autoWeek})`);
      return true;
    } else if (state.lastObservedDayNumber === null) {
      state.lastObservedDayNumber = currentDayNum;
      state.lastDateKey = currentDateKey;
    }
    return false;
  }

  // --- HIGH DENSITY TELEMETRY TICKER & MIDNIGHT ENGINE ---
  function updateLiveClockAndStatus() {
    const now = new Date();

    // 1. Midnight Rollover Transition Engine
    handleDateRollover(now);

    // 2. Monospace Telemetry Clock
    const tClock = document.getElementById('telemetryClock');
    if (tClock) {
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      tClock.textContent = `${h}:${m}:${s} IST`;
    }

    // 3. Cadence & Holiday Status
    const todayCadence = getCadenceForDate(now);
    const schedule = getTimingSchedule(todayCadence.isHoliday);

    const tCadence = document.getElementById('telemetryCadence');
    const cDot = document.getElementById('cadenceDot');
    const deckCDot = document.getElementById('deckCadenceDot');
    if (tCadence) {
      tCadence.textContent = todayCadence.telemetryText;
    }
    if (cDot) {
      cDot.classList.toggle('is-holiday', todayCadence.isHoliday);
    }
    if (deckCDot) {
      deckCDot.classList.toggle('is-holiday', todayCadence.isHoliday);
    }

    const scheduleBadge = document.getElementById('scheduleTypeBadge');
    if (scheduleBadge) {
      scheduleBadge.textContent = todayCadence.badgeText;
    }

    // 4. Operational Window Calculation
    const currentMins = now.getHours() * 60 + now.getMinutes();
    const currentSecs = currentMins * 60 + now.getSeconds();

    let activeKey = null;
    let nextKey = null;
    let diffSecs = 0;

    if (currentMins >= schedule.breakfast.start && currentMins < schedule.breakfast.end) {
      activeKey = 'breakfast';
    } else if (currentMins >= schedule.lunch.start && currentMins < schedule.lunch.end) {
      activeKey = 'lunch';
    } else if (currentMins >= schedule.tea.start && currentMins < schedule.tea.end) {
      activeKey = 'tea';
    } else if (currentMins >= schedule.dinner.start && currentMins < schedule.dinner.end) {
      activeKey = 'dinner';
    }

    // Command Deck UI Elements
    const heroCard = document.getElementById('liveHeroCard');
    const statusText = document.getElementById('liveStatusText');
    const mealTitle = document.getElementById('liveMealTitle');
    const mealHours = document.getElementById('liveMealHours');
    const countdownCaption = document.getElementById('countdownCaption');
    const countdownTimer = document.getElementById('countdownTimer');
    const progressFill = document.getElementById('mealProgressFill');
    const highlightDesc = document.getElementById('liveHighlightDesc');
    const recessNavBtn = document.getElementById('recessNavBtn');
    const recessNavText = document.getElementById('recessNavText');

    if (heroCard) {
      heroCard.classList.remove('is-live-serving', 'is-night-recess', 'is-dawn-recess');
    }

    if (activeKey) {
      // Meal actively serving
      const active = schedule[activeKey];
      if (heroCard) heroCard.classList.add('is-live-serving');
      if (statusText) statusText.textContent = 'OPEN NOW';
      if (mealTitle) mealTitle.textContent = active.name;
      if (mealHours) mealHours.textContent = active.label;

      const remSecs = (active.end * 60) - currentSecs;
      if (countdownCaption) countdownCaption.textContent = 'CLOSES IN';
      if (countdownTimer) countdownTimer.textContent = formatHHMMSS(remSecs);

      const duration = active.end - active.start;
      const elapsed = currentMins - active.start;
      const pct = Math.min(100, Math.max(0, (elapsed / duration) * 100));
      if (progressFill) progressFill.style.width = `${pct}%`;

      if (highlightDesc) highlightDesc.textContent = `Mess is currently serving ${active.name}.`;
      if (recessNavBtn) recessNavBtn.style.display = 'none';

    } else {
      // Inter-service recess or night/pre-dawn
      if (progressFill) progressFill.style.width = '0%';

      if (currentMins < schedule.breakfast.start) {
        // Pre-Dawn Recess (00:00 to 07:30/08:00)
        nextKey = 'breakfast';
        diffSecs = (schedule.breakfast.start * 60) - currentSecs;
        if (heroCard) heroCard.classList.add('is-dawn-recess');
        if (statusText) statusText.textContent = 'MESS CLOSED • OPENS SOON';
        if (mealTitle) mealTitle.textContent = 'Upcoming: Breakfast';
        if (mealHours) mealHours.textContent = `Opens at ${schedule.breakfast.label.split('—')[0].trim()}`;
        if (countdownCaption) countdownCaption.textContent = 'OPENS IN';
        if (countdownTimer) countdownTimer.textContent = formatHHMMSS(diffSecs);
        if (highlightDesc) {
          highlightDesc.textContent = `Mess is preparing today's breakfast for ${DAY_NAMES[now.getDay()]}.`;
        }

        // Night recess jump button: Check yesterday's dinner
        if (recessNavBtn && recessNavText) {
          const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
          const yesterdayWeek = getAutoWeekNumber(yesterday);
          const yesterdayIdx = yesterday.getDay();
          recessNavBtn.style.display = 'inline-flex';
          recessNavText.textContent = `See ${DAY_NAMES[yesterdayIdx]}'s Dinner`;
          recessNavBtn.onclick = () => {
            const yesterdayDayId = `${DAY_PREFIXES[yesterdayIdx]}${yesterdayWeek}`;
            window.lpuDining.jumpToDay(yesterdayDayId);
          };
        }

      } else if (currentMins < schedule.lunch.start) {
        // Gap between Breakfast and Lunch
        nextKey = 'lunch';
        diffSecs = (schedule.lunch.start * 60) - currentSecs;
        if (statusText) statusText.textContent = 'MESS CLOSED • BREAK TIME';
        if (mealTitle) mealTitle.textContent = 'Next: Lunch';
        if (mealHours) mealHours.textContent = `Opens at ${schedule.lunch.label.split('—')[0].trim()}`;
        if (countdownCaption) countdownCaption.textContent = 'LUNCH OPENS IN';
        if (countdownTimer) countdownTimer.textContent = formatHHMMSS(diffSecs);
        if (highlightDesc) highlightDesc.textContent = 'Kitchen is preparing lunch.';
        if (recessNavBtn) recessNavBtn.style.display = 'none';

      } else if (currentMins < schedule.tea.start) {
        // Gap between Lunch and Tea
        nextKey = 'tea';
        diffSecs = (schedule.tea.start * 60) - currentSecs;
        if (statusText) statusText.textContent = 'MESS CLOSED • BREAK TIME';
        if (mealTitle) mealTitle.textContent = 'Next: Evening Snacks & Tea';
        if (mealHours) mealHours.textContent = `Opens at ${schedule.tea.label.split('—')[0].trim()}`;
        if (countdownCaption) countdownCaption.textContent = 'SNACKS IN';
        if (countdownTimer) countdownTimer.textContent = formatHHMMSS(diffSecs);
        if (highlightDesc) highlightDesc.textContent = 'Kitchen is preparing evening snacks and tea.';
        if (recessNavBtn) recessNavBtn.style.display = 'none';

      } else if (currentMins < schedule.dinner.start) {
        // Gap between Tea and Dinner
        nextKey = 'dinner';
        diffSecs = (schedule.dinner.start * 60) - currentSecs;
        if (statusText) statusText.textContent = 'MESS CLOSED • BREAK TIME';
        if (mealTitle) mealTitle.textContent = 'Next: Dinner';
        if (mealHours) mealHours.textContent = `Opens at ${schedule.dinner.label.split('—')[0].trim()}`;
        if (countdownCaption) countdownCaption.textContent = 'DINNER OPENS IN';
        if (countdownTimer) countdownTimer.textContent = formatHHMMSS(diffSecs);
        if (highlightDesc) highlightDesc.textContent = 'Kitchen is preparing dinner and sweet dish.';
        if (recessNavBtn) recessNavBtn.style.display = 'none';

      } else {
        // Post-Dinner Night Recess (21:30 to 23:59:59)
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const tomorrowCadence = getCadenceForDate(tomorrow);
        const tomorrowSchedule = getTimingSchedule(tomorrowCadence.isHoliday);
        const tomorrowDayName = DAY_NAMES[tomorrow.getDay()];

        const minsLeftToday = (24 * 60) - currentMins;
        const totalMinsToTomorrowBf = minsLeftToday + tomorrowSchedule.breakfast.start;
        diffSecs = (totalMinsToTomorrowBf * 60) - now.getSeconds();

        if (heroCard) heroCard.classList.add('is-night-recess');
        if (statusText) statusText.textContent = 'MESS CLOSED FOR TODAY';
        if (mealTitle) mealTitle.textContent = `Next: Tomorrow's Breakfast (${tomorrowDayName})`;
        if (mealHours) mealHours.textContent = `Opens at ${tomorrowSchedule.breakfast.label.split('—')[0].trim()} (${tomorrowCadence.badgeText})`;
        if (countdownCaption) countdownCaption.textContent = 'OPENS IN';
        if (countdownTimer) countdownTimer.textContent = formatHHMMSS(diffSecs);
        if (highlightDesc) {
          highlightDesc.textContent = `Today's dinner has ended. Mess reopens tomorrow morning at ${tomorrowSchedule.breakfast.label.split('—')[0].trim()}.`;
        }

        // Night recess jump button: Preview tomorrow's menu
        if (recessNavBtn && recessNavText) {
          const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
          const tomorrowWeek = getAutoWeekNumber(tomorrow);
          const tomorrowIdx = tomorrow.getDay();
          recessNavBtn.style.display = 'inline-flex';
          recessNavText.textContent = `See Tomorrow's Menu (${DAY_NAMES[tomorrowIdx]})`;
          recessNavBtn.onclick = () => {
            const tomorrowDayId = `${DAY_PREFIXES[tomorrowIdx]}${tomorrowWeek}`;
            window.lpuDining.jumpToDay(tomorrowDayId);
          };
        }
      }
    }

    // 5. Update Status Markers in Quad-Service Cards
    const realTodayId = `${DAY_PREFIXES[now.getDay()]}${getAutoWeekNumber(now)}`;
    const isViewingToday = (state.selectedDayId === realTodayId);
    ['breakfast', 'lunch', 'tea', 'dinner'].forEach(k => {
      const marker = document.getElementById(`status-${k}`);
      if (!marker) return;

      if (!isViewingToday) {
        marker.className = 'status-marker scheduled';
        marker.textContent = 'UPCOMING';
        return;
      }

      const mData = schedule[k];
      if (k === activeKey) {
        marker.className = 'status-marker now';
        marker.textContent = 'OPEN NOW';
      } else if (currentMins >= mData.end) {
        marker.className = 'status-marker completed';
        marker.textContent = 'CLOSED';
      } else if (k === nextKey) {
        marker.className = 'status-marker upcoming';
        marker.textContent = 'NEXT MEAL';
      } else {
        marker.className = 'status-marker scheduled';
        marker.textContent = 'UPCOMING';
      }
    });

    // 6. Highlight Active / Upcoming Meal Pill in Shortcut Jump Strip
    const highlightKey = activeKey || nextKey;
    const keyToCardId = {
      breakfast: 'card-breakfast',
      lunch: 'card-lunch',
      tea: 'card-tea',
      dinner: 'card-dinner'
    };
    const activeCardId = keyToCardId[highlightKey];
    document.querySelectorAll('.meal-jump-strip .jump-pill').forEach(pill => {
      pill.classList.toggle('is-active-meal', pill.dataset.jump === activeCardId);
    });

    // 7. Check and Fire Scheduled Meal Reminders
    checkAndFireScheduledReminders(now, schedule, todayCadence);

    // 8. Update Floating Action Button Label
    const floatText = document.getElementById('floatingBtnText');
    if (floatText) {
      if (activeKey) {
        floatText.textContent = activeKey.toUpperCase();
      } else if (nextKey) {
        floatText.textContent = `Next: ${nextKey}`;
      } else {
        floatText.textContent = 'Top';
      }
    }
  }

  // --- BOTANICAL SEASONAL RESOLUTION ---
  function resolveSeasonalDish(dishText, seasonalKey, dayLabel) {
    if (!dishText || !dishText.includes('Seasonal Vegetable*')) {
      return { resolvedText: dishText, isSeasonal: false };
    }
    const seasonKeyMap = { 'nov-feb': 'nov_feb', 'mar-may': 'mar_may', 'aug-oct': 'aug_oct' };
    const sKey = seasonKeyMap[state.selectedSeason] || 'nov_feb';

    if (seasonalKey && MESS_DATA.seasonal_vegetables[seasonalKey]) {
      const dayLookup = MESS_DATA.seasonal_vegetables[seasonalKey][dayLabel];
      if (dayLookup && dayLookup[sKey]) {
        return {
          resolvedText: dayLookup[sKey],
          isSeasonal: true
        };
      }
    }
    return { resolvedText: 'Seasonal Vegetable Substitution', isSeasonal: true };
  }

  // --- CALENDAR MONOSPACE RAIL (Day Strip) ---
  function renderDayStrip() {
    const rail = document.getElementById('mobileDayStrip');
    if (!rail) return;

    rail.innerHTML = '';
    const now = new Date();
    const realDayIndex = now.getDay();
    const autoWeek = getAutoWeekNumber(now);
    const weekDays = MESS_DATA.days.filter(d => d.week === state.currentWeek);

    weekDays.forEach((dayObj, idx) => {
      const cell = document.createElement('button');
      const isSelected = (dayObj.id === state.selectedDayId);
      const isToday = (idx === realDayIndex && state.currentWeek === autoWeek);

      cell.className = `rail-day-cell ${isSelected ? 'active' : ''} ${isToday ? 'is-today' : ''}`;
      cell.dataset.dayId = dayObj.id;

      const dayCode = dayObj.day.substring(0, 3).toUpperCase();
      const numPrefix = String(idx + 1).padStart(2, '0');

      cell.innerHTML = `
        <span class="cell-index">${isToday ? 'TODAY' : `DAY ${numPrefix}`}</span>
        <span class="cell-weekday">${dayCode}</span>
      `;

      cell.addEventListener('click', () => {
        state.selectedDayId = dayObj.id;
        document.querySelectorAll('.rail-day-cell').forEach(c => c.classList.remove('active'));
        cell.classList.add('active');
        renderTodayView();
      });

      rail.appendChild(cell);

      if (isSelected) {
        setTimeout(() => cell.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }), 100);
      }
    });
  }

  function getSelectedDay() {
    return MESS_DATA.days.find(d => d.id === state.selectedDayId) || MESS_DATA.days[0];
  }

  // --- RENDER CADENCE (Anti-AI-Slop Editorial Design) ---
  function renderTodayView() {
    const day = getSelectedDay();
    if (!day) return;

    const now = new Date();
    const isSunday = day.id.startsWith('sun');
    const realTodayId = `${DAY_PREFIXES[now.getDay()]}${getAutoWeekNumber(now)}`;
    const isViewingToday = (day.id === realTodayId);

    // Determine cadence for selected day
    let dayCadence;
    if (isSunday) {
      dayCadence = { isHoliday: true, name: 'Sunday', badgeText: 'SUNDAY TIMETABLE' };
    } else if (isViewingToday) {
      dayCadence = getCadenceForDate(now);
    } else {
      dayCadence = { isHoliday: false, name: 'Working Day', badgeText: 'REGULAR TIMETABLE' };
    }

    const title = document.getElementById('selectedDayTitle');
    const subtitle = document.getElementById('selectedDaySubtitle');
    if (title) title.textContent = `${day.day} Menu`;
    if (subtitle) {
      subtitle.textContent = `Week ${day.week} • Breakfast, Lunch, Snacks & Dinner • ${dayCadence.badgeText}`;
    }

    const chipCadence = document.getElementById('selectedDayCadenceChip');
    if (chipCadence) {
      chipCadence.textContent = dayCadence.badgeText;
      chipCadence.classList.toggle('is-holiday', dayCadence.isHoliday);
    }

    const chipToday = document.getElementById('selectedDayIsTodayChip');
    if (chipToday) {
      chipToday.style.display = isViewingToday ? 'inline-flex' : 'none';
    }

    // Dynamic hours tags on service cards
    const cardSchedule = getTimingSchedule(dayCadence.isHoliday);
    const hBf = document.getElementById('hours-breakfast');
    const hLu = document.getElementById('hours-lunch');
    const hTe = document.getElementById('hours-tea');
    const hDi = document.getElementById('hours-dinner');
    if (hBf) hBf.textContent = cardSchedule.breakfast.label;
    if (hLu) hLu.textContent = cardSchedule.lunch.label;
    if (hTe) hTe.textContent = cardSchedule.tea.label;
    if (hDi) hDi.textContent = cardSchedule.dinner.label;

    renderDailyHighlights(day);
    renderBreakfast(day);
    renderLunch(day);
    renderSnacks(day);
    renderDinner(day);
    updateLiveClockAndStatus();
  }

  // --- CREATIVE UI: DAILY HIGHLIGHTS BENTO ---
  function renderDailyHighlights(day) {
    const container = document.getElementById('dailyHighlightsBento');
    if (!container) return;

    const northLunchVeg = resolveSeasonalDish(day.lunch.north.main_veg, day.lunch.north.seasonal_key, day.label).resolvedText;
    const sweetDish = day.dinner.bread_salad_dessert.dessert;
    const hasSweet = (sweetDish && sweetDish !== '-');

    const items = [
      {
        targetId: 'card-breakfast',
        tag: 'BREAKFAST',
        icon: '🍳',
        title: day.breakfast.item1_north.dish,
        sub: day.breakfast.item1_north.accompaniment && day.breakfast.item1_north.accompaniment !== '-' 
             ? `Served with ${day.breakfast.item1_north.accompaniment}` 
             : (day.breakfast.item2_other.dish !== '-' ? `Also: ${day.breakfast.item2_other.dish}` : 'Hot Breakfast'),
        colorClass: 'bento-breakfast'
      },
      {
        targetId: 'card-lunch',
        tag: 'LUNCH SPECIAL',
        icon: '🍛',
        title: day.lunch.north.lentils,
        sub: `& ${northLunchVeg}`,
        colorClass: 'bento-lunch'
      },
      {
        targetId: 'card-tea',
        tag: 'EVENING CHAI',
        icon: '☕',
        title: day.snacks.snack,
        sub: 'with Hot Masala Chai',
        colorClass: 'bento-tea'
      },
      {
        targetId: 'card-dinner',
        tag: hasSweet ? 'SWEET DISH' : 'DINNER SPECIAL',
        icon: hasSweet ? '🍨' : '🍲',
        title: hasSweet ? sweetDish : day.dinner.north.lentils,
        sub: hasSweet ? 'Delicious sweet after dinner' : 'with Hot Chapati & Rice',
        colorClass: hasSweet ? 'bento-sweet' : 'bento-dinner'
      }
    ];

    container.innerHTML = items.map(item => `
      <div class="bento-card ${item.colorClass}" onclick="window.lpuDining.jumpToMealCard('${item.targetId}')" role="button" tabindex="0">
        <div class="bento-card-top">
          <span class="bento-icon">${item.icon}</span>
          <span class="bento-meal-tag">${item.tag}</span>
        </div>
        <div class="bento-dish-name">${item.title}</div>
        <div class="bento-dish-sub">${item.sub}</div>
        <div class="bento-arrow">
          <span>Jump to menu</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>
      </div>
    `).join('');
  }

  // 1. BREAKFAST
  function renderBreakfast(day) {
    const container = document.getElementById('content-breakfast');
    if (!container) return;
    const bf = day.breakfast;

    container.innerHTML = `
      <section class="counter-sector">
        <header class="sector-meta-header">
          <span class="sector-badge north">NORTH INDIAN</span>
          <span class="sector-title">HOT DISHES</span>
        </header>

        <div class="dish-row-tabular">
          <span class="row-role-tag">MAIN SPECIAL</span>
          <div>
            <div class="row-dish-name">${bf.item1_north.dish}</div>
            <div class="row-accompaniment">Served with: <strong>${bf.item1_north.accompaniment}</strong></div>
          </div>
          <button class="star-action-btn ${isStarred(bf.item1_north.dish) ? 'starred' : ''}" 
                  onclick="window.lpuDining.toggleStar('${bf.item1_north.dish}', event)" aria-label="Bookmark dish">
            ${GLYPHS.star(isStarred(bf.item1_north.dish))}
          </button>
        </div>

        <div class="dish-row-tabular">
          <span class="row-role-tag">OTHER OPTION</span>
          <div>
            <div class="row-dish-name">${bf.item2_other.dish}</div>
            ${bf.item2_other.accompaniment && bf.item2_other.accompaniment !== '-' ? `<div class="row-accompaniment">Served with: <strong>${bf.item2_other.accompaniment}</strong></div>` : ''}
          </div>
          <button class="star-action-btn ${isStarred(bf.item2_other.dish) ? 'starred' : ''}" 
                  onclick="window.lpuDining.toggleStar('${bf.item2_other.dish}', event)" aria-label="Bookmark dish">
            ${GLYPHS.star(isStarred(bf.item2_other.dish))}
          </button>
        </div>
      </section>

      <section class="counter-sector">
        <header class="sector-meta-header">
          <span class="sector-badge south">SOUTH INDIAN</span>
          <span class="sector-title">SOUTH SPECIAL</span>
        </header>

        <div class="dish-row-tabular">
          <span class="row-role-tag">SOUTH DISH</span>
          <div>
            <div class="row-dish-name">${bf.item3_south.dish}</div>
            <div class="row-accompaniment">Served with: <strong>${bf.item3_south.accompaniment}</strong></div>
          </div>
          <button class="star-action-btn ${isStarred(bf.item3_south.dish) ? 'starred' : ''}" 
                  onclick="window.lpuDining.toggleStar('${bf.item3_south.dish}', event)" aria-label="Bookmark dish">
            ${GLYPHS.star(isStarred(bf.item3_south.dish))}
          </button>
        </div>

        ${bf.healthy_item4.dish && bf.healthy_item4.dish !== '-' ? `
        <div class="dish-row-tabular">
          <span class="row-role-tag">HEALTHY & SPROUTS</span>
          <div>
            <div class="row-dish-name">${bf.healthy_item4.dish}</div>
          </div>
          <button class="star-action-btn ${isStarred(bf.healthy_item4.dish) ? 'starred' : ''}" 
                  onclick="window.lpuDining.toggleStar('${bf.healthy_item4.dish}', event)" aria-label="Bookmark dish">
            ${GLYPHS.star(isStarred(bf.healthy_item4.dish))}
          </button>
        </div>` : ''}
      </section>

      <section class="counter-sector">
        <header class="sector-meta-header">
          <span class="sector-badge neutral">TEA & BREAD</span>
          <span class="sector-title">BEVERAGES & BREAD</span>
        </header>

        <div class="dish-row-tabular">
          <span class="row-role-tag">BREAD & BUTTER</span>
          <div>
            <div class="row-dish-name">${bf.bread_item5.dish} with Jam & Butter (${bf.spreads.butter})</div>
          </div>
        </div>

        <div class="dish-row-tabular">
          <span class="row-role-tag">HOT DRINKS</span>
          <div>
            <div class="row-dish-name">${bf.beverages.join(', ')}</div>
            ${bf.plain_milk === 'No' ? `<div class="row-accompaniment">Plain milk not served today</div>` : ''}
          </div>
        </div>

        ${bf.fruits && bf.fruits !== '-' ? `
        <div class="dish-row-tabular">
          <span class="row-role-tag">FRESH FRUIT</span>
          <div>
            <div class="row-dish-name">${bf.fruits}</div>
          </div>
        </div>` : ''}
      </section>
    `;
  }

  // 2. LUNCH
  function renderLunch(day) {
    const container = document.getElementById('content-lunch');
    if (!container) return;
    const lu = day.lunch;

    const northVeg = resolveSeasonalDish(lu.north.main_veg, lu.north.seasonal_key, day.label);
    const southVeg = resolveSeasonalDish(lu.south.main_veg, lu.south.seasonal_key, day.label);

    const showNorth = state.cuisineFilter === 'all' || state.cuisineFilter === 'north';
    const showSouth = state.cuisineFilter === 'all' || state.cuisineFilter === 'south';

    let html = '';

    if (showNorth) {
      html += `
        <section class="counter-sector">
          <header class="sector-meta-header">
            <span class="sector-badge north">NORTH INDIAN</span>
            <span class="sector-title">NORTH INDIAN COUNTER</span>
          </header>

          <div class="dish-row-tabular">
            <span class="row-role-tag">DAL</span>
            <div>
              <div class="row-dish-name">${lu.north.lentils}</div>
            </div>
            <button class="star-action-btn ${isStarred(lu.north.lentils) ? 'starred' : ''}" 
                    onclick="window.lpuDining.toggleStar('${lu.north.lentils}', event)">
              ${GLYPHS.star(isStarred(lu.north.lentils))}
            </button>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">MAIN SUBZI</span>
            <div>
              <div class="row-dish-name">${northVeg.resolvedText}</div>
              ${northVeg.isSeasonal ? `
                <div class="seasonal-verified-pill">
                  <span class="pill-status-dot"></span>
                  <span class="pill-text">WINTER SPECIAL</span>
                </div>` : ''}
            </div>
            <button class="star-action-btn ${isStarred(northVeg.resolvedText) ? 'starred' : ''}" 
                    onclick="window.lpuDining.toggleStar('${northVeg.resolvedText}', event)">
              ${GLYPHS.star(isStarred(northVeg.resolvedText))}
            </button>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">RICE</span>
            <div>
              <div class="row-dish-name">${lu.north.carbs}</div>
            </div>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">CURD / RAITA</span>
            <div>
              <div class="row-dish-name">${lu.north.curd_raita}</div>
            </div>
          </div>
        </section>
      `;
    }

    if (showSouth) {
      html += `
        <section class="counter-sector">
          <header class="sector-meta-header">
            <span class="sector-badge south">SOUTH INDIAN</span>
            <span class="sector-title">SOUTH INDIAN COUNTER</span>
          </header>

          <div class="dish-row-tabular">
            <span class="row-role-tag">SAMBAR / RASAM</span>
            <div>
              <div class="row-dish-name">${lu.south.lentils}</div>
            </div>
            <button class="star-action-btn ${isStarred(lu.south.lentils) ? 'starred' : ''}" 
                    onclick="window.lpuDining.toggleStar('${lu.south.lentils}', event)">
              ${GLYPHS.star(isStarred(lu.south.lentils))}
            </button>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">SOUTH SUBZI</span>
            <div>
              <div class="row-dish-name">${southVeg.resolvedText}</div>
              ${southVeg.isSeasonal ? `
                <div class="seasonal-verified-pill">
                  <span class="pill-status-dot"></span>
                  <span class="pill-text">WINTER SPECIAL</span>
                </div>` : ''}
            </div>
            <button class="star-action-btn ${isStarred(southVeg.resolvedText) ? 'starred' : ''}" 
                    onclick="window.lpuDining.toggleStar('${southVeg.resolvedText}', event)">
              ${GLYPHS.star(isStarred(southVeg.resolvedText))}
            </button>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">RICE</span>
            <div>
              <div class="row-dish-name">${lu.south.carbs}</div>
            </div>
          </div>
        </section>
      `;
    }

    html += `
      <section class="counter-sector">
        <header class="sector-meta-header">
          <span class="sector-badge neutral">ROTI & SIDES</span>
          <span class="sector-title">ROTI, SALAD & SIDES</span>
        </header>

        <div class="dish-row-tabular">
          <span class="row-role-tag">ROTI / CHAPATI</span>
          <div>
            <div class="row-dish-name">${lu.bread_salad.bread}</div>
          </div>
        </div>

        <div class="dish-row-tabular">
          <span class="row-role-tag">SALAD & SIDES</span>
          <div>
            <div class="row-dish-name">${lu.bread_salad.accompaniment}</div>
          </div>
        </div>
      </section>
    `;

    container.innerHTML = html;
  }

  // 3. SNACKS
  function renderSnacks(day) {
    const container = document.getElementById('content-tea');
    if (!container) return;
    const sn = day.snacks;

    container.innerHTML = `
      <section class="counter-sector">
        <header class="sector-meta-header">
          <span class="sector-badge north">SNACKS</span>
          <span class="sector-title">EVENING SNACKS</span>
        </header>

        <div class="dish-row-tabular">
          <span class="row-role-tag">TODAY'S SNACK</span>
          <div>
            <div class="row-dish-name">${sn.snack}</div>
            ${sn.accompaniment && sn.accompaniment !== '-' ? `<div class="row-accompaniment">Served with: <strong>${sn.accompaniment}</strong></div>` : ''}
          </div>
          <button class="star-action-btn ${isStarred(sn.snack) ? 'starred' : ''}" 
                  onclick="window.lpuDining.toggleStar('${sn.snack}', event)">
            ${GLYPHS.star(isStarred(sn.snack))}
          </button>
        </div>
      </section>

      <section class="counter-sector">
        <header class="sector-meta-header">
          <span class="sector-badge neutral">DRINKS</span>
          <span class="sector-title">HOT TEA & COFFEE</span>
        </header>

        <div class="dish-row-tabular">
          <span class="row-role-tag">HOT TEA</span>
          <div>
            <div class="row-dish-name">${sn.beverage1} (Masala Chai)</div>
          </div>
        </div>

        <div class="dish-row-tabular">
          <span class="row-role-tag">HOT COFFEE</span>
          <div>
            <div class="row-dish-name">Hot Coffee</div>
            <div class="row-accompaniment">Served hot during winter season</div>
          </div>
        </div>
      </section>
    `;
  }

  // 4. DINNER
  function renderDinner(day) {
    const container = document.getElementById('content-dinner');
    if (!container) return;
    const di = day.dinner;

    const northVeg = resolveSeasonalDish(di.north.main_veg, di.north.seasonal_key, day.label);
    const southVeg = resolveSeasonalDish(di.south.main_veg, di.south.seasonal_key, day.label);

    const showNorth = state.cuisineFilter === 'all' || state.cuisineFilter === 'north';
    const showSouth = state.cuisineFilter === 'all' || state.cuisineFilter === 'south';

    let html = '';

    // Confection / Dessert Spotlight
    if (di.bread_salad_dessert.dessert && di.bread_salad_dessert.dessert !== '-') {
      html += `
        <section class="counter-sector">
          <header class="sector-meta-header">
            <span class="sector-badge sweet">SWEET DISH</span>
            <span class="sector-title">TODAY'S SWEET DISH</span>
          </header>

          <div class="dish-row-tabular hero-confection">
            <span class="row-role-tag">SWEET DISH</span>
            <div>
              <div class="row-dish-name" style="color:var(--signal-amber);">${di.bread_salad_dessert.dessert}</div>
              <div class="row-accompaniment">Delicious sweet served after dinner</div>
            </div>
            <button class="star-action-btn ${isStarred(di.bread_salad_dessert.dessert) ? 'starred' : ''}" 
                    onclick="window.lpuDining.toggleStar('${di.bread_salad_dessert.dessert}', event)">
              ${GLYPHS.star(isStarred(di.bread_salad_dessert.dessert))}
            </button>
          </div>
        </section>
      `;
    }

    if (showNorth) {
      html += `
        <section class="counter-sector">
          <header class="sector-meta-header">
            <span class="sector-badge north">NORTH INDIAN</span>
            <span class="sector-title">NORTH INDIAN COUNTER</span>
          </header>

          <div class="dish-row-tabular">
            <span class="row-role-tag">DAL</span>
            <div>
              <div class="row-dish-name">${di.north.lentils}</div>
            </div>
            <button class="star-action-btn ${isStarred(di.north.lentils) ? 'starred' : ''}" 
                    onclick="window.lpuDining.toggleStar('${di.north.lentils}', event)">
              ${GLYPHS.star(isStarred(di.north.lentils))}
            </button>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">MAIN SUBZI</span>
            <div>
              <div class="row-dish-name">${northVeg.resolvedText}</div>
              ${northVeg.isSeasonal ? `
                <div class="seasonal-verified-pill">
                  <span class="pill-status-dot"></span>
                  <span class="pill-text">WINTER SPECIAL</span>
                </div>` : ''}
            </div>
            <button class="star-action-btn ${isStarred(northVeg.resolvedText) ? 'starred' : ''}" 
                    onclick="window.lpuDining.toggleStar('${northVeg.resolvedText}', event)">
              ${GLYPHS.star(isStarred(northVeg.resolvedText))}
            </button>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">RICE / PULAO</span>
            <div>
              <div class="row-dish-name">${di.north.carbs}</div>
            </div>
          </div>
        </section>
      `;
    }

    if (showSouth) {
      html += `
        <section class="counter-sector">
          <header class="sector-meta-header">
            <span class="sector-badge south">SOUTH INDIAN</span>
            <span class="sector-title">SOUTH INDIAN COUNTER</span>
          </header>

          <div class="dish-row-tabular">
            <span class="row-role-tag">SAMBAR / RASAM</span>
            <div>
              <div class="row-dish-name">${di.south.lentils}</div>
            </div>
            <button class="star-action-btn ${isStarred(di.south.lentils) ? 'starred' : ''}" 
                    onclick="window.lpuDining.toggleStar('${di.south.lentils}', event)">
              ${GLYPHS.star(isStarred(di.south.lentils))}
            </button>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">SOUTH SUBZI</span>
            <div>
              <div class="row-dish-name">${southVeg.resolvedText}</div>
              ${southVeg.isSeasonal ? `
                <div class="seasonal-verified-pill">
                  <span class="pill-status-dot"></span>
                  <span class="pill-text">WINTER SPECIAL</span>
                </div>` : ''}
            </div>
          </div>

          <div class="dish-row-tabular">
            <span class="row-role-tag">RICE</span>
            <div>
              <div class="row-dish-name">${di.south.carbs}</div>
            </div>
          </div>
        </section>
      `;
    }

    html += `
      <section class="counter-sector">
        <header class="sector-meta-header">
          <span class="sector-badge neutral">ROTI & SIDES</span>
          <span class="sector-title">ROTI & SALAD</span>
        </header>

        <div class="dish-row-tabular">
          <span class="row-role-tag">ROTI / CHAPATI</span>
          <div>
            <div class="row-dish-name">${di.bread_salad_dessert.bread}</div>
          </div>
        </div>

        <div class="dish-row-tabular">
          <span class="row-role-tag">SALAD & SIDES</span>
          <div>
            <div class="row-dish-name">${di.bread_salad_dessert.accompaniment}</div>
          </div>
        </div>
      </section>
    `;

    container.innerHTML = html;
  }

  // --- TAB 2: WEEK 1 MATRIX ---
  function renderWeekPlanTab() {
    const list = document.getElementById('simpleWeekList');
    if (!list) return;

    const days = MESS_DATA.days.filter(d => d.week === state.currentWeek);

    list.innerHTML = days.map((d, idx) => {
      const lunchVeg = resolveSeasonalDish(d.lunch.north.main_veg, d.lunch.north.seasonal_key, d.label).resolvedText;
      const dinnerVeg = resolveSeasonalDish(d.dinner.north.main_veg, d.dinner.north.seasonal_key, d.label).resolvedText;

      return `
        <article class="matrix-day-card">
          <header class="matrix-card-header">
            <span class="matrix-day-label">${d.day.toUpperCase()} MENU</span>
            <button class="btn-telemetry-link" onclick="window.lpuDining.jumpToDay('${d.id}')">
              <span>View Full Menu</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </header>
          <div class="matrix-card-grid">
            <div class="matrix-cell">
              <span class="matrix-cell-service">BREAKFAST</span>
              <div class="matrix-cell-dish">${d.breakfast.item1_north.dish}</div>
            </div>
            <div class="matrix-cell">
              <span class="matrix-cell-service">LUNCH</span>
              <div class="matrix-cell-dish">${d.lunch.north.lentils} & ${lunchVeg}</div>
            </div>
            <div class="matrix-cell">
              <span class="matrix-cell-service">SNACKS</span>
              <div class="matrix-cell-dish">${d.snacks.snack}</div>
            </div>
            <div class="matrix-cell">
              <span class="matrix-cell-service">DINNER</span>
              <div class="matrix-cell-dish">${d.dinner.bread_salad_dessert.dessert}</div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // --- TAB 3: QUERY STREAM ---
  function performSearch(query) {
    const list = document.getElementById('mobileSearchResults');
    const clearBtn = document.getElementById('mobileClearSearch');
    if (!list) return;

    if (!query || query.trim().length === 0) {
      if (clearBtn) clearBtn.style.display = 'none';
      list.innerHTML = `
        <div class="telemetry-empty-box">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <p>Search any dish name to see which day and meal it is served.</p>
        </div>
      `;
      return;
    }

    if (clearBtn) clearBtn.style.display = 'block';
    const q = query.trim().toLowerCase();
    const matches = [];

    MESS_DATA.days.forEach(d => {
      const bf = d.breakfast;
      if (match(bf.item1_north.dish, q)) pushMatch(matches, d, 'Breakfast', bf.item1_north.dish);
      if (match(bf.item2_other.dish, q)) pushMatch(matches, d, 'Breakfast', bf.item2_other.dish);
      if (match(bf.item3_south.dish, q)) pushMatch(matches, d, 'Breakfast', bf.item3_south.dish);
      if (match(bf.healthy_item4.dish, q)) pushMatch(matches, d, 'Breakfast', bf.healthy_item4.dish);

      const lu = d.lunch;
      if (match(lu.north.lentils, q)) pushMatch(matches, d, 'Lunch (North)', lu.north.lentils);
      const luVeg = resolveSeasonalDish(lu.north.main_veg, lu.north.seasonal_key, d.label).resolvedText;
      if (match(luVeg, q)) pushMatch(matches, d, 'Lunch (North)', luVeg);
      if (match(lu.bread_salad.bread, q)) pushMatch(matches, d, 'Lunch', lu.bread_salad.bread);

      const sn = d.snacks;
      if (match(sn.snack, q)) pushMatch(matches, d, 'Snacks', sn.snack);

      const di = d.dinner;
      if (match(di.north.lentils, q)) pushMatch(matches, d, 'Dinner (North)', di.north.lentils);
      const diVeg = resolveSeasonalDish(di.north.main_veg, di.north.seasonal_key, d.label).resolvedText;
      if (match(diVeg, q)) pushMatch(matches, d, 'Dinner (North)', diVeg);
      if (match(di.bread_salad_dessert.dessert, q)) pushMatch(matches, d, 'Dinner (Sweet Dish)', di.bread_salad_dessert.dessert);
    });

    if (matches.length === 0) {
      list.innerHTML = `
        <div class="telemetry-empty-box">
          <p>No dishes found matching "<strong>${query}</strong>"</p>
        </div>
      `;
      return;
    }

    list.innerHTML = matches.map(m => `
      <div class="stream-hit-card">
        <div>
          <span class="hit-cycle-badge">WEEK 0${m.day.week} • ${m.day.day.toUpperCase()}</span>
          <h4 class="hit-title">${m.dish}</h4>
          <span class="hit-service">${m.meal}</span>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="window.lpuDining.jumpToDay('${m.day.id}')">View Menu</button>
      </div>
    `).join('');
  }

  function match(text, query) {
    return text && text !== '-' && text.toLowerCase().includes(query);
  }

  function pushMatch(arr, day, meal, dish) {
    arr.push({ day, meal, dish });
  }

  // --- TAB 4: SPECIAL RESIDENTIAL SERVICES ---
  function renderServicesTab() {
    const container = document.getElementById('mobileServicesStack');
    if (!container) return;

    const iconMap = {
      'soft_food': GLYPHS.soup(),
      'packed_breakfast': GLYPHS.package(),
      'lunch_delivery': GLYPHS.truck(),
      'fasting_meals': GLYPHS.flower(),
      'warm_water': GLYPHS.water()
    };

    container.innerHTML = MESS_DATA.services.map(s => `
      <article class="facility-card">
        <div>
          <div class="facility-icon-slot">
            ${iconMap[s.id] || GLYPHS.package()}
          </div>
          <h3 class="facility-name">${s.title}</h3>
          <div class="facility-slug">${s.tagline.toUpperCase()}</div>
          <p class="facility-desc">${s.description}</p>
        </div>
      </article>
    `).join('');
  }

  // --- SHARE TODAY'S MENU (WHATSAPP FRIENDLY) ---
  function shareTodayMenu() {
    const day = getSelectedDay();
    if (!day) return;

    const now = new Date();
    const isSunday = day.id.startsWith('sun');
    const realTodayId = `${DAY_PREFIXES[now.getDay()]}${getAutoWeekNumber(now)}`;
    const isViewingToday = (day.id === realTodayId);
    const dayCadence = isSunday ? { isHoliday: true, badgeText: 'Sunday Timings' } : (isViewingToday ? getCadenceForDate(now) : { isHoliday: false, badgeText: 'Regular Timings' });
    const timing = getTimingSchedule(dayCadence.isHoliday);

    const lunchVeg = resolveSeasonalDish(day.lunch.north.main_veg, day.lunch.north.seasonal_key, day.label).resolvedText;
    const dinnerVeg = resolveSeasonalDish(day.dinner.north.main_veg, day.dinner.north.seasonal_key, day.label).resolvedText;

    const text = `🍽️ LPU BOYS HOSTEL MESS MENU
📅 Day: ${day.day} (Week ${day.week})
⏰ Timings: ${dayCadence.badgeText}

🍳 BREAKFAST (${timing.breakfast.label})
• North: ${day.breakfast.item1_north.dish} (with ${day.breakfast.item1_north.accompaniment})
• Other: ${day.breakfast.item2_other.dish}
• South: ${day.breakfast.item3_south.dish}
• Bread, Butter, Jam, Tea & Coffee

🍛 LUNCH (${timing.lunch.label})
• North: ${day.lunch.north.lentils}, ${lunchVeg}, ${day.lunch.north.carbs}, ${day.lunch.north.curd_raita}
• South: ${day.lunch.south.lentils}, ${day.lunch.south.carbs}
• Roti & Salad

☕ EVENING SNACKS (${timing.tea.label})
• ${day.snacks.snack} (with ${day.snacks.accompaniment})
• Hot Masala Tea & Hot Coffee

🍽️ DINNER (${timing.dinner.label})
• North: ${day.dinner.north.lentils}, ${dinnerVeg}, ${day.dinner.north.carbs}
• South: ${day.dinner.south.lentils}
• Roti & Salad
• Sweet Dish: ${day.dinner.bread_salad_dessert.dessert}

📱 Made with ❤️ by Mayank Jindal (Reg. No. 12614166)
Check live menu at: https://lpu-mess-menu.vercel.app`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Menu copied! Paste it into WhatsApp.');
      }).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('Menu copied! Paste it into WhatsApp.');
  }

  function showToast(msg) {
    const container = document.getElementById('toastWrapper');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'telemetry-toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 2500);
  }

  // --- BOOKMARKS ---
  function toggleStar(dishName, event) {
    if (event) event.stopPropagation();
    const idx = state.starredDishes.indexOf(dishName);
    if (idx > -1) {
      state.starredDishes.splice(idx, 1);
      showToast(`Removed from favorites: ${dishName}`);
    } else {
      state.starredDishes.push(dishName);
      showToast(`Saved to favorites: ${dishName}`);
    }
    localStorage.setItem('lpu_dining_favs', JSON.stringify(state.starredDishes));
    updateFavoritesCount();
    renderTodayView();
  }

  function isStarred(dish) {
    return state.starredDishes.includes(dish);
  }

  function updateFavoritesCount() {
    const dot = document.getElementById('favCount');
    if (dot) {
      dot.textContent = state.starredDishes.length;
      dot.classList.remove('has-popped');
      void dot.offsetWidth;
      dot.classList.add('has-popped');
    }
  }

  function openFavoritesModal() {
    const modal = document.getElementById('favoritesModal');
    const list = document.getElementById('favModalList');
    if (!modal || !list) return;

    if (state.starredDishes.length === 0) {
      list.innerHTML = `
        <div class="telemetry-empty-box">
          <p>No favorite dishes saved yet. Tap the star icon on any dish to save it here!</p>
        </div>
      `;
    } else {
      list.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          ${state.starredDishes.map(d => `
            <div style="display:flex; align-items:center; justify-content:space-between; background:var(--color-surface-subtle); border:1px solid var(--color-border-hairline); padding:0.75rem 1rem; border-radius:6px;">
              <strong style="font-size:0.92rem; font-family:var(--font-mono);">${d}</strong>
              <button class="btn btn-ghost btn-sm" onclick="window.lpuDining.removeStar('${d}')">&times;</button>
            </div>
          `).join('')}
        </div>
      `;
    }
    modal.style.display = 'flex';
  }

  // --- EVENT LISTENERS ---
  function setupEventListeners() {
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    }

    // Timetable / Cadence Override Toggles
    const cadenceBtn = document.getElementById('cadenceToggleBtn');
    if (cadenceBtn) {
      cadenceBtn.addEventListener('click', cycleCadenceMode);
    }

    const telemetryCadenceBtn = document.getElementById('telemetryCadenceBtn');
    if (telemetryCadenceBtn) {
      telemetryCadenceBtn.addEventListener('click', cycleCadenceMode);
    }

    // Page Visibility Watcher (Instant Midnight Rollover on Tab Focus/Wake)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        const now = new Date();
        handleDateRollover(now);
        updateLiveClockAndStatus();
      }
    });

    const w1Btn = document.getElementById('week1Btn');
    const w2Btn = document.getElementById('week2Btn');

    if (w1Btn && w2Btn) {
      w1Btn.addEventListener('click', () => {
        state.currentWeek = 1;
        state.selectedDayId = state.selectedDayId.replace(/[12]/, '1');
        syncWeekUI();
        renderDayStrip();
        renderTodayView();
        renderWeekPlanTab();
      });

      w2Btn.addEventListener('click', () => {
        state.currentWeek = 2;
        state.selectedDayId = state.selectedDayId.replace(/[12]/, '2');
        syncWeekUI();
        renderDayStrip();
        renderTodayView();
        renderWeekPlanTab();
      });
    }

    const shareQuickBtn = document.getElementById('shareMenuQuickBtn');
    const shareBottomBtn = document.getElementById('shareMenuBottomBtn');
    if (shareQuickBtn) shareQuickBtn.addEventListener('click', shareTodayMenu);
    if (shareBottomBtn) shareBottomBtn.addEventListener('click', shareTodayMenu);

    const dockTabs = document.querySelectorAll('.editorial-dock .dock-tab');
    dockTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        switchTab(tab.dataset.tab);
      });
    });

    // Meal Quick Jump Shortcuts
    const jumpPills = document.querySelectorAll('.meal-jump-strip .jump-pill');
    jumpPills.forEach(pill => {
      pill.addEventListener('click', () => {
        jumpToMealCard(pill.dataset.jump);
      });
    });

    const cuisineChips = document.querySelectorAll('.cuisine-filter-dock .filter-tab');
    cuisineChips.forEach(chip => {
      chip.addEventListener('click', () => {
        cuisineChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.cuisineFilter = chip.dataset.filter;
        renderTodayView();
      });
    });

    const searchInput = document.getElementById('mobileSearchInput');
    const clearSearch = document.getElementById('mobileClearSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => performSearch(e.target.value));
    }
    if (clearSearch) {
      clearSearch.addEventListener('click', () => {
        searchInput.value = '';
        performSearch('');
      });
    }

    const searchTags = document.querySelectorAll('.preset-pill');
    searchTags.forEach(tag => {
      tag.addEventListener('click', () => {
        const q = tag.dataset.q;
        if (searchInput) {
          searchInput.value = q;
          performSearch(q);
        }
      });
    });

    const favBtn = document.getElementById('favoritesBtn');
    const closeFavBtn = document.getElementById('closeFavModalBtn');
    const favModal = document.getElementById('favoritesModal');
    if (favBtn) favBtn.addEventListener('click', openFavoritesModal);
    if (closeFavBtn) closeFavBtn.addEventListener('click', () => favModal.style.display = 'none');

    const posterBtn = document.getElementById('viewPosterBtn');
    const closePosterBtn = document.getElementById('closePosterBtn');
    const posterModal = document.getElementById('posterModal');
    if (posterBtn) posterBtn.addEventListener('click', () => posterModal.style.display = 'flex');
    if (closePosterBtn) closePosterBtn.addEventListener('click', () => posterModal.style.display = 'none');

    window.addEventListener('click', (e) => {
      if (e.target.classList.contains('sheet-scrim')) {
        e.target.style.display = 'none';
      }
    });
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll('.editorial-dock .dock-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.tab === tabId);
    });
    document.querySelectorAll('.editorial-pane').forEach(p => {
      p.classList.toggle('active', p.id === tabId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- JUMP TO MEAL CARD WITH SPOTLIGHT ---
  function jumpToMealCard(targetId) {
    if (!targetId) return;
    if (state.activeTab !== 'tab-today') {
      switchTab('tab-today');
    }
    const targetCard = document.getElementById(targetId);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      targetCard.classList.remove('jump-highlight');
      void targetCard.offsetWidth;
      targetCard.classList.add('jump-highlight');
      setTimeout(() => {
        targetCard.classList.remove('jump-highlight');
      }, 1400);
    }
  }

  // --- FLOATING QUICK-ACTION BUTTON ---
  function setupFloatingQuickBtn() {
    const floatBtn = document.getElementById('floatingQuickBtn');
    if (!floatBtn) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      if (scrollY > 300) {
        floatBtn.classList.add('visible');
      } else {
        floatBtn.classList.remove('visible');
      }
    }, { passive: true });

    floatBtn.addEventListener('click', () => {
      const now = new Date();
      const currentMins = (now.getHours() * 60) + now.getMinutes();
      const todayCadence = getCadenceForDate(now);
      const schedule = getTimingSchedule(todayCadence.isHoliday);

      let targetKey = null;
      if (currentMins >= schedule.breakfast.start && currentMins < schedule.breakfast.end) targetKey = 'card-breakfast';
      else if (currentMins >= schedule.lunch.start && currentMins < schedule.lunch.end) targetKey = 'card-lunch';
      else if (currentMins >= schedule.tea.start && currentMins < schedule.tea.end) targetKey = 'card-tea';
      else if (currentMins >= schedule.dinner.start && currentMins < schedule.dinner.end) targetKey = 'card-dinner';

      if (targetKey && document.getElementById(targetKey) && window.scrollY > 400) {
        jumpToMealCard(targetKey);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // --- STUDENT VIBE CHECK (LOCAL REACTION CAPSULE) ---
  function setupVibeCheck() {
    const dateKey = state.lastDateKey || getISODateKey(new Date());
    const storageKey = `lpu_mess_vibe_${dateKey}`;
    const userVibeKey = `lpu_mess_user_vibe_${dateKey}`;

    const daySeed = (new Date(dateKey).getDate() * 17) % 50;
    let counts = {
      fire: 95 + daySeed,
      yum: 72 + Math.floor(daySeed / 2),
      mid: 15 + Math.floor(daySeed / 3)
    };

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved) counts = saved;
    } catch (_) {}

    let myVibe = localStorage.getItem(userVibeKey);

    function updateDisplay() {
      ['fire', 'yum', 'mid'].forEach(v => {
        const countEl = document.getElementById(`vibeCount-${v}`);
        const btn = document.querySelector(`.vibe-btn[data-vibe="${v}"]`);
        if (countEl) countEl.textContent = counts[v];
        if (btn) btn.classList.toggle('user-selected', myVibe === v);
      });

      const feedback = document.getElementById('vibeFeedback');
      if (feedback) {
        if (myVibe === 'fire') {
          feedback.innerHTML = '<span>🔥 You rated today: <strong>Banger!</strong> Great food day at the mess.</span>';
        } else if (myVibe === 'yum') {
          feedback.innerHTML = '<span>😋 You rated today: <strong>Tasty!</strong> Enjoy your meals today.</span>';
        } else if (myVibe === 'mid') {
          feedback.innerHTML = '<span>😐 You rated today: <strong>Average</strong>. Hope dinner sweet dish saves it!</span>';
        } else {
          feedback.innerHTML = '<span>🍽️ Tap a reaction to share how today\'s food looks!</span>';
        }
      }
    }

    document.querySelectorAll('.vibe-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const vibe = btn.dataset.vibe;
        const currentMyVibe = localStorage.getItem(userVibeKey);
        if (currentMyVibe === vibe) return;

        if (currentMyVibe && counts[currentMyVibe] > 0) {
          counts[currentMyVibe]--;
        }
        counts[vibe]++;
        myVibe = vibe;
        localStorage.setItem(storageKey, JSON.stringify(counts));
        localStorage.setItem(userVibeKey, vibe);
        showToast(vibe === 'fire' ? '🔥 Marked menu as Banger!' : (vibe === 'yum' ? '😋 Marked menu as Tasty!' : '😐 Feedback recorded'));
        updateDisplay();
      });
    });

    updateDisplay();
  }

  // --- MEAL REMINDERS ENGINE ---
  const DEFAULT_REMINDER_SETTINGS = {
    enabled: true,
    breakfast: true,
    lunch: true,
    tea: true,
    dinner: true,
    leadMinutes: 15,
    lastNotified: {}
  };

  function getReminderSettings() {
    try {
      const saved = localStorage.getItem('lpu_mess_reminders');
      return saved ? { ...DEFAULT_REMINDER_SETTINGS, ...JSON.parse(saved) } : { ...DEFAULT_REMINDER_SETTINGS };
    } catch (_) {
      return { ...DEFAULT_REMINDER_SETTINGS };
    }
  }

  function saveReminderSettings(settings) {
    try {
      localStorage.setItem('lpu_mess_reminders', JSON.stringify(settings));
    } catch (_) {}
    updateReminderIndicator();
  }

  function updateReminderIndicator() {
    const dot = document.getElementById('reminderActiveDot');
    const settings = getReminderSettings();
    const hasActiveMeal = settings.enabled && (settings.breakfast || settings.lunch || settings.tea || settings.dinner);
    if (dot) {
      dot.style.display = hasActiveMeal ? 'inline-block' : 'none';
    }
  }

  function openRemindersModal(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const modal = document.getElementById('remindersModal');
    if (!modal) return;
    try {
      syncReminderUIFromSettings();
    } catch (err) {
      console.warn('syncReminderUI error:', err);
    }
    modal.style.display = 'flex';
  }

  function closeRemindersModal(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const modal = document.getElementById('remindersModal');
    if (modal) modal.style.display = 'none';
  }

  function syncReminderUIFromSettings() {
    let settings = DEFAULT_REMINDER_SETTINGS;
    try {
      settings = getReminderSettings();
    } catch (_) {}

    const permCard = document.getElementById('reminderPermCard');
    const permIcon = document.getElementById('permCardIcon');
    const permTitle = document.getElementById('permCardTitle');
    const permDesc = document.getElementById('permCardDesc');
    const enableBtn = document.getElementById('enableNotificationsBtn');

    let hasSupport = false;
    let isGranted = false;
    try {
      hasSupport = ('Notification' in window);
      if (hasSupport && window.Notification && Notification.permission) {
        isGranted = (Notification.permission === 'granted');
      }
    } catch (_) {
      hasSupport = false;
      isGranted = false;
    }

    if (isGranted) {
      if (permCard) permCard.classList.add('is-granted');
      if (permIcon) permIcon.textContent = '✅';
      if (permTitle) permTitle.textContent = 'Notifications Active';
      if (permDesc) permDesc.textContent = 'Your phone will receive reminders before selected meals begin.';
      if (enableBtn) {
        enableBtn.textContent = 'Active';
        enableBtn.disabled = true;
        enableBtn.classList.remove('btn-primary');
        enableBtn.classList.add('btn-ghost');
      }
    } else {
      if (permCard) permCard.classList.remove('is-granted');
      if (permIcon) permIcon.textContent = '🔔';
      if (permTitle) permTitle.textContent = 'Phone Notifications';
      if (permDesc) permDesc.textContent = 'Enable device notifications to receive alerts before meals start.';
      if (enableBtn) {
        enableBtn.textContent = 'Enable';
        enableBtn.disabled = false;
        enableBtn.classList.add('btn-primary');
        enableBtn.classList.remove('btn-ghost');
      }
    }

    const bf = document.getElementById('remindBreakfast');
    const lu = document.getElementById('remindLunch');
    const te = document.getElementById('remindTea');
    const di = document.getElementById('remindDinner');
    if (bf) bf.checked = (settings.breakfast !== false);
    if (lu) lu.checked = (settings.lunch !== false);
    if (te) te.checked = (settings.tea !== false);
    if (di) di.checked = (settings.dinner !== false);

    document.querySelectorAll('#leadTimeOptions .lead-opt').forEach(opt => {
      const mins = parseInt(opt.dataset.mins, 10);
      opt.classList.toggle('active', mins === settings.leadMinutes);
    });
  }

  async function requestNotificationPermission() {
    if (!('Notification' in window)) {
      showToast('Notifications are not supported in this browser');
      return false;
    }
    try {
      const perm = await Notification.requestPermission();
      syncReminderUIFromSettings();
      if (perm === 'granted') {
        showToast('🔔 Notifications enabled! You will receive meal reminders.');
        const settings = getReminderSettings();
        settings.enabled = true;
        saveReminderSettings(settings);
        return true;
      } else {
        showToast('Notification permission was dismissed or blocked');
        return false;
      }
    } catch (err) {
      console.warn('Error requesting notification permission:', err);
      return false;
    }
  }

  // --- LOUD MESS NOTIFICATION AUDIO SYNTHESIZER ---
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playLoudMessNotificationSound() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      // Dynamics Compressor: boosts perceived loudness without clipping distortion
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-18, now);
      compressor.knee.setValueAtTime(10, now);
      compressor.ratio.setValueAtTime(12, now);
      compressor.attack.setValueAtTime(0.003, now);
      compressor.release.setValueAtTime(0.25, now);

      // High output master gain for maximum phone audibility
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(1.0, now);

      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      // 4-chime bright dining fanfare (G5 -> C6 -> E6 -> G6)
      const chimes = [
        { freq: 783.99, time: 0, duration: 0.75 },
        { freq: 1046.50, time: 0.16, duration: 0.85 },
        { freq: 1318.51, time: 0.32, duration: 0.95 },
        { freq: 1567.98, time: 0.48, duration: 1.4 }
      ];

      chimes.forEach(chime => {
        const osc = ctx.createOscillator();
        const chimeGain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(chime.freq, now + chime.time);

        chimeGain.gain.setValueAtTime(0.001, now + chime.time);
        chimeGain.gain.linearRampToValueAtTime(0.9, now + chime.time + 0.015);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + chime.time + chime.duration);

        osc.connect(chimeGain);
        chimeGain.connect(compressor);

        osc.start(now + chime.time);
        osc.stop(now + chime.time + chime.duration + 0.05);
      });

      // Hardware vibration pulse
      if ('vibrate' in navigator) {
        try {
          navigator.vibrate([300, 100, 300, 100, 500]);
        } catch (_) {}
      }
    } catch (err) {
      console.warn('Audio playback error:', err);
    }
  }

  function previewSound() {
    playLoudMessNotificationSound();
    showToast('🔊 Playing loud mess chime!');
  }

  function triggerSystemNotification(title, body, icon = '/icon-192.png') {
    // 1. Play loud dining bell notification sound
    playLoudMessNotificationSound();

    if ('Notification' in window && Notification.permission === 'granted') {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then(reg => {
          reg.showNotification(title, {
            body,
            icon,
            badge: '/icon-192.png',
            vibrate: [200, 100, 200],
            data: { url: '/' }
          });
        }).catch(() => {
          new Notification(title, { body, icon });
        });
      } else {
        new Notification(title, { body, icon });
      }
    } else {
      // In-app fallback toast
      showToast(`🔔 ${title}: ${body}`);
    }
  }

  function sendTestNotification() {
    const day = getSelectedDay();
    const northVeg = resolveSeasonalDish(day.lunch.north.main_veg, day.lunch.north.seasonal_key, day.label).resolvedText;
    const sweetDish = day.dinner.bread_salad_dessert.dessert;

    const sampleDishes = [
      `Breakfast: ${day.breakfast.item1_north.dish}`,
      `Lunch: ${day.lunch.north.lentils} & ${northVeg}`,
      sweetDish && sweetDish !== '-' ? `Dinner Sweet: ${sweetDish}!` : `Dinner: ${day.dinner.north.lentils}`
    ];
    const preview = sampleDishes[Math.floor(Math.random() * sampleDishes.length)];

    triggerSystemNotification(
      '🍽️ LPU Mess Reminder (Test Alert)',
      `${preview} • Tap to view full menu`
    );
    showToast('🔔 Sent test alert to your phone!');
  }

  function generateCalendarICS() {
    const dtStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//LPU Boys Hostel Mess Menu//Mayank Jindal//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:LPU Mess Meal Timings',
      'X-WR-TIMEZONE:Asia/Kolkata',
      'BEGIN:VEVENT',
      `UID:mess-bf-${Date.now()}@lpumess`,
      `DTSTAMP:${dtStamp}`,
      'SUMMARY:🍳 LPU Mess Breakfast',
      'DESCRIPTION:Breakfast is serving in hostel mess. Opens 07:30 (08:00 on Sunday). Check menu on lpu-mess-menu.vercel.app',
      'RRULE:FREQ=DAILY',
      'DTSTART:20261120T073000',
      'DTEND:20261120T093000',
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Breakfast opens in 15 minutes!',
      'END:VALARM',
      'END:VEVENT',
      'BEGIN:VEVENT',
      `UID:mess-lunch-${Date.now()}@lpumess`,
      `DTSTAMP:${dtStamp}`,
      'SUMMARY:🍛 LPU Mess Lunch',
      'DESCRIPTION:Lunch is serving in hostel mess. Opens 11:30 (12:30 on Sunday). Check menu on lpu-mess-menu.vercel.app',
      'RRULE:FREQ=DAILY',
      'DTSTART:20261120T113000',
      'DTEND:20261120T143000',
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Lunch opens in 15 minutes!',
      'END:VALARM',
      'END:VEVENT',
      'BEGIN:VEVENT',
      `UID:mess-tea-${Date.now()}@lpumess`,
      `DTSTAMP:${dtStamp}`,
      'SUMMARY:☕ LPU Mess Evening Snacks & Chai',
      'DESCRIPTION:Evening snacks and hot tea ready in hostel mess.',
      'RRULE:FREQ=DAILY',
      'DTSTART:20261120T163000',
      'DTEND:20261120T180000',
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Evening snacks ready in 15 minutes!',
      'END:VALARM',
      'END:VEVENT',
      'BEGIN:VEVENT',
      `UID:mess-dinner-${Date.now()}@lpumess`,
      `DTSTAMP:${dtStamp}`,
      'SUMMARY:🍲 LPU Mess Dinner & Sweet Dish',
      'DESCRIPTION:Dinner is serving in hostel mess. Don\'t miss tonight\'s sweet dish!',
      'RRULE:FREQ=DAILY',
      'DTSTART:20261120T193000',
      'DTEND:20261120T213000',
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Dinner opens in 15 minutes! Don\'t miss the sweet dish.',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
  }

  function downloadMealCalendarICS() {
    const ics = generateCalendarICS();
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'LPU_Mess_Meal_Alarms.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('📅 Downloaded Mess Alarms! Tap to add to phone calendar.');
  }

  function checkAndFireScheduledReminders(now, schedule, todayCadence) {
    const settings = getReminderSettings();
    if (!settings.enabled) return;

    const dateKey = getISODateKey(now);
    const currentMins = (now.getHours() * 60) + now.getMinutes();
    const day = getSelectedDay();

    ['breakfast', 'lunch', 'tea', 'dinner'].forEach(mealKey => {
      if (!settings[mealKey]) return;
      const mData = schedule[mealKey];
      if (!mData) return;

      const triggerMins = mData.start - settings.leadMinutes;
      if (currentMins >= triggerMins && currentMins < triggerMins + 2) {
        const notifyKey = `${dateKey}_${mealKey}_${settings.leadMinutes}`;
        if (!settings.lastNotified[notifyKey]) {
          settings.lastNotified[notifyKey] = Date.now();
          saveReminderSettings(settings);

          let dishSummary = '';
          if (mealKey === 'breakfast') {
            dishSummary = `Today: ${day.breakfast.item1_north.dish}`;
          } else if (mealKey === 'lunch') {
            const northVeg = resolveSeasonalDish(day.lunch.north.main_veg, day.lunch.north.seasonal_key, day.label).resolvedText;
            dishSummary = `Today: ${day.lunch.north.lentils} & ${northVeg}`;
          } else if (mealKey === 'tea') {
            dishSummary = `Today: ${day.snacks.snack} + Hot Chai`;
          } else if (mealKey === 'dinner') {
            const sweet = day.dinner.bread_salad_dessert.dessert;
            dishSummary = sweet && sweet !== '-' ? `Sweet Dish: ${sweet}!` : `Today: ${day.dinner.north.lentils}`;
          }

          const mealLabel = mealKey === 'tea' ? 'Evening Snacks & Chai' : mealKey.charAt(0).toUpperCase() + mealKey.slice(1);
          const timeText = settings.leadMinutes > 0 ? `opens in ${settings.leadMinutes} mins` : 'is open now!';
          triggerSystemNotification(
            `🍽️ Mess ${mealLabel} ${timeText}`,
            dishSummary
          );
        }
      }
    });
  }

  function setupMealReminders() {
    updateReminderIndicator();

    const remindersBtn = document.getElementById('remindersBtn');
    const deckReminderBtn = document.getElementById('deckReminderBtn');
    const closeBtn = document.getElementById('closeReminderModalBtn');
    const scrim = document.getElementById('remindersModal');
    const enableBtn = document.getElementById('enableNotificationsBtn');
    const testBtn = document.getElementById('testNotificationBtn');
    const calBtn = document.getElementById('calendarExportBtn');

    if (remindersBtn) remindersBtn.addEventListener('click', openRemindersModal);
    if (deckReminderBtn) deckReminderBtn.addEventListener('click', openRemindersModal);
    if (closeBtn) closeBtn.addEventListener('click', closeRemindersModal);
    if (scrim) {
      scrim.addEventListener('click', (e) => {
        if (e.target === scrim) closeRemindersModal();
      });
    }

    if (enableBtn) enableBtn.addEventListener('click', requestNotificationPermission);
    if (testBtn) testBtn.addEventListener('click', sendTestNotification);
    if (calBtn) calBtn.addEventListener('click', downloadMealCalendarICS);

    const mealKeys = [
      { id: 'remindBreakfast', key: 'breakfast' },
      { id: 'remindLunch', key: 'lunch' },
      { id: 'remindTea', key: 'tea' },
      { id: 'remindDinner', key: 'dinner' }
    ];

    mealKeys.forEach(({ id, key }) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', () => {
          const settings = getReminderSettings();
          settings[key] = el.checked;
          saveReminderSettings(settings);
          showToast(`${el.checked ? 'Enabled' : 'Disabled'} ${key} reminder`);
        });
      }
    });

    document.querySelectorAll('#leadTimeOptions .lead-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('#leadTimeOptions .lead-opt').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        const mins = parseInt(opt.dataset.mins, 10);
        const settings = getReminderSettings();
        settings.leadMinutes = mins;
        saveReminderSettings(settings);
        showToast(`Reminders set to ${mins > 0 ? `${mins} mins before meal` : 'when meal opens'}`);
      });
    });
  }

    const previewBtn = document.getElementById('previewSoundBtn');
    if (previewBtn) previewBtn.addEventListener('click', previewSound);

    // Global Scope for inline events
    window.lpuDining = {
      toggleStar,
      removeStar: function (d) {
        toggleStar(d);
        openFavoritesModal();
      },
      jumpToDay: function (dayId) {
        state.selectedDayId = dayId;
        const d = MESS_DATA.days.find(x => x.id === dayId);
        if (d && d.week !== state.currentWeek) {
          state.currentWeek = d.week;
          syncWeekUI();
        }
        renderDayStrip();
        switchTab('tab-today');
        renderTodayView();
      },
      jumpToMealCard,
      openRemindersModal,
      closeRemindersModal,
      requestNotificationPermission,
      sendTestNotification,
      downloadMealCalendarICS,
      previewSound,
      playLoudMessNotificationSound
    };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
