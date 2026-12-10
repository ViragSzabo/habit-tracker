export default function MonthlySummaryView({ monthlyBreakdown }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#DCE2DF] bg-white shadow-2xs">
      <div className="border-b border-[#DCE2DF] px-5 py-4">
        <h2 className="text-sm font-bold text-[#1B3B48]">2027 Monthly Progress Totals</h2>
        <p className="text-xs text-[#5A6B70]">
          Side-by-side totals for sugar-free consistency, split movement disciplines, sleep, and reading.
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
                <td className="px-4 py-3 font-semibold text-[#C85A32]">
                  {m.pages.toLocaleString()} pgs
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}