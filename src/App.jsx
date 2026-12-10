import { useState, useEffect } from 'react';
import DashboardHeader from './components/layout/DashboardHeader';
import DashboardFooter from './components/layout/DashboardFooter';
import KpiSummaryRow from './components/overview/KpiSummaryRow';
import StreakAndWeeklyPulse from './components/overview/StreakAndWeeklyPulse';
import DailyChronicleForm from './components/overview/DailyChronicleForm';
import HeatmapCalendarView from './components/views/HeatmapCalendarView';
import MonthlySummaryView from './components/views/MonthlySummaryView';
import NotebookSpreadView from './components/views/NotebookSpreadView';
import { useHabitLedger } from './hooks/useHabitLedger';

export default function App() {
  const [toast, setToast] = useState(null);
  const [activeView, setActiveView] = useState('daily');
  const [selectedDate, setSelectedDate] = useState('2027-01-01');

  const showToast = (msg) => setToast({ msg, id: Date.now() });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const { entries, updateEntry, stats, getWeeklyPulse, handleExportJson, handleImportJson } =
    useHabitLedger(showToast);

  const weeklyPulse = getWeeklyPulse(selectedDate);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F7F4] text-[#1B3B48]">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#1B3B48] px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          {toast.msg}
        </div>
      )}

      <DashboardHeader
        activeView={activeView}
        setActiveView={setActiveView}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 pt-6 sm:px-6 lg:px-8">
        <KpiSummaryRow stats={stats} />
        <StreakAndWeeklyPulse stats={stats} weeklyPulse={weeklyPulse} />

        {activeView === 'daily' && (
          <DailyChronicleForm
            selectedDate={selectedDate}
            onChangeDate={setSelectedDate}
            entry={entries[selectedDate]}
            onUpdate={(patch) => updateEntry(selectedDate, patch)}
          />
        )}

        {activeView === 'heatmap' && (
          <HeatmapCalendarView
            entries={entries}
            onSelectDate={(dateKey) => {
              setSelectedDate(dateKey);
              setActiveView('daily');
            }}
          />
        )}

        {activeView === 'monthly' && (
          <MonthlySummaryView monthlyBreakdown={stats.monthlyBreakdown} />
        )}

        {activeView === 'notebook' && (
          <NotebookSpreadView selectedDate={selectedDate} entries={entries} />
        )}
      </main>

      <DashboardFooter stats={stats} onExportJson={handleExportJson} />
    </div>
  );
}