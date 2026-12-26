/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức 3 Nhánh Sống & Chỉ Mục Bài Học (Science 6 Song ngữ)
 * Chuẩn sgk-to-web v4.3 + Atlas v4.3 Data-Driven (Warm Interactive Lab v4.3 · 6A03):
 * - Nhánh B (section: 'core'): Trang chủ + Đấu trường Tổng ôn Song ngữ + slot Đợt Ôn thi trường
 * - Nhánh A (section: 'subjects'): 2 nhóm gốc đúng bìa sách Part 1 (p1-) & Part 2 (p2-)
 * - lessonsIndex: 15 Lessons Part 1 (?bai=N#ly-thuyet) sẵn sàng cho Ctrl+K & Quick Lesson Picker v4.3
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'Science 6 (Song ngữ)',
  subjectShort: 'Science 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'science-6',
  storagePrefix: 'science6',
  homeLabel: '🏠 Bản đồ tổng Science 6',
  sectionLabel: 'Cây Tri Thức Science 6',
  searchPlaceholder: 'Tìm Unit, bài, thuật ngữ...',
  searchModalPlaceholder: 'Gõ tên Unit, bài 5Aa–5Fe hoặc thuật ngữ khoa học Anh–Việt...',
  searchFootHint: 'Cây Tri Thức & 30 Lessons Science 6 (NSHM)',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'part-1', label: '📘 Part 1' },
    { key: 'part-2', label: '📗 Part 2' },
    { key: 'core', label: '🏆 Tổng ôn' },
    { key: 'interactive', label: '🔬 Lab & Quiz' }
  ],
  branchShortTitles: {
    'part-1': '📘 Part 1',
    'part-2': '📗 Part 2'
  },
  flattenPagerFiles: [],

  /* Cây Tri Thức 3 Nhánh Sống theo 00-mo-dau/CURRICULUM-MAP.md */
  atlas: [
    /* ===== NHÁNH B: TRỌNG TÂM & TỔNG ÔN (section: 'core') ===== */
    {
      key: 'tong-on',
      section: 'core',
      title: 'Tổng ôn & Đấu trường 10đ',
      icon: '🏆',
      accent: 'var(--sci-exam)',
      items: [
        {
          key: 'dau-truong',
          title: 'Đấu trường Tổng ôn Song ngữ',
          href: 'science-tong-quan-on-thi.html',
          keywords: 'tong on dau truong phan xa 60s glossary flashcard thi thu science 6',
          children: [
            { title: '🏅 Cấp bậc & Phản xạ 60s', href: 'science-tong-quan-on-thi.html#chien-luoc', trackKey: 'exam-sprint' },
            { title: '🃏 Flashcard & Ma trận Che ô', href: 'science-tong-quan-on-thi.html#flashcard', trackKey: 'exam-flashcard' },
            { title: '✍️ Tự luận & Giải thích Song ngữ', href: 'science-tong-quan-on-thi.html#tu-luan', trackKey: 'exam-essay' },
            { title: '📝 Phòng Thi Thử 20 câu', href: 'science-tong-quan-on-thi.html#thi-thu', progType: 'exam-final', trackKey: 'exam-mock' }
          ]
        }
      ]
    },

    /* ===== NHÁNH A: KHUNG SÁCH CỐ ĐỊNH — PART 1 & PART 2 (section: 'subjects') ===== */
    {
      key: 'part-1',
      section: 'subjects',
      title: 'Part 1 (Units 5A · 5B · 5C)',
      icon: '📘',
      accent: 'var(--sci-part1)',
      items: [
        {
          key: 'p1-u01',
          lessonId: 'p1-u01',
          title: 'Unit 5A · Keeping healthy',
          href: 'p1-unit-01-keeping-healthy.html',
          keywords: 'unit 5a keeping healthy biology balanced diet scurvy heart pulse muscles drugs',
          children: [
            { title: '① Lý thuyết & Thuật ngữ Che ô', href: 'p1-unit-01-keeping-healthy.html#ly-thuyet', trackKey: 'p1-u01-lt' },
            { title: '② Lab SVG: Tim mạch & Cơ tay', href: 'p1-unit-01-keeping-healthy.html#lab', trackKey: 'p1-u01-lab' },
            { title: '③ Bẫy đề & Giải thích Song ngữ', href: 'p1-unit-01-keeping-healthy.html#tu-luan', trackKey: 'p1-u01-tl' },
            { title: '④ Thử thách 5 sao', href: 'p1-unit-01-keeping-healthy.html#quiz', lessonId: 'p1-u01', trackKey: 'p1-u01-q' }
          ]
        },
        {
          key: 'p1-u02',
          lessonId: 'p1-u02',
          title: 'Unit 5B · Life cycles',
          href: 'p1-unit-02-life-cycles.html',
          keywords: 'unit 5b life cycles biology fruits seed dispersal germination flower pollination fertilisation gestation extinction',
          children: [
            { title: '① Lý thuyết & Thuật ngữ Che ô', href: 'p1-unit-02-life-cycles.html#ly-thuyet', trackKey: 'p1-u02-lt' },
            { title: '② Lab SVG: Hoa, Nảy mầm & Vòng đời', href: 'p1-unit-02-life-cycles.html#lab', trackKey: 'p1-u02-lab' },
            { title: '③ Bẫy đề & Giải thích Song ngữ', href: 'p1-unit-02-life-cycles.html#tu-luan', trackKey: 'p1-u02-tl' },
            { title: '④ Thử thách 5 sao', href: 'p1-unit-02-life-cycles.html#quiz', lessonId: 'p1-u02', trackKey: 'p1-u02-q' }
          ]
        },
        {
          key: 'p1-u03',
          lessonId: 'p1-u03',
          title: 'Unit 5C · Gases around us',
          href: 'p1-unit-03-gases-around-us.html',
          keywords: 'unit 5c gases around us chemistry solids liquids gases air mass balance air spaces evaporation squashing',
          children: [
            { title: '① Lý thuyết & Thuật ngữ Che ô', href: 'p1-unit-03-gases-around-us.html#ly-thuyet', trackKey: 'p1-u03-lt' },
            { title: '② Lab SVG: Xy-lanh 3 thể & Cân khí', href: 'p1-unit-03-gases-around-us.html#lab', trackKey: 'p1-u03-lab' },
            { title: '③ Bẫy đề & Giải thích Song ngữ', href: 'p1-unit-03-gases-around-us.html#tu-luan', trackKey: 'p1-u03-tl' },
            { title: '④ Thử thách 5 sao', href: 'p1-unit-03-gases-around-us.html#quiz', lessonId: 'p1-u03', trackKey: 'p1-u03-q' }
          ]
        }
      ]
    },
    {
      key: 'part-2',
      section: 'subjects',
      title: 'Part 2 (Units 5D · 5E · 5F)',
      icon: '📗',
      accent: 'var(--sci-part2)',
      items: [
        {
          key: 'p2-u01',
          lessonId: 'p2-u01',
          title: 'Unit 5D · Changing states',
          href: 'p2-unit-01-changing-states.html',
          keywords: 'unit 5d changing states chemistry evaporation condensation melting boiling water cycle climate',
          children: [
            { title: '① Lý thuyết & Thuật ngữ Che ô', href: 'p2-unit-01-changing-states.html#ly-thuyet', trackKey: 'p2-u01-lt' },
            { title: '② Lab SVG: Đồ thị nhiệt & Vòng nước', href: 'p2-unit-01-changing-states.html#lab', trackKey: 'p2-u01-lab' },
            { title: '③ Bẫy đề & Giải thích Song ngữ', href: 'p2-unit-01-changing-states.html#tu-luan', trackKey: 'p2-u01-tl' },
            { title: '④ Thử thách 5 sao', href: 'p2-unit-01-changing-states.html#quiz', lessonId: 'p2-u01', trackKey: 'p2-u01-q' }
          ]
        },
        {
          key: 'p2-u02',
          lessonId: 'p2-u02',
          title: 'Unit 5E · Earth, Sun and Moon',
          href: 'p2-unit-02-earth-sun-moon.html',
          keywords: 'unit 5e earth sun moon physics sphere axis orbit leap year seasons sundial phases moon',
          children: [
            { title: '① Lý thuyết & Thuật ngữ Che ô', href: 'p2-unit-02-earth-sun-moon.html#ly-thuyet', trackKey: 'p2-u02-lt' },
            { title: '② Lab SVG: Quỹ đạo & Pha Mặt Trăng', href: 'p2-unit-02-earth-sun-moon.html#lab', trackKey: 'p2-u02-lab' },
            { title: '③ Bẫy đề & Giải thích Song ngữ', href: 'p2-unit-02-earth-sun-moon.html#tu-luan', trackKey: 'p2-u02-tl' },
            { title: '④ Thử thách 5 sao', href: 'p2-unit-02-earth-sun-moon.html#quiz', lessonId: 'p2-u02', trackKey: 'p2-u02-q' }
          ]
        },
        {
          key: 'p2-u03',
          lessonId: 'p2-u03',
          title: 'Unit 5F · Changing sounds',
          href: 'p2-unit-03-changing-sounds.html',
          keywords: 'unit 5f changing sounds physics vibrations pitch loudness air column ear soundproofing wind instruments',
          children: [
            { title: '① Lý thuyết & Thuật ngữ Che ô', href: 'p2-unit-03-changing-sounds.html#ly-thuyet', trackKey: 'p2-u03-lt' },
            { title: '② Lab SVG: Sóng âm & Cột không khí', href: 'p2-unit-03-changing-sounds.html#lab', trackKey: 'p2-u03-lab' },
            { title: '③ Bẫy đề & Giải thích Song ngữ', href: 'p2-unit-03-changing-sounds.html#tu-luan', trackKey: 'p2-u03-tl' },
            { title: '④ Thử thách 5 sao', href: 'p2-unit-03-changing-sounds.html#quiz', lessonId: 'p2-u03', trackKey: 'p2-u03-q' }
          ]
        }
      ]
    }
  ],

  /* Chỉ mục sâu toàn bộ 30 Lessons Science 6 (15 Part 1 + 15 Part 2) */
  lessonsIndex: [
    /* ===== PART 1 · UNIT 5A: KEEPING HEALTHY (p1-u01) ===== */
    { cat: 'part-1', chId: 'p1-u01', path: '📘 Part 1 › Unit 5A: Keeping healthy', title: '5Aa: Food for thought & Scurvy (Chế độ ăn & Bệnh Scurvy)', href: 'p1-unit-01-keeping-healthy.html?bai=1#ly-thuyet', keywords: '5aa balanced diet carbohydrates sugar starch proteins fat fibre vitamins minerals calcium scurvy james lind theory' },
    { cat: 'part-1', chId: 'p1-u01', path: '📘 Part 1 › Unit 5A: Keeping healthy', title: '5Ab: Healthy exercises & Where the heart is (Vận động & Tim mạch)', href: 'p1-unit-01-keeping-healthy.html?bai=2#ly-thuyet', keywords: '5ab exercise muscles bones heart organ ribs ribcage contract heartbeat arteries veins blood vessels circulatory system' },
    { cat: 'part-1', chId: 'p1-u01', path: '📘 Part 1 › Unit 5A: Keeping healthy', title: '5Ac: Heartbeat, Pulse rates & Heart bypass (Nhịp tim & Mạch vành)', href: 'p1-unit-01-keeping-healthy.html?bai=3#ly-thuyet', keywords: '5ac heartbeat pulse pulse rate beats per minute bpm factors fair test prediction coronary arteries heart bypass disease' },
    { cat: 'part-1', chId: 'p1-u01', path: '📘 Part 1 › Unit 5A: Keeping healthy', title: '5Ad: On the pulse & Muscles–Bones (Đồ thị mạch & Cơ nhị đầu–tam đầu)', href: 'p1-unit-01-keeping-healthy.html?bai=4#ly-thuyet', keywords: '5ad line graph recovery time muscles bones joints biceps triceps contracts relaxes' },
    { cat: 'part-1', chId: 'p1-u01', path: '📘 Part 1 › Unit 5A: Keeping healthy', title: '5Ae: Drugs, Smoking & Alcohol (Thuốc, thuốc lá & rượu bia)', href: 'p1-unit-01-keeping-healthy.html?bai=5#ly-thuyet', keywords: '5ae drugs medicines side-effects nicotine addictive heart attacks tar lung cancer alcohol illegal solvent abuse' },

    /* ===== PART 1 · UNIT 5B: LIFE CYCLES (p1-u02) ===== */
    { cat: 'part-1', chId: 'p1-u02', path: '📘 Part 1 › Unit 5B: Life cycles', title: '5Ba: Mixed fruits & Seed dispersal (Quả & 5 cách phát tán hạt)', href: 'p1-unit-02-life-cycles.html?bai=1#ly-thuyet', keywords: '5ba fruits flowering plants seeds reproduce seed dispersal wind water animals hooks explosion' },
    { cat: 'part-1', chId: 'p1-u02', path: '📘 Part 1 › Unit 5B: Life cycles', title: '5Bb: Investigating germination & Growing from seed (Sự nảy mầm)', href: 'p1-unit-02-life-cycles.html?bai=2#ly-thuyet', keywords: '5bb germination fair test water warmth light soil growing seed' },
    { cat: 'part-1', chId: 'p1-u02', path: '📘 Part 1 › Unit 5B: Life cycles', title: '5Bc: Making seeds (Cấu tạo hoa, Thụ phấn & Thụ tinh)', href: 'p1-unit-02-life-cycles.html?bai=3#ly-thuyet', keywords: '5bc seedling nutrients organs stamen anther filament carpel stigma style ovary ovum petal sepal pollen pollination nectar pollen tube fertilisation' },
    { cat: 'part-1', chId: 'p1-u02', path: '📘 Part 1 › Unit 5B: Life cycles', title: '5Bd: Plant life cycles & Seedless reproduction (Vòng đời thực vật)', href: 'p1-unit-02-life-cycles.html?bai=4#ly-thuyet', keywords: '5bd life cycle plant reproduction seedless runners strawberry bulbs cuttings' },
    { cat: 'part-1', chId: 'p1-u02', path: '📘 Part 1 › Unit 5B: Life cycles', title: '5Be: Animal life cycles, Gestation & Extinction (Động vật & Tuyệt chủng)', href: 'p1-unit-02-life-cycles.html?bai=5#ly-thuyet', keywords: '5be animal life cycles gestation time pregnancy lifespan extinct extinction breeding programme' },

    /* ===== PART 1 · UNIT 5C: GASES AROUND US (p1-u03) ===== */
    { cat: 'part-1', chId: 'p1-u03', path: '📘 Part 1 › Unit 5C: Gases around us', title: '5Ca: Solids, liquids and gases (Tính chất 3 thể vật chất)', href: 'p1-unit-03-gases-around-us.html?bai=1#ly-thuyet', keywords: '5ca properties solid melts liquid gases air resistance evidence' },
    { cat: 'part-1', chId: 'p1-u03', path: '📘 Part 1 › Unit 5C: Gases around us', title: '5Cb: Air is real! (Chứng minh không khí có khối lượng)', href: 'p1-unit-03-gases-around-us.html?bai=2#ly-thuyet', keywords: '5cb air mass grams balance observation predict sponge bubbles' },
    { cat: 'part-1', chId: 'p1-u03', path: '📘 Part 1 › Unit 5C: Gases around us', title: '5Cc: Air spaces, Different gases & Lighting (Đất xốp & Các chất khí)', href: 'p1-unit-03-gases-around-us.html?bai=3#ly-thuyet', keywords: '5cc air spaces soil matter states of matter carbon dioxide helium oxygen nitrogen theory argon neon xenon lighting' },
    { cat: 'part-1', chId: 'p1-u03', path: '📘 Part 1 › Unit 5C: Gases around us', title: '5Cd: Evaporation, Smelly gases & Detecting gases (Bay hơi & Mùi khí)', href: 'p1-unit-03-gases-around-us.html?bai=4#ly-thuyet', keywords: '5cd evaporation water vapour smelly gases bromine diffusion carbon monoxide natural gas detecting gases' },
    { cat: 'part-1', chId: 'p1-u03', path: '📘 Part 1 › Unit 5C: Gases around us', title: '5Ce: States matter (So sánh nén, chảy & hình dạng 3 thể)', href: 'p1-unit-03-gases-around-us.html?bai=5#ly-thuyet', keywords: '5ce squashing volume flowing changing shape solids liquids gases pipeline' },

    /* ===== PART 2 · UNIT 5D: CHANGING STATES (p2-u01) ===== */
    { cat: 'part-2', chId: 'p2-u01', path: '📗 Part 2 › Unit 5D: Changing states', title: '5Da: Evaporation & Using evaporation (Bay hơi & Sơn khô)', href: 'p2-unit-01-changing-states.html?bai=1#ly-thuyet', keywords: '5da evaporate evaporation liquid gas water vapour puddles paint pigment nail varnish gloss solvent' },
    { cat: 'part-2', chId: 'p2-u01', path: '📗 Part 2 › Unit 5D: Changing states', title: '5Db: Investigating evaporation & Dry it faster! (Tăng tốc bay hơi)', href: 'p2-unit-01-changing-states.html?bai=2#ly-thuyet', keywords: '5db investigating evaporation fair test surface area temperature wind tumble dryer hairdryer' },
    { cat: 'part-2', chId: 'p2-u01', path: '📗 Part 2 › Unit 5D: Changing states', title: '5Dc: Condensation (Sự ngưng tụ — ấm nước, lon lạnh & contrails)', href: 'p2-unit-01-changing-states.html?bai=3#ly-thuyet', keywords: '5dc condense condensation kettle steam tiny drops mirror cold can contrails clouds' },
    { cat: 'part-2', chId: 'p2-u01', path: '📗 Part 2 › Unit 5D: Changing states', title: '5Dd: Changing state (Đồ thị nóng chảy 0 °C & sôi 100 °C)', href: 'p2-unit-01-changing-states.html?bai=4#ly-thuyet', keywords: '5dd states reversible melt melting point 0 freeze freezing point room temperature 20 boiling point 100' },
    { cat: 'part-2', chId: 'p2-u01', path: '📗 Part 2 › Unit 5D: Changing states', title: '5De: The water cycle & Climate (Vòng tuần hoàn nước & Mưa địa hình)', href: 'p2-unit-01-changing-states.html?bai=5#ly-thuyet', keywords: '5de water cycle sea clouds rain snow hail river reservoir filter sewage climate mild mountains himalayas' },

    /* ===== PART 2 · UNIT 5E: EARTH, SUN AND MOON (p2-u02) ===== */
    { cat: 'part-2', chId: 'p2-u02', path: '📗 Part 2 › Unit 5E: Earth, Sun and Moon', title: '5Ea: The shape of the Earth (Bằng chứng Trái Đất hình cầu)', href: 'p2-unit-02-earth-sun-moon.html?bai=1#ly-thuyet', keywords: '5ea earth sphere observations evidence ship horizon shadows yuri gagarin' },
    { cat: 'part-2', chId: 'p2-u02', path: '📗 Part 2 › Unit 5E: Earth, Sun and Moon', title: '5Eb: The size of the Earth, Sun & Moon (Kích thước & khoảng cách)', href: 'p2-unit-02-earth-sun-moon.html?bai=2#ly-thuyet', keywords: '5eb size distance earth sun moon diameter 4000 13000 1400000 perspective' },
    { cat: 'part-2', chId: 'p2-u02', path: '📗 Part 2 › Unit 5E: Earth, Sun and Moon', title: '5Ec: What is moving?, Sunrise/Sunset & Sundials (Tự quay 24h & Đồng hồ Mặt Trời)', href: 'p2-unit-02-earth-sun-moon.html?bai=3#ly-thuyet', keywords: '5ec axis spin day night sunrise sunset east west sundial gnomon dial shadow' },
    { cat: 'part-2', chId: 'p2-u02', path: '📗 Part 2 › Unit 5E: Earth, Sun and Moon', title: '5Ed: Years & Seasons (Quỹ đạo 365¼ ngày, Năm nhuận & 4 mùa)', href: 'p2-unit-02-earth-sun-moon.html?bai=4#ly-thuyet', keywords: '5ed year orbit 365 leap year tilted axis north pole seasons summer winter uk australia' },
    { cat: 'part-2', chId: 'p2-u02', path: '📗 Part 2 › Unit 5E: Earth, Sun and Moon', title: '5Ee: The Moon (Quỹ đạo 28 ngày & Các pha Mặt Trăng)', href: 'p2-unit-02-earth-sun-moon.html?bai=5#ly-thuyet', keywords: '5ee moon orbit 28 days phases of the moon new moon full moon crescent reflects sunlight' },

    /* ===== PART 2 · UNIT 5F: CHANGING SOUNDS (p2-u03) ===== */
    { cat: 'part-2', chId: 'p2-u03', path: '📗 Part 2 › Unit 5F: Changing sounds', title: '5Fa: Making sounds & Animal sounds (Dao động tạo âm & Dây thanh âm)', href: 'p2-unit-03-changing-sounds.html?bai=1#ly-thuyet', keywords: '5fa vibrates vibrations loudspeaker larynx vocal cords animal sounds' },
    { cat: 'part-2', chId: 'p2-u03', path: '📗 Part 2 › Unit 5F: Changing sounds', title: '5Fb: Moving sounds (Truyền âm qua Rắn, Lỏng, Khí & Chân không)', href: 'p2-unit-03-changing-sounds.html?bai=2#ly-thuyet', keywords: '5fb moving sounds vibrations solids liquids gases speed of sound 6000 1500 330 space vacuum' },
    { cat: 'part-2', chId: 'p2-u03', path: '📗 Part 2 › Unit 5F: Changing sounds', title: '5Fc: Controlling noise, Soundproofing & Ears (Chống ồn & Cấu tạo tai)', href: 'p2-unit-03-changing-sounds.html?bai=3#ly-thuyet', keywords: '5fc absorb soundproofing ear plugs ear defenders pinna ear canal eardrum ear bones cochlea impulses auditory nerve' },
    { cat: 'part-2', chId: 'p2-u03', path: '📗 Part 2 › Unit 5F: Changing sounds', title: '5Fd: Changing sounds (Độ cao Pitch vs Độ to Loudness trên dây & trống)', href: 'p2-unit-03-changing-sounds.html?bai=4#ly-thuyet', keywords: '5fd pitch loudness drum skin guitar string length tightness thickness' },
    { cat: 'part-2', chId: 'p2-u03', path: '📗 Part 2 › Unit 5F: Changing sounds', title: '5Fe: Air sounds & Wind instruments (Cột không khí & Nhạc cụ hơi)', href: 'p2-unit-03-changing-sounds.html?bai=5#ly-thuyet', keywords: '5fe air column wind instruments bottles water level recorder flute trombone pan pipes' }
  ],

  crossLinks: {
    'p1-unit-01-keeping-healthy.html': { label: 'Mở tiếp: Unit 5B · Life cycles', href: 'p1-unit-02-life-cycles.html' },
    'p1-unit-02-life-cycles.html': { label: 'Mở tiếp: Unit 5C · Gases around us', href: 'p1-unit-03-gases-around-us.html' },
    'p1-unit-03-gases-around-us.html': { label: 'Sang Part 2: Unit 5D · Changing states', href: 'p2-unit-01-changing-states.html' },
    'p2-unit-01-changing-states.html': { label: 'Mở tiếp: Unit 5E · Earth, Sun and Moon', href: 'p2-unit-02-earth-sun-moon.html' },
    'p2-unit-02-earth-sun-moon.html': { label: 'Mở tiếp: Unit 5F · Changing sounds', href: 'p2-unit-03-changing-sounds.html' },
    'p2-unit-03-changing-sounds.html': { label: 'Về đích: 🏆 Đấu trường Tổng ôn 10đ', href: 'science-tong-quan-on-thi.html' }
  },

  /* Bộ Sưu Tập Đủ 43 Vật Phẩm Science 6 (Kho Báu 6A03 · v5.1 Pro · 0 Thẻ Chết) */
  vaultCatalog: [
    /* Unit 5A (7 vật phẩm) */
    { id: 'sci-u5a-l1', unit: 'Unit 5A', icon: '🍋', name: 'Quả Chanh Vàng của James Lind', rarity: 'common', desc: 'Cứu thủy thủ khỏi bệnh Scurvy nhờ Vitamin C.', hint: 'Hoàn thành 3/3 câu Lesson 1 (Unit 5A).', href: 'p1-unit-01-keeping-healthy.html?bai=1#ly-thuyet' },
    { id: 'sci-u5a-l2', unit: 'Unit 5A', icon: '❤️', name: 'Chiếc Bơm Tim Thép', rarity: 'common', desc: 'Bơm đều đặn 3 lít máu mỗi phút đi nuôi cơ thể.', hint: 'Hoàn thành 3/3 câu Lesson 2 (Unit 5A).', href: 'p1-unit-01-keeping-healthy.html?bai=2#ly-thuyet' },
    { id: 'sci-u5a-l3', unit: 'Unit 5A', icon: '⏱️', name: 'Đồng Hồ Bắt Mạch Siêu Tốc', rarity: 'common', desc: 'Đo chuẩn nhịp mạch bpm và làm Fair test công bằng.', hint: 'Hoàn thành 3/3 câu Lesson 3 (Unit 5A).', href: 'p1-unit-01-keeping-healthy.html?bai=3#ly-thuyet' },
    { id: 'sci-u5a-l4', unit: 'Unit 5A', icon: '💪', name: 'Cặp Cơ Đối Kháng', rarity: 'common', desc: 'Biceps và Triceps phối hợp kéo xương nhịp nhàng.', hint: 'Hoàn thành 3/3 câu Lesson 4 (Unit 5A).', href: 'p1-unit-01-keeping-healthy.html?bai=4#ly-thuyet' },
    { id: 'sci-u5a-l5', unit: 'Unit 5A', icon: '🛡️', name: 'Khiên An Toàn Y Khoa', rarity: 'common', desc: 'Phân biệt rạch ròi thuốc chữa bệnh với chất gây hại.', hint: 'Hoàn thành 3/3 câu Lesson 5 (Unit 5A).', href: 'p1-unit-01-keeping-healthy.html?bai=5#ly-thuyet' },
    { id: 'sci-u5a-lab', unit: 'Unit 5A', icon: '🩺', name: 'Ống Nghe Bác Sĩ Phòng Lab', rarity: 'rare', desc: 'Thử nghiệm xong Phòng Lab Tim mạch & Cơ cánh tay.', hint: 'Thử tương tác Phòng Lab SVG Unit 5A.', href: 'p1-unit-01-keeping-healthy.html#lab' },
    { id: 'sci-u5a-badge', unit: 'Unit 5A', icon: '🏆', name: 'Huy Chương Bác Sĩ Nhí 5A', rarity: 'epic', desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5A.', hint: 'Đạt từ 4/5 sao ở Quiz cuối Unit 5A.', href: 'p1-unit-01-keeping-healthy.html#quiz' },

    /* Unit 5B (7 vật phẩm) */
    { id: 'sci-u5b-l1', unit: 'Unit 5B', icon: '🍃', name: 'Hạt Bồ Công Anh Bay Gió', rarity: 'common', desc: 'Làm chủ 5 cách phát tán hạt thông minh của cây.', hint: 'Hoàn thành 3/3 câu Lesson 1 (Unit 5B).', href: 'p1-unit-02-life-cycles.html?bai=1#ly-thuyet' },
    { id: 'sci-u5b-l2', unit: 'Unit 5B', icon: '🌱', name: 'Mầm Đậu Thần Kỳ', rarity: 'common', desc: 'Nắm trọn điều kiện nước + ấm để hạt nảy mầm.', hint: 'Hoàn thành 3/3 câu Lesson 2 (Unit 5B).', href: 'p1-unit-02-life-cycles.html?bai=2#ly-thuyet' },
    { id: 'sci-u5b-l3', unit: 'Unit 5B', icon: '🐝', name: 'Ong Thụ Phấn Vàng', rarity: 'common', desc: 'Phân biệt rạch ròi Thụ phấn (Pollination) và Thụ tinh.', hint: 'Hoàn thành 3/3 câu Lesson 3 (Unit 5B).', href: 'p1-unit-02-life-cycles.html?bai=3#ly-thuyet' },
    { id: 'sci-u5b-l4', unit: 'Unit 5B', icon: '🍓', name: 'Nhánh Dâu Sinh Sôi', rarity: 'common', desc: 'Hiểu vòng đời thực vật và cách nhân giống không hạt.', hint: 'Hoàn thành 3/3 câu Lesson 4 (Unit 5B).', href: 'p1-unit-02-life-cycles.html?bai=4#ly-thuyet' },
    { id: 'sci-u5b-l5', unit: 'Unit 5B', icon: '🐼', name: 'Huy Hiệu Bảo Tồn Loài', rarity: 'common', desc: 'So sánh thời gian mang thai và bảo vệ loài sắp tuyệt chủng.', hint: 'Hoàn thành 3/3 câu Lesson 5 (Unit 5B).', href: 'p1-unit-02-life-cycles.html?bai=5#ly-thuyet' },
    { id: 'sci-u5b-lab', unit: 'Unit 5B', icon: '🔬', name: 'Kính Lúp Hoa Lá Phòng Lab', rarity: 'rare', desc: 'Thực hành xong Lab Hoa, Nảy mầm & Vòng đời.', hint: 'Thử tương tác Phòng Lab SVG Unit 5B.', href: 'p1-unit-02-life-cycles.html#lab' },
    { id: 'sci-u5b-badge', unit: 'Unit 5B', icon: '🌿', name: 'Huy Chương Nhà Thực Vật 5B', rarity: 'epic', desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5B.', hint: 'Đạt từ 4/5 sao ở Quiz cuối Unit 5B.', href: 'p1-unit-02-life-cycles.html#quiz' },

    /* Unit 5C (7 vật phẩm) */
    { id: 'sci-u5c-l1', unit: 'Unit 5C', icon: '🧊', name: 'Khối 3 Thể Vật Chất', rarity: 'common', desc: 'Phân biệt rắn, lỏng, khí chuẩn từng tính chất.', hint: 'Hoàn thành 3/3 câu Lesson 1 (Unit 5C).', href: 'p1-unit-03-gases-around-us.html?bai=1#ly-thuyet' },
    { id: 'sci-u5c-l2', unit: 'Unit 5C', icon: '⚖️', name: 'Chiếc Cân Không Khí', rarity: 'common', desc: 'Chứng minh không khí có khối lượng thật bằng cân bóng.', hint: 'Hoàn thành 3/3 câu Lesson 2 (Unit 5C).', href: 'p1-unit-03-gases-around-us.html?bai=2#ly-thuyet' },
    { id: 'sci-u5c-l3', unit: 'Unit 5C', icon: '💡', name: 'Bóng Đèn Khí Hiếm', rarity: 'common', desc: 'Nhận diện Nitơ, Oxy, Heli, CO₂ và khí đèn Neon.', hint: 'Hoàn thành 3/3 câu Lesson 3 (Unit 5C).', href: 'p1-unit-03-gases-around-us.html?bai=3#ly-thuyet' },
    { id: 'sci-u5c-l4', unit: 'Unit 5C', icon: '🌸', name: 'Lọ Hương Khuếch Tán', rarity: 'common', desc: 'Giải thích mùi hương lan khắp phòng và sự bay hơi.', hint: 'Hoàn thành 3/3 câu Lesson 4 (Unit 5C).', href: 'p1-unit-03-gases-around-us.html?bai=4#ly-thuyet' },
    { id: 'sci-u5c-l5', unit: 'Unit 5C', icon: '💉', name: 'Xy-lanh Nén Khí', rarity: 'common', desc: 'Biết vì sao chỉ chất khí mới nén gọn lại dễ dàng.', hint: 'Hoàn thành 3/3 câu Lesson 5 (Unit 5C).', href: 'p1-unit-03-gases-around-us.html?bai=5#ly-thuyet' },
    { id: 'sci-u5c-lab', unit: 'Unit 5C', icon: '🎈', name: 'Bóng Bay Phòng Lab', rarity: 'rare', desc: 'Thực hành xong Lab Xy-lanh 3 thể & Cân không khí.', hint: 'Thử tương tác Phòng Lab SVG Unit 5C.', href: 'p1-unit-03-gases-around-us.html#lab' },
    { id: 'sci-u5c-badge', unit: 'Unit 5C', icon: '⚗️', name: 'Huy Chương Nhà Hóa Học 5C', rarity: 'epic', desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5C.', hint: 'Đạt từ 4/5 sao ở Quiz cuối Unit 5C.', href: 'p1-unit-03-gases-around-us.html#quiz' },

    /* Unit 5D (7 vật phẩm) */
    { id: 'sci-u5d-l1', unit: 'Unit 5D', icon: '☀️', name: 'Tia Nắng Bay Hơi', rarity: 'common', desc: 'Hiểu vì sao vũng nước biến thành hơi và sơn mau khô.', hint: 'Hoàn thành 3/3 câu Lesson 1 (Unit 5D).', href: 'p2-unit-01-changing-states.html?bai=1#ly-thuyet' },
    { id: 'sci-u5d-l2', unit: 'Unit 5D', icon: '💨', name: 'Máy Sấy Siêu Tốc', rarity: 'common', desc: 'Làm chủ 4 yếu tố tăng tốc độ bay hơi (Fair test).', hint: 'Hoàn thành 3/3 câu Lesson 2 (Unit 5D).', href: 'p2-unit-01-changing-states.html?bai=2#ly-thuyet' },
    { id: 'sci-u5d-l3', unit: 'Unit 5D', icon: '🥤', name: 'Lon Nước Đọng Giọt', rarity: 'common', desc: 'Giải thích chuẩn sự ngưng tụ (Condensation) quanh ta.', hint: 'Hoàn thành 3/3 câu Lesson 3 (Unit 5D).', href: 'p2-unit-01-changing-states.html?bai=3#ly-thuyet' },
    { id: 'sci-u5d-l4', unit: 'Unit 5D', icon: '🌡️', name: 'Nhiệt Kế 0°–100°C', rarity: 'common', desc: 'Thuộc lòng 2 mốc nóng chảy 0 °C và sôi 100 °C của nước.', hint: 'Hoàn thành 3/3 câu Lesson 4 (Unit 5D).', href: 'p2-unit-01-changing-states.html?bai=4#ly-thuyet' },
    { id: 'sci-u5d-l5', unit: 'Unit 5D', icon: '🌧️', name: 'Đám Mây Vòng Nước', rarity: 'common', desc: 'Làm chủ vòng tuần hoàn nước và mưa sườn núi.', hint: 'Hoàn thành 3/3 câu Lesson 5 (Unit 5D).', href: 'p2-unit-01-changing-states.html?bai=5#ly-thuyet' },
    { id: 'sci-u5d-lab', unit: 'Unit 5D', icon: '🧪', name: 'Cốc Đun Chuyển Thể', rarity: 'rare', desc: 'Thực hành xong Lab Đồ thị nhiệt & Vòng nước.', hint: 'Thử tương tác Phòng Lab SVG Unit 5D.', href: 'p2-unit-01-changing-states.html#lab' },
    { id: 'sci-u5d-badge', unit: 'Unit 5D', icon: '💧', name: 'Huy Chương Chúa Tể Nước 5D', rarity: 'epic', desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5D.', hint: 'Đạt từ 4/5 sao ở Quiz cuối Unit 5D.', href: 'p2-unit-01-changing-states.html#quiz' },

    /* Unit 5E (7 vật phẩm) */
    { id: 'sci-u5e-l1', unit: 'Unit 5E', icon: '🌍', name: 'Quả Địa Cầu Tròn', rarity: 'common', desc: 'Biết đủ bằng chứng chứng minh Trái Đất hình cầu.', hint: 'Hoàn thành 3/3 câu Lesson 1 (Unit 5E).', href: 'p2-unit-02-earth-sun-moon.html?bai=1#ly-thuyet' },
    { id: 'sci-u5e-l2', unit: 'Unit 5E', icon: '📏', name: 'Thước Đo Vũ Trụ', rarity: 'common', desc: 'Nắm chuẩn tỉ lệ kích thước Mặt Trời – Trái Đất – Mặt Trăng.', hint: 'Hoàn thành 3/3 câu Lesson 2 (Unit 5E).', href: 'p2-unit-02-earth-sun-moon.html?bai=2#ly-thuyet' },
    { id: 'sci-u5e-l3', unit: 'Unit 5E', icon: '🕰️', name: 'Đồng Hồ Mặt Trời', rarity: 'common', desc: 'Giải thích ngày đêm 24h và cách đọc bóng nắng Sundial.', hint: 'Hoàn thành 3/3 câu Lesson 3 (Unit 5E).', href: 'p2-unit-02-earth-sun-moon.html?bai=3#ly-thuyet' },
    { id: 'sci-u5e-l4', unit: 'Unit 5E', icon: '🍂', name: 'La Bàn 4 Mùa', rarity: 'common', desc: 'Hiểu quỹ đạo 365¼ ngày, năm nhuận và trục nghiêng tạo 4 mùa.', hint: 'Hoàn thành 3/3 câu Lesson 4 (Unit 5E).', href: 'p2-unit-02-earth-sun-moon.html?bai=4#ly-thuyet' },
    { id: 'sci-u5e-l5', unit: 'Unit 5E', icon: '🌗', name: 'Bản Đồ Pha Mặt Trăng', rarity: 'common', desc: 'Đọc vị chu kỳ 28 ngày và các pha Trăng phản chiếu ánh nắng.', hint: 'Hoàn thành 3/3 câu Lesson 5 (Unit 5E).', href: 'p2-unit-02-earth-sun-moon.html?bai=5#ly-thuyet' },
    { id: 'sci-u5e-lab', unit: 'Unit 5E', icon: '🛰️', name: 'Trạm Quỹ Đạo Phòng Lab', rarity: 'rare', desc: 'Thực hành xong Lab Quỹ đạo, Bóng nắng & Pha Trăng.', hint: 'Thử tương tác Phòng Lab SVG Unit 5E.', href: 'p2-unit-02-earth-sun-moon.html#lab' },
    { id: 'sci-u5e-badge', unit: 'Unit 5E', icon: '🔭', name: 'Huy Chương Phi Hành Gia 5E', rarity: 'epic', desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5E.', hint: 'Đạt từ 4/5 sao ở Quiz cuối Unit 5E.', href: 'p2-unit-02-earth-sun-moon.html#quiz' },

    /* Unit 5F (7 vật phẩm) */
    { id: 'sci-u5f-l1', unit: 'Unit 5F', icon: '🔊', name: 'Loa Rung Sóng Âm', rarity: 'common', desc: 'Mọi âm thanh đều sinh ra từ vật đang rung (vibrates).', hint: 'Hoàn thành 3/3 câu Lesson 1 (Unit 5F).', href: 'p2-unit-03-changing-sounds.html?bai=1#ly-thuyet' },
    { id: 'sci-u5f-l2', unit: 'Unit 5F', icon: '🚀', name: 'Khiên Chân Không Vũ Trụ', rarity: 'common', desc: 'Âm truyền nhanh nhất trong rắn và tắt hẳn ở chân không.', hint: 'Hoàn thành 3/3 câu Lesson 2 (Unit 5F).', href: 'p2-unit-03-changing-sounds.html?bai=2#ly-thuyet' },
    { id: 'sci-u5f-l3', unit: 'Unit 5F', icon: '🎧', name: 'Tai Nghe Chống Ồn', rarity: 'common', desc: 'Thuộc đường đi âm thanh trong tai và vật liệu tiêu âm.', hint: 'Hoàn thành 3/3 câu Lesson 3 (Unit 5F).', href: 'p2-unit-03-changing-sounds.html?bai=3#ly-thuyet' },
    { id: 'sci-u5f-l4', unit: 'Unit 5F', icon: '🎸', name: 'Phím Đàn Đổi Cao Độ', rarity: 'common', desc: 'Phân biệt Pitch với Loudness trên dây ngắn–căng–mảnh.', hint: 'Hoàn thành 3/3 câu Lesson 4 (Unit 5F).', href: 'p2-unit-03-changing-sounds.html?bai=4#ly-thuyet' },
    { id: 'sci-u5f-l5', unit: 'Unit 5F', icon: '🪈', name: 'Sáo Cột Không Khí', rarity: 'common', desc: 'Cột khí càng ngắn rung càng nhanh → âm càng cao!', hint: 'Hoàn thành 3/3 câu Lesson 5 (Unit 5F).', href: 'p2-unit-03-changing-sounds.html?bai=5#ly-thuyet' },
    { id: 'sci-u5f-lab', unit: 'Unit 5F', icon: '🎵', name: 'Phòng Thu Sóng Âm', rarity: 'rare', desc: 'Thực hành xong Lab Đàn Guitar & 5 Chai Nước.', hint: 'Thử tương tác Phòng Lab SVG Unit 5F.', href: 'p2-unit-03-changing-sounds.html#lab' },
    { id: 'sci-u5f-badge', unit: 'Unit 5F', icon: '🎼', name: 'Huy Chương Nhạc Sĩ Vật Lí 5F', rarity: 'epic', desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5F.', hint: 'Đạt từ 4/5 sao ở Quiz cuối Unit 5F.', href: 'p2-unit-03-changing-sounds.html#quiz' },

    /* Đấu trường Tổng ôn (1 Vương miện Huyền thoại) */
    { id: 'sci-crown', unit: '🏆 Tổng ôn', icon: '👑', name: 'Vương Miện Khoa Học 6A03', rarity: 'epic', desc: 'Chinh phục Đấu trường Tổng ôn Science 6 (≥ 9 điểm Thi thử)!', hint: 'Đạt từ 9/10 điểm ở Phòng Thi Thử 20 câu Đấu trường Tổng ôn.', href: 'science-tong-quan-on-thi.html#thi-thu' }
  ],

  autoCollapsePages: [],
  legacyHashMap: {}
};
