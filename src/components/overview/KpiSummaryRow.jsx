import { Activity, BookOpen, CandyOff, Moon } from 'lucide-react';

export default function KpiSummaryRow({ stats }) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border border-[#DCE2DF] bg-white p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6B70]">
            No-Buy Sugar Days
          </span>
          <span className="rounded-lg bg-[#E9F2EC] p-2 text-[#4A7C59]">
            <CandyOff className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold text-[#1B3B48]">{stats.noBuySugarDays} days</p>
        <p className="mt-1 text-xs text-[#5A6B70]">
          Includes {stats.giftedDays} gifted/hosted • {stats.homeCookedDays} whole-food days
        </p>
      </div>

      <div className="rounded-2xl border border-[#DCE2DF] bg-white p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6B70]">
            Movement Breakdown
          </span>
          <span className="rounded-lg bg-[#FCEEE8] p-2 text-[#C85A32]">
            <Activity className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold text-[#1B3B48]">
          {(stats.totalWalkKm + stats.totalRunKm).toFixed(1)} km
        </p>
        <p className="mt-1 text-xs text-[#5A6B70]">
          {stats.totalWalkKm.toFixed(1)} walk • {stats.totalRunKm.toFixed(1)} run •{' '}
          {stats.totalDanceMinutes}m dance • {stats.totalCalisthenicsRounds} rounds
        </p>
      </div>

      <div className="rounded-2xl border border-[#DCE2DF] bg-white p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6B70]">
            Average Sleep
          </span>
          <span className="rounded-lg bg-[#EBF1F4] p-2 text-[#1B3B48]">
            <Moon className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold text-[#1B3B48]">{stats.avgSleep} hrs</p>
        <p className="mt-1 text-xs text-[#5A6B70]">Across {stats.loggedDays} logged days in 2027</p>
      </div>

      <div className="rounded-2xl border border-[#DCE2DF] bg-white p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6B70]">
            Pages Read
          </span>
          <span className="rounded-lg bg-[#F5EFE6] p-2 text-[#9E6B3B]">
            <BookOpen className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold text-[#1B3B48]">
          {stats.totalPagesRead.toLocaleString()} pgs
        </p>
        <p className="mt-1 text-xs text-[#5A6B70]">Synced with your 2027 reading goal</p>
      </div>
    </section>
  );
}