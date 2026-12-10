export const STORAGE_KEY = 'vitality_habit_ledger_2027_v1';

export const MONTHS_2027 = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const CALISTHENICS_PRESETS = [
  'Build The Base (Push-ups, Squats, Lunges, Plank)',
  'Find Your Flow (Dips, Glute Bridge, Shoulder Taps, Sit-ups)',
  'Get Stronger (Leg Raises, Jump Squats, Climbers, Side Plank)',
  'The Glow Week (Burpees, Push-ups, Crunches, Bridge Hold)',
  'Yoga & Flexibility Flow'
];

export const EMPTY_ENTRY = {
  sugarStatus: 'clean', // 'clean' | 'gifted' | 'slip'
  sugarNote: '',
  homeCooked: true,
  mealNote: '',
  walkKm: '',
  runKm: '',
  calisthenicsRounds: '',
  calisthenicsFocus: '',
  danceMinutes: '',
  danceRoutine: '',
  sleepHours: '',
  sleepQuality: 4,
  energyLevel: 4,
  pagesRead: '',
  bookTitle: '',
  bookLanguage: 'English',
  reflection: ''
};

export function formatDateKey(dateObj: { getFullYear: () => any; getMonth: () => number; getDate: () => any; }) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDaysInMonth2027(monthIndex: number) {
  const days = [];
  const total = new Date(2027, monthIndex + 1, 0).getDate();
  for (let d = 1; d <= total; d += 1) {
    days.push(new Date(2027, monthIndex, d));
  }
  return days;
}