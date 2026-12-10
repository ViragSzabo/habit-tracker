import { ChevronLeft, ChevronRight, Music, Footprints, Dumbbell, Utensils, Moon, BookOpen } from 'lucide-react';
import { CALISTHENICS_PRESETS, EMPTY_ENTRY } from '../../data/habitConfig';

export default function DailyChronicleForm({ selectedDate, onChangeDate, entry, onUpdate }) {
  const current = { ...EMPTY_ENTRY, ...(entry || {}) };

  const stepDay = (delta) => {
    const [y, m, d] = selectedDate.split('-').map(Number);
    const next = new Date(y, m - 1, d + delta);
    if (next.getFullYear() !== 2027) return;
    const nextKey = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(
      next.getDate()
    ).padStart(2, '0')}`;
    onChangeDate(nextKey);
  };

  return (
    <div className="rounded-2xl border border-[#DCE2DF] bg-white p-6 shadow-2xs space-y-6">
      {/* Date Navigator */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2F0] pb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => stepDay(-1)}
            className="rounded-xl border border-[#DCE2DF] p-2 text-[#1B3B48] hover:bg-[#F8F7F4]"
            aria-label="Previous day"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <input
            type="date"
            min="2027-01-01"
            max="2027-12-31"
            value={selectedDate}
            onChange={(e) => e.target.value && onChangeDate(e.target.value)}
            className="rounded-xl border border-[#DCE2DF] bg-[#F8F7F4] px-3 py-1.5 text-sm font-semibold text-[#1B3B48]"
          />
          <button
            onClick={() => stepDay(1)}
            className="rounded-xl border border-[#DCE2DF] p-2 text-[#1B3B48] hover:bg-[#F8F7F4]"
            aria-label="Next day"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#5A6B70]">
          <span>Energy / Digestion:</span>
          {[1, 2, 3, 4, 5].map((lvl) => (
            <button
              key={lvl}
              onClick={() => onUpdate({ energyLevel: lvl })}
              className={`h-7 w-7 rounded-lg font-bold transition ${
                current.energyLevel === lvl
                  ? 'bg-[#1B3B48] text-white'
                  : 'bg-[#F1F4F3] text-[#5A6B70] hover:bg-[#E2E8E6]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Nutrition & Lightweight Meal Diary */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[#1B3B48]">
          <Utensils className="h-4 w-4 text-[#4A7C59]" />
          <span>Sugar-Free Rule &amp; Whole-Food Meal Log</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'clean', label: '100% Sugar-Free' },
            { id: 'gifted', label: 'Gifted / Hosted Exception' },
            { id: 'slip', label: 'Bought Sugar' }
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => onUpdate({ sugarStatus: opt.id })}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                current.sugarStatus === opt.id
                  ? opt.id === 'slip'
                    ? 'border-[#C85A32] bg-[#C85A32] text-white'
                    : 'border-[#4A7C59] bg-[#4A7C59] text-white'
                  : 'border-[#DCE2DF] bg-[#F8F7F4] text-[#4B5A5E]'
              }`}
            >
              {opt.label}
            </button>
          ))}

          <label className="ml-auto flex cursor-pointer items-center gap-2 rounded-xl border border-[#DCE2DF] bg-[#F8F7F4] px-3 py-2 text-xs font-semibold text-[#1B3B48]">
            <input
              type="checkbox"
              checked={!!current.homeCooked}
              onChange={(e) => onUpdate({ homeCooked: e.target.checked })}
              className="accent-[#4A7C59]"
            />
            <span>Home-Cooked Whole Foods</span>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Meal highlights (e.g., spiced pear & milk; yogurt, avocado & tofu bowl)"
            value={current.mealNote}
            onChange={(e) => onUpdate({ mealNote: e.target.value })}
            className="rounded-xl border border-[#DCE2DF] bg-[#F8F7F4] px-3.5 py-2 text-xs text-[#1B3B48] placeholder:text-[#8A999D]"
          />
          <input
            type="text"
            placeholder="Gifted / hosted treat note (optional)"
            value={current.sugarNote}
            onChange={(e) => onUpdate({ sugarNote: e.target.value })}
            className="rounded-xl border border-[#DCE2DF] bg-[#F8F7F4] px-3.5 py-2 text-xs text-[#1B3B48] placeholder:text-[#8A999D]"
          />
        </div>
      </div>

      {/* 2. Separate Movement Trackers */}
      <div className="grid grid-cols-1 gap-4 border-t border-[#EEF2F0] pt-4 md:grid-cols-3">
        {/* Walking & Running */}
        <div className="rounded-xl border border-[#DCE2DF] bg-[#F8F7F4]/70 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B3B48]">
            <Footprints className="h-4 w-4 text-[#C85A32]" />
            <span>Walking &amp; Running</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] text-[#5A6B70]">Walk (km)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                placeholder="0.0"
                value={current.walkKm}
                onChange={(e) => onUpdate({ walkKm: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#DCE2DF] bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] text-[#5A6B70]">Run (km)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                placeholder="0.0"
                value={current.runKm}
                onChange={(e) => onUpdate({ runKm: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#DCE2DF] bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Calisthenics */}
        <div className="rounded-xl border border-[#DCE2DF] bg-[#F8F7F4]/70 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B3B48]">
            <Dumbbell className="h-4 w-4 text-[#4A7C59]" />
            <span>Calisthenics &amp; Yoga</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] text-[#5A6B70]">Rounds</label>
              <input
                type="number"
                min="0"
                placeholder="3"
                value={current.calisthenicsRounds}
                onChange={(e) => onUpdate({ calisthenicsRounds: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#DCE2DF] bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
            <div className="col-span-2">
              <label className="text-[11px] text-[#5A6B70]">Circuit Focus</label>
              <select
                value={current.calisthenicsFocus}
                onChange={(e) => onUpdate({ calisthenicsFocus: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#DCE2DF] bg-white px-2 py-1.5 text-xs"
              >
                <option value="">Select preset...</option>
                {CALISTHENICS_PRESETS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Dancing */}
        <div className="rounded-xl border border-[#DCE2DF] bg-[#F8F7F4]/70 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B3B48]">
            <Music className="h-4 w-4 text-[#9E6B3B]" />
            <span>Dance Practice</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] text-[#5A6B70]">Minutes</label>
              <input
                type="number"
                min="0"
                placeholder="30"
                value={current.danceMinutes}
                onChange={(e) => onUpdate({ danceMinutes: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#DCE2DF] bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
            <div className="col-span-2">
              <label className="text-[11px] text-[#5A6B70]">Choreography / Song</label>
              <input
                type="text"
                placeholder="e.g., Chiaroscuro Mashup"
                value={current.danceRoutine}
                onChange={(e) => onUpdate({ danceRoutine: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#DCE2DF] bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Sleep & Reading */}
      <div className="grid grid-cols-1 gap-4 border-t border-[#EEF2F0] pt-4 sm:grid-cols-2">
        <div className="flex items-center gap-3">
          <Moon className="h-4 w-4 shrink-0 text-[#1B3B48]" />
          <div className="flex flex-1 items-center gap-2">
            <input
              type="number"
              step="0.5"
              min="0"
              max="16"
              placeholder="Sleep (hrs)"
              value={current.sleepHours}
              onChange={(e) => onUpdate({ sleepHours: e.target.value })}
              className="w-28 rounded-xl border border-[#DCE2DF] bg-[#F8F7F4] px-3 py-2 text-xs"
            />
            <span className="text-xs text-[#5A6B70]">Quality:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => onUpdate({ sleepQuality: star })}
                className={`text-sm ${
                  star <= current.sleepQuality ? 'text-[#C85A32]' : 'text-[#CBD5D1]'
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 shrink-0 text-[#9E6B3B]" />
          <input
            type="number"
            min="0"
            placeholder="Pages"
            value={current.pagesRead}
            onChange={(e) => onUpdate({ pagesRead: e.target.value })}
            className="w-24 rounded-xl border border-[#DCE2DF] bg-[#F8F7F4] px-3 py-2 text-xs"
          />
          <input
            type="text"
            placeholder="Book title read today"
            value={current.bookTitle}
            onChange={(e) => onUpdate({ bookTitle: e.target.value })}
            className="flex-1 rounded-xl border border-[#DCE2DF] bg-[#F8F7F4] px-3 py-2 text-xs"
          />
        </div>
      </div>
    </div>
  );
}