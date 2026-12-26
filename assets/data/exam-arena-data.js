/**
 * assets/data/exam-arena-data.js — Kho dữ liệu Đấu trường Tổng ôn Song ngữ Science 6 (Lớp 6A03)
 * Bao gồm:
 *  - 6 Nguyên lý gốc 6 Units (5A–5F, Song ngữ VI–EN)
 *  - 30 câu Đấu Phản xạ 60 giây (5 câu / Unit 5A–5F)
 *  - 36 Flashcard Thuật ngữ Anh–Việt chuẩn Glossary SGK (6 từ / Unit 5A–5F)
 *  - 18 dòng Bảng Ma trận Che ô (9 Part 1 + 9 Part 2)
 *  - 12 câu Tự luận & Giải thích Khoa học Trọng tâm (2 câu / Unit 5A–5F)
 *  - 20 câu Phòng Thi Thử Song ngữ (10 Part 1 + 10 Part 2, thang 10)
 */
window.SCIENCE6_EXAM_ARENA = {
  corePrinciples: [
    {
      unit: '5A',
      part: 'Part 1',
      branch: 'Biology',
      title: 'Unit 5A · Keeping healthy',
      href: 'p1-unit-01-keeping-healthy.html',
      accent: 'var(--sci-part1)',
      vi: 'Cơ thể khỏe mạnh nhờ ăn đủ nhóm chất (balanced diet), tim bơm máu qua động mạch và tĩnh mạch nuôi cặp cơ đối kháng vận động, và tránh xa thuốc lá, rượu bia.',
      en: 'Staying healthy needs a balanced diet, a strong heart pumping blood to working muscles during exercise, and avoiding harmful drugs.'
    },
    {
      unit: '5B',
      part: 'Part 1',
      branch: 'Biology',
      title: 'Unit 5B · Life cycles',
      href: 'p1-unit-02-life-cycles.html',
      accent: 'var(--sci-part1)',
      vi: 'Mọi sinh vật đều đi qua vòng đời khép kín gồm lớn lên và sinh sản (reproduce) để duy trì loài và tránh tuyệt chủng (extinction); hạt nảy mầm chỉ cần nước và ấm.',
      en: 'All living things follow a life cycle of growth and reproduction to survive and avoid extinction; seeds need only water and warmth to germinate.'
    },
    {
      unit: '5C',
      part: 'Part 1',
      branch: 'Chemistry',
      title: 'Unit 5C · Gases around us',
      href: 'p1-unit-03-gases-around-us.html',
      accent: 'var(--sci-lab)',
      vi: 'Chất khí tuy vô hình nhưng là vật chất có khối lượng (mass), chiếm không gian, chảy lan đầy bình chứa và là thể duy nhất dễ bị nén nhỏ thể tích (squashed).',
      en: 'Gases are real matter with mass: unlike solids and liquids, they spread to fill any container and can be squashed easily.'
    },
    {
      unit: '5D',
      part: 'Part 2',
      branch: 'Chemistry',
      title: 'Unit 5D · Changing states',
      href: 'p2-unit-01-changing-states.html',
      accent: 'var(--sci-part2)',
      vi: 'Đun nóng hay làm lạnh giúp nước chuyển thể thuận nghịch tại 0 °C (nóng chảy / đông đặc) và 100 °C (sôi), vận hành vòng tuần hoàn nước (water cycle) không ngừng.',
      en: 'Heating and cooling cause reversible state changes at 0 degrees Celsius and 100 degrees Celsius, driving the Earths water cycle.'
    },
    {
      unit: '5E',
      part: 'Part 2',
      branch: 'Physics',
      title: 'Unit 5E · Earth, Sun and Moon',
      href: 'p2-unit-02-earth-sun-moon.html',
      accent: 'var(--sci-exam)',
      vi: 'Trái Đất hình cầu tự quay quanh trục nghiêng mỗi 24 giờ tạo ngày đêm, quay quanh Mặt Trời 365 ngày rưỡi phần tư tạo năm và 4 mùa; Mặt Trăng quay quanh Trái Đất 28 ngày tạo các pha.',
      en: 'The spherical Earth spins on a tilted axis every 24 hours for day and night, orbits the Sun in 365 and a quarter days for seasons, while the Moon orbits Earth every 28 days.'
    },
    {
      unit: '5F',
      part: 'Part 2',
      branch: 'Physics',
      title: 'Unit 5F · Changing sounds',
      href: 'p2-unit-03-changing-sounds.html',
      accent: 'var(--sci-exam)',
      vi: 'Mọi âm thanh sinh ra từ vật dao động (vibrations), truyền nhanh nhất trong chất rắn và không truyền qua chân không; vật dao động càng ngắn, căng, mảnh thì độ cao (pitch) càng cao.',
      en: 'All sounds come from vibrations travelling fastest through solids and never through space; shorter, tighter, thinner vibrators make a higher pitch.'
    }
  ],

  /* ===== 30 CÂU ĐẤU PHẢN XẠ 60 GIÂY (5 CÂU / UNIT 5A–5F) ===== */
  sprintQuestions: [
    /* Unit 5A */
    {
      id: 'sp01', unit: '5A',
      q: 'Which blood vessels carry blood AWAY from the heart? (Mạch nào đưa máu đi KHỎI tim?)',
      options: ['Arteries (Động mạch)', 'Veins (Tĩnh mạch)', 'Muscles (Cơ bắp)', 'Ribs (Xương sườn)'],
      ans: 0,
      explain: 'Mẹo A–A: Arteries carry blood Away from the heart; Veins bring blood back to the heart.'
    },
    {
      id: 'sp02', unit: '5A',
      q: 'Which food group is mainly needed for GROWTH and repair? (Nhóm chất giúp lớn lên?)',
      options: ['Fibre (Chất xơ)', 'Proteins (Chất đạm)', 'Sugar (Đường)', 'Water (Nước)'],
      ans: 1,
      explain: 'Proteins help you grow; carbohydrates and fats give you energy; fibre keeps your insides healthy.'
    },
    {
      id: 'sp03', unit: '5A',
      q: 'What causes SCURVY in sailors on long voyages? (Nguyên nhân gây bệnh Scurvy?)',
      options: ['Too much calcium', 'Lack of vitamin C', 'Lack of exercise', 'Breathing nitrogen'],
      ans: 1,
      explain: 'James Lind chứng minh thiếu vitamin C (có trong cam, chanh) gây chảy máu lợi, rụng răng (scurvy).'
    },
    {
      id: 'sp04', unit: '5A',
      q: 'When you lift your lower arm, what happens to the BICEPS and TRICEPS?',
      options: ['Biceps contracts, triceps relaxes', 'Biceps relaxes, triceps contracts', 'Both muscles push the bone', 'Both muscles relax'],
      ans: 0,
      explain: 'Cơ chỉ biết co kéo (contract), không biết đẩy: nâng cẳng tay thì biceps co ngắn lại, triceps giãn dài ra.'
    },
    {
      id: 'sp05', unit: '5A',
      q: 'In cigarette smoke, which chemical makes smoking ADDICTIVE, and which causes LUNG CANCER?',
      options: ['Tar is addictive; nicotine causes cancer', 'Nicotine is addictive; tar causes lung cancer', 'Oxygen is addictive; carbon dioxide causes cancer', 'Both are harmless medicines'],
      ans: 1,
      explain: 'Nicotine là chất gây nghiện (addictive drug); còn nhựa đen tar mới gây ung thư phổi (lung cancer).'
    },

    /* Unit 5B */
    {
      id: 'sp06', unit: '5B',
      q: 'What TWO conditions does a seed need to GERMINATE? (Hạt cần 2 điều kiện nào để nảy mầm?)',
      options: ['Light and soil', 'Water and warmth', 'Soil and fertiliser', 'Wind and nectar'],
      ans: 1,
      explain: 'Bẫy kinh điển! Hạt đã có sẵn chất dự trữ nên nảy mầm chỉ cần Water + Warmth (chưa cần ánh sáng hay đất).'
    },
    {
      id: 'sp07', unit: '5B',
      q: 'What is POLLINATION? (Thụ phấn là quá trình nào?)',
      options: ['A seed starting to grow', 'Pollen grains landing on a stigma', 'A fruit bursting open', 'Pollen joining with an ovum'],
      ans: 1,
      explain: 'Pollination = hạt phấn đậu lên đầu nhụy (stigma). Khi hạt phấn hợp nhất với noãn (ovum) mới là Fertilisation!'
    },
    {
      id: 'sp08', unit: '5B',
      q: 'Which two parts make up the male organ of a flower (STAMEN)?',
      options: ['Stigma and style', 'Anther and filament', 'Petal and sepal', 'Ovary and ovum'],
      ans: 1,
      explain: 'Nhị hoa (stamen) = bao phấn (anther) + chỉ nhị (filament). Nhụy hoa (carpel) = stigma + style + ovary.'
    },
    {
      id: 'sp09', unit: '5B',
      q: 'Strawberry plants can reproduce without seeds by growing little shoots along the soil called...',
      options: ['Pollen tubes', 'Runners (Thân bò)', 'Sepals', 'Seeds'],
      ans: 1,
      explain: 'Dâu tây (strawberry) sinh sản không cần hạt bằng thân bò (runners) mọc sát đất.'
    },
    {
      id: 'sp10', unit: '5B',
      q: 'What does GESTATION TIME mean? (Thuật ngữ gestation time nghĩa là gì?)',
      options: ['Time a seed takes to germinate', 'The scientific word for pregnancy', 'How long an animal lives', 'Time a flower stays open'],
      ans: 1,
      explain: 'Gestation time là thuật ngữ khoa học chỉ thời gian mang thai (pregnancy) của động vật có vú.'
    },

    /* Unit 5C */
    {
      id: 'sp11', unit: '5C',
      q: 'Which state of matter is the ONLY one that can be SQUASHED easily into a smaller volume?',
      options: ['Solid (Chất rắn)', 'Liquid (Chất lỏng)', 'Gas (Chất khí)', 'All three states'],
      ans: 2,
      explain: 'Chỉ có chất khí (gas) mới dễ bị nén nhỏ thể tích (squashed); chất rắn và chất lỏng giữ nguyên thể tích.'
    },
    {
      id: 'sp12', unit: '5C',
      q: 'Which gas makes up the BIGGEST part of the air around us (~78%)?',
      options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'],
      ans: 2,
      explain: 'Bẫy hay sai! Nitrogen (nitơ) chiếm khoảng 78% không khí, nhiều hơn hẳn oxygen (~21%).'
    },
    {
      id: 'sp13', unit: '5C',
      q: 'How can you prove with EVIDENCE that air has MASS? (Cách chứng minh không khí có khối lượng?)',
      options: ['Look closely at an empty cup', 'Weigh a ball on a balance before and after pumping air in', 'Listen to the wind blowing', 'Freeze water into ice'],
      ans: 1,
      explain: 'Cân quả bóng trước và sau khi bơm căng bằng balance: khối lượng tăng (1 L không khí nặng khoảng 1,22 g).'
    },
    {
      id: 'sp14', unit: '5C',
      q: 'Which gas is a POISONOUS gas that you CANNOT see or smell, made by faulty gas boilers?',
      options: ['Argon', 'Neon', 'Carbon monoxide', 'Helium'],
      ans: 2,
      explain: 'Carbon monoxide là khí độc không màu, không mùi sinh ra từ lò/bếp ga bảo trì kém; cần thiết bị báo khí để phát hiện.'
    },
    {
      id: 'sp15', unit: '5C',
      q: 'When you pour a LIQUID from a tall bottle into a wide bowl, what changes and what stays the same?',
      options: ['Shape changes; volume stays the same', 'Volume changes; shape stays the same', 'Both shape and volume change', 'Neither changes'],
      ans: 0,
      explain: 'Chất lỏng chảy được nên đổi hình dạng (shape) theo vật chứa, nhưng giữ nguyên thể tích (keeps its volume).'
    },

    /* Unit 5D */
    {
      id: 'sp16', unit: '5D',
      q: 'What is WATER VAPOUR? (Hơi nước water vapour ở thể nào?)',
      options: ['White misty droplets you can see', 'An invisible gas', 'Tiny pieces of solid ice', 'Liquid water inside a puddle'],
      ans: 1,
      explain: 'Water vapour là nước ở thể khí VÔ HÌNH. Đám khói trắng hay mây mà mắt nhìn thấy là các giọt nước lỏng li ti đã ngưng tụ!'
    },
    {
      id: 'sp17', unit: '5D',
      q: 'At what temperatures do pure ice MELT and pure liquid water BOIL?',
      options: ['Melts at 10 °C, boils at 90 °C', 'Melts at 0 °C, boils at 100 °C', 'Melts at 20 °C, boils at 120 °C', 'Melts at 0 °C, boils at 80 °C'],
      ans: 1,
      explain: 'Nước tinh khiết nóng chảy/đông đặc tại 0 °C và sôi tại 100 °C; nhiệt độ giữ phẳng ngang trong suốt quá trình chuyển thể.'
    },
    {
      id: 'sp18', unit: '5D',
      q: 'Why do tiny water drops form on the OUTSIDE of a cold drink can? (Giọt nước ngoài lon lạnh từ đâu ra?)',
      options: ['Water leaks through the metal', 'Water vapour in the air condenses on the cold surface', 'The ice melts through the can', 'The liquid evaporates outwards'],
      ans: 1,
      explain: 'Hơi nước (water vapour) trong không khí gặp vỏ lon lạnh thì ngưng tụ (condenses) thành giọt nước lỏng.'
    },
    {
      id: 'sp19', unit: '5D',
      q: 'Which set of conditions makes wet clothes EVAPORATE the FASTEST?',
      options: ['Cold, still air, folded tightly', 'Warm, windy, spread out wide', 'Cold, windy, folded tightly', 'Warm, still air, rolled in a ball'],
      ans: 1,
      explain: 'Bay hơi nhanh nhất khi nhiệt độ cao (warm), có gió (windy) và diện tích bề mặt rộng (spread out).'
    },
    {
      id: 'sp20', unit: '5D',
      q: 'In the WATER CYCLE, what happens right after water vapour rises high and cools down?',
      options: ['It melts into ice', 'It condenses into tiny liquid droplets forming clouds', 'It turns into nitrogen gas', 'It boils immediately'],
      ans: 1,
      explain: 'Hơi nước bay lên cao gặp lạnh sẽ ngưng tụ (condenses) thành hàng tỉ giọt nước li ti tạo nên mây (clouds).'
    },

    /* Unit 5E */
    {
      id: 'sp21', unit: '5E',
      q: 'What causes DAY and NIGHT on Earth? (Nguyên nhân tạo ra ngày và đêm?)',
      options: ['The Sun orbiting the Earth every 24 hours', 'The Earth spinning on its axis every 24 hours', 'The Moon blocking the Sun', 'The Earth orbiting the Sun once a day'],
      ans: 1,
      explain: 'Mặt Trời không chạy quanh Trái Đất; chính Trái Đất tự quay quanh trục (spins on its axis) mỗi 24 giờ tạo ra ngày và đêm.'
    },
    {
      id: 'sp22', unit: '5E',
      q: 'Why does the UK have SUMMER when Australia has WINTER?',
      options: ['The Earth is much closer to the Sun in July', 'The Earths axis is tilted', 'The Moon heats the Northern Hemisphere', 'The Sun shrinks in December'],
      ans: 1,
      explain: 'Trục Trái Đất nghiêng (tilted axis) làm nửa cầu hướng về Mặt Trời đón ánh sáng cao hơn và ngày dài hơn → mùa Hè.'
    },
    {
      id: 'sp23', unit: '5E',
      q: 'How long does it take the Earth to ORBIT the Sun once, and why do we have a LEAP YEAR?',
      options: ['28 days; extra day every 2 years', '365 and a quarter days; 4 quarters make 1 extra day every 4 years', '24 hours; extra hour every week', '360 days; 5 extra days every year'],
      ans: 1,
      explain: '1 vòng quỹ đạo mất 365¼ ngày; sau 4 năm gom đủ 4 lần ¼ ngày thành 1 ngày nhuận (leap year 366 ngày).'
    },
    {
      id: 'sp24', unit: '5E',
      q: 'How long does the Moon take to orbit the Earth once, creating all PHASES OF THE MOON?',
      options: ['24 hours', 'About 28 days', '365 days', '7 days'],
      ans: 1,
      explain: 'Mặt Trăng phản chiếu ánh sáng Mặt Trời và quay quanh Trái Đất khoảng 28 ngày 1 vòng, tạo đủ các pha từ New Moon đến Full Moon.'
    },
    {
      id: 'sp25', unit: '5E',
      q: 'What is the central stick that casts a shadow on a SUNDIAL called?',
      options: ['Horizon', 'Gnomon (Kim đổ bóng)', 'Orbit', 'Dial'],
      ans: 1,
      explain: 'Gnomon là thanh/kim ở giữa đồng hồ mặt trời dùng để đổ bóng lên mặt chia giờ (dial).'
    },

    /* Unit 5F */
    {
      id: 'sp26', unit: '5F',
      q: 'How are ALL sounds made? (Mọi âm thanh đều được tạo ra như thế nào?)',
      options: ['By objects vibrating backwards and forwards', 'By heating up water', 'By spinning in a vacuum', 'By reflecting sunlight'],
      ans: 0,
      explain: 'Mọi âm thanh đều phát sinh từ vật dao động qua lại (vibrations), như dây đàn hay dây thanh âm (vocal cords).'
    },
    {
      id: 'sp27', unit: '5F',
      q: 'Through which medium does sound travel FASTEST, and where can sound NOT travel at all?',
      options: ['Fastest in gases; not in solids', 'Fastest in solids (~6000 m/s); not in space (vacuum)', 'Fastest in space; not in liquids', 'Same speed everywhere'],
      ans: 1,
      explain: 'Tốc độ truyền âm: Rắn (~6000 m/s) > Lỏng (~1500 m/s) > Khí (~330 m/s). Chân không vũ trụ (space) không có vật chất nên không truyền âm.'
    },
    {
      id: 'sp28', unit: '5F',
      q: 'If you pluck the SAME guitar string HARDER, what changes?',
      options: ['The pitch becomes higher', 'The sound becomes LOUDER, pitch stays the same', 'The string becomes shorter', 'The pitch becomes lower'],
      ans: 1,
      explain: 'Bẫy kinh điển! Gảy mạnh hơn chỉ làm tăng độ to (loudness), KHÔNG làm thay đổi độ cao (pitch)!'
    },
    {
      id: 'sp29', unit: '5F',
      q: 'You BLOW across the top of two identical bottles: Bottle A has MORE water than Bottle B. Which makes a HIGHER pitch?',
      options: ['Bottle A (more water = shorter air column)', 'Bottle B (less water = longer air column)', 'Both make the exact same pitch', 'Neither makes a sound'],
      ans: 0,
      explain: 'Khi THỔI ngang miệng chai, phần dao động là cột khí (air column) phía trên mặt nước. Nhiều nước → cột khí ngắn → âm CAO hơn!'
    },
    {
      id: 'sp30', unit: '5F',
      q: 'Inside the ear, which part turns vibrations into electrical signals (IMPULSES) sent to the brain?',
      options: ['Pinna', 'Eardrum', 'Cochlea (Ốc tai)', 'Ear canal'],
      ans: 2,
      explain: 'Thứ tự nghe: Pinna → Ear canal → Eardrum → Ear bones → Cochlea (tạo xung điện impulses) → Auditory nerve → Brain.'
    }
  ],

  /* ===== 36 FLASHCARD THUẬT NGỮ ANH–VIỆT CHUẨN GLOSSARY (6 TỪ / UNIT) ===== */
  flashcards: [
    /* Unit 5A (6) */
    {
      id: 'fc01', unit: '5A', part: 'part-1',
      term: 'balanced diet', pron: '',
      vi: 'Chế độ ăn cân bằng',
      principle: 'Ăn đa dạng đủ các nhóm chất (carbohydrates, proteins, fat, fibre, vitamins & minerals) mà không ăn quá nhiều riêng một nhóm nào.',
      example: 'Bữa cơm có cơm (starch), thịt cá (protein), rau xanh (fibre & vitamins) và ít dầu mỡ.',
      ttsEn: 'Balanced diet. Eating a wide range of foods to give you all the food groups you need without having too much of any one food group.',
      ttsVi: 'Chế độ ăn cân bằng là ăn đa dạng đủ các nhóm chất dinh dưỡng mà không ăn quá nhiều một nhóm nào.'
    },
    {
      id: 'fc02', unit: '5A', part: 'part-1',
      term: 'carbohydrate', pron: '(car-bO-hy-drate)',
      vi: 'Chất bột đường (đường & tinh bột)',
      principle: 'Nhóm chất dinh dưỡng cung cấp năng lượng chính cho cơ thể, gồm 2 loại là sugar (đường) và starch (tinh bột).',
      example: 'Cơm, bánh mì, khoai tây giàu starch; trái cây ngọt chứa sugar.',
      ttsEn: 'Carbohydrate. A food group that gives you energy. There are two types of carbohydrate, sugar and starch.',
      ttsVi: 'Chất bột đường là nhóm chất cung cấp năng lượng cho cơ thể, gồm hai loại là đường và tinh bột.'
    },
    {
      id: 'fc03', unit: '5A', part: 'part-1',
      term: 'artery', pron: '',
      vi: 'Động mạch',
      principle: 'Mạch máu đưa máu ĐI KHỎI tim tới các cơ quan. Mẹo nhớ: A trong Artery = Away from heart.',
      example: 'Động mạch vành (coronary artery) cấp máu nuôi chính cơ tim.',
      ttsEn: 'Artery. A blood vessel carrying blood away from your heart.',
      ttsVi: 'Động mạch là mạch máu đưa máu từ tim đi nuôi cơ thể. Nhớ chữ A là Away.'
    },
    {
      id: 'fc04', unit: '5A', part: 'part-1',
      term: 'vein', pron: '(vane)',
      vi: 'Tĩnh mạch',
      principle: 'Mạch máu đưa máu TRỞ VỀ tim. Bác sĩ có thể lấy đoạn tĩnh mạch ghép làm cầu nối trong phẫu thuật heart bypass.',
      example: 'Máu sau khi nuôi cơ bắp quay ngược về tim theo các veins.',
      ttsEn: 'Vein. A blood vessel carrying blood towards your heart.',
      ttsVi: 'Tĩnh mạch là mạch máu đưa máu trở về tim.'
    },
    {
      id: 'fc05', unit: '5A', part: 'part-1',
      term: 'biceps', pron: '(bye-seps)',
      vi: 'Cơ nhị đầu (bắp tay trước)',
      principle: 'Cơ ở mặt trước cánh tay trên; khi biceps co ngắn (contracts) và triceps giãn ra (relaxes), cẳng tay được nâng lên.',
      example: 'Khi Khải gập tay nhấc cặp sách, cơ biceps phồng lên rõ rệt.',
      ttsEn: 'Biceps. A muscle in your upper arm which contracts to lift your lower arm.',
      ttsVi: 'Cơ nhị đầu ở mặt trước cánh tay trên, co lại để nâng cẳng tay lên.'
    },
    {
      id: 'fc06', unit: '5A', part: 'part-1',
      term: 'nicotine', pron: '(nick-O-teen)',
      vi: 'Nicotin (chất gây nghiện trong thuốc lá)',
      principle: 'Chất gây nghiện (addictive drug) có trong khói thuốc lá; khác với nhựa đen tar (thủ phạm gây ung thư phổi).',
      example: 'Người hút thuốc khó bỏ vì nicotine làm cơ thể bị lệ thuộc.',
      ttsEn: 'Nicotine. An addictive drug in cigarettes.',
      ttsVi: 'Nicotin là chất gây nghiện có trong thuốc lá, khiến người hút rất khó từ bỏ.'
    },

    /* Unit 5B (6) */
    {
      id: 'fc07', unit: '5B', part: 'part-1',
      term: 'germination', pron: '(jer-min-ay-shun)',
      vi: 'Sự nảy mầm',
      principle: 'Quá trình hạt bắt đầu mọc rễ và chồi non; hạt nảy mầm chỉ cần nước (water) và nhiệt độ ấm (warmth), chưa cần ánh sáng.',
      example: 'Hạt đậu đặt trên bông ẩm trong phòng ấm sẽ nảy mầm ngay cả trong tủ tối.',
      ttsEn: 'Germination. When a seed starts to grow. Seeds need water and warmth to germinate.',
      ttsVi: 'Sự nảy mầm là khi hạt bắt đầu mọc thành cây. Hạt chỉ cần nước và độ ấm để nảy mầm.'
    },
    {
      id: 'fc08', unit: '5B', part: 'part-1',
      term: 'seed dispersal', pron: '(diss-per-sal)',
      vi: 'Sự phát tán hạt',
      principle: 'Quả mang hạt đi xa cây mẹ nhờ gió (wind), nước (water), động vật (animals) hoặc tự tách nổ (explosion) để cây con không tranh ánh sáng và nước.',
      example: 'Hạt bồ công anh bay nhờ gió; quả dừa nổi trôi theo nước biển.',
      ttsEn: 'Seed dispersal. Fruits carry seeds away from the parent plant by animals, wind, water or explosions.',
      ttsVi: 'Sự phát tán hạt giúp hạt đi xa cây mẹ nhờ gió, nước, động vật hoặc tự tách nổ.'
    },
    {
      id: 'fc09', unit: '5B', part: 'part-1',
      term: 'stamen', pron: '(stay-men)',
      vi: 'Nhị hoa (cơ quan đực)',
      principle: 'Cơ quan sinh sản đực của hoa gồm bao phấn (anther — tạo hạt phấn) và chỉ nhị (filament — nâng đỡ bao phấn).',
      example: 'Ong đậu vào hoa làm dính hạt phấn vàng từ anther trên stamen.',
      ttsEn: 'Stamen. The male organ of the flower. It is made up of the anther and filament.',
      ttsVi: 'Nhị hoa là cơ quan đực của hoa, gồm bao phấn và chỉ nhị.'
    },
    {
      id: 'fc10', unit: '5B', part: 'part-1',
      term: 'carpel', pron: '',
      vi: 'Nhụy hoa (cơ quan cái)',
      principle: 'Cơ quan sinh sản cái nằm ở tâm hoa, gồm đầu nhụy (stigma), vòi nhụy (style) và bầu nhụy (ovary chứa ovum).',
      example: 'Sau thụ tinh, phần ovary của carpel phồng to thành quả chứa hạt.',
      ttsEn: 'Carpel. The female organ of the flower. It is made up of the stigma, the style and the ovary.',
      ttsVi: 'Nhụy hoa là cơ quan cái của hoa, gồm đầu nhụy, vòi nhụy và bầu nhụy.'
    },
    {
      id: 'fc11', unit: '5B', part: 'part-1',
      term: 'pollination', pron: '(poll-in-ay-shun)',
      vi: 'Sự thụ phấn',
      principle: 'Bước 1 của quá trình tạo hạt: hạt phấn (pollen grains) rơi bám lên đầu nhụy (stigma) nhờ côn trùng hoặc gió.',
      example: 'Bướm hút mật hoa vô tình chuyển hạt phấn sang đầu nhụy hoa khác.',
      ttsEn: 'Pollination. When pollen grains land on a stigma.',
      ttsVi: 'Sự thụ phấn là khi các hạt phấn rơi lên đầu nhụy của hoa.'
    },
    {
      id: 'fc12', unit: '5B', part: 'part-1',
      term: 'fertilisation', pron: '(fert-ill-eyes-ay-shun)',
      vi: 'Sự thụ tinh',
      principle: 'Bước 2 sau thụ phấn: ống phấn (pollen tube) mọc xuống bầu nhụy để hạt phấn đực hợp nhất với noãn cái (ovum) tạo hạt.',
      example: 'Nhờ fertilisation, noãn phát triển thành hạt (seed) bên trong quả.',
      ttsEn: 'Fertilisation. When the male pollen grain joins with the female ovum or egg.',
      ttsVi: 'Sự thụ tinh là khi hạt phấn đực kết hợp với noãn cái trong bầu nhụy.'
    },

    /* Unit 5C (6) */
    {
      id: 'fc13', unit: '5C', part: 'part-1',
      term: 'matter', pron: '',
      vi: 'Vật chất',
      principle: 'Bất cứ thứ gì chiếm không gian (takes up space) đều là matter, tồn tại ở 3 thể: solid, liquid và gas.',
      example: 'Bàn ghế (solid), nước uống (liquid) và không khí trong bóng (gas) đều là matter.',
      ttsEn: 'Matter. Anything that takes up space is called matter. There are three states of matter: solid, liquid and gas.',
      ttsVi: 'Vật chất là bất cứ thứ gì chiếm chỗ trong không gian, tồn tại ở ba thể rắn, lỏng và khí.'
    },
    {
      id: 'fc14', unit: '5C', part: 'part-1',
      term: 'mass', pron: '',
      vi: 'Khối lượng',
      principle: 'Lượng vật chất chứa trong một vật, đo bằng cái cân (balance) với đơn vị gam (grams). Không khí cũng có khối lượng!',
      example: '1 lít không khí có khối lượng khoảng 1,22 gam.',
      ttsEn: 'Mass. The amount of material something contains, measured in grams using a balance.',
      ttsVi: 'Khối lượng là lượng vật chất chứa trong một vật, đo bằng cân theo đơn vị gam.'
    },
    {
      id: 'fc15', unit: '5C', part: 'part-1',
      term: 'nitrogen', pron: '(nye-trow-gen)',
      vi: 'Khí nitơ',
      principle: 'Chất khí chiếm tỉ lệ LỚN NHẤT trong không khí (khoảng 78%). Rất nhiều bạn hay nhầm tưởng là oxygen!',
      example: 'Trong mỗi hơi thở ta hít vào, gần 4 phần 5 là khí nitrogen.',
      ttsEn: 'Nitrogen. A gas that makes up the biggest part of air.',
      ttsVi: 'Khí nitơ là chất khí chiếm phần lớn nhất trong không khí.'
    },
    {
      id: 'fc16', unit: '5C', part: 'part-1',
      term: 'oxygen', pron: '(oks-ee-jen)',
      vi: 'Khí oxy',
      principle: 'Chất khí trong không khí (khoảng 21%) cần thiết cho động vật hô hấp (breathe) và duy trì sự cháy.',
      example: 'Thợ lặn mang bình khí chứa oxygen để thở dưới đáy biển.',
      ttsEn: 'Oxygen. A gas in the air which animals need to breathe.',
      ttsVi: 'Khí oxy là chất khí trong không khí mà động vật cần để hô hấp.'
    },
    {
      id: 'fc17', unit: '5C', part: 'part-1',
      term: 'carbon monoxide', pron: '',
      vi: 'Khí cacbon monoxit (CO)',
      principle: 'Khí cực độc không màu, không mùi sinh ra từ bếp/lò đốt khí thiên nhiên bảo trì kém; phải dùng cảm biến phát hiện.',
      example: 'Gia đình lắp máy báo carbon monoxide gần lò sưởi ga để đảm bảo an toàn.',
      ttsEn: 'Carbon monoxide. A poisonous gas that you cannot smell or see, produced by faulty gas fires and boilers.',
      ttsVi: 'Khí cacbon monoxit là khí độc không màu, không mùi sinh ra từ bếp hoặc lò ga bảo trì kém.'
    },
    {
      id: 'fc18', unit: '5C', part: 'part-1',
      term: 'air resistance', pron: '',
      vi: 'Lực cản không khí',
      principle: 'Lực do không khí tác dụng làm chậm các vật đang chuyển động qua nó — bằng chứng cho thấy không khí thật sự tồn tại.',
      example: 'Chiếc dù bung rộng tạo lực cản không khí lớn giúp người nhảy dù hạ cánh chậm và êm.',
      ttsEn: 'Air resistance. When air slows down things that are moving through it.',
      ttsVi: 'Lực cản không khí xảy ra khi không khí làm chậm các vật đang chuyển động xuyên qua nó.'
    },

    /* Unit 5D (6) */
    {
      id: 'fc19', unit: '5D', part: 'part-2',
      term: 'evaporation', pron: '(ev-vap-or-ay-shun)',
      vi: 'Sự bay hơi',
      principle: 'Quá trình chất lỏng chuyển thành chất khí ở mọi nhiệt độ; tăng nhanh khi trời ấm, có gió và trải rộng diện tích.',
      example: 'Vũng nước mưa ngoài sân khô dần dưới nắng và gió nhờ evaporation.',
      ttsEn: 'Evaporation. The process where a liquid changes into a gas.',
      ttsVi: 'Sự bay hơi là quá trình chất lỏng chuyển thành chất khí.'
    },
    {
      id: 'fc20', unit: '5D', part: 'part-2',
      term: 'condensation', pron: '(con-den-say-shun)',
      vi: 'Sự ngưng tụ',
      principle: 'Quá trình ngược lại với bay hơi: chất khí (như water vapour) gặp lạnh chuyển thành giọt chất lỏng li ti.',
      example: 'Gương phòng tắm bị mờ hơi nước sau khi tắm nước nóng là do condensation.',
      ttsEn: 'Condensation. The process where a gas cools and turns into a liquid, such as tiny drops on a cold mirror.',
      ttsVi: 'Sự ngưng tụ là quá trình chất khí gặp lạnh chuyển thành chất lỏng, như giọt nước đọng trên gương.'
    },
    {
      id: 'fc21', unit: '5D', part: 'part-2',
      term: 'water vapour', pron: '(war-ter vay-per)',
      vi: 'Hơi nước (thể khí vô hình)',
      principle: 'Tên gọi của nước ở thể khí. Water vapour hoàn toàn VÔ HÌNH; làn khói trắng trước vòi ấm là nước lỏng đã ngưng tụ!',
      example: 'Khoảng trong suốt sát miệng vòi ấm đang sôi chứa đầy water vapour nóng.',
      ttsEn: 'Water vapour. Another name for water when it is an invisible gas.',
      ttsVi: 'Hơi nước là tên gọi của nước khi ở thể khí vô hình.'
    },
    {
      id: 'fc22', unit: '5D', part: 'part-2',
      term: 'melt', pron: '',
      vi: 'Nóng chảy (rắn → lỏng)',
      principle: 'Chất rắn nhận nhiệt chuyển thành chất lỏng tại nhiệt độ nóng chảy (melting point); với nước đá là đúng 0 °C.',
      example: 'Viên đá lấy ra khỏi tủ đông đặt ở nhiệt độ phòng (20 °C) sẽ tan chảy (melt) ở 0 °C.',
      ttsEn: 'Melt. A solid turning into a liquid. Pure ice melts at zero degrees Celsius.',
      ttsVi: 'Nóng chảy là chất rắn chuyển thành chất lỏng. Nước đá tinh khiết nóng chảy ở 0 độ C.'
    },
    {
      id: 'fc23', unit: '5D', part: 'part-2',
      term: 'boiling', pron: '',
      vi: 'Sự sôi',
      principle: 'Chất lỏng bay hơi nhanh nhất có thể (tạo bọt khí ngay trong lòng chất lỏng) tại nhiệt độ sôi; nước tinh khiết sôi ở 100 °C.',
      example: 'Nước đang sôi trong nồi dù bật lửa to hơn vẫn giữ đúng 100 °C.',
      ttsEn: 'Boiling. A liquid evaporating as fast as it can. Pure water boils at one hundred degrees Celsius.',
      ttsVi: 'Sự sôi là chất lỏng bay hơi nhanh tối đa. Nước tinh khiết sôi ở 100 độ C.'
    },
    {
      id: 'fc24', unit: '5D', part: 'part-2',
      term: 'water cycle', pron: '',
      vi: 'Vòng tuần hoàn nước',
      principle: 'Chu trình khép kín: nước biển bay hơi (evaporates) → lên cao gặp lạnh ngưng tụ thành mây (condenses) → rơi thành mưa/tuyết → chảy theo sông về biển.',
      example: 'Vòng tuần hoàn nước giúp Trái Đất luôn có nước ngọt mới để uống và tưới cây.',
      ttsEn: 'Water cycle. Water evaporates from the sea, condenses to form clouds, falls as rain, and runs back to the sea.',
      ttsVi: 'Vòng tuần hoàn nước gồm bay hơi từ biển, ngưng tụ tạo mây, rơi thành mưa rồi chảy về biển.'
    },

    /* Unit 5E (6) */
    {
      id: 'fc25', unit: '5E', part: 'part-2',
      term: 'sphere', pron: '(s-fear)',
      vi: 'Hình cầu',
      principle: 'Hình tròn 3 chiều như quả bóng đá; Trái Đất, Mặt Trời và Mặt Trăng đều có dạng hình cầu (chứng minh bằng ảnh vệ tinh và tàu khuất dần sau đường chân trời).',
      example: 'Khi tàu đi xa ra khơi, thân tàu khuất trước cột buồm vì mặt biển cong theo hình cầu.',
      ttsEn: 'Sphere. A round three dimensional shape like a football. The Earth, Sun and Moon are spheres.',
      ttsVi: 'Hình cầu là dạng tròn ba chiều như quả bóng đá. Trái Đất, Mặt Trời và Mặt Trăng đều có dạng hình cầu.'
    },
    {
      id: 'fc26', unit: '5E', part: 'part-2',
      term: 'horizon', pron: '(hor-I-zon)',
      vi: 'Đường chân trời',
      principle: 'Đường rìa bề mặt Trái Đất xa nhất mà mắt ta nhìn thấy nơi trời và đất/biển tưởng như gặp nhau.',
      example: 'Đứng trên ngọn hải đăng cao giúp ta nhìn thấy đường chân trời xa hơn.',
      ttsEn: 'Horizon. The edge of the Earth that we can see.',
      ttsVi: 'Đường chân trời là đường rìa Trái Đất xa nhất mà mắt ta nhìn thấy.'
    },
    {
      id: 'fc27', unit: '5E', part: 'part-2',
      term: 'axis', pron: '',
      vi: 'Trục tự quay nghiêng',
      principle: 'Đường tưởng tượng xuyên qua hai cực mà Trái Đất tự quay quanh mỗi 24 giờ; độ nghiêng của trục là nguyên nhân sinh ra 4 mùa.',
      example: 'Trục Trái Đất nghiêng hướng Bắc Cực về phía Mặt Trời vào mùa Hè ở Bắc Bán Cầu.',
      ttsEn: 'Axis. The imaginary line that the Earth is spinning around.',
      ttsVi: 'Trục tự quay là đường tưởng tượng mà Trái Đất tự quay quanh mỗi 24 giờ.'
    },
    {
      id: 'fc28', unit: '5E', part: 'part-2',
      term: 'gnomon', pron: '(no-mon)',
      vi: 'Kim đổ bóng (đồng hồ mặt trời)',
      principle: 'Thanh trung tâm trên đồng hồ mặt trời (sundial); khi Trái Đất tự quay, bóng của gnomon di chuyển qua các vạch giờ trên mặt dial.',
      example: 'Buổi trưa Mặt Trời lên cao nhất nên bóng của gnomon ngắn nhất.',
      ttsEn: 'Gnomon. The central stick in a sundial that casts a shadow onto the dial.',
      ttsVi: 'Kim đổ bóng là thanh ở giữa đồng hồ mặt trời để đổ bóng lên mặt chia giờ.'
    },
    {
      id: 'fc29', unit: '5E', part: 'part-2',
      term: 'orbit', pron: '',
      vi: 'Quỹ đạo',
      principle: 'Đường đi khép kín của hành tinh quanh Mặt Trời (Trái Đất: 365¼ ngày) hoặc của mặt trăng quanh hành tinh (Mặt Trăng: 28 ngày).',
      example: 'Nhờ 4 lần phần tư ngày trong mỗi vòng orbit, cứ 4 năm ta có 1 năm nhuận (leap year).',
      ttsEn: 'Orbit. The path that a planet follows around the Sun, or a moon moves around a planet.',
      ttsVi: 'Quỹ đạo là đường đi của hành tinh quanh Mặt Trời hoặc mặt trăng quanh hành tinh.'
    },
    {
      id: 'fc30', unit: '5E', part: 'part-2',
      term: 'phases of the Moon', pron: '(fay-zes)',
      vi: 'Các pha của Mặt Trăng',
      principle: 'Những hình dạng khác nhau ta thấy ở Mặt Trăng (New Moon → Crescent → Full Moon) khi nó quay quanh Trái Đất 28 ngày và phản chiếu ánh sáng Mặt Trời.',
      example: 'Đêm rằm ta thấy Full Moon vì toàn bộ nửa Mặt Trăng hướng về Trái Đất đang được Mặt Trời chiếu sáng.',
      ttsEn: 'Phases of the Moon. The different shapes that the Moon seems to be as it orbits the Earth.',
      ttsVi: 'Các pha của Mặt Trăng là những hình dạng khác nhau ta nhìn thấy khi Mặt Trăng quay quanh Trái Đất.'
    },

    /* Unit 5F (6) */
    {
      id: 'fc31', unit: '5F', part: 'part-2',
      term: 'vibrations', pron: '(v-eye-bray-shuns)',
      vi: 'Các dao động / rung động',
      principle: 'Chuyển động qua lại liên tục tạo ra mọi âm thanh; không có dao động thì không có âm thanh.',
      example: 'Đặt tay nhẹ lên cổ họng khi nói sẽ cảm nhận rõ vibrations từ dây thanh quản.',
      ttsEn: 'Vibrations. Movements backwards and forwards that make all sounds.',
      ttsVi: 'Dao động là những chuyển động qua lại liên tục tạo ra mọi âm thanh.'
    },
    {
      id: 'fc32', unit: '5F', part: 'part-2',
      term: 'larynx', pron: '(larr-inks)',
      vi: 'Thanh quản',
      principle: 'Bộ phận ở cổ chứa các dải mô gọi là dây thanh âm (vocal cords) rung lên khi luồng hơi đi qua giúp ta nói và hát.',
      example: 'Khi Khải hát nốt cao, dây thanh âm trong larynx căng hơn và rung nhanh hơn.',
      ttsEn: 'Larynx. Part of the body containing the vocal cords that produces sounds and allows us to talk.',
      ttsVi: 'Thanh quản là bộ phận chứa dây thanh âm giúp chúng ta nói và hát.'
    },
    {
      id: 'fc33', unit: '5F', part: 'part-2',
      term: 'cochlea', pron: '(cok-lee-a)',
      vi: 'Ốc tai',
      principle: 'Bộ phận hình vỏ ốc bên trong tai nhận rung động từ chuỗi xương con (ear bones) và chuyển thành xung điện (impulses) gửi lên não.',
      example: 'Xung điện từ cochlea đi theo dây thần kinh thính giác (auditory nerve) đến não bộ.',
      ttsEn: 'Cochlea. Part of the ear that produces electrical impulses when it detects sound vibrations.',
      ttsVi: 'Ốc tai là bộ phận trong tai tạo ra xung điện thần kinh khi nhận rung động âm thanh.'
    },
    {
      id: 'fc34', unit: '5F', part: 'part-2',
      term: 'absorb', pron: '',
      vi: 'Hấp thụ (âm thanh)',
      principle: 'Các vật liệu mềm, xốp nhiều lỗ khí (mút, bông, rèm dày) hấp thụ rung động âm thanh nên rất tốt để cách âm (soundproofing).',
      example: 'Công nhân sân bay đeo chụp tai chống ồn (ear defenders) có lớp xốp để absorb tiếng động cơ.',
      ttsEn: 'Absorb. To take in, such as when a soft material takes in sound and stops it passing through.',
      ttsVi: 'Hấp thụ là giữ lại rung động âm thanh như vật liệu mềm xốp dùng để chống ồn.'
    },
    {
      id: 'fc35', unit: '5F', part: 'part-2',
      term: 'pitch', pron: '',
      vi: 'Độ cao của âm (cao / trầm)',
      principle: 'Chỉ âm thanh cao hay trầm, phụ thuộc vào tốc độ dao động (dây ngắn, căng, mảnh → pitch cao); hoàn toàn khác với độ to (loudness).',
      example: 'Bấm phím đàn guitar gần thùng đàn làm dây ngắn lại nên phát ra pitch cao hơn.',
      ttsEn: 'Pitch. How high or low a sound is. Shorter, tighter and thinner strings make a higher pitch.',
      ttsVi: 'Độ cao của âm cho biết âm thanh cao hay trầm, khác hoàn toàn với độ to.'
    },
    {
      id: 'fc36', unit: '5F', part: 'part-2',
      term: 'air column', pron: '(kol-um)',
      vi: 'Cột không khí',
      principle: 'Khối không khí dao động bên trong nhạc cụ hơi (sáo, kèn, chai nước); cột không khí càng ngắn thì pitch càng cao!',
      example: 'Rót thêm nước vào chai làm ngắn air column phía trên nên khi thổi ngang miệng chai, tiếng kêu cao hẳn lên.',
      ttsEn: 'Air column. The length of air inside a wind instrument. A shorter air column makes a higher pitch.',
      ttsVi: 'Cột không khí là chiều dài khối khí dao động trong nhạc cụ hơi; cột khí càng ngắn thì âm càng cao.'
    }
  ],

  /* ===== 18 DÒNG BẢNG MA TRẬN CHE Ô (9 PART 1 + 9 PART 2) ===== */
  matrixRows: [
    /* Part 1 (9) */
    {
      unit: '5A', part: 'part-1', term: 'Arteries vs Veins', ttsEn: 'Arteries carry blood away from the heart. Veins carry blood back to the heart.',
      core: 'Arteries đưa máu đi KHỎI tim (Away); Veins đưa máu TRỞ VỀ tim (back to heart).',
      trap: 'Bẫy hay đảo ngược! Nhớ mẹo chữ A–A (Artery = Away). Mổ bắc cầu (heart bypass) ghép 1 đoạn vein vượt qua coronary artery bị tắc.'
    },
    {
      unit: '5A', part: 'part-1', term: 'Biceps & Triceps', ttsEn: 'Muscles can only pull by contracting. Biceps contracts to lift the arm while triceps relaxes.',
      core: 'Cặp cơ đối kháng: gập tay thì biceps contracts (co ngắn) và triceps relaxes (giãn dài); duỗi tay thì ngược lại.',
      trap: 'Cơ KHÔNG BAO GIỜ biết đẩy xương — cơ chỉ biết co để kéo (pull) nên luôn đi thành cặp.'
    },
    {
      unit: '5A', part: 'part-1', term: 'Nicotine vs Tar', ttsEn: 'Nicotine is an addictive drug in cigarettes. Tar is a black chemical that causes lung cancer.',
      core: 'Nicotine gây nghiện (addictive); Tar (nhựa đen) gây ung thư phổi (lung cancer). Medicines cũng là drugs nhưng dùng chữa bệnh.',
      trap: 'Không phải mọi drug đều là ma túy bất hợp pháp — thuốc chữa bệnh (medicines) cũng thuộc nhóm drugs nhưng cần dùng đúng liều.'
    },
    {
      unit: '5B', part: 'part-1', term: 'Germination conditions', ttsEn: 'Seeds need water and warmth to germinate. They do not need light or soil yet.',
      core: 'Hạt nảy mầm (germination) chỉ cần Water + Warmth nhờ chất dinh dưỡng dự trữ sẵn trong hạt.',
      trap: 'Học sinh hay khoanh nhầm Light và Soil! Cây chỉ cần ánh sáng và chất khoáng (nutrients) sau khi đã mọc lá thành seedling.'
    },
    {
      unit: '5B', part: 'part-1', term: 'Pollination vs Fertilisation', ttsEn: 'Pollination is pollen landing on a stigma. Fertilisation is pollen joining with an ovum.',
      core: 'Pollination (Bước 1): hạt phấn đậu lên stigma. Fertilisation (Bước 2): hạt phấn hợp nhất với ovum trong ovary.',
      trap: 'Đề hay tráo 2 định nghĩa này! Nhớ thứ tự P trước F trong bảng chữ cái: Pollination → Pollen tube → Fertilisation.'
    },
    {
      unit: '5B', part: 'part-1', term: 'Stamen vs Carpel', ttsEn: 'Stamen is the male organ made of anther and filament. Carpel is the female organ made of stigma, style and ovary.',
      core: 'Stamen (đực) = Anther + Filament. Carpel (cái) = Stigma + Style + Ovary (chứa Ovum).',
      trap: 'Mẹo: chữ "men" trong staMEN → cơ quan đực; ovary sẽ phát triển thành quả (fruit) chứa hạt (seeds).'
    },
    {
      unit: '5C', part: 'part-1', term: 'Solid · Liquid · Gas', ttsEn: 'Solids keep shape and volume. Liquids flow and keep volume. Gases flow, fill containers and can be squashed.',
      core: 'Rắn: giữ hình + giữ thể tích. Lỏng: đổi hình + giữ thể tích + chảy. Khí: đổi hình + đổi thể tích + chảy + nén được (squashed).',
      trap: 'Chất lỏng đổi hình theo cốc nhưng KHÔNG đổi thể tích và KHÔNG nén được; chỉ duy nhất Gas nén nhỏ được!'
    },
    {
      unit: '5C', part: 'part-1', term: 'Air has mass (1 L = 1.22 g)', ttsEn: 'Air is real matter and has mass. One litre of air has a mass of about 1.22 grams.',
      core: 'Không khí là vật chất (matter) có khối lượng (mass): cân quả bóng sau khi bơm khí tăng khối lượng (73.23 g → 74.13 g).',
      trap: 'Đừng tưởng vật vô hình thì không có khối lượng! Bọt khí thoát ra khi rót nước vào đất/bọt biển chứng minh có air spaces.'
    },
    {
      unit: '5C', part: 'part-1', term: 'Gases in air (N₂ · O₂ · CO₂)', ttsEn: 'Nitrogen makes up the biggest part of air. Oxygen is needed for breathing. Carbon dioxide is in fizzy drinks.',
      core: 'Nitrogen (~78% — nhiều nhất), Oxygen (~21% — hô hấp), Carbon dioxide (nước có ga), Argon/Neon/Xenon (đèn chiếu sáng).',
      trap: 'Bẫy phổ biến nhất Unit 5C: khí chiếm nhiều nhất trong không khí là Nitrogen, KHÔNG phải Oxygen!'
    },

    /* Part 2 (9) */
    {
      unit: '5D', part: 'part-2', term: 'Evaporation vs Boiling', ttsEn: 'Evaporation happens at any temperature from the surface. Boiling is fast evaporation throughout a liquid at 100 degrees Celsius.',
      core: 'Evaporation xảy ra ở mọi nhiệt độ trên mặt thoáng; Boiling là bay hơi nhanh tối đa tạo bọt trong lòng nước tại 100 °C.',
      trap: 'Đun lửa mạnh hơn khi nước đang sôi KHÔNG làm nhiệt độ lên 120 °C — đồ thị luôn nằm ngang tại 0 °C và 100 °C!'
    },
    {
      unit: '5D', part: 'part-2', term: 'Water vapour vs Clouds / Steam', ttsEn: 'Water vapour is an invisible gas. Clouds and white kettle steam are tiny condensed liquid water drops.',
      core: 'Water vapour là KHÍ VÔ HÌNH; mây, sương mù, khói trắng ở vòi ấm và vệt máy bay (contrails) là giọt NƯỚC LỎNG đã ngưng tụ.',
      trap: 'Gọi đám khói trắng là "khí hơi nước" sẽ mất điểm! Nhớ câu chốt: Gas is invisible; white mist = condensed liquid droplets.'
    },
    {
      unit: '5D', part: 'part-2', term: 'Fair test for faster drying', ttsEn: 'Evaporation is faster with higher temperature, more wind and a larger surface area.',
      core: '3 yếu tố tăng tốc bay hơi: Nhiệt độ cao (warmth), Gió (wind), Diện tích thoáng rộng (surface area).',
      trap: 'Trong Fair test chỉ được đổi ĐÚNG 1 yếu tố (factor) và giữ nguyên mọi yếu tố khác (ví dụ cùng lượng nước, cùng thời gian).'
    },
    {
      unit: '5E', part: 'part-2', term: 'Evidence Earth is a sphere', ttsEn: 'Ships disappear hull first over the horizon and space photographs prove the Earth is a sphere.',
      core: 'Bằng chứng Trái Đất hình cầu: tàu khuất phần thân trước cột buồm sau horizon, bóng cong khi nguyệt thực, ảnh chụp từ vũ trụ.',
      trap: 'Observation (quan sát) là thứ mắt thấy/đo được; Evidence (bằng chứng) là thông tin dùng để chứng minh một theory là đúng.'
    },
    {
      unit: '5E', part: 'part-2', term: 'Spin (24 h) vs Orbit (365¼ d)', ttsEn: 'Earth spins on its axis every 24 hours causing day and night. Earth orbits the Sun in 365 and a quarter days.',
      core: 'Tự quay quanh trục (spin · 24 h) → Ngày & Đêm + Mặt Trời có vẻ mọc Đông lặn Tây. Quay quanh Mặt Trời (orbit · 365¼ ngày) → Năm & 4 mùa.',
      trap: 'Mùa Hè nóng KHÔNG phải vì Trái Đất gần Mặt Trời hơn, mà do trục Trái Đất nghiêng (tilted axis)!'
    },
    {
      unit: '5E', part: 'part-2', term: 'Phases of the Moon (28 days)', ttsEn: 'The Moon does not make its own light. It reflects sunlight and orbits Earth in 28 days.',
      core: 'Mặt Trăng tự nó tối, chỉ phản chiếu ánh sáng Mặt Trời; quay quanh Trái Đất 28 ngày tạo các góc nhìn khác nhau (New Moon → Full Moon).',
      trap: 'KHÔNG phải Trái Đất che Mặt Trăng tạo ra các pha hằng tháng! Nửa Mặt Trăng hướng về Mặt Trời lúc nào cũng sáng.'
    },
    {
      unit: '5F', part: 'part-2', term: 'Speed of sound in 3 states', ttsEn: 'Sound travels fastest in solids, slower in liquids, slowest in gases, and cannot travel through space.',
      core: 'Rắn (~6000 m/s) > Lỏng (~1500 m/s) > Khí (~330 m/s) > Chân không vũ trụ (0 m/s — không truyền được).',
      trap: 'Áp tai xuống bàn gỗ nghe tiếng gõ rõ và nhanh hơn nghe qua không khí; phi hành gia ngoài vũ trụ phải dùng sóng radio.'
    },
    {
      unit: '5F', part: 'part-2', term: 'Pitch vs Loudness', ttsEn: 'Pitch depends on vibration speed: shorter, tighter, thinner means higher pitch. Loudness depends on how hard you pluck or hit.',
      core: 'Pitch (cao/trầm): dây ngắn, căng, mảnh → âm CAO. Loudness (to/nhỏ): gảy/gõ mạnh → âm TO (không đổi pitch).',
      trap: 'Gảy dây đàn mạnh hơn chỉ làm âm TO hơn, KHÔNG làm âm cao hơn! Muốn cao hơn phải rút ngắn hoặc căng dây.'
    },
    {
      unit: '5F', part: 'part-2', term: 'Bottle Air Column & Ear Path', ttsEn: 'More water leaves a shorter air column so blowing makes a higher pitch. Sound goes pinna, ear canal, eardrum, ear bones, cochlea, auditory nerve.',
      core: 'Thổi ngang miệng chai: nhiều nước → air column ngắn → pitch CAO. Đường truyền tai: Pinna → Ear canal → Eardrum → Ear bones → Cochlea → Auditory nerve.',
      trap: 'Phân biệt THỔI (cột không khí rung: nhiều nước = cao) với GÕ thân chai (nước + thủy tinh rung: nhiều nước = trầm)!'
    }
  ],

  /* ===== 12 CÂU TỰ LUẬN & GIẢI THÍCH KHOA HỌC TRỌNG TÂM (2 CÂU / UNIT) ===== */
  essays: [
    {
      id: 'es01', unit: '5A', part: 'Part 1',
      questionEn: 'Why does your pulse rate increase when you exercise, and how do muscles move your arm?',
      questionVi: 'Vì sao nhịp mạch tăng khi tập thể dục, và cặp cơ tay hoạt động ra sao để nâng cẳng tay?',
      keywords: ['heart', 'pumps faster', 'oxygen', 'muscles', 'biceps contracts', 'triceps relaxes'],
      modelEn: 'During exercise, muscles need more food and oxygen to release energy, so the heart beats faster to pump blood through arteries, increasing pulse rate. To lift the lower arm, the biceps contracts (gets shorter) to pull the bone up while the triceps relaxes.',
      explainVi: 'Ý 1 (Tim mạch): Tập luyện làm cơ cần nhiều năng lượng (thức ăn + oxy) hơn nên tim đập nhanh hơn → pulse rate tăng. Ý 2 (Cơ đối kháng): Cơ chỉ biết co kéo (contract), không biết đẩy — nâng tay thì biceps co ngắn, triceps giãn dài.',
      ttsEn: 'During exercise, muscles need more food and oxygen to release energy, so the heart beats faster to pump blood through arteries, increasing pulse rate. To lift the lower arm, the biceps contracts to pull the bone up while the triceps relaxes.',
      ttsVi: 'Khi tập thể dục, cơ bắp cần nhiều thức ăn và oxy hơn để tạo năng lượng nên tim đập nhanh hơn làm tăng nhịp mạch. Để nâng cẳng tay, cơ nhị đầu co ngắn lại kéo xương lên còn cơ tam đầu giãn ra.'
    },
    {
      id: 'es02', unit: '5A', part: 'Part 1',
      questionEn: 'Explain how a heart bypass operation helps a patient with a blocked coronary artery.',
      questionVi: 'Giải thích phẫu thuật bắc cầu động mạch vành giúp người bị tắc mạch vành như thế nào.',
      keywords: ['coronary artery', 'blocked', 'heart muscle', 'vein', 'bypass', 'blood'],
      modelEn: 'A blocked coronary artery stops blood carrying food and oxygen from reaching part of the heart muscle, which can cause heart disease. In a heart bypass operation, a doctor sews a piece of vein around the blockage so blood can flow to the heart muscle again.',
      explainVi: 'Động mạch vành (coronary artery) nuôi chính cơ tim. Khi bị tắc, vùng cơ tim thiếu máu có thể chết (heart disease). Bác sĩ lấy một đoạn tĩnh mạch (vein) khâu bắc cầu vòng qua chỗ tắc để máu chảy nuôi tim trở lại.',
      ttsEn: 'A blocked coronary artery stops blood carrying food and oxygen from reaching part of the heart muscle. In a heart bypass operation, a doctor sews a piece of vein around the blockage so blood can reach the heart muscle again.',
      ttsVi: 'Động mạch vành bị tắc làm máu không tới nuôi được cơ tim. Khi mổ bắc cầu, bác sĩ khâu một đoạn tĩnh mạch vòng qua chỗ tắc để máu tiếp tục nuôi cơ tim.'
    },
    {
      id: 'es03', unit: '5B', part: 'Part 1',
      questionEn: 'Describe how a fair test shows what conditions seeds need to germinate.',
      questionVi: 'Trình bày cách thiết kế thí nghiệm công bằng (fair test) chứng minh điều kiện nảy mầm của hạt.',
      keywords: ['fair test', 'one factor', 'water', 'warmth', 'light', 'germinate'],
      modelEn: 'Use identical dishes with the same number of seeds and change only one factor at a time to make it a fair test. Seeds given water and warmth germinate even in the dark without soil, proving seeds only need water and warmth to germinate.',
      explainVi: 'Nguyên tắc Fair test: giữ giống hệt số hạt, loại hạt, bông lót và chỉ đổi ĐÚNG 1 yếu tố (nước, ấm, ánh sáng hay đất). Kết quả: đĩa có nước + ấm đặt trong tối vẫn nảy mầm → hạt chỉ cần water và warmth!',
      ttsEn: 'Use identical dishes with the same number of seeds and change only one factor at a time to make it a fair test. Seeds given water and warmth germinate even in the dark, proving seeds only need water and warmth to germinate.',
      ttsVi: 'Dùng các đĩa giống nhau cùng số lượng hạt và chỉ thay đổi đúng một yếu tố mỗi lần để đảm bảo thí nghiệm công bằng. Hạt có nước và độ ấm vẫn nảy mầm ngay cả trong bóng tối.'
    },
    {
      id: 'es04', unit: '5B', part: 'Part 1',
      questionEn: 'Explain the difference between pollination and fertilisation, and why seed dispersal is important.',
      questionVi: 'Phân biệt thụ phấn (pollination) với thụ tinh (fertilisation) và nêu lợi ích của phát tán hạt.',
      keywords: ['pollination', 'stigma', 'pollen tube', 'fertilisation', 'ovum', 'seed dispersal'],
      modelEn: 'Pollination happens when pollen grains land on the stigma. Fertilisation happens next when a pollen tube grows into the ovary and the male pollen grain joins with the female ovum to form a seed. Seed dispersal spreads seeds away from the parent plant so seedlings do not compete for light, water and space.',
      explainVi: 'Đi đủ 3 mắt xích ăn trọn điểm: (1) Pollination = hạt phấn đậu lên stigma; (2) Fertilisation = hạt phấn hợp nhất với ovum trong ovary; (3) Seed dispersal = đưa hạt đi xa để cây con khỏi tranh nắng, nước và chỗ mọc với cây mẹ.',
      ttsEn: 'Pollination happens when pollen grains land on the stigma. Fertilisation happens when the pollen grain joins with the ovum inside the ovary to make a seed. Seed dispersal spreads seeds away so young plants do not compete with the parent plant.',
      ttsVi: 'Thụ phấn là khi hạt phấn rơi lên đầu nhụy. Thụ tinh là khi hạt phấn kết hợp với noãn trong bầu nhụy để tạo hạt. Phát tán hạt đưa hạt đi xa giúp cây con không cạnh tranh ánh sáng và nước với cây mẹ.'
    },
    {
      id: 'es05', unit: '5C', part: 'Part 1',
      questionEn: 'How can we prove that air is real matter with mass, even though we cannot see it?',
      questionVi: 'Làm sao chứng minh không khí là vật chất thật có khối lượng dù mắt không nhìn thấy?',
      keywords: ['matter', 'mass', 'balance', 'pump air', 'bubbles', 'air spaces'],
      modelEn: 'Measure the mass of a deflated beach ball on an accurate balance, then pump air into it and weigh it again. The mass increases (about 1.22 grams per litre of air), giving clear evidence that air has mass. Also, squeezing a dry sponge underwater releases air bubbles, proving air takes up space.',
      explainVi: 'Hai bằng chứng đanh thép trong SGK: (1) Cân bóng trước và sau khi bơm căng trên cân điện tử (balance) thấy khối lượng tăng thêm ~1,22 g mỗi lít khí; (2) Bóp miếng bọt biển khô hoặc rót nước vào đất dưới nước thấy bọt khí nổi lên → khí chiếm chỗ (matter).',
      ttsEn: 'Measure the mass of a flat ball on a balance, pump air into it and weigh it again. The mass increases, giving evidence that air has mass. Air bubbles escaping from a sponge underwater also prove air takes up space.',
      ttsVi: 'Cân quả bóng xẹp trên cân rồi bơm khí vào cân lại, khối lượng tăng thêm chứng tỏ không khí có khối lượng. Bọt khí nổi lên khi bóp bọt biển dưới nước chứng tỏ không khí chiếm không gian.'
    },
    {
      id: 'es06', unit: '5C', part: 'Part 1',
      questionEn: 'Compare the properties of solids, liquids and gases when poured or pressed in a syringe.',
      questionVi: 'So sánh tính chất của chất rắn, chất lỏng và chất khí khi rót sang bình mới và khi nén trong xy-lanh.',
      keywords: ['solid', 'liquid', 'gas', 'shape', 'volume', 'squashed'],
      modelEn: 'A solid keeps its shape and volume, does not flow and cannot be squashed. A liquid flows to take the shape of its container, keeps its volume and cannot be squashed. Only a gas flows to fill its container and can be squashed into a smaller volume.',
      explainVi: 'Gọi tên rõ 3 tiêu chí: Hình dạng (shape), Thể tích (volume) và Tính nén (squashed). Rắn giữ cả hai; Lỏng đổi hình nhưng giữ thể tích; Khí đổi cả hai và là thể DUY NHẤT nén được trong xy-lanh.',
      ttsEn: 'A solid keeps its shape and volume and cannot be squashed. A liquid flows to take the shape of its container, keeps its volume and cannot be squashed. Only a gas spreads to fill its container and can be squashed easily.',
      ttsVi: 'Chất rắn giữ nguyên hình dạng và thể tích, không nén được. Chất lỏng chảy theo hình vật chứa, giữ nguyên thể tích và không nén được. Chỉ chất khí lan đầy vật chứa và dễ bị nén nhỏ thể tích.'
    },
    {
      id: 'es07', unit: '5D', part: 'Part 2',
      questionEn: 'Why do we see a clear gap right next to a boiling kettle spout and a white cloud slightly further away?',
      questionVi: 'Vì sao sát miệng vòi ấm đang sôi có khoảng trong suốt, còn ra xa hơn một chút mới thấy đám mây trắng?',
      keywords: ['boiling', 'water vapour', 'invisible gas', 'cools', 'condenses', 'tiny liquid drops'],
      modelEn: 'Right at the spout, hot water turns into water vapour, which is an invisible gas, so we see a clear gap. As this water vapour moves into the cooler air outside, it cools down and condenses into tiny liquid water drops, which look like a white cloud.',
      explainVi: 'Câu hỏi tủ cực hay ra thi! Sát miệng vòi là water vapour nóng (thể khí vô hình → nhìn trong suốt). Ra xa một chút, hơi nước gặp không khí mát nên ngưng tụ (condenses) thành hàng tỉ giọt nước lỏng li ti tạo đám khói trắng!',
      ttsEn: 'Right at the spout, water is water vapour, which is an invisible gas, leaving a clear gap. Further out, the water vapour meets cooler air and condenses into tiny liquid water drops that look like a white cloud.',
      ttsVi: 'Ngay sát miệng vòi ấm là hơi nước thể khí vô hình nên ta thấy một khoảng trong suốt. Ra xa hơn, hơi nước gặp không khí lạnh và ngưng tụ thành các giọt nước lỏng li ti tạo đám mây trắng.'
    },
    {
      id: 'es08', unit: '5D', part: 'Part 2',
      questionEn: 'Explain why temperature stays flat at 0 °C and 100 °C on a heating graph, and outline the water cycle.',
      questionVi: 'Giải thích vì sao đường đồ thị gia nhiệt nằm ngang tại 0 °C và 100 °C, và tóm tắt vòng tuần hoàn nước.',
      keywords: ['melting point', '0 °C', 'boiling point', '100 °C', 'evaporates', 'condenses'],
      modelEn: 'During melting at 0 °C and boiling at 100 °C, heat energy is used to change the state of water rather than raising its temperature, so the graph stays flat. In the water cycle, water evaporates from the sea, rises and condenses to form clouds, falls as rain or snow, and flows back to the sea.',
      explainVi: 'Tại 0 °C (đang tan chảy) và 100 °C (đang sôi), toàn bộ nhiệt lượng dùng để chuyển thể nên nhiệt độ nước không tăng. Vòng tuần hoàn nước lặp lại 4 bước: Bay hơi (evaporate) → Ngưng tụ tạo mây (condense) → Mưa/tuyết → Chảy theo sông về biển.',
      ttsEn: 'During melting at zero degrees Celsius and boiling at one hundred degrees Celsius, heat is used to change state so the temperature stays flat. In the water cycle, sea water evaporates, condenses into clouds, falls as rain and returns to the sea.',
      ttsVi: 'Khi đang nóng chảy ở 0 độ C và đang sôi ở 100 độ C, nhiệt lượng dùng để chuyển thể nên nhiệt độ đứng yên. Trong vòng tuần hoàn nước, nước biển bay hơi, ngưng tụ tạo mây, rơi thành mưa rồi chảy về biển.'
    },
    {
      id: 'es09', unit: '5E', part: 'Part 2',
      questionEn: 'Why does the Sun appear to rise in the East and set in the West, and why do we have seasons?',
      questionVi: 'Vì sao Mặt Trời có vẻ mọc đằng Đông lặn đằng Tây, và nguyên nhân thật sự tạo ra 4 mùa là gì?',
      keywords: ['Earth spins', 'axis', '24 hours', 'tilted axis', 'orbits', 'Sun'],
      modelEn: 'The Sun is not moving around the Earth; the Earth spins on its axis once every 24 hours, making the Sun appear to move across the sky from East to West. Seasons happen because the Earths axis is tilted as it orbits the Sun, so each hemisphere gets higher sunlight and longer days in summer.',
      explainVi: 'Nhấn mạnh 2 sự thật chống hiểu nhầm: (1) Ngày đêm và Mặt Trời mọc–lặn là do Trái Đất TỰ QUAY quanh trục (24 giờ); (2) Mùa Hè/Đông là do TRỤC NGHIÊNG (tilted axis) khi quay quanh Mặt Trời, KHÔNG phải do gần hay xa Mặt Trời!',
      ttsEn: 'The Sun appears to move from East to West because the Earth spins on its axis every 24 hours. Seasons happen because the Earths axis is tilted as it orbits the Sun, giving one hemisphere longer days and higher Sun in summer.',
      ttsVi: 'Mặt Trời có vẻ mọc hướng Đông lặn hướng Tây là vì Trái Đất tự quay quanh trục mỗi 24 giờ. Các mùa sinh ra vì trục Trái Đất nghiêng khi quay quanh Mặt Trời.'
    },
    {
      id: 'es10', unit: '5E', part: 'Part 2',
      questionEn: 'Why do we see different phases of the Moon during a month even though the Moon does not change shape?',
      questionVi: 'Vì sao ta thấy các pha khác nhau của Mặt Trăng trong tháng dù Mặt Trăng không đổi hình dạng?',
      keywords: ['reflects sunlight', 'orbits Earth', '28 days', 'lit half', 'phases'],
      modelEn: 'The Moon is a sphere that does not make its own light; it reflects sunlight, so one half is always lit. As the Moon orbits the Earth every 28 days, we see different amounts of its lit half from Earth, creating the phases from New Moon to Full Moon.',
      explainVi: 'Luôn có đúng một nửa Mặt Trăng hướng về Mặt Trời được chiếu sáng. Vì Mặt Trăng quay quanh Trái Đất mỗi 28 ngày nên góc nhìn từ Trái Đất thay đổi: lúc thấy cả nửa sáng (Full Moon), lúc thấy lưỡi liềm, lúc không thấy (New Moon).',
      ttsEn: 'The Moon reflects sunlight so one half is always lit. As the Moon orbits the Earth every 28 days, we see different amounts of its lit half, creating the phases of the Moon.',
      ttsVi: 'Mặt Trăng phản chiếu ánh sáng Mặt Trời nên luôn có một nửa được chiếu sáng. Khi Mặt Trăng quay quanh Trái Đất mỗi 28 ngày, ta nhìn thấy các phần khác nhau của nửa sáng đó tạo ra các pha.'
    },
    {
      id: 'es11', unit: '5F', part: 'Part 2',
      questionEn: 'Why can astronauts not hear an explosion in outer space, and how do our ears hear sound on Earth?',
      questionVi: 'Vì sao phi hành gia không nghe thấy tiếng nổ ngoài vũ trụ, và tai người nghe âm thanh trên Trái Đất theo đường nào?',
      keywords: ['vibrations', 'vacuum', 'solids liquids gases', 'eardrum', 'cochlea', 'auditory nerve'],
      modelEn: 'Sound needs matter (solids, liquids or gases) for vibrations to travel through. Outer space is a vacuum with no air, so sound cannot travel there. On Earth, vibrations travel down the ear canal, make the eardrum and ear bones vibrate, and the cochlea sends electrical impulses along the auditory nerve to the brain.',
      explainVi: 'Ý 1: Âm thanh là dao động lan qua vật chất; vũ trụ là chân không (không có không khí) nên hoàn toàn im lặng. Ý 2: Thuộc chuỗi 6 trạm của tai: Pinna → Ear canal → Eardrum → Ear bones → Cochlea (xung điện impulses) → Auditory nerve → Brain.',
      ttsEn: 'Sound needs solids, liquids or gases to travel through, so it cannot travel through the vacuum of space. In the ear, vibrations move the eardrum and ear bones, and the cochlea sends impulses along the auditory nerve to the brain.',
      ttsVi: 'Âm thanh cần chất rắn, lỏng hoặc khí để truyền đi nên không thể truyền qua chân không vũ trụ. Trong tai, rung động làm rung màng nhĩ và xương tai, rồi ốc tai gửi xung điện theo dây thần kinh thính giác lên não.'
    },
    {
      id: 'es12', unit: '5F', part: 'Part 2',
      questionEn: 'How can a musician make a higher pitch on (a) a guitar string and (b) a wind instrument like a flute?',
      questionVi: 'Nhạc công làm cách nào để tạo âm cao hơn (higher pitch) trên (a) đàn guitar và (b) nhạc cụ hơi như sáo?',
      keywords: ['pitch', 'shorter', 'tighter', 'thinner', 'air column', 'loudness'],
      modelEn: 'On a guitar, a higher pitch is made by pressing the string to make it shorter, tightening it, or using a thinner string. On a flute or bottle, a higher pitch is made by making the vibrating air column shorter (opening finger holes or adding more water). Plucking or blowing harder only changes loudness, not pitch.',
      explainVi: 'Quy tắc vàng đổi Pitch: Ngắn hơn (shorter) · Căng hơn (tighter) · Mảnh hơn (thinner) → rung nhanh hơn → âm CAO hơn. Trên sáo hoặc chai nước khi thổi, mở lỗ gần miệng thổi hoặc rót thêm nước làm ngắn cột khí (air column) → âm cao hơn. Gảy/thổi mạnh hơn chỉ đổi độ to (loudness)!',
      ttsEn: 'On a guitar, make the string shorter, tighter or thinner for a higher pitch. On a wind instrument, make the air column shorter for a higher pitch. Plucking or blowing harder only increases loudness, not pitch.',
      ttsVi: 'Trên đàn guitar, làm dây ngắn hơn, căng hơn hoặc mảnh hơn để có âm cao hơn. Trên nhạc cụ hơi, làm cột không khí ngắn hơn để âm cao hơn. Gảy hay thổi mạnh hơn chỉ làm âm to hơn chứ không đổi độ cao.'
    }
  ],

  /* ===== 20 CÂU PHÒNG THI THỬ SONG NGỮ (10 PART 1 + 10 PART 2 · THANG 10) ===== */
  mockExam: [
    /* Part 1 (10 questions: q01–q10) */
    {
      id: 'q01', part: 'Part 1', unit: '5A', type: 'Thuật ngữ EN',
      qEn: 'Which statement correctly describes the difference between arteries and veins?',
      qVi: 'Phát biểu nào mô tả đúng sự khác nhau giữa động mạch (arteries) và tĩnh mạch (veins)?',
      options: [
        'Arteries carry blood away from the heart; veins carry blood back towards the heart.',
        'Veins carry blood away from the heart; arteries bring blood back.',
        'Both arteries and veins only carry blood inside the bones.',
        'Arteries pump air into the lungs while veins pump water.'
      ],
      ans: 0,
      explain: 'Chuẩn Glossary trang 78 & 80: Artery = blood vessel carrying blood AWAY from your heart; Vein = carrying blood TOWARDS your heart.'
    },
    {
      id: 'q02', part: 'Part 1', unit: '5A', type: 'Đồ thị & Thí nghiệm',
      qEn: 'After running for 3 minutes, Anita took 4 minutes for her pulse rate to return to resting level, while Bethany took 6 minutes (peak 145 bpm vs 130 bpm). What does this line graph evidence show?',
      qVi: 'Sau khi chạy 3 phút, nhịp mạch Anita hồi về mức nghỉ sau 4 phút (đỉnh 130 bpm) còn Bethany mất 6 phút (đỉnh 145 bpm). Đồ thị này chứng tỏ điều gì?',
      options: [
        'Anita exercised much harder than Bethany.',
        'Bethany worked harder during exercise (or was less fit), so her heart needed longer to recover.',
        'Neither girl used her muscles during the run.',
        'Pulse rate never changes when you exercise.'
      ],
      ans: 1,
      explain: 'Đồ thị đường SGK trang 14: Đỉnh nhịp mạch cao hơn (145 > 130 bpm) và thời gian hồi phục lâu hơn (6 > 4 phút) chứng tỏ Bethany vận động căng hơn hoặc sức bền tim mạch kém hơn Anita.'
    },
    {
      id: 'q03', part: 'Part 1', unit: '5A', type: 'Vận dụng mới (Transfer)',
      qEn: 'A swimmer pushes water backwards by straightening her elbow. Which muscle in her upper arm is CONTRACTING during this straightening motion?',
      qVi: 'Một vận động viên bơi duỗi thẳng khuỷu tay để đẩy nước ra sau. Cơ nào ở cánh tay trên đang CO LẠI (contracting) khi duỗi tay?',
      options: [
        'The biceps contracts to push the lower arm straight.',
        'The triceps contracts to pull the lower arm straight while the biceps relaxes.',
        'Both biceps and triceps relax completely.',
        'The ribs contract to push the elbow.'
      ],
      ans: 1,
      explain: 'Transfer check: Cơ chỉ kéo chứ không đẩy! Gập tay → biceps co; Duỗi thẳng tay → triceps (cơ mặt sau) co ngắn để kéo cẳng tay duỗi thẳng, còn biceps giãn.'
    },
    {
      id: 'q04', part: 'Part 1', unit: '5A', type: 'Thuật ngữ EN',
      qEn: 'Why did Dr James Lind give citrus fruits (oranges and lemons) to sailors in 1747?',
      qVi: 'Vì sao bác sĩ James Lind cho các thủy thủ ăn cam và chanh vào năm 1747?',
      options: [
        'To test his theory that vitamin C in citrus fruit cures scurvy.',
        'Because citrus fruit contains high levels of calcium for bones.',
        'To replace all carbohydrates and proteins in their diet.',
        'To stop the sailors from getting addicted to nicotine.'
      ],
      ans: 0,
      explain: 'SGK 5Aa trang 6: James Lind làm thí nghiệm kiểm chứng giả thuyết (theory) và phát hiện vitamin C trong cam chanh chữa khỏi bệnh scurvy (chảy máu lợi, rụng răng).'
    },
    {
      id: 'q05', part: 'Part 1', unit: '5B', type: 'Fair Test',
      qEn: 'Minh wants a FAIR TEST to find out if cress seeds need LIGHT to germinate. Dish 1 has 10 seeds on wet cotton in a warm sunny window. What should Dish 2 have?',
      qVi: 'Minh làm thí nghiệm công bằng kiểm tra hạt cải có cần ÁNH SÁNG để nảy mầm không. Đĩa 1: 10 hạt, bông ẩm, cửa sổ ấm có nắng. Đĩa 2 phải bố trí thế nào?',
      options: [
        '10 seeds on dry cotton inside a cold dark fridge.',
        '10 seeds on wet cotton inside a warm dark cupboard.',
        '5 seeds in wet soil in the garden.',
        '20 seeds on wet cotton on the same sunny window.'
      ],
      ans: 1,
      explain: 'Quy tắc Fair Test: CHỈ ĐỔI đúng 1 yếu tố cần thử (Light → Dark); phải giữ nguyên 10 hạt, bông ẩm (water) và nhiệt độ ấm (warmth)!'
    },
    {
      id: 'q06', part: 'Part 1', unit: '5B', type: 'Thuật ngữ EN',
      qEn: 'Which sequence shows the CORRECT order of stages in a flowering plant life cycle starting from a mature flower?',
      qVi: 'Thứ tự nào đúng với vòng đời thực vật có hoa bắt đầu từ khi hoa đã nở?',
      options: [
        'Seed dispersal → Pollination → Germination → Fertilisation',
        'Pollination → Fertilisation → Seed dispersal → Germination',
        'Fertilisation → Pollination → Germination → Seed dispersal',
        'Germination → Seed dispersal → Pollination → Fertilisation'
      ],
      ans: 1,
      explain: 'Chuỗi chuẩn 5Bd: Thụ phấn (Pollination) → Thụ tinh (Fertilisation) tạo quả & hạt → Phát tán hạt (Seed dispersal) → Nảy mầm (Germination) thành cây mới.'
    },
    {
      id: 'q07', part: 'Part 1', unit: '5B', type: 'Vận dụng mới (Transfer)',
      qEn: 'A newly discovered island fruit has tough, waterproof husks filled with trapped air spaces. How are its seeds MOST likely dispersed?',
      qVi: 'Một loại quả mới phát hiện trên đảo có vỏ xơ không thấm nước và nhiều khoang khí bên trong. Hạt của nó phát tán chủ yếu nhờ cách nào?',
      options: [
        'By water — it floats across the sea to new shores.',
        'By hooking onto animal fur.',
        'By wind blowing tiny parachutes.',
        'By exploding pods throwing seeds one metre.'
      ],
      ans: 0,
      explain: 'Transfer check (tương tự quả dừa): Vỏ chống thấm + khoang khí giúp quả nổi lâu trên mặt nước → phát tán nhờ nước (water dispersal).'
    },
    {
      id: 'q08', part: 'Part 1', unit: '5C', type: 'Đồ thị & Thí nghiệm',
      qEn: 'A student seals the tip of a syringe filled with air and pushes the plunger in. The plunger moves halfway down. Then she repeats with liquid water and the plunger does NOT move. What property does this prove?',
      qVi: 'Bịt đầu xy-lanh chứa khí rồi ấn pít-tông thì nén vào được một nửa; làm lại với nước lỏng thì pít-tông không nhúc nhích. Thí nghiệm chứng minh tính chất nào?',
      options: [
        'Liquids have no mass while gases have mass.',
        'Gases can be squashed into a smaller volume, whereas liquids keep a fixed volume.',
        'Water turns into a solid inside a syringe.',
        'Solids can be squashed more easily than gases.'
      ],
      ans: 1,
      explain: 'SGK 5Ce trang 40: Chất khí (gas) có thể nén nhỏ thể tích (squashed), còn chất lỏng (liquid) và chất rắn (solid) giữ nguyên thể tích nên không nén được.'
    },
    {
      id: 'q09', part: 'Part 1', unit: '5C', type: 'Đồ thị & Thí nghiệm',
      qEn: 'When 50 mL of water is poured onto 100 mL of dry sandy soil in a measuring cylinder, the final level is only 130 mL (not 150 mL) and bubbles rise. Why?',
      qVi: 'Rót 50 mL nước vào 100 mL đất cát khô trong ống đong, mực tổng chỉ đạt 130 mL (không phải 150 mL) kèm bọt khí nổi lên. Vì sao?',
      options: [
        '20 mL of water disappeared into thin air immediately.',
        'Water filled the 20 mL of air spaces between soil grains, pushing trapped air out as bubbles.',
        'Soil melted when it touched cold water.',
        'Water shrank because it was squashed by sand.'
      ],
      ans: 1,
      explain: 'SGK 5Cc trang 34: Giữa các hạt đất khô có các khoang không khí (air spaces). Nước chảy lấp đầy 20 mL khoảng trống đó và đẩy không khí thoát ra thành bọt!'
    },
    {
      id: 'q10', part: 'Part 1', unit: '5C', type: 'Thuật ngữ EN',
      qEn: 'Which gas is added to glowing shop signs (bright orange-red) and which gas makes up most of the air?',
      qVi: 'Khí nào dùng trong biển quảng cáo phát sáng và khí nào chiếm tỉ lệ lớn nhất trong không khí?',
      options: [
        'Neon for glowing signs; Nitrogen makes up most of the air.',
        'Oxygen for glowing signs; Carbon dioxide makes up most of the air.',
        'Carbon monoxide for glowing signs; Helium makes up most of the air.',
        'Argon for fizzy drinks; Oxygen makes up most of the air.'
      ],
      ans: 0,
      explain: 'SGK 5Cc trang 36: Neon dùng cho đèn biển hiệu phát sáng (glowing signs), Argon trong bóng đèn sợi đốt, Xenon trong đèn pha xe; còn Nitrogen chiếm nhiều nhất trong không khí (~78%).'
    },

    /* Part 2 (10 questions: q11–q20) */
    {
      id: 'q11', part: 'Part 2', unit: '5D', type: 'Fair Test',
      qEn: 'Lan wants to test if SURFACE AREA affects evaporation speed. She pours 50 mL of water into a narrow glass and 50 mL into a wide shallow plate. What must she keep the SAME?',
      qVi: 'Lan kiểm tra diện tích bề mặt có ảnh hưởng tốc độ bay hơi không bằng cách rót 50 mL nước vào cốc hẹp và 50 mL vào đĩa rộng. Em cần giữ GIỐNG NHAU yếu tố nào?',
      options: [
        'Put the glass in the sun and the plate in the fridge.',
        'Place both in the same room at the same temperature and wind condition for the same time.',
        'Use 100 mL of hot water in the plate and 50 mL of cold water in the glass.',
        'Cover the plate with a plastic lid while leaving the glass open.'
      ],
      ans: 1,
      explain: 'Fair Test (SGK 5Db): Chỉ thay đổi duy nhất diện tích mặt thoáng (cốc hẹp vs đĩa rộng); giữ nguyên lượng nước, nhiệt độ, gió và thời gian đo!'
    },
    {
      id: 'q12', part: 'Part 2', unit: '5D', type: 'Vận dụng mới (Transfer)',
      qEn: 'On a chilly winter morning, Khai breathes out near a cold classroom window and a misty patch forms on the glass. What change of state just happened?',
      qVi: 'Sáng mùa đông lạnh, Khải hà hơi vào kính cửa sổ lạnh thấy xuất hiện mảng mờ đọng giọt li ti. Quá trình chuyển thể nào vừa xảy ra?',
      options: [
        'Evaporation — liquid glass turned into gas.',
        'Condensation — invisible water vapour in warm breath cooled on the cold glass into tiny liquid drops.',
        'Melting — ice on the window melted into water vapour.',
        'Boiling — breath reached 100 °C on the window.'
      ],
      ans: 1,
      explain: 'Transfer check: Hơi thở ấm chứa khí water vapour vô hình; khi chạm mặt kính lạnh, hơi nước mất nhiệt và ngưng tụ (condensation) thành vô số giọt nước lỏng li ti.'
    },
    {
      id: 'q13', part: 'Part 2', unit: '5D', type: 'Đồ thị & Thí nghiệm',
      qEn: 'A beaker of crushed ice at -5 °C is heated steadily on a burner. After 12 minutes the thermometer reads 100 °C and bubbles form throughout the water. What will the thermometer read 2 minutes later while the water is still boiling?',
      qVi: 'Đun đều cốc nước đá từ -5 °C. Sau 12 phút nhiệt kế chỉ 100 °C và nước sôi sùng sục. 2 phút sau khi nước vẫn đang sôi, nhiệt kế sẽ chỉ bao nhiêu?',
      options: [
        '110 °C because the burner keeps adding heat.',
        '100 °C because pure liquid water stays at its boiling point while boiling.',
        '120 °C because bubbles are hotter than water.',
        '80 °C because evaporation cools the burner.'
      ],
      ans: 1,
      explain: 'Bẫy đồ thị gia nhiệt (SGK 5Dd trang 49): Trong suốt lúc đang sôi, nước tinh khiết luôn giữ cố định ở 100 °C (đường đồ thị nằm ngang).'
    },
    {
      id: 'q14', part: 'Part 2', unit: '5D', type: 'Vận dụng mới (Transfer)',
      qEn: 'Moist sea winds blow towards a high mountain range. Side X faces the ocean and gets heavy rain, while Side Y on the far side is very dry. Why does Side X get so much rain?',
      qVi: 'Gió ẩm từ biển thổi vào dãy núi cao. Sườn X đón gió biển mưa rất nhiều, còn sườn Y khuất gió lại rất khô. Vì sao sườn X mưa nhiều?',
      options: [
        'Water vapour rises up the mountain, cools, and condenses into rain clouds on Side X.',
        'Mountains melt snow to create ocean wind.',
        'Water cannot evaporate from oceans near Side Y.',
        'Gravity pulls all rain towards the East.'
      ],
      ans: 0,
      explain: 'SGK 5De trang 53 (Mưa địa hình): Gió mang hơi nước bị núi đẩy lên cao, gặp lạnh nên ngưng tụ thành mây và mưa hết bên sườn đón gió X, sang sườn Y không khí đã khô.'
    },
    {
      id: 'q15', part: 'Part 2', unit: '5E', type: 'Thuật ngữ EN',
      qEn: 'The Sun is about 400 times wider than the Moon, yet they look almost the same size in the sky. Why?',
      qVi: 'Mặt Trời có đường kính lớn gấp khoảng 400 lần Mặt Trăng, nhưng nhìn trên bầu trời chúng lại to gần bằng nhau. Vì sao?',
      options: [
        'The Sun shrinks during the daytime.',
        'The Sun is much further away from Earth (about 400 times further) than the Moon.',
        'The Moon reflects light that makes it grow larger.',
        'Earth atmosphere magnifies the Moon 400 times.'
      ],
      ans: 1,
      explain: 'SGK 5Eb trang 57 (Góc nhìn phối cảnh): Vật ở càng xa trông càng nhỏ. Mặt Trời to gấp ~400 lần nhưng cũng xa Trái Đất gấp ~400 lần Mặt Trăng nên nhìn kích thước góc xấp xỉ nhau.'
    },
    {
      id: 'q16', part: 'Part 2', unit: '5E', type: 'Đồ thị & Thí nghiệm',
      qEn: 'At 12:00 noon on a sunny day, a student measures the shadow of a playground stick. Compared with 8:00 am and 4:00 pm, how does the noon shadow look?',
      qVi: 'Lúc 12 giờ trưa nắng, bóng của chiếc cọc trên sân trường so với lúc 8 giờ sáng và 4 giờ chiều trông như thế nào?',
      options: [
        'The noon shadow is the LONGEST of the day.',
        'The noon shadow is the SHORTEST because the Sun appears highest in the sky.',
        'The shadow never changes length during the day.',
        'The shadow points in the exact same direction all day.'
      ],
      ans: 1,
      explain: 'SGK 5Ec trang 60–61 (Sundials): Buổi sáng và chiều Mặt Trời ở thấp nên bóng dài; giữa trưa Mặt Trời lên cao nhất nên bóng ngắn nhất.'
    },
    {
      id: 'q17', part: 'Part 2', unit: '5E', type: 'Vận dụng mới (Transfer)',
      qEn: 'In June, the North Pole is tilted TOWARDS the Sun. Which statement is TRUE about June in the UK (Northern Hemisphere) and Australia (Southern Hemisphere)?',
      qVi: 'Tháng 6, Bắc Cực nghiêng VỀ PHÍA Mặt Trời. Nhận định nào ĐÚNG về tháng 6 ở Anh (Bắc Bán Cầu) và Úc (Nam Bán Cầu)?',
      options: [
        'Both the UK and Australia have summer.',
        'The UK has summer with longer days, while Australia has winter with shorter days.',
        'The UK has winter because it is further from the Moon.',
        'Day and night are always 12 hours everywhere in June.'
      ],
      ans: 1,
      explain: 'SGK 5Ed trang 63: Khi Bắc Bán Cầu nghiêng về phía Mặt Trời (tháng 6), nước Anh vào mùa Hè ngày dài đêm ngắn, còn nước Úc ở Nam Bán Cầu nghiêng ra xa nên vào mùa Đông.'
    },
    {
      id: 'q18', part: 'Part 2', unit: '5F', type: 'Đồ thị & Thí nghiệm',
      qEn: 'Four materials are tested to wrap an alarm clock for SOUNDPROOFING: thin foil, glass, soft foam sponge, and wood. Which material will ABSORB the most sound?',
      qVi: 'Thử nghiệm 4 vật liệu bọc đồng hồ báo thức để chống ồn (soundproofing): giấy bạc mỏng, kính, mút xốp mềm, gỗ. Vật liệu nào hấp thụ (absorb) nhiều âm thanh nhất?',
      options: [
        'Soft foam sponge — soft materials with trapped air pockets absorb sound vibrations best.',
        'Glass — hard smooth surfaces absorb the most sound.',
        'Wood — solids carry vibrations slowest.',
        'Thin foil — shiny surfaces stop all vibrations.'
      ],
      ans: 0,
      explain: 'SGK 5Fc trang 72: Vật liệu mềm, xốp như mút (foam) hoặc bông hấp thụ rung động âm thanh tốt nhất nên được dùng làm chụp tai chống ồn (ear defenders) và phòng cách âm.'
    },
    {
      id: 'q19', part: 'Part 2', unit: '5F', type: 'Vận dụng mới (Transfer)',
      qEn: 'A student fills 4 identical glass bottles with water: Bottle 1 (almost full), Bottle 2 (half full), Bottle 3 (quarter full), Bottle 4 (empty). She BLOWS across the top of each bottle. Which gives the LOWEST pitch?',
      qVi: 'Có 4 chai thủy tinh giống hệt nhau: Chai 1 (gần đầy nước), Chai 2 (nửa chai), Chai 3 (1/4 chai), Chai 4 (rỗng). Khi THỔI ngang miệng từng chai, chai nào phát ra âm TRẦM NHẤT (lowest pitch)?',
      options: [
        'Bottle 1 (almost full of water)',
        'Bottle 2 (half full)',
        'Bottle 3 (quarter full)',
        'Bottle 4 (empty — longest vibrating air column)'
      ],
      ans: 3,
      explain: 'SGK 5Fe trang 76: Khi thổi, phần dao động là cột không khí (air column). Chai 4 rỗng có cột không khí DÀI NHẤT → dao động chậm nhất → pitch TRẦM NHẤT!'
    },
    {
      id: 'q20', part: 'Part 2', unit: '5F', type: 'Vận dụng mới (Transfer)',
      qEn: 'On a guitar, Khai wants to change a note to make it BOTH higher in pitch AND quieter. What two things should he do?',
      qVi: 'Trên đàn guitar, Khải muốn nốt nhạc vừa CAO HƠN (higher pitch) vừa NHỎ HƠN (quieter). Em cần làm 2 thao tác nào?',
      options: [
        'Use a thicker string and pluck it harder.',
        'Press the fret to make the vibrating string shorter (or tighten it) AND pluck it more gently.',
        'Loosen the string AND pluck it harder.',
        'Pluck the same open string much more gently to raise the pitch.'
      ],
      ans: 1,
      explain: 'Transfer check chốt Unit 5F: Muốn Pitch CAO hơn → làm dây ngắn hơn/căng hơn/mảnh hơn; muốn âm NHỎ hơn (quieter) → gảy nhẹ tay hơn (giảm loudness)!'
    }
  ]
};
