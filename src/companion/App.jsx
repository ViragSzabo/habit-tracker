import { useState, useEffect } from 'react';
import DashboardHeader from './components/layout/DashboardHeader';
import KpiSummaryRow from './components/overview/KpiSummaryRow';
import DailyChronicleForm from './components/overview/DailyChronicleForm';
import { useHabitLedger } from './hooks/useHabitLedger';
import { MONTHS_2027, getDaysInMonth2027, formatDateKey } from './data/habitConfig';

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

  const { entries, updateEntry, stats, handleExportJson, handleImportJson } =
    useHabitLedger(showToast);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#1B3B48] pb-16">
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

      <main className="mx-auto max-w-7xl space-y-6 px-4 pt-6 sm:px-6 lg:px-8">
        <KpiSummaryRow stats={stats} />

        {activeView === 'daily' && (
          <DailyChronicleForm
            selectedDate={selectedDate}
            onChangeDate={setSelectedDate}
            entry={entries[selectedDate]}
            onUpdate={(patch) => updateEntry(selectedDate, patch)}
          />
        )}

        {activeView === 'heatmap' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MONTHS_2027.map((month, idx) => (
              <div key={month} className="rounded-2xl border border-[#DCE2DF] bg-white p-4">
                <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#1B3B48]">
                  {month} 2027
                </h3>
                <div className="grid grid-cols-7 gap-1.5">
                  {getDaysInMonth2027(idx).map((d) => {
                    const key = formatDateKey(d);
                    const e = entries[key];
                    const bg = !e
                      ? 'bg-[#F1F4F3] text-[#8A999D]'
                      : e.sugarStatus === 'slip'
                      ? 'bg-[#C85A32] text-white'
                      : 'bg-[#4A7C59] text-white';
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          setSelectedDate(key);
                          setActiveView('daily');
                        }}
                        className={`flex h-7 items-center justify-center rounded-md text-[11px] font-semibold ${bg}`}
                      >
                        {d.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeView === 'monthly' && (
          <div className="overflow-x-auto rounded-2xl border border-[#DCE2DF] bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DCE2DF] bg-[#F8F7F4] text-[#5A6B70]">
                <tr>
                  <th className="px-4 py-3">Month</th>
                  <th className="px-4 py-3">Sugar-Free</th>
                  <th className="px-4 py-3">Walk (km)</th>
                  <th className="px-4 py-3">Run (km)</th>
                  <th className="px-4 py-3">Circuits</th>
                  <th className="px-4 py-3">Dance (min)</th>
                  <th className="px-4 py-3">Avg Sleep</th>
                  <th className="px-4 py-3">Pages</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F0]">
                {stats.monthlyBreakdown.map((m) => (
                  <tr key={m.monthName}>
                    <td className="px-4 py-3 font-semibold">{m.monthName}</td>
                    <td className="px-4 py-3">{m.cleanDays}d</td>
                    <td className="px-4 py-3">{m.walkKm.toFixed(1)}</td>
                    <td className="px-4 py-3">{m.runKm.toFixed(1)}</td>
                    <td className="px-4 py-3">{m.rounds}</td>
                    <td className="px-4 py-3">{m.danceMin}m</td>
                    <td className="px-4 py-3">{m.avgSleep}h</td>
                    <td className="px-4 py-3 font-semibold text-[#C85A32]">{m.pages}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeView === 'notebook' && (
          <div className="rounded-2xl border border-[#DCE2DF] bg-white p-6 text-xs leading-relaxed text-[#4B5A5E]">
            <h2 className="mb-2 text-base font-bold text-[#1B3B48]">
              2-Page Paper Journal Companion
            </h2>
            <p>
              <strong>Left Page (Weekly Grid):</strong> Columns for Date • Sugar-Free (✓) • Whole-Food
              Meal • Walk/Run (km) • Calisthenics/Dance • Sleep (hrs) • Pages Read.
            </p>
            <p className="mt-2">
              <strong>Right Page (Weekly Reflection):</strong> Energy &amp; digestion notes, favorite
              home-cooked dish of the week, dance choreography progress, and top quote read.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}