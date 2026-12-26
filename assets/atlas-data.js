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

  /* Bộ Sưu Tập Vật Phẩm Science 6 (Kho Báu 6A03 · v5.0) */
  vaultCatalog: [
    { id: 'sci-u5a-l1', icon: '🍋', name: 'Quả Chanh Vàng của James Lind', rarity: 'common', desc: 'Cứu thủy thủ khỏi bệnh Scurvy nhờ Vitamin C.', hint: 'Hoàn thành 3/3 câu Lesson 1 (Unit 5A) để mở khóa!' },
    { id: 'sci-u5a-l2', icon: '❤️', name: 'Chiếc Bơm Tim Thép', rarity: 'common', desc: 'Bơm đều đặn 3 lít máu mỗi phút đi nuôi cơ thể.', hint: 'Hoàn thành 3/3 câu Lesson 2 (Unit 5A) để mở khóa!' },
    { id: 'sci-u5a-l3', icon: '⏱️', name: 'Đồng Hồ Bắt Mạch Siêu Tốc', rarity: 'common', desc: 'Đo chuẩn nhịp mạch bpm và làm Fair test cực công bằng.', hint: 'Hoàn thành 3/3 câu Lesson 3 (Unit 5A) để mở khóa!' },
    { id: 'sci-u5a-l4', icon: '💪', name: 'Cặp Cơ Đối Kháng', rarity: 'common', desc: 'Biceps và Triceps phối hợp kéo xương nhịp nhàng.', hint: 'Hoàn thành 3/3 câu Lesson 4 (Unit 5A) để mở khóa!' },
    { id: 'sci-u5a-l5', icon: '🛡️', name: 'Khiên An Toàn Y Khoa', rarity: 'common', desc: 'Phân biệt rạch ròi thuốc chữa bệnh với chất gây hại.', hint: 'Hoàn thành 3/3 câu Lesson 5 (Unit 5A) để mở khóa!' },
    { id: 'sci-u5a-lab', icon: '🩺', name: 'Ống Nghe Bác Sĩ Phòng Lab', rarity: 'rare', desc: 'Hoàn thành thí nghiệm Tim mạch & Cơ cánh tay Unit 5A.', hint: 'Vào Phòng Lab SVG Unit 5A và thử tương tác để mở khóa!' },
    { id: 'sci-u5a-badge', icon: '🏆', name: 'Huy Chương Bác Sĩ Nhí 5A', rarity: 'epic', desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5A.', hint: 'Đạt từ 4/5 sao ở Thử thách cuối Unit 5A để mở khóa!' },
    { id: 'sci-u5b-badge', icon: '🌱', name: 'Hạt Mầm Thần Kỳ 5B', rarity: 'rare', desc: 'Làm chủ vòng đời thực vật và động vật Unit 5B.', hint: 'Đạt từ 4/5 sao ở Thử thách cuối Unit 5B để mở khóa!' },
    { id: 'sci-u5c-badge', icon: '🎈', name: 'Cân Không Khí 5C', rarity: 'rare', desc: 'Chứng minh không khí có khối lượng và 3 thể vật chất.', hint: 'Đạt từ 4/5 sao ở Thử thách cuối Unit 5C để mở khóa!' },
    { id: 'sci-u5d-badge', icon: '💧', name: 'Đám Mây Vòng Nước 5D', rarity: 'rare', desc: 'Làm chủ bay hơi, ngưng tụ và vòng tuần hoàn nước.', hint: 'Đạt từ 4/5 sao ở Thử thách cuối Unit 5D để mở khóa!' },
    { id: 'sci-u5e-badge', icon: '🔭', name: 'Kính Thiên Văn 5E', rarity: 'epic', desc: 'Khám phá Trái Đất, Mặt Trời và 8 pha Mặt Trăng.', hint: 'Đạt từ 4/5 sao ở Thử thách cuối Unit 5E để mở khóa!' },
    { id: 'sci-u5f-badge', icon: '🎸', name: 'Dây Đàn Siêu Âm 5F', rarity: 'epic', desc: 'Điều khiển độ cao Pitch và cột không khí tạo nhạc.', hint: 'Đạt từ 4/5 sao ở Thử thách cuối Unit 5F để mở khóa!' }
  ],

  autoCollapsePages: [],
  legacyHashMap: {}
};
