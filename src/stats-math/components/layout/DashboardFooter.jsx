import { ArrowUp, Download, ShieldCheck } from 'lucide-react';

export default function DashboardFooter({ stats, onExportJson }) {
  return (
    <footer className="mt-12 border-t border-[#DCE2DF] bg-white/90">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-[#5A6B70] sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <strong className="font-bold text-[#1B3B48]">2027 Vitality &amp; Rhythm Ledger</strong> •
          Stored privately in your browser (localStorage)
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE2DF] bg-[#F8F7F4] px-3 py-1 text-[11px] font-medium text-[#1B3B48]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#4A7C59]" />
            <span>
              {stats.noBuySugarDays} Sugar-Free Days •{' '}
              {(stats.totalWalkKm + stats.totalRunKm).toFixed(1)} km •{' '}
              {stats.totalPagesRead.toLocaleString()} Pages
            </span>
          </span>

          <button
            onClick={onExportJson}
            className="inline-flex items-center gap-1 rounded-lg border border-[#DCE2DF] bg-[#F8F7F4] px-2.5 py-1 font-semibold text-[#1B3B48] transition hover:border-[#C85A32] hover:text-[#C85A32]"
          >
            <Download className="h-3 w-3" />
            <span>Backup JSON</span>
          </button>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 rounded-lg border border-[#DCE2DF] bg-[#F8F7F4] px-2.5 py-1 font-semibold text-[#5A6B70] transition hover:border-[#1B3B48] hover:text-[#1B3B48]"
          >
            <ArrowUp className="h-3 w-3" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}