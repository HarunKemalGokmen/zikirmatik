export interface DhikrDuaText {
  arabic: string;
  transliteration: string;
  everyHundredth?: {
    arabic: string;
    transliteration: string;
    note: string;
  };
  isLong?: boolean;
}

export interface WeeklyDhikrItem {
  dayOfWeek: 1 | 2 | 3 | 4 | 5 | 6; // 1 = Monday ... 6 = Saturday
  id: string;
  dayName: string;
  shortDay: string;
  title: string;
  target: number;
  dua: DhikrDuaText;
}

const TEVHID_DUA: DhikrDuaText = {
  arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
  transliteration: 'Lâ ilâhe illallâh',
  everyHundredth: {
    arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ',
    transliteration: 'Lâ ilâhe illallâh Muhammedün Rasûlullâh',
    note: 'Her 100. zikirde: Lâ ilâhe illallâh Muhammedün Rasûlullâh',
  },
};

const LA_HAVLE_DUA: DhikrDuaText = {
  arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ',
  transliteration: 'Lâ havle ve lâ kuvvete illâ billâhil aliyyil azîm',
};

const SALATI_NARIYE_DUA: DhikrDuaText = {
  arabic:
    'اَللّٰهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلٰى سَيِّدِنَا مُحَمَّدٍ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ وَتَنْفَرِجُ بِهِ الْكُرَبُ وَتُقْضٰى بِهِ الْحَوَائِجُ وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِمِ وَحُسْنُ الْخَوَاتِمِ وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ وَعَلٰى آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ',
  transliteration:
    'Allâhümme salli salâten kâmileten ve sellim selâmen tâmmen alâ seyyidinâ Muhammedinillezî tenhallü bihil ukadü ve tenfericü bihil kürabü ve tukdâ bihil havâicü ve tünâlü bihir rağâibü ve husnül havâtimi ve husnül havâtimi ve yüsteskal ğamâmü bi vechihil kerîmi ve alâ âlihî ve sahbihî fî külli lemhatin ve nefesin bi adedi külli ma’lûmin lek.',
  isLong: true,
};

const SALATI_MUNCIYE_DUA: DhikrDuaText = {
  arabic:
    'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَعَلٰى آلِ سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ إِنَّكَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ',
  transliteration:
    'Allâhümme salli alâ seyyidinâ Muhammedin ve alâ âli seyyidinâ Muhammedin salâten tüncînâ bihâ min cemî’il ehvâli vel âfât. Ve takdî lenâ bihâ cemî’al hâcât ve tütahhirunâ bihâ min cemî’is seyyiât ve terfe’unâ bihâ indeke a’led derecât ve tübelliğunâ bihâ aksal ğâyât min cemî’il hayrâti fil hayâti ve ba’del memât, inneke alâ külli şey’in kadîr.',
  isLong: true,
};

export const WEEKLY_PROGRAM: WeeklyDhikrItem[] = [
  {
    dayOfWeek: 1,
    id: 'weekly-1',
    dayName: 'Pazartesi',
    shortDay: 'Pzt',
    title: 'Tevhid',
    target: 600,
    dua: TEVHID_DUA,
  },
  {
    dayOfWeek: 2,
    id: 'weekly-2',
    dayName: 'Salı',
    shortDay: 'Sal',
    title: 'La Havle',
    target: 384,
    dua: LA_HAVLE_DUA,
  },
  {
    dayOfWeek: 3,
    id: 'weekly-3',
    dayName: 'Çarşamba',
    shortDay: 'Çar',
    title: 'La Havle',
    target: 384,
    dua: LA_HAVLE_DUA,
  },
  {
    dayOfWeek: 4,
    id: 'weekly-4',
    dayName: 'Perşembe',
    shortDay: 'Per',
    title: 'Salatı Nariye',
    target: 17,
    dua: SALATI_NARIYE_DUA,
  },
  {
    dayOfWeek: 5,
    id: 'weekly-5',
    dayName: 'Cuma',
    shortDay: 'Cum',
    title: 'Salatı Nariye',
    target: 17,
    dua: SALATI_NARIYE_DUA,
  },
  {
    dayOfWeek: 6,
    id: 'weekly-6',
    dayName: 'Cumartesi',
    shortDay: 'Cmt',
    title: 'Salatı Münciye',
    target: 8,
    dua: SALATI_MUNCIYE_DUA,
  },
];

/**
 * Returns the Monday date key (YYYY-MM-DD) for the given date's week.
 * Resets automatically every Monday at 00:00 local time.
 */
export function getWeekStartKey(date: Date = new Date()): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const dayNum = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${dayNum}`;
}

export function getTodayWeeklyItem(date: Date = new Date()): WeeklyDhikrItem | null {
  const day = date.getDay();
  return WEEKLY_PROGRAM.find((item) => item.dayOfWeek === day) || null;
}

export function getWeeklyItemById(id: string): WeeklyDhikrItem | null {
  return WEEKLY_PROGRAM.find((item) => item.id === id) || null;
}

export function isWeeklyId(id: string): boolean {
  return id.startsWith('weekly-');
}
