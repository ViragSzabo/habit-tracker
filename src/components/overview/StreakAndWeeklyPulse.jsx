import { Flame, CalendarCheck } from 'lucide-react';

export default function StreakAndWeeklyPulse({ stats, weeklyPulse }) {
  const targets = [
    {
      label: 'Sugar-Free',
      valueText: `${weeklyPulse.sugarDays}/7 days`,
      percent: Math.min(100, Math.round((weeklyPulse.sugarDays / 7) * 100)),
      barColor: 'bg-[#4A7C59]'
    },
    {
      label: 'Active Movement',
      valueText: `${weeklyPulse.activeDays}/5 days`,
      percent: Math.min(100, Math.round((weeklyPulse.activeDays / 5) * 100)),
      barColor: 'bg-[#C85A32]'
    },
    {
      label: 'Sleep ≥ 7.5h',
      valueText: `${weeklyPulse.restfulNights}/7 nights`,
      percent: Math.min(100, Math.round((weeklyPulse.restfulNights / 7) * 100)),
      barColor: 'bg-[#1B3B48]'
    },
    {
      label: 'Weekly Reading',
      valueText: `${weeklyPulse.pagesRead}/150 pgs`,
      percent: Math.min(100, Math.round((weeklyPulse.pagesRead / 150) * 100)),
      barColor: 'bg-[#9E6B3B]'
    }
  ];

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left: Current & Best No-Buy Sugar Streak */}
      <div className="flex items-center justify-between rounded-2xl border border-[#DCE2DF] bg-white px-5 py-4 shadow-2xs lg:col-span-4">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEEE8] text-[#C85A32]">
            <Flame className="h-5 w-5" />
          </span>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5A6B70]">
              No-Buy Sugar Streak
            </div>
            <div className="mt-0.5 text-lg font-bold text-[#1B3B48]">
              {stats.currentSugarStreak}-Day Streak
            </div>
            <div className="text-xs text-[#5A6B70]">
              Best 2027 run: <strong className="text-[#4A7C59]">{stats.bestSugarStreak} days</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Right: 7-Day Weekly Pulse Progress Bars */}
      <div className="rounded-2xl border border-[#DCE2DF] bg-white px-5 py-4 shadow-2xs lg:col-span-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B3B48]">
            <CalendarCheck className="h-4 w-4 text-[#4A7C59]" />
            <span>Weekly Targets Pulse</span>
          </div>
          <span className="rounded-full bg-[#F8F7F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#5A6B70]">
            Week of {weeklyPulse.rangeLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {targets.map((t) => (
            <div key={t.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#5A6B70]">{t.label}</span>
                <span className="font-bold text-[#1B3B48]">{t.valueText}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF2F0]">
                <div
                  style={{ width: `${t.percent}%` }}
                  className={`h-full rounded-full transition-all duration-300 ${t.barColor}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}