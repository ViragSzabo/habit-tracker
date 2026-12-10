export default function MonthlySummaryView({ monthlyBreakdown }) {
  const maxWalkKm = Math.max(10, ...monthlyBreakdown.map((m) => m.walkKm));
  const maxRunKm = Math.max(5, ...monthlyBreakdown.map((m) => m.runKm));
  const maxDanceMin = Math.max(60, ...monthlyBreakdown.map((m) => m.danceMin));

  return (
    <section className="space-y-6">
      {/* Two Visual Charts Side-by-Side */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Chart 1: Monthly Distance (Walk & Run) + Dance Volume */}
        <div className="rounded-2xl border border-[#DCE2DF] bg-white p-5 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-[#1B3B48]">
                Monthly Distance &amp; Dance Volume
              </h3>
              <p className="text-xs text-[#5A6B70]">
                Comparing Walk (km), Run (km), and Dance (min) across Jan–Dec 2027
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-semibold text-[#5A6B70]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#1B3B48]" /> Walk
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#C85A32]" /> Run
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#9E6B3B]" /> Dance
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 items-end gap-1.5 pt-2 h-44 border-b border-[#EEF2F0] pb-2">
            {monthlyBreakdown.map((m) => {
              const walkPct = m.walkKm > 0 ? Math.max(8, Math.round((m.walkKm / maxWalkKm) * 100)) : 2;
              const runPct = m.runKm > 0 ? Math.max(8, Math.round((m.runKm / maxRunKm) * 100)) : 2;
              const dancePct =
                m.danceMin > 0 ? Math.max(8, Math.round((m.danceMin / maxDanceMin) * 100)) : 2;

              return (
                <div key={m.monthName} className="flex h-full flex-col items-center justify-end gap-1.5">
                  <div className="flex h-32 w-full items-end justify-center gap-0.5">
                    <div
                      style={{ height: `${walkPct}%` }}
                      title={`${m.monthName} Walk: ${m.walkKm.toFixed(1)} km`}
                      className={`w-1.5 rounded-t-xs transition-all ${
                        m.walkKm > 0 ? 'bg-[#1B3B48]' : 'bg-[#EEF2F0]'
                      }`}
                    />
                    <div
                      style={{ height: `${runPct}%` }}
                      title={`${m.monthName} Run: ${m.runKm.toFixed(1)} km`}
                      className={`w-1.5 rounded-t-xs transition-all ${
                        m.runKm > 0 ? 'bg-[#C85A32]' : 'bg-[#EEF2F0]'
                      }`}
                    />
                    <div
                      style={{ height: `${dancePct}%` }}
                      title={`${m.monthName} Dance: ${m.danceMin} min`}
                      className={`w-1.5 rounded-t-xs transition-all ${
                        m.danceMin > 0 ? 'bg-[#9E6B3B]' : 'bg-[#EEF2F0]'
                      }`}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-[#5A6B70]">
                    {m.monthName.slice(0, 3)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Sugar-Free Consistency vs. Average Sleep */}
        <div className="rounded-2xl border border-[#DCE2DF] bg-white p-5 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-[#1B3B48]">
                Sugar-Free Consistency vs. Average Sleep
              </h3>
              <p className="text-xs text-[#5A6B70]">
                Spot how sleep duration improves during your cleanest sugar-free months
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-semibold text-[#5A6B70]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#4A7C59]" /> Sugar-Free Days
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#648894]" /> Avg Sleep (hrs)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 items-end gap-1.5 pt-2 h-44 border-b border-[#EEF2F0] pb-2">
            {monthlyBreakdown.map((m) => {
              const sugarPct =
                m.cleanDays > 0 ? Math.max(8, Math.round((m.cleanDays / 31) * 100)) : 2;
              const sleepPct =
                m.avgSleepNum > 0
                  ? Math.max(8, Math.min(100, Math.round((m.avgSleepNum / 10) * 100)))
                  : 2;

              return (
                <div key={m.monthName} className="flex h-full flex-col items-center justify-end gap-1.5">
                  <div className="flex h-32 w-full items-end justify-center gap-1">
                    <div
                      style={{ height: `${sugarPct}%` }}
                      title={`${m.monthName} Sugar-Free: ${m.cleanDays} days`}
                      className={`w-2 rounded-t-xs transition-all ${
                        m.cleanDays > 0 ? 'bg-[#4A7C59]' : 'bg-[#EEF2F0]'
                      }`}
                    />
                    <div
                      style={{ height: `${sleepPct}%` }}
                      title={`${m.monthName} Avg Sleep: ${m.avgSleep} hrs`}
                      className={`w-2 rounded-t-xs transition-all ${
                        m.avgSleepNum > 0 ? 'bg-[#648894]' : 'bg-[#EEF2F0]'
                      }`}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-[#5A6B70]">
                    {m.monthName.slice(0, 3)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Existing Monthly Breakdown Table */}
      <div className="overflow-hidden rounded-2xl border border-[#DCE2DF] bg-white shadow-2xs">
        <div className="border-b border-[#DCE2DF] px-5 py-4">
          <h2 className="text-sm font-bold text-[#1B3B48]">2027 Monthly Progress Totals</h2>
          <p className="text-xs text-[#5A6B70]">
            Side-by-side totals for sugar-free consistency, split movement disciplines, sleep, energy, and reading.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#DCE2DF] bg-[#F8F7F4] text-[#5A6B70]">
              <tr>
                <th className="px-4 py-3 font-semibold">Month</th>
                <th className="px-4 py-3 font-semibold">No-Buy Sugar</th>
                <th className="px-4 py-3 font-semibold">Walk (km)</th>
                <th className="px-4 py-3 font-semibold">Run (km)</th>
                <th className="px-4 py-3 font-semibold">Calisthenics</th>
                <th className="px-4 py-3 font-semibold">Dance (min)</th>
                <th className="px-4 py-3 font-semibold">Avg Sleep</th>
                <th className="px-4 py-3 font-semibold">Avg Energy</th>
                <th className="px-4 py-3 font-semibold">Pages Read</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F0]">
              {monthlyBreakdown.map((m) => (
                <tr key={m.monthName} className="hover:bg-[#F8F7F4]/60">
                  <td className="px-4 py-3 font-semibold text-[#1B3B48]">{m.monthName}</td>
                  <td className="px-4 py-3 font-medium text-[#4A7C59]">{m.cleanDays} days</td>
                  <td className="px-4 py-3">{m.walkKm.toFixed(1)} km</td>
                  <td className="px-4 py-3">{m.runKm.toFixed(1)} km</td>
                  <td className="px-4 py-3">{m.rounds} rounds</td>
                  <td className="px-4 py-3">{m.danceMin} min</td>
                  <td className="px-4 py-3">{m.avgSleep} hrs</td>
                  <td className="px-4 py-3">{m.avgEnergy} / 5</td>
                  <td className="px-4 py-3 font-semibold text-[#C85A32]">
                    {m.pages.toLocaleString()} pgs
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}