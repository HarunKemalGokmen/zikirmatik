import type { DhikrDuaText } from './weekly';

export type EvradCategory = 'daily' | 'hatim' | 'burde' | 'major-hatim' | 'guide';
export type DailyGroup = 'sabah-aksam' | 'namaz' | 'her-zaman';

export interface MakamLine {
  arabic: string;
  transliteration: string;
  highlight?: boolean;
}

export interface EvradSection {
  label?: string;
  arabic?: string;
  transliteration?: string;
  bulletPoints?: string[];
  makamLines?: MakamLine[];
}

export interface EvradCounterOption {
  id: string; // Starts with 'evrad-cnt-'
  parentEvradId: string;
  isDailyReset?: boolean;
  sessionTitle: string;
  buttonLabel: string;
  target: number;
  dua: DhikrDuaText;
}

export interface EvradItem {
  id: string;
  category: EvradCategory;
  dailyGroup?: DailyGroup;
  title: string;
  timing: string;
  badge: string;
  usulNote: string;
  sections: EvradSection[];
  counterOptions?: EvradCounterOption[];
}

// Shared Kaside-i Burde makam intro & refrain lines (verified against PDF page 2)
const BURDE_INTRO_1: MakamLine = {
  arabic: 'يَا اللّٰهُ يَا كَافِي يَا فَتَّاحُ يَا مُفَتِّحُ فَتِّحْ بِالْخَيْرِ بِحَقِّ',
  transliteration: 'Yâ Allâhü yâ Kâfî yâ Fettâhu yâ Müfettihu fettih bil-hayri bi hakki',
};

const BURDE_INTRO_2: MakamLine = {
  arabic: 'سَرَيْتَ مِنْ حَرَمٍ لَيْلًا إِلٰى حَرَمٍ كَمَا سَرَى الْبَدْرُ فِي دَاجٍ مِنَ الظُّلَمِ',
  transliteration: 'Serayte min haramin leylen ilâ haramin kemâ seral-bedru fî dâcin minez-zulami',
};

const BURDE_HABIB: MakamLine = {
  arabic: 'هُوَ الْحَبِيبُ الَّذِي تُرْجٰى شَفَاعَتُهُ لِكُلِّ هَوْلٍ مِنَ الْأَهْوَالِ مُقْتَحَمِ',
  transliteration: 'Hüvel-habîbüllezî türcâ şefâatühû li külli hevlin minel-ehvâli muktehami',
};

const BURDE_MEVLAYE: MakamLine = {
  arabic: 'مَوْلَايَ صَلِّ وَسَلِّمْ دَائِمًا أَبَدًا عَلٰى حَبِيبِكَ خَيْرِ الْخَلْقِ كُلِّهِمِ',
  transliteration: 'Mevlâye salli ve sellim dâimen ebedâ alâ habîbike hayril-halki küllihimi',
};

const BURDE_VIKAYE: MakamLine = {
  arabic: 'وِقَايَةُ اللّٰهِ أَغْنَتْ عَنْ مُضَاعَفَةٍ مِنَ الدُّرُوعِ وَعَنْ عَالٍ مِنَ الْأُطُمِ',
  transliteration: 'Vikâyetullâhi ağnet an mudâafetin mined-dürûi ve an âlin minel-utumi',
  highlight: true,
};

const BURDE_VELEN: MakamLine = {
  arabic: 'وَلَنْ تَرٰى مِنْ وَلِيٍّ غَيْرِ مُنْتَصِرٍ بِهِ وَلَا مِنْ عَدُوٍّ غَيْرِ مُنْقَصِمِ',
  transliteration: 'Ve len terâ min veliyyin ğayri müntasirin bihî ve lâ min adüvvin ğayri münkasimi',
  highlight: true,
};

export const EVRAD_ITEMS: EvradItem[] = [
  // ==================== GÜNLÜK / VAKİTLİ DUALAR (7) ====================
  {
    id: 'evrad-afet',
    category: 'daily',
    dailyGroup: 'sabah-aksam',
    title: 'Âfet Duası',
    timing: 'Sabah ve Akşam',
    badge: '3×',
    usulNote: 'Sabah ve akşam 3 defa okunur.',
    sections: [
      {
        arabic:
          'اَللّٰهُمَّ أَنْتَ رَبِّي لَا إِلٰهَ إِلَّا أَنْتَ، عَلَيْكَ تَوَكَّلْتُ وَأَنْتَ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ، مَا شَاءَ اللّٰهُ كَانَ وَمَا لَمْ يَشَأْ لَمْ يَكُنْ، أَعْلَمُ أَنَّ اللّٰهَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ، وَأَنَّ اللّٰهَ قَدْ أَحَاطَ بِكُلِّ شَيْءٍ عِلْمًا، وَأَحْصٰى كُلَّ شَيْءٍ عَدَدًا، اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ كُلِّ دَابَّةٍ أَنْتَ آخِذٌ بِنَاصِيَتِهَا، إِنَّ رَبِّي عَلٰى صِرَاطٍ مُسْتَقِيمٍ',
        transliteration:
          'Allâhümme ente Rabbî lâ ilâhe illâ ente, aleyke tevekkeltü ve ente Rabbül-arşil-azîm. Lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm. Mâ şâellâhü kâne ve mâ lem yeşe’ lem yekün. A’lemü ennallâhe alâ külli şey’in kadîr, ve ennallâhe kad ehâta bi külli şey’in ilmâ, ve ahsâ külle şey’in adedâ. Allâhümme innî eûzü bike min şerri nefsî ve min şerri külli dâbbetin ente âhizün bi nâsıyetihâ, inne Rabbî alâ sırâtın müstakîm.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-afet',
        parentEvradId: 'evrad-afet',
        isDailyReset: true,
        sessionTitle: 'Âfet Duası',
        buttonLabel: 'Zikirmatikte Başlat (3)',
        target: 3,
        dua: {
          arabic:
            'اَللّٰهُمَّ أَنْتَ رَبِّي لَا إِلٰهَ إِلَّا أَنْتَ، عَلَيْكَ تَوَكَّلْتُ وَأَنْتَ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ، مَا شَاءَ اللّٰهُ كَانَ وَمَا لَمْ يَشَأْ لَمْ يَكُنْ، أَعْلَمُ أَنَّ اللّٰهَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ، وَأَنَّ اللّٰهَ قَدْ أَحَاطَ بِكُلِّ شَيْءٍ عِلْمًا، وَأَحْصٰى كُلَّ شَيْءٍ عَدَدًا، اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ كُلِّ دَابَّةٍ أَنْتَ آخِذٌ بِنَاصِيَتِهَا، إِنَّ رَبِّي عَلٰى صِرَاطٍ مُسْتَقِيمٍ',
          transliteration:
            'Allâhümme ente Rabbî lâ ilâhe illâ ente, aleyke tevekkeltü ve ente Rabbül-arşil-azîm. Lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm. Mâ şâellâhü kâne ve mâ lem yeşe’ lem yekün. A’lemü ennallâhe alâ külli şey’in kadîr, ve ennallâhe kad ehâta bi külli şey’in ilmâ, ve ahsâ külle şey’in adedâ. Allâhümme innî eûzü bike min şerri nefsî ve min şerri külli dâbbetin ente âhizün bi nâsıyetihâ, inne Rabbî alâ sırâtın müstakîm.',
          isLong: true,
        },
      },
    ],
  },
  {
    id: 'evrad-bela',
    category: 'daily',
    dailyGroup: 'sabah-aksam',
    title: 'Bela ve Musibetlerden Muhafaza',
    timing: 'Sabah ve Akşam',
    badge: '3+3',
    usulNote: 'Aşağıdaki iki dua sabah ve akşam 3’er defa okunur.',
    sections: [
      {
        label: '1. Dua (3 defa)',
        arabic:
          'بِسْمِ اللّٰهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
        transliteration:
          'Bismillâhillezî lâ yedurru measmihî şey’ün fil-ardı ve lâ fis-semâi ve hüves-semîul-alîm.',
      },
      {
        label: '2. Dua (3 defa)',
        arabic: 'أَعُوذُ بِكَلِمَاتِ اللّٰهِ التَّامَّاتِ كُلِّهَا مِنْ شَرِّ مَا خَلَقَ',
        transliteration: 'Eûzü bi kelimâtillâhit-tâmmâti küllihâ min şerri mâ halak.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-bela-1',
        parentEvradId: 'evrad-bela',
        isDailyReset: true,
        sessionTitle: 'Muhafaza (1. Dua)',
        buttonLabel: '1. Dua (3)',
        target: 3,
        dua: {
          arabic:
            'بِسْمِ اللّٰهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
          transliteration:
            'Bismillâhillezî lâ yedurru measmihî şey’ün fil-ardı ve lâ fis-semâi ve hüves-semîul-alîm.',
        },
      },
      {
        id: 'evrad-cnt-bela-2',
        parentEvradId: 'evrad-bela',
        isDailyReset: true,
        sessionTitle: 'Muhafaza (2. Dua)',
        buttonLabel: '2. Dua (3)',
        target: 3,
        dua: {
          arabic: 'أَعُوذُ بِكَلِمَاتِ اللّٰهِ التَّامَّاتِ كُلِّهَا مِنْ شَرِّ مَا خَلَقَ',
          transliteration: 'Eûzü bi kelimâtillâhit-tâmmâti küllihâ min şerri mâ halak.',
        },
      },
    ],
  },
  {
    id: 'evrad-mumin',
    category: 'daily',
    dailyGroup: 'sabah-aksam',
    title: 'Mü’min (Gâfir) 1-3 + Âyet-ül Kürsî',
    timing: 'Sabah ve Akşam',
    badge: '3×',
    usulNote:
      'Sabah ve akşam önce Mü’min (Gâfir) sûresinin ilk üç ayeti, sonra Âyet-ül Kürsî okunur. Bu 3 defa tekrar edilir.',
    sections: [
      {
        label: 'Mü’min (Gâfir) Sûresi 1–3',
        arabic:
          'حٰمٓ ۝ تَنْزِيلُ الْكِتَابِ مِنَ اللّٰهِ الْعَزِيزِ الْعَلِيمِ ۝ غَافِرِ الذَّنْبِ وَقَابِلِ التَّوْبِ شَدِيدِ الْعِقَابِ ذِي الطَّوْلِ لَا إِلٰهَ إِلَّا هُوَ إِلَيْهِ الْمَصِيرُ',
        transliteration:
          'Hâ-Mîm. Tenzîlül-kitâbi minallâhil-azîzil-alîm. Ğâfiriz-zenbi ve kâbilit-tevbi şedîdil-ikâbi zit-tavl, lâ ilâhe illâ hû, ileyhil-masîr.',
      },
      {
        label: 'Ardından Âyet-ül Kürsî',
        arabic:
          'اَللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمٰوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمٰوَاتِ وَالْأَرْضَ ۖ وَلَا يَؤُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
        transliteration:
          'Allâhü lâ ilâhe illâ hüvel-hayyül-kayyûm. Lâ te’huzühû sinetün ve lâ nevm. Lehû mâ fis-semâvâti ve mâ fil-ard. Men zellezî yeşfeu indehû illâ bi iznih. Ya’lemü mâ beyne eydîhim ve mâ halfehüm ve lâ yühîtûne bi şey’in min ilmihî illâ bi mâ şâe. Vesia kürsiyyühüs-semâvâti vel-arda ve lâ yeûdühû hıfzuhümâ ve hüvel-aliyyül-azîm.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-mumin',
        parentEvradId: 'evrad-mumin',
        isDailyReset: true,
        sessionTitle: 'Mü’min + Âyet-ül Kürsî',
        buttonLabel: 'Zikirmatikte Başlat (3)',
        target: 3,
        dua: {
          arabic:
            'حٰمٓ ۝ تَنْزِيلُ الْكِتَابِ مِنَ اللّٰهِ الْعَزِيزِ الْعَلِيمِ ۝ غَافِرِ الذَّنْبِ وَقَابِلِ التَّوْبِ شَدِيدِ الْعِقَابِ ذِي الطَّوْلِ لَا إِلٰهَ إِلَّا هُوَ إِلَيْهِ الْمَصِيرُ\n\nاَللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمٰوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمٰوَاتِ وَالْأَرْضَ ۖ وَلَا يَؤُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
          transliteration:
            'Hâ-Mîm. Tenzîlül-kitâbi minallâhil-azîzil-alîm. Ğâfiriz-zenbi ve kâbilit-tevbi şedîdil-ikâbi zit-tavl, lâ ilâhe illâ hû, ileyhil-masîr. — Allâhü lâ ilâhe illâ hüvel-hayyül-kayyûm. Lâ te’huzühû sinetün ve lâ nevm. Lehû mâ fis-semâvâti ve mâ fil-ard. Men zellezî yeşfeu indehû illâ bi iznih. Ya’lemü mâ beyne eydîhim ve mâ halfehüm ve lâ yühîtûne bi şey’in min ilmihî illâ bi mâ şâe. Vesia kürsiyyühüs-semâvâti vel-arda ve lâ yeûdühû hıfzuhümâ ve hüvel-aliyyül-azîm.',
          isLong: true,
        },
      },
    ],
  },
  {
    id: 'evrad-kureys',
    category: 'daily',
    dailyGroup: 'namaz',
    title: 'Kureyş Sûresi',
    timing: 'Sabah ve Akşam Namazlarından Sonra',
    badge: '21×',
    usulNote: 'Sabah ve akşam namazlarından sonra 21 defa okunur.',
    sections: [
      {
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ ۝ لِإِيلَافِ قُرَيْشٍ ۝ إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ۝ فَلْيَعْبُدُوا رَبَّ هٰذَا الْبَيْتِ ۝ الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ',
        transliteration:
          'Bismillâhirrahmânirrahîm. Li îlâfi Kureyş. Îlâfihim rıhleteş-şitâi ves-sayf. Felya’büdû rabbe hâzel-beyt. Ellezî at’amehüm min cûin ve âmenehüm min havf.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-kureys',
        parentEvradId: 'evrad-kureys',
        isDailyReset: true,
        sessionTitle: 'Kureyş Sûresi',
        buttonLabel: 'Zikirmatikte Başlat (21)',
        target: 21,
        dua: {
          arabic:
            'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ ۝ لِإِيلَافِ قُرَيْشٍ ۝ إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ۝ فَلْيَعْبُدُوا رَبَّ هٰذَا الْبَيْتِ ۝ الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ',
          transliteration:
            'Bismillâhirrahmânirrahîm. Li îlâfi Kureyş. Îlâfihim rıhleteş-şitâi ves-sayf. Felya’büdû rabbe hâzel-beyt. Ellezî at’amehüm min cûin ve âmenehüm min havf.',
          isLong: true,
        },
      },
    ],
  },
  {
    id: 'evrad-vahhab',
    category: 'daily',
    dailyGroup: 'namaz',
    title: 'Yâ Vahhâb',
    timing: 'Farz Namazlardan Sonra',
    badge: '14×',
    usulNote: 'Farz namazlardan sonra 14 defa okunur.',
    sections: [
      {
        arabic: 'يَا وَهَّابُ',
        transliteration: 'Yâ Vehhâb',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-vahhab',
        parentEvradId: 'evrad-vahhab',
        isDailyReset: true,
        sessionTitle: 'Yâ Vahhâb',
        buttonLabel: 'Zikirmatikte Başlat (14)',
        target: 14,
        dua: {
          arabic: 'يَا وَهَّابُ',
          transliteration: 'Yâ Vehhâb',
        },
      },
    ],
  },
  {
    id: 'evrad-ahzab',
    category: 'daily',
    dailyGroup: 'namaz',
    title: 'Sabah Sünneti & Ahzâb Duâsı',
    timing: 'Sabah Namazının Sünnetinde',
    badge: 'Okuma',
    usulNote:
      '1. Rekâtta Fîl Sûresinden başlayarak Kâfirûn Sûresine kadar (Kâfirûn dahil), 2. Rekâtta Nasr Sûresinden başlayarak Nâs Sûresine kadar (Nâs dahil) okunur; ardından kunut tekbiri aldıktan sonra Ahzâb Duâsı okunur.',
    sections: [
      {
        label: 'Ahzâb Duâsı',
        arabic:
          'اَللّٰهُمَّ مُنْزِلَ الْكِتَابِ سَرِيعَ الْحِسَابِ اِهْزِمِ الْأَحْزَابَ، اَللّٰهُمَّ اهْزِمْهُمْ وَانْصُرْنَا عَلَيْهِمْ وَزَلْزِلْهُمْ، اَللّٰهُمَّ يَا مُجِيبَ الْمُضْطَرِّينَ وَيَا صَرِيخَ الْمَكْرُوبِينَ، اِكْشِفْ عَنَّا هَمَّنَا وَغَمَّنَا وَكُرْبَتَنَا فَإِنَّكَ تَرٰى مَا نَزَلَ بِنَا وَبِالْمُؤْمِنِينَ جَمِيعًا، اَللّٰهُمَّ اسْتُرْ عَوْرَاتِنَا وَآمِنْ رَوْعَاتِنَا يَا أَكْرَمَ الْأَكْرَمِينَ وَيَا أَرْحَمَ الرَّاحِمِينَ، بِحَقِّ اسْمِكَ الْعَظِيمِ الْأَعْظَمِ وَبِمَعَاقِدِ الْعِزِّ مِنْ عَرْشِكَ وَمُنْتَهَى الرَّحْمَةِ مِنْ كِتَابِكَ وَمُنْتَهَى الْفَضْلِ فِي نَبِيِّكَ الرَّحْمَةِ، وَبِحَقِّ حُبِّ ذَاتِكَ، اَللّٰهُمَّ بِحُبِّ ذَاتِكَ تَحَصَّنَّا يَا اللّٰهُ لَا إِلٰهَ إِلَّا اللّٰهُ سَيِّدُنَا مُحَمَّدٌ رَسُولُ اللّٰهِ حَقًّا وَصِدْقًا، اَللّٰهُمَّ شَفِّعْهُ فِينَا بِجَاهِهِ عِنْدَكَ، إِنَّكَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ',
        transliteration:
          'Allâhümme münzilel-kitâbi serîal-hisâbi ihzimil-ahzâb. Allâhümmehzimhüm vensurnâ aleyhim ve zelzilhüm. Allâhümme yâ mücîbel-mudtarrîne ve yâ sarîhal-mekrûbîn, ikşif annâ hemmenâ ve ğammenâ ve kürbetenâ fe inneke terâ mâ nezele binâ ve bil-mü’minîne cemîâ. Allâhümmestür avrâtinâ ve âmin rav’âtinâ yâ ekramel-ekramîne ve yâ erhamer-râhimîn. Bi hakkismikel-azîmil-a’zami ve bi meâkidil-izzi min arşike ve münteher-rahmeti min kitâbike ve müntehal-fadli fî nebiyyiker-rahmeh. Ve bi hakki hubbi zâtike, Allâhümme bi hubbi zâtike tehassannâ yâ Allâhü lâ ilâhe illallâhü seyyidünâ Muhammedün rasûlullâhi hakkan ve sıdkâ. Allâhümme şeffi’hü fînâ bi câhihî indeke, inneke alâ külli şey’in kadîr. Lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm.',
      },
    ],
  },
  {
    id: 'evrad-cunnet',
    category: 'daily',
    dailyGroup: 'her-zaman',
    title: 'Cünnet-ül Esmâ',
    timing: '19 + 19 Defa Besmele ile',
    badge: '19+19',
    usulNote: 'Her iki bölüm de 19’ar defa Besmele ile okunur.',
    sections: [
      {
        label: '1. Bölüm — 19 defa Besmele ile',
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ فَرْدٌ حَيٌّ قَيُّومٌ حَكَمٌ عَدْلٌ قُدُّوسٌ عَنَتِ الْوُجُوهُ لِلْحَيِّ الْقَيُّومِ',
        transliteration:
          'Bismillâhirrahmânirrahîm. Ferdün, Hayyün, Kayyûmün, Hakemün, Adlün, Kuddûsün, anetil-vücûhü lil-hayyil-kayyûm.',
      },
      {
        label: '2. Bölüm — 19 defa Besmele ile',
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ فَرْدٌ حَيٌّ قَيُّومٌ حَكَمٌ عَدْلٌ قُدُّوسٌ نَجِّنَا مِنَ الْقَوْمِ الظَّالِمِينَ',
        transliteration:
          'Bismillâhirrahmânirrahîm. Ferdün, Hayyün, Kayyûmün, Hakemün, Adlün, Kuddûsün, neccinâ minel-kavmiz-zâlimîn.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-cunnet-1',
        parentEvradId: 'evrad-cunnet',
        isDailyReset: true,
        sessionTitle: 'Cünnet-ül Esmâ (1)',
        buttonLabel: '1. Bölüm (19)',
        target: 19,
        dua: {
          arabic:
            'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ فَرْدٌ حَيٌّ قَيُّومٌ حَكَمٌ عَدْلٌ قُدُّوسٌ عَنَتِ الْوُجُوهُ لِلْحَيِّ الْقَيُّومِ',
          transliteration:
            'Bismillâhirrahmânirrahîm. Ferdün, Hayyün, Kayyûmün, Hakemün, Adlün, Kuddûsün, anetil-vücûhü lil-hayyil-kayyûm.',
        },
      },
      {
        id: 'evrad-cnt-cunnet-2',
        parentEvradId: 'evrad-cunnet',
        isDailyReset: true,
        sessionTitle: 'Cünnet-ül Esmâ (2)',
        buttonLabel: '2. Bölüm (19)',
        target: 19,
        dua: {
          arabic:
            'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ فَرْدٌ حَيٌّ قَيُّومٌ حَكَمٌ عَدْلٌ قُدُّوسٌ نَجِّنَا مِنَ الْقَوْمِ الظَّالِمِينَ',
          transliteration:
            'Bismillâhirrahmânirrahîm. Ferdün, Hayyün, Kayyûmün, Hakemün, Adlün, Kuddûsün, neccinâ minel-kavmiz-zâlimîn.',
        },
      },
    ],
  },

  // ==================== ÖZEL HATİMLER ====================
  {
    id: 'evrad-fatir',
    category: 'hatim',
    title: 'Fâtır Sûresi 41. Ayeti Kerimesi',
    timing: 'Besmele ile 400 defa',
    badge: '400',
    usulNote: 'Besmele ile 400 defa okunur.',
    sections: [
      {
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ إِنَّ اللّٰهَ يُمْسِكُ السَّمٰوَاتِ وَالْأَرْضَ أَنْ تَزُولَا وَلَئِنْ زَالَتَا إِنْ أَمْسَكَهُمَا مِنْ أَحَدٍ مِنْ بَعْدِهِ إِنَّهُ كَانَ حَلِيمًا غَفُورًا',
        transliteration:
          'Bismillâhirrahmânirrahîm. İnnallâhe yümsiküs-semâvâti vel-arda en tezûlâ, ve lein zâletâ in emsekehümâ min ehadin min ba’dih, innehû kâne halîmen ğafûrâ.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-fatir',
        parentEvradId: 'evrad-fatir',
        sessionTitle: 'Fâtır 41. Ayet',
        buttonLabel: 'Zikirmatikte Başlat (400)',
        target: 400,
        dua: {
          arabic:
            'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ إِنَّ اللّٰهَ يُمْسِكُ السَّمٰوَاتِ وَالْأَرْضَ أَنْ تَزُولَا وَلَئِنْ زَالَتَا إِنْ أَمْسَكَهُمَا مِنْ أَحَدٍ مِنْ بَعْدِهِ إِنَّهُ كَانَ حَلِيمًا غَفُورًا',
          transliteration:
            'Bismillâhirrahmânirrahîm. İnnallâhe yümsiküs-semâvâti vel-arda en tezûlâ, ve lein zâletâ in emsekehümâ min ehadin min ba’dih, innehû kâne halîmen ğafûrâ.',
          isLong: true,
        },
      },
    ],
  },
  {
    id: 'evrad-istigfar',
    category: 'hatim',
    title: 'İstiğfar Hatmi',
    timing: '1001 defa',
    badge: '1001',
    usulNote: '1001 defa okunur.',
    sections: [
      {
        arabic: 'أَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ وَأَتُوبُ إِلَيْكَ',
        transliteration: 'Estağfirullâhel-azîme ve etûbü ileyk.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-istigfar',
        parentEvradId: 'evrad-istigfar',
        sessionTitle: 'İstiğfar Hatmi',
        buttonLabel: 'Zikirmatikte Başlat (1001)',
        target: 1001,
        dua: {
          arabic: 'أَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ وَأَتُوبُ إِلَيْكَ',
          transliteration: 'Estağfirullâhel-azîme ve etûbü ileyk.',
        },
      },
    ],
  },
  {
    id: 'evrad-galibun',
    category: 'hatim',
    title: 'Vallahü Galibün Alâ Emrih Hatmi',
    timing: '1461 + 1461 defa (Her 100.’de özel)',
    badge: '1461×2',
    usulNote:
      '“Vallahü ğâlibün alâ emrih” ayeti kerimesi her yüzde “Vallahü inneke le ğâlibün alâ emrik” diye söylenerek 1461 defa okunur. Bu adet tamamlandıktan sonra 1461 adet “Vallahü inneke le ğâlibün alâ emrik” okunur.',
    sections: [
      {
        label: '1. Aşama — 1461 defa (Her 100.’de özel lafızla)',
        arabic: 'وَاللّٰهُ غَالِبٌ عَلٰى أَمْرِهِ',
        transliteration: 'Vallahü ğâlibün alâ emrih.',
      },
      {
        label: 'Her 100.’de ve 2. Aşama — 1461 defa',
        arabic: 'وَاللّٰهُ إِنَّكَ لَغَالِبٌ عَلٰى أَمْرِكَ',
        transliteration: 'Vallahü inneke le ğâlibün alâ emrik.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-galibun-1',
        parentEvradId: 'evrad-galibun',
        sessionTitle: 'Vallahü Galibün (1)',
        buttonLabel: '1. Aşama (1461)',
        target: 1461,
        dua: {
          arabic: 'وَاللّٰهُ غَالِبٌ عَلٰى أَمْرِهِ',
          transliteration: 'Vallahü ğâlibün alâ emrih',
          everyHundredth: {
            arabic: 'وَاللّٰهُ إِنَّكَ لَغَالِبٌ عَلٰى أَمْرِكَ',
            transliteration: 'Vallahü inneke le ğâlibün alâ emrik',
            note: 'Her 100. zikirde: Vallahü inneke le ğâlibün alâ emrik',
          },
        },
      },
      {
        id: 'evrad-cnt-galibun-2',
        parentEvradId: 'evrad-galibun',
        sessionTitle: 'Vallahü Galibün (2)',
        buttonLabel: '2. Aşama (1461)',
        target: 1461,
        dua: {
          arabic: 'وَاللّٰهُ إِنَّكَ لَغَالِبٌ عَلٰى أَمْرِكَ',
          transliteration: 'Vallahü inneke le ğâlibün alâ emrik',
        },
      },
    ],
  },

  // ==================== KASİDE-İ BÜRDE (3 BÖLÜM) ====================
  {
    id: 'evrad-burde-1',
    category: 'burde',
    title: 'Kaside-i Bürde · 1. Bölüm (Vikâyetullâhi)',
    timing: '7 Defa · Usulü: 1 Fatiha, 3 İhlas-ı Şerif',
    badge: '7×',
    usulNote: 'Kaside-i Bürde Hatmi Makamıyla Okunur. Başlamadan 1 Fatiha, 3 İhlas-ı Şerif okunur.',
    sections: [
      {
        label: 'Makam Okuma Sırası',
        makamLines: [
          BURDE_INTRO_1,
          BURDE_INTRO_2,
          BURDE_HABIB,
          BURDE_MEVLAYE,
          BURDE_VIKAYE,
          BURDE_HABIB,
          BURDE_MEVLAYE,
          BURDE_VIKAYE,
        ],
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-burde-1',
        parentEvradId: 'evrad-burde-1',
        sessionTitle: 'Kaside-i Bürde (1)',
        buttonLabel: 'Zikirmatikte Başlat (7)',
        target: 7,
        dua: {
          arabic: BURDE_VIKAYE.arabic,
          transliteration: BURDE_VIKAYE.transliteration,
        },
      },
    ],
  },
  {
    id: 'evrad-burde-2',
    category: 'burde',
    title: 'Kaside-i Bürde · 2. Bölüm (Ve Len Terâ)',
    timing: '7 Defa · Usulü: 1 Fatiha, 3 İhlas-ı Şerif',
    badge: '7×',
    usulNote: 'Kaside-i Bürde Hatmi Makamıyla Okunur. Başlamadan 1 Fatiha, 3 İhlas-ı Şerif okunur.',
    sections: [
      {
        label: 'Makam Okuma Sırası',
        makamLines: [
          BURDE_INTRO_1,
          BURDE_INTRO_2,
          BURDE_HABIB,
          BURDE_MEVLAYE,
          BURDE_VELEN,
          BURDE_HABIB,
          BURDE_MEVLAYE,
          BURDE_VELEN,
        ],
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-burde-2',
        parentEvradId: 'evrad-burde-2',
        sessionTitle: 'Kaside-i Bürde (2)',
        buttonLabel: 'Zikirmatikte Başlat (7)',
        target: 7,
        dua: {
          arabic: BURDE_VELEN.arabic,
          transliteration: BURDE_VELEN.transliteration,
        },
      },
    ],
  },
  {
    id: 'evrad-burde-3',
    category: 'burde',
    title: 'Kaside-i Bürde · 3. Bölüm (Hüvel-Habîbü)',
    timing: '1001 Defa · Usulü: 1 Fatiha, 3 İhlas-ı Şerif',
    badge: '1001',
    usulNote: 'Kaside-i Bürde Hatmi Makamıyla Okunur. Başlamadan 1 Fatiha, 3 İhlas-ı Şerif okunur.',
    sections: [
      {
        label: 'Makam Okuma Sırası',
        makamLines: [
          BURDE_INTRO_1,
          BURDE_INTRO_2,
          { ...BURDE_HABIB, highlight: true },
          BURDE_MEVLAYE,
          { ...BURDE_HABIB, highlight: true },
          BURDE_MEVLAYE,
        ],
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-burde-3',
        parentEvradId: 'evrad-burde-3',
        sessionTitle: 'Kaside-i Bürde (3)',
        buttonLabel: 'Zikirmatikte Başlat (1001)',
        target: 1001,
        dua: {
          arabic: BURDE_HABIB.arabic,
          transliteration: BURDE_HABIB.transliteration,
        },
      },
    ],
  },

  // ==================== BÜYÜK HATİM USULLERİ (4) ====================
  {
    id: 'evrad-hatim-tevhid',
    category: 'major-hatim',
    title: 'Kelime-i Tevhid Hatmi',
    timing: '70.000 defa · 99 + 1 usulü',
    badge: '70.000',
    usulNote:
      'Bu tevhid 70.000 defa okunur. 99 defa “Lâ ilâhe illallâh” okunduktan sonra 100.’de “Lâ ilâhe illallâh Muhammedün Rasûlullâh” denir.',
    sections: [
      {
        label: '99 Defa',
        arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
        transliteration: 'Lâ ilâhe illallâh',
      },
      {
        label: 'Her 100.’de',
        arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ',
        transliteration: 'Lâ ilâhe illallâh Muhammedün Rasûlullâh',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-hatim-tevhid',
        parentEvradId: 'evrad-hatim-tevhid',
        sessionTitle: 'Tevhid Hatmi',
        buttonLabel: 'Zikirmatikte Başlat (70.000)',
        target: 70000,
        dua: {
          arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
          transliteration: 'Lâ ilâhe illallâh',
          everyHundredth: {
            arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ',
            transliteration: 'Lâ ilâhe illallâh Muhammedün Rasûlullâh',
            note: 'Her 100. zikirde: Lâ ilâhe illallâh Muhammedün Rasûlullâh',
          },
        },
      },
    ],
  },
  {
    id: 'evrad-hatim-lahavle',
    category: 'major-hatim',
    title: 'Lâ Havle Hatmi',
    timing: 'Münferit 500 · Toplu 100.000',
    badge: '500 / 100B',
    usulNote:
      'Başında ve sonunda 100 Salavat-ı Şerife ile 100.000 adet; münferit (bireysel) okumalarda başında ve sonunda 100 Salavat-ı Şerife ile 500 adet okunur.',
    sections: [
      {
        arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ',
        transliteration: 'Lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-lahavle-500',
        parentEvradId: 'evrad-hatim-lahavle',
        sessionTitle: 'Lâ Havle (Münferit)',
        buttonLabel: 'Münferit (500)',
        target: 500,
        dua: {
          arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ',
          transliteration: 'Lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm',
        },
      },
      {
        id: 'evrad-cnt-lahavle-100k',
        parentEvradId: 'evrad-hatim-lahavle',
        sessionTitle: 'Lâ Havle Hatmi',
        buttonLabel: 'Büyük Hatim (100.000)',
        target: 100000,
        dua: {
          arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ',
          transliteration: 'Lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm',
        },
      },
    ],
  },
  {
    id: 'evrad-hatim-munciye',
    category: 'major-hatim',
    title: 'Salat-ı Münciye Hatmi',
    timing: '1000 Adet Hatim Usulü',
    badge: '1000',
    usulNote: '1000 adet hatim usulüne göre okunur.',
    sections: [
      {
        arabic:
          'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَعَلٰى آلِ سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ إِنَّكَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration:
          'Allâhümme salli alâ seyyidinâ Muhammedin ve alâ âli seyyidinâ Muhammedin salâten tüncînâ bihâ min cemî’il ehvâli vel âfât. Ve takdî lenâ bihâ cemî’al hâcât ve tütahhirunâ bihâ min cemî’is seyyiât ve terfe’unâ bihâ indeke a’led derecât ve tübelliğunâ bihâ aksal ğâyât min cemî’il hayrâti fil hayâti ve ba’del memât, inneke alâ külli şey’in kadîr.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-hatim-munciye',
        parentEvradId: 'evrad-hatim-munciye',
        sessionTitle: 'Salat-ı Münciye Hatmi',
        buttonLabel: 'Zikirmatikte Başlat (1000)',
        target: 1000,
        dua: {
          arabic:
            'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَعَلٰى آلِ سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ إِنَّكَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ',
          transliteration:
            'Allâhümme salli alâ seyyidinâ Muhammedin ve alâ âli seyyidinâ Muhammedin salâten tüncînâ bihâ min cemî’il ehvâli vel âfât. Ve takdî lenâ bihâ cemî’al hâcât ve tütahhirunâ bihâ min cemî’is seyyiât ve terfe’unâ bihâ indeke a’led derecât ve tübelliğunâ bihâ aksal ğâyât min cemî’il hayrâti fil hayâti ve ba’del memât, inneke alâ külli şey’in kadîr.',
          isLong: true,
        },
      },
    ],
  },
  {
    id: 'evrad-hatim-nariye',
    category: 'major-hatim',
    title: 'Salat-ı Nariye Hatmi',
    timing: '4444 Adet Hatim Usulü',
    badge: '4444',
    usulNote: '4444 adet hatim usulüne göre okunur.',
    sections: [
      {
        arabic:
          'اَللّٰهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلٰى سَيِّدِنَا مُحَمَّدٍ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ وَتَنْفَرِجُ بِهِ الْكُرَبُ وَتُقْضٰى بِهِ الْحَوَائِجُ وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِمِ وَحُسْنُ الْخَوَاتِمِ وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ وَعَلٰى آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ',
        transliteration:
          'Allâhümme salli salâten kâmileten ve sellim selâmen tâmmen alâ seyyidinâ Muhammedinillezî tenhallü bihil ukadü ve tenfericü bihil kürabü ve tukdâ bihil havâicü ve tünâlü bihir rağâibü ve husnül havâtimi ve husnül havâtimi ve yüsteskal ğamâmü bi vechihil kerîmi ve alâ âlihî ve sahbihî fî külli lemhatin ve nefesin bi adedi külli ma’lûmin lek.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-hatim-nariye',
        parentEvradId: 'evrad-hatim-nariye',
        sessionTitle: 'Salat-ı Nariye Hatmi',
        buttonLabel: 'Zikirmatikte Başlat (4444)',
        target: 4444,
        dua: {
          arabic:
            'اَللّٰهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلٰى سَيِّدِنَا مُحَمَّدٍ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ وَتَنْفَرِجُ بِهِ الْكُرَبُ وَتُقْضٰى بِهِ الْحَوَائِجُ وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِمِ وَحُسْنُ الْخَوَاتِمِ وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ وَعَلٰى آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ',
          transliteration:
            'Allâhümme salli salâten kâmileten ve sellim selâmen tâmmen alâ seyyidinâ Muhammedinillezî tenhallü bihil ukadü ve tenfericü bihil kürabü ve tukdâ bihil havâicü ve tünâlü bihir rağâibü ve husnül havâtimi ve husnül havâtimi ve yüsteskal ğamâmü bi vechihil kerîmi ve alâ âlihî ve sahbihî fî külli lemhatin ve nefesin bi adedi külli ma’lûmin lek.',
          isLong: true,
        },
      },
    ],
  },

  // ==================== REHBER & DİĞER İBADETLER ====================
  {
    id: 'evrad-secde',
    category: 'guide',
    title: 'Secde Âyetleriyle İlticâ',
    timing: '14 Secde Âyeti + Secde Duası',
    badge: '14×',
    usulNote:
      'Kur’ân-ı Kerim’deki 14 secde âyeti okunur, hepsi için ayrı ayrı secde yapılır ve secdede şu dua okunur:',
    sections: [
      {
        label: 'Secdede Okunacak Dua',
        arabic:
          'أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَأَعُوذُ بِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ',
        transliteration:
          'Eûzü bi rıdâke min sehatike, ve eûzü bi muâfâtike min ukûbetike, ve eûzü bike minke.',
      },
    ],
    counterOptions: [
      {
        id: 'evrad-cnt-secde',
        parentEvradId: 'evrad-secde',
        sessionTitle: 'Secde Âyetleri',
        buttonLabel: 'Zikirmatikte Başlat (14)',
        target: 14,
        dua: {
          arabic:
            'أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَأَعُوذُ بِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ',
          transliteration:
            'Eûzü bi rıdâke min sehatike, ve eûzü bi muâfâtike min ukûbetike, ve eûzü bike minke.',
        },
      },
    ],
  },
  {
    id: 'evrad-nafile',
    category: 'guide',
    title: 'Bazı Hatim ve Nafile İbadetler',
    timing: 'Genel Hatim ve Nafile Namaz Rehberi',
    badge: 'Rehber',
    usulNote: 'Günlük ve haftalık ibadet hayatında tavsiye edilen hatimler ve nafile namazlar:',
    sections: [
      {
        label: 'Tavsiye Edilen Hatimler & Evrâd',
        bulletPoints: [
          'Kuran-ı Kerim hatmi',
          'Yasin-i Şerif hatmi',
          'Ayetü’l Kürsî hatmi',
          'Hatmi Enbiya',
          'Evrad-ı Şerife',
        ],
      },
      {
        label: 'Nafile Namazlar',
        bulletPoints: [
          'Hâcet namazı',
          'Tesbih namazı',
          'Teheccüt namazı',
          'Evvâbin namazı',
          'Duhâ (Kuşluk) namazı',
        ],
      },
    ],
  },
];

export const DAILY_EVRAD_ITEMS = EVRAD_ITEMS.filter((item) => item.category === 'daily');

const ALL_COUNTER_OPTIONS: EvradCounterOption[] = EVRAD_ITEMS.flatMap(
  (item) => item.counterOptions || []
);

export const DAILY_RESET_COUNTER_IDS = new Set(
  ALL_COUNTER_OPTIONS.filter((opt) => opt.isDailyReset).map((opt) => opt.id)
);

export function isEvradCounterId(id: string): boolean {
  return id.startsWith('evrad-cnt-');
}

export function getEvradCounterById(id: string): EvradCounterOption | null {
  return ALL_COUNTER_OPTIONS.find((opt) => opt.id === id) || null;
}
