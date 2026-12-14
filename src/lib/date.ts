export function getTodayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getLastNDays(days: number): { key: string; shortDay: string; dayNum: number }[] {
  const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const result: { key: string; shortDay: string; dayNum: number }[] = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    result.push({
      key: getTodayKey(d),
      shortDay: dayNames[d.getDay()],
      dayNum: d.getDate(),
    });
  }

  return result;
}

export function formatTurkishDate(dateKey: string): string {
  const todayKey = getTodayKey();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = getTodayKey(yesterday);

  if (dateKey === todayKey) return 'Bugün';
  if (dateKey === yesterdayKey) return 'Dün';

  const [year, month, day] = dateKey.split('-').map(Number);
  const months = [
    'Oca',
    'Şub',
    'Mar',
    'Nis',
    'May',
    'Haz',
    'Tem',
    'Ağu',
    'Eyl',
    'Eki',
    'Kas',
    'Ara',
  ];
  return `${day} ${months[(month || 1) - 1]} ${year}`;
}

export function calculateStreak(dailyHistory: Record<string, number>): number {
  let streak = 0;
  const cursor = new Date();

  const todayCount = dailyHistory[getTodayKey(cursor)] || 0;
  if (todayCount === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const key = getTodayKey(cursor);
    if ((dailyHistory[key] || 0) > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
