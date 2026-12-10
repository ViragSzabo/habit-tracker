import { useRef } from 'react';
import { BookOpen, Calendar, Compass, Download, LayoutGrid, Upload } from 'lucide-react';

export default function DashboardHeader({ activeView, setActiveView, onExportJson, onImportJson }) {
  const fileInputRef = useRef(null);

  const navItems = [
    { id: 'daily', label: 'Daily Log', icon: Compass },
    { id: 'heatmap', label: '2027 Heatmap', icon: Calendar },
    { id: 'monthly', label: 'Monthly Totals', icon: LayoutGrid },
    { id: 'notebook', label: 'Paper Spread', icon: BookOpen }
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE2DF] bg-[#F8F7F4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        {/* Left: Title & Subtitle */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#1B3B48] text-sm font-bold text-[#F8F7F4]">
              27
            </span>
            <h1 className="text-xl font-bold tracking-tight text-[#1B3B48] sm:text-2xl">
              2027 Vitality &amp; Rhythm Ledger
            </h1>
          </div>
          <p className="mt-0.5 text-xs text-[#5A6B70]">
            No-Buy Sugar • Whole Foods • Movement &amp; Dance • Restorative Sleep • Reading
          </p>
        </div>

        {/* Top-Right Corner: View Switcher + Export / Import Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <nav className="flex items-center rounded-xl border border-[#DCE2DF] bg-white p-1 shadow-2xs">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#1B3B48] text-white shadow-2xs'
                      : 'text-[#5A6B70] hover:bg-[#F1F4F3] hover:text-[#1B3B48]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2DF] bg-white px-3 py-2 text-xs font-semibold text-[#1B3B48] transition hover:border-[#C85A32] hover:text-[#C85A32]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export</span>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2DF] bg-white px-3 py-2 text-xs font-semibold text-[#1B3B48] transition hover:border-[#4A7C59] hover:text-[#4A7C59]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Import</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={onImportJson}
              className="hidden"
            />
          </div>
        </div>
      </div>
    </header>
  );
}