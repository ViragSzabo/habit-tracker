import { useState, useEffect, useMemo, useCallback } from 'react';
import { STORAGE_KEY, EMPTY_ENTRY, MONTHS_2027, formatDateKey } from '../data/habitConfig';

export function useHabitLedger(showToast) {
  const [entries, setEntries] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (err) {
      console.warn('Failed to persist habit ledger:', err);
    }
  }, [entries]);

  const updateEntry = (dateKey, patch) => {
    setEntries((prev) => ({
      ...prev,
      [dateKey]: {
        ...EMPTY_ENTRY,
        ...(prev[dateKey] || {}),
        ...patch
      }
    }));
  };

  const stats = useMemo(() => {
    const allDates = Object.keys(entries).sort();
    let noBuySugarDays = 0;
    let giftedDays = 0;
    let homeCookedDays = 0;
    let totalWalkKm = 0;
    let totalRunKm = 0;
    let totalCalisthenicsRounds = 0;
    let totalDanceMinutes = 0;
    let sleepSum = 0;
    let sleepCount = 0;
    let totalPagesRead = 0;

    // Streak math across consecutive 2027 calendar days
    let bestSugarStreak = 0;
    let runningStreak = 0;
    let currentSugarStreak = 0;

    const start2027 = new Date(2027, 0, 1);
    const end2027 = new Date(2027, 11, 31);
    for (let d = new Date(start2027); d <= end2027; d.setDate(d.getDate() + 1)) {
      const key = formatDateKey(d);
      const e = entries[key];
      if (e?.sugarStatus === 'clean' || e?.sugarStatus === 'gifted') {
        runningStreak += 1;
        if (runningStreak > bestSugarStreak) bestSugarStreak = runningStreak;
        currentSugarStreak = runningStreak;
      } else if (e?.sugarStatus === 'slip') {
        runningStreak = 0;
        currentSugarStreak = 0;
      }
    }

    allDates.forEach((dateKey) => {
      const e = entries[dateKey];
      if (!e) return;
      if (e.sugarStatus === 'clean') noBuySugarDays += 1;
      if (e.sugarStatus === 'gifted') {
        noBuySugarDays += 1;
        giftedDays += 1;
      }
      if (e.homeCooked) homeCookedDays += 1;
      totalWalkKm += Number(e.walkKm || 0);
      totalRunKm += Number(e.runKm || 0);
      totalCalisthenicsRounds += Number(e.calisthenicsRounds || 0);
      totalDanceMinutes += Number(e.danceMinutes || 0);
      if (Number(e.sleepHours) > 0) {
        sleepSum += Number(e.sleepHours);
        sleepCount += 1;
      }
      totalPagesRead += Number(e.pagesRead || 0);
    });

    const monthlyBreakdown = MONTHS_2027.map((monthName, idx) => {
      const prefix = `2027-${String(idx + 1).padStart(2, '0')}`;
      let cleanDays = 0;
      let walkKm = 0;
      let runKm = 0;
      let rounds = 0;
      let danceMin = 0;
      let pages = 0;
      let mSleepSum = 0;
      let mSleepCount = 0;
      let mEnergySum = 0;
      let mEnergyCount = 0;

      allDates
        .filter((d) => d.startsWith(prefix))
        .forEach((d) => {
          const e = entries[d];
          if (e.sugarStatus === 'clean' || e.sugarStatus === 'gifted') cleanDays += 1;
          walkKm += Number(e.walkKm || 0);
          runKm += Number(e.runKm || 0);
          rounds += Number(e.calisthenicsRounds || 0);
          danceMin += Number(e.danceMinutes || 0);
          pages += Number(e.pagesRead || 0);
          if (Number(e.sleepHours) > 0) {
            mSleepSum += Number(e.sleepHours);
            mSleepCount += 1;
          }
          if (Number(e.energyLevel) > 0) {
            mEnergySum += Number(e.energyLevel);
            mEnergyCount += 1;
          }
        });

      const avgSleepNum = mSleepCount ? Number((mSleepSum / mSleepCount).toFixed(1)) : 0;

      return {
        monthName,
        cleanDays,
        walkKm,
        runKm,
        rounds,
        danceMin,
        pages,
        avgSleepNum,
        avgSleep: mSleepCount ? avgSleepNum.toFixed(1) : '—',
        avgEnergy: mEnergyCount ? (mEnergySum / mEnergyCount).toFixed(1) : '—'
      };
    });

    return {
      loggedDays: allDates.length,
      noBuySugarDays,
      giftedDays,
      homeCookedDays,
      currentSugarStreak,
      bestSugarStreak,
      totalWalkKm,
      totalRunKm,
      totalCalisthenicsRounds,
      totalDanceMinutes,
      avgSleep: sleepCount ? (sleepSum / sleepCount).toFixed(1) : '0.0',
      totalPagesRead,
      monthlyBreakdown
    };
  }, [entries]);

  const getWeeklyPulse = useCallback(
    (selectedDateKey) => {
      const [y, m, d] = selectedDateKey.split('-').map(Number);
      const anchor = new Date(y, m - 1, d);
      // Monday-based week start
      const dayOfWeek = anchor.getDay();
      const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
      const monday = new Date(anchor);
      monday.setDate(anchor.getDate() + diffToMonday);

      let sugarDays = 0;
      let activeDays = 0;
      let restfulNights = 0;
      let pagesRead = 0;
      const weekDates = [];

      for (let i = 0; i < 7; i += 1) {
        const cur = new Date(monday);
        cur.setDate(monday.getDate() + i);
        const key = formatDateKey(cur);
        weekDates.push(key);
        const e = entries[key];
        if (!e) continue;

        if (e.sugarStatus === 'clean' || e.sugarStatus === 'gifted') sugarDays += 1;

        const movedToday =
          Number(e.walkKm || 0) > 0 ||
          Number(e.runKm || 0) > 0 ||
          Number(e.calisthenicsRounds || 0) > 0 ||
          Number(e.danceMinutes || 0) > 0;
        if (movedToday) activeDays += 1;

        if (Number(e.sleepHours || 0) >= 7.5) restfulNights += 1;
        pagesRead += Number(e.pagesRead || 0);
      }

      return {
        rangeLabel: `${weekDates[0].slice(5)} → ${weekDates[6].slice(5)}`,
        sugarDays,
        activeDays,
        restfulNights,
        pagesRead
      };
    },
    [entries]
  );

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vitality-habit-ledger-2027-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported 2027 habit backup (.json)');
  };

  const handleImportJson = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (parsed && typeof parsed === 'object') {
          setEntries(parsed);
          showToast('Imported 2027 habit backup!');
        }
      } catch {
        showToast('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return {
    entries,
    updateEntry,
    stats,
    getWeeklyPulse,
    handleExportJson,
    handleImportJson
  };
}