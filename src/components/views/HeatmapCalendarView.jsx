import { MONTHS_2027, getDaysInMonth2027, formatDateKey } from '../../data/habitConfig';

export default function HeatmapCalendarView({ entries, onSelectDate }) {
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DCE2DF] bg-white px-5 py-3.5 shadow-2xs">
        <div>
          <h2 className="text-sm font-bold text-[#1B3B48]">2027 Full-Year Habit Heatmap</h2>
          <p className="text-xs text-[#5A6B70]">
            All dates start at 0 until 2027 begins. Click any date to log meals, movement, sleep, and reading.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#5A6B70]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-xs bg-[#F1F4F3] border border-[#DCE2DF]" />
            Unlogged (0)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-xs bg-[#4A7C59]" />
            Sugar-Free
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-xs bg-[#9E6B3B]" />
            Gifted / Hosted
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-xs bg-[#C85A32]" />
            Bought Sugar
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MONTHS_2027.map((month, idx) => (
          <div key={month} className="rounded-2xl border border-[#DCE2DF] bg-white p-4 shadow-2xs">
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#1B3B48]">
              {month} 2027
            </h3>
            <div className="grid grid-cols-7 gap-1.5">
              {getDaysInMonth2027(idx).map((d) => {
                const key = formatDateKey(d);
                const e = entries?.[key];
                const hasMovement =
                  Number(e?.walkKm || 0) > 0 ||
                  Number(e?.runKm || 0) > 0 ||
                  Number(e?.calisthenicsRounds || 0) > 0 ||
                  Number(e?.danceMinutes || 0) > 0;

                let cellStyle = 'bg-[#F1F4F3] text-[#8A999D] hover:bg-[#E2E8E6]';
                if (e?.sugarStatus === 'slip') {
                  cellStyle = 'bg-[#C85A32] text-white';
                } else if (e?.sugarStatus === 'gifted') {
                  cellStyle = 'bg-[#9E6B3B] text-white';
                } else if (e?.sugarStatus === 'clean') {
                  cellStyle = 'bg-[#4A7C59] text-white';
                } else if (hasMovement || Number(e?.pagesRead || 0) > 0 || Number(e?.sleepHours || 0) > 0) {
                  cellStyle = 'bg-[#DCE7E4] text-[#1B3B48]';
                }

                return (
                  <button
                    key={key}
                    onClick={() => onSelectDate(key)}
                    title={`${key}${hasMovement ? ' • Moved' : ''}`}
                    className={`relative flex h-7 items-center justify-center rounded-md text-[11px] font-semibold transition ${cellStyle}`}
                  >
                    {d.getDate()}
                    {hasMovement && (
                      <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-current opacity-85" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}