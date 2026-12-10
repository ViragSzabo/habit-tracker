import { useState, useEffect, useMemo } from 'react';
import { STORAGE_KEY, EMPTY_ENTRY, MONTHS_2027 } from '../data/habitConfig';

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
        });

      return {
        monthName,
        cleanDays,
        walkKm,
        runKm,
        rounds,
        danceMin,
        pages,
        avgSleep: mSleepCount ? (mSleepSum / mSleepCount).toFixed(1) : '—'
      };
    });

    return {
      loggedDays: allDates.length,
      noBuySugarDays,
      giftedDays,
      homeCookedDays,
      totalWalkKm,
      totalRunKm,
      totalCalisthenicsRounds,
      totalDanceMinutes,
      avgSleep: sleepCount ? (sleepSum / sleepCount).toFixed(1) : '0.0',
      totalPagesRead,
      monthlyBreakdown
    };
  }, [entries]);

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
    handleExportJson,
    handleImportJson
  };
}