import { BookOpen, Printer } from 'lucide-react';
import { MONTHS_2027, getDaysInMonth2027, formatDateKey } from '../../data/habitConfig';

export default function NotebookSpreadView({ selectedDate, entries }) {
  const monthIndex = Math.max(0, Number(selectedDate.split('-')[1]) - 1);
  const monthName = MONTHS_2027[monthIndex];
  const days = getDaysInMonth2027(monthIndex);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE2DF] bg-white px-5 py-4 shadow-2xs no-print">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-5 w-5 text-[#C85A32]" />
          <div>
            <h2 className="text-sm font-bold text-[#1B3B48]">
              2-Page Paper Journal Companion — {monthName} 2027
            </h2>
            <p className="text-xs text-[#5A6B70]">
              Mirror layout for your physical notebook, pre-filled with your logged digital entries.
            </p>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B3B48] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#264E5E]"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print Spread</span>
        </button>
      </div>

      {/* 2-Page Spread Container */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Page: Daily Tracker Grid */}
        <div className="rounded-2xl border border-[#DCE2DF] bg-white p-5 shadow-2xs">
          <div className="mb-3 border-b border-[#EEF2F0] pb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#C85A32]">
              Left Page • Habit &amp; Movement Grid
            </span>
            <h3 className="text-base font-bold text-[#1B3B48]">{monthName} 2027 Daily Log</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead className="border-b border-[#DCE2DF] text-[#5A6B70]">
                <tr>
                  <th className="py-1.5 pr-2">Day</th>
                  <th className="py-1.5 px-1">Sugar</th>
                  <th className="py-1.5 px-1">Walk/Run</th>
                  <th className="py-1.5 px-1">Calis/Dance</th>
                  <th className="py-1.5 px-1">Sleep</th>
                  <th className="py-1.5 pl-1">Pages</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F4F3]">
                {days.map((d) => {
                  const key = formatDateKey(d);
                  const e = entries[key];
                  const sugarMark = !e
                    ? '—'
                    : e.sugarStatus === 'clean'
                    ? '✓'
                    : e.sugarStatus === 'gifted'
                    ? '🎁'
                    : '✕';
                  const kmTotal = Number(e?.walkKm || 0) + Number(e?.runKm || 0);
                  const moveSummary = [
                    e?.calisthenicsRounds ? `${e.calisthenicsRounds}r` : '',
                    e?.danceMinutes ? `${e.danceMinutes}m` : ''
                  ]
                    .filter(Boolean)
                    .join(' / ');

                  return (
                    <tr key={key}>
                      <td className="py-1 pr-2 font-semibold text-[#1B3B48]">
                        {String(d.getDate()).padStart(2, '0')}
                      </td>
                      <td className="py-1 px-1">{sugarMark}</td>
                      <td className="py-1 px-1">{kmTotal > 0 ? `${kmTotal.toFixed(1)}k` : ''}</td>
                      <td className="py-1 px-1">{moveSummary}</td>
                      <td className="py-1 px-1">{e?.sleepHours ? `${e.sleepHours}h` : ''}</td>
                      <td className="py-1 pl-1">{e?.pagesRead || ''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Page: Whole-Food Meals & Weekly Reflections */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#DCE2DF] bg-white p-5 shadow-2xs space-y-5">
          <div className="space-y-4">
            <div className="border-b border-[#EEF2F0] pb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A7C59]">
                Right Page • Whole-Food Highlights &amp; Reflections
              </span>
              <h3 className="text-base font-bold text-[#1B3B48]">
                {monthName} Notes &amp; Energy Check-Ins
              </h3>
            </div>

            {['Week 1 (Days 1–7)', 'Week 2 (Days 8–14)', 'Week 3 (Days 15–21)', 'Week 4 (Days 22–31)'].map(
              (weekLabel) => (
                <div
                  key={weekLabel}
                  className="rounded-xl border border-dashed border-[#CBD5D1] bg-[#F8F7F4]/60 p-3.5 space-y-2"
                >
                  <div className="text-xs font-bold text-[#1B3B48]">{weekLabel}</div>
                  <div className="h-5 border-b border-[#DCE2DF]" />
                  <div className="h-5 border-b border-[#DCE2DF]" />
                  <div className="h-5 border-b border-[#DCE2DF]" />
                </div>
              )
            )}
          </div>

          <div className="rounded-xl border border-[#DCE2DF] bg-[#F8F7F4] p-3.5 text-[11px] text-[#5A6B70]">
            <strong className="text-[#1B3B48]">Evening Wind-Down Rule:</strong> Fill in your paper
            grid 15 minutes before bed with a cup of herbal tea, then sync your totals to the
            dashboard on Sunday evenings.
          </div>
        </div>
      </div>
    </section>
  );
}