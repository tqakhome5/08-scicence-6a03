/**
 * assets/data/p2-u02-data.js — Dữ liệu Song ngữ Unit 5E: Earth, Sun and Moon (Part 2 · Physics · tr. 54–65)
 * Nguồn chuẩn: part-2/unit-5e-earth-sun-and-moon.md & phu-luc/glossary-index.md (Science 6 NSHM)
 * - 5 Lessons chi tiết (5Ea – 5Ee) chuẩn Không gian Ôn nhanh 5 phút 5 Mảnh + SVG Light/Dark
 * - Bảng 12 thuật ngữ Anh–Việt có nút phát âm EN + Chế độ Che ô
 * - 3 Bẫy đề + 3 Giải thích Khoa học Song ngữ mở từng bước + 5 Câu Quiz Transfer Check
 * - Bộ dựng SVG động cho Lab Ngày–Đêm/Sundial/4 Mùa & 28 Ngày Pha Mặt Trăng (SCIENCE6_U5E_LAB)
 */
(function () {
  'use strict';

  window.SCIENCE6_CHAPTER_LESSONS = window.SCIENCE6_CHAPTER_LESSONS || {};
  window.SCIENCE6_UNIT_META = window.SCIENCE6_UNIT_META || {};

  window.SCIENCE6_CHAPTER_LESSONS['p2-u02'] = [
    /* ================= LESSON 1: 5Ea ================= */
    {
      num: 'Lesson 1',
      name: '5Ea: The shape of the Earth (Bằng chứng Trái Đất hình cầu)',
      pages: 'tr. 54–55',
      thumbImg: 'assets/img/u5e-l1-earth-shape.jpg',
      heroImg: 'assets/img/u5e-l1-earth-shape.jpg',
      teaser: 'Hơn 2000 năm trước chưa có tên lửa hay ảnh vệ tinh, làm sao con người đã biết Trái Đất tròn như quả bóng?',
      core: 'Trái Đất (<span class="sci-term">Earth</span>), Mặt Trăng và Mặt Trời đều có dạng <strong>hình cầu (<span class="sci-term">sphere</span>)</strong> như quả bóng đá. Dù trước năm 1961 chưa ai bay vào vũ trụ, con người đã biết điều này hơn 2000 năm nhờ các <strong>quan sát (<span class="sci-term">observations</span>)</strong> làm <strong>bằng chứng (<span class="sci-term">evidence</span>)</strong>.',
      example: 'Tàu buồm đi xa khuất phần thân trước, chóp buồm khuất sau cùng; bóng của hai chiếc cọc giống nhau ở hai nơi khác nhau có chiều dài khác nhau; tàu <strong>Victoria</strong> (1519) đi vòng quanh thế giới; <strong>Yuri Gagarin</strong> (1961) là người đầu tiên nhìn Trái Đất từ vũ trụ.',
      hook: 'Không cần đợi ảnh chụp từ không gian — chỉ cần quan sát <strong>thuyền khuất dần ở đường chân trời</strong> và <strong>độ dài bóng cọc khác nhau giữa các vùng</strong> là đủ chứng minh Trái Đất là một <strong>quả cầu (<span class="sci-term">sphere</span>)</strong>!',
      hookEn: 'The Earth, Moon and Sun are all spherical. Over 2000 years before Yuri Gagarin saw Earth from space in 1961, observations of ships disappearing hull-first over the horizon and different shadow lengths gave strong evidence that Earth is a sphere.',
      funFact: 'Một chiếc đĩa CD nhìn thẳng cũng thấy hình tròn! Muốn chắc chắn Mặt Trăng là khối cầu sphere, phi hành gia phải bay vòng quanh chụp từ nhiều góc.',
      historyFact: 'Năm 1519, con tàu Victoria rời Bồ Đào Nha và sau 3 năm đi trọn một vòng quanh thế giới. Đến năm 1961, Yuri Gagarin trở thành người đầu tiên nhìn thấy Trái Đất từ vũ trụ!',
      whenUsed: 'Khi đề hỏi bằng chứng Trái Đất hình cầu trước khi có tàu vũ trụ, so sánh bóng cọc trên Trái Đất phẳng vs. hình cầu, hoặc giải thích vì sao ta biết Mặt Trăng/Mặt Trời là khối cầu chứ không phải đĩa phẳng.',
      tts: 'Bài 5Ea: Hình dạng của Trái Đất. Trái Đất, Mặt Trăng và Mặt Trời đều có dạng hình cầu giống quả bóng đá. Yuri Gagarin là người đầu tiên nhìn thấy Trái Đất từ không gian vào năm 1961. Tuy nhiên, từ hơn hai nghìn năm trước, loài người đã dùng quan sát làm bằng chứng chứng minh Trái Đất hình cầu: thứ nhất, khi tàu buồm đi xa, phần đáy thân tàu khuất trước còn đỉnh buồm khuất sau cùng; thứ hai, dưới chùm tia nắng song song, bóng của hai chiếc cọc giống nhau ở hai nơi khác nhau có chiều dài khác nhau; thứ ba, con tàu Victoria khởi hành từ Bồ Đào Nha năm 1519 đã đi trọn một vòng quanh thế giới trở về sau ba năm.',
      ttsEn: 'The Earth, Moon and Sun are all shaped like spheres. Yuri Gagarin became the first person to see the Earth from space in 1961, yet people knew it was a sphere over two thousand years earlier. Sailing ships disappear bottom first over the curved horizon, identical sticks cast different shadow lengths in different places, and the ship Victoria sailed all the way around the world starting in 1519.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Bằng chứng Trái Đất hình cầu: thuyền khuất chân trời và bóng cọc khác nhau"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="16" y="20" width="138" height="118" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.5"/><text x="85" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Ship over Horizon</text><path d="M22 124 Q85 90 148 124 L148 134 L22 134 Z" fill="var(--sci-part1)" opacity="0.72"/><polygon points="44,104 66,104 61,111 49,111" fill="var(--ink)"/><polygon points="55,82 55,103 68,100" fill="#FFFFFF" stroke="var(--ink)" stroke-width="1"/><polygon points="106,96 106,108 117,106" fill="#FFFFFF" stroke="var(--ink)" stroke-width="1"/><text x="55" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="var(--sci-part1)">Near</text><text x="112" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Hull hidden</text><rect x="166" y="20" width="138" height="118" rx="10" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/><text x="235" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Different Shadows</text><line x1="176" y1="62" x2="218" y2="62" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/><line x1="176" y1="92" x2="214" y2="92" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/><path d="M294 52 A56 56 0 0 0 248 132 L294 132 Z" fill="var(--sci-part2)" opacity="0.75"/><line x1="254" y1="92" x2="232" y2="92" stroke="var(--ink)" stroke-width="2.5"/><text x="228" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="var(--sci-part2)">No shadow</text><line x1="274" y1="62" x2="264" y2="46" stroke="var(--ink)" stroke-width="2.5"/><line x1="274" y1="62" x2="288" y2="54" stroke="#DC2626" stroke-width="3"/><text x="242" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Shadow!</text><text x="160" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Earth, Moon &amp; Sun are spheres · Yuri Gagarin (1961)</text></svg>',
      hotspots: [
        {
          x: 11,
          y: 44,
          label: 'Tàu buồm gần bờ',
          text: 'Khi tàu còn gần, mình nhìn rõ cả thân tàu lẫn cánh buồm cao trên mặt biển.',
          ttsEn: 'When a sailing ship is close to shore, you can see both its hull and its sails.'
        },
        {
          x: 40,
          y: 50,
          label: 'Thân tàu khuất trước ở chân trời',
          text: 'Khi tàu đi xa qua đường chân trời cong, phần đáy thân tàu biến mất trước còn chóp buồm khuất sau cùng.',
          ttsEn: 'As a ship sails away over the curved horizon, the bottom disappears first and the sail tops last.'
        },
        {
          x: 74,
          y: 52,
          label: 'Cọc thẳng nắng không có bóng',
          text: 'Tại nơi Mặt Trời chiếu thẳng đỉnh đầu lúc trưa hè, chiếc cọc cắm đứng hoàn toàn không đổ bóng.',
          ttsEn: 'Where the Sun shines straight overhead, a vertical stick casts no shadow at all.'
        },
        {
          x: 62,
          y: 53,
          label: 'Cọc vĩ độ cao lại có bóng dài',
          text: 'Cùng lúc đó ở nơi khác trên mặt cầu cong, chiếc cọc y hệt lại có bóng đổ rõ rệt — bằng chứng <span class="sci-term">evidence</span> Trái Đất tròn.',
          ttsEn: 'At the same time elsewhere on the curved Earth, an identical stick casts a clear shadow.'
        }
      ],
      quickPoints: [
        { icon: '⚽', title: 'Trái Đất là khối cầu Sphere', text: 'Trái Đất, Mặt Trăng và Mặt Trời đều là <span class="sci-term">spheres</span> tròn như quả bóng đá, không phải chiếc đĩa phẳng.' },
        { icon: '⛵', title: 'Bằng chứng tàu buồm & bóng cọc', text: 'Tàu đi xa khuất đáy trước và hai cọc giống nhau ở hai nơi có độ dài bóng khác nhau chứng tỏ mặt đất cong.' },
        { icon: '🚀', title: 'Tàu Victoria & Yuri Gagarin', text: 'Tàu Victoria (1519) đi vòng quanh thế giới trong 3 năm; Yuri Gagarin (1961) là người đầu tiên nhìn Trái Đất từ vũ trụ.' }
      ],
      points: [
        {
          label: 'Hình cầu (Sphere) & Dấu mốc Yuri Gagarin 1961 (tr. 54)',
          body: 'Ảnh phi hành gia chụp từ Mặt Trăng cho thấy Trái Đất là một <strong>hình cầu (<span class="sci-term">sphere</span>)</strong> như quả bóng đá (<span class="sci-term">football</span>), không phải cái đĩa hay hình hộp. <strong>Yuri Gagarin</strong> (1934–1968) là người đầu tiên nhìn thấy Trái Đất từ vũ trụ năm <strong>1961</strong>.'
        },
        {
          label: 'Bằng chứng 1: Thuyền buồm trên đường chân trời (tr. 54)',
          body: 'Người cổ đại trên thảo nguyên châu Phi ít đi xa nên tưởng Trái Đất phẳng. Khi đi biển buôn bán, họ quan sát thấy <strong>phần thân dưới tàu khuất trước</strong>, còn <strong>đỉnh cánh buồm khuất sau cùng</strong> — điều chỉ xảy ra trên mặt biển cong!'
        },
        {
          label: 'Bằng chứng 2: Bóng cọc khác nhau ở các nơi (tr. 55)',
          body: 'Nếu Trái Đất phẳng, các tia nắng song song chiếu xuống khiến hai cọc giống nhau có <strong>bóng dài bằng nhau ở mọi nơi</strong>. Thực tế trên Trái Đất hình cầu: nơi gần xích đạo trưa hè Mặt Trời chiếu thẳng đỉnh đầu nên <strong>không có bóng</strong>, còn nơi vĩ độ cao hơn luôn có bóng đổ.'
        },
        {
          label: 'Chuyến đi tàu Victoria (1519) & Mặt Trăng, Mặt Trời (tr. 55)',
          body: 'Tàu <strong>Victoria</strong> rời Bồ Đào Nha năm 1519 (cùng 4 tàu khác) và là tàu đầu tiên đi vòng quanh thế giới trở về sau 3 năm, thuyết phục thêm nhiều người rằng không có mép vực thế giới. Mặt Trăng và Mặt Trời cũng là <strong>khối cầu</strong> (phi hành gia đã bay quanh Mặt Trăng, ảnh chụp vũ trụ chứng minh không phải đĩa phẳng như đĩa CD).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải thích bằng chứng tàu buồm (Câu 2 tr. 54)',
          problem: 'a) How did sailing ships help people know the Earth is a sphere? b) Why could they not just look at a photograph of the Earth?',
          hint: 'Mô tả phần nào của tàu khuất trước/sau và nhớ mốc thời gian trước năm 1961 chưa có tàu vũ trụ hay máy ảnh ngoài không gian.',
          steps: [
            '<strong>Bước 1 (Ý a):</strong> Khi tàu ra khơi, <strong>phần đáy thân tàu khuất trước</strong> và <strong>đỉnh buồm khuất sau cùng</strong> do mặt biển cong theo hình cầu.',
            '<strong>Bước 2 (Ý b):</strong> Hơn 2000 năm trước chưa có máy ảnh, tên lửa hay tàu vũ trụ bay lên không gian để chụp toàn cảnh Trái Đất.',
            '<strong>Bước 3 (Câu tiếng Anh chuẩn):</strong> <em>a) The bottom of a sailing ship disappeared first and the tops of the sails last, which only happens on a curved sphere. b) Cameras and spacecraft had not been invented yet.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Chứng minh bằng bóng cọc (Câu 3 tr. 55)',
          problem: 'How can shadows of identical sticks in different places show that the Earth is not flat?',
          hint: 'Đối chiếu 2 kết quả: Trái Đất phẳng (bóng bằng nhau khắp nơi) vs. Trái Đất hình cầu (chiều dài bóng khác nhau ở các vĩ độ).',
          steps: [
            '<strong>Bước 1 (Giả sử phẳng):</strong> Nếu Trái Đất phẳng, tia nắng song song chiếu cùng góc nên hai chiếc cọc giống nhau ở hai nơi khác nhau sẽ tạo bóng dài bằng nhau.',
            '<strong>Bước 2 (Thực tế hình cầu):</strong> Do bề mặt cong, một cọc ở nơi Mặt Trời chiếu thẳng đỉnh đầu lúc trưa hè sẽ không có bóng, trong khi cọc ở nơi xa hơn luôn có bóng dài → chứng tỏ Trái Đất hình cầu.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm hình tròn phẳng (circle / flat disc) với hình cầu (sphere)',
          wrong: 'Nhìn thấy Mặt Trăng tròn trên bầu trời đêm rồi kết luận ngay đó là bằng chứng Mặt Trăng là khối cầu.',
          right: 'Từ mặt đất, một <strong>đĩa phẳng (như đĩa CD)</strong> nhìn thẳng cũng thấy hình tròn! Ta biết Mặt Trăng &amp; Mặt Trời là <strong>sphere</strong> nhờ phi hành gia bay vòng quanh Mặt Trăng và ảnh chụp nhiều góc từ không gian.'
        },
        {
          title: 'Nhầm thứ tự khuất của tàu buồm',
          wrong: 'Nói rằng toàn bộ con tàu thu nhỏ dần rồi biến mất cùng lúc như trên mặt phẳng.',
          right: 'Nhờ bề mặt cong của Trái Đất, <strong>phần đáy thân tàu khuất trước</strong>, còn <strong>chóp buồm cao nhất khuất cuối cùng</strong>.'
        }
      ],
      quickCheck: [
        {
          q: 'Which of these everyday objects is shaped like a SPHERE?',
          opts: ['A dinner plate', 'A football', 'A cereal box', 'A flat CD'],
          ans: 1,
          exp: '<strong>A football</strong> (quả bóng đá) là hình cầu 3 chiều (<span class="sci-term">sphere</span>), còn đĩa ăn hay đĩa CD chỉ là hình tròn phẳng.'
        },
        {
          q: 'Who was the first person to look at the Earth from space, and in which year?',
          opts: ['Neil Armstrong in 1969', 'Yuri Gagarin in 1961', 'Joseph Priestley in 1772', 'William Ramsay in 1894'],
          ans: 1,
          exp: 'Nhà du hành vũ trụ <strong>Yuri Gagarin</strong> (1934–1968) là người đầu tiên nhìn thấy Trái Đất từ vũ trụ vào năm <strong>1961</strong>.'
        },
        {
          q: 'If the Earth were completely flat, what would happen to the shadows of two identical sticks at noon in two different places?',
          opts: ['They would have the exact same length', 'One stick would have no shadow at all', 'Neither stick would make a shadow', 'The shadows would point in opposite directions'],
          ans: 0,
          exp: 'Trên mặt phẳng dưới chùm tia nắng song song, hai cọc giống nhau sẽ có <strong>bóng dài bằng nhau tuyệt đối</strong> — khác hẳn thực tế trên Trái Đất hình cầu!'
        }
      ],
      rewardItem: {
        id: 'sci-u5e-l1',
        icon: '🌍',
        name: 'Quả Địa Cầu Tròn',
        rarity: 'common',
        desc: 'Biết đủ bằng chứng chứng minh Trái Đất hình cầu.'
      }
    },

    /* ================= LESSON 2: 5Eb ================= */
    {
      num: 'Lesson 2',
      name: '5Eb: The size of the Earth, Sun & Moon (Kích thước & khoảng cách)',
      pages: 'tr. 56–57',
      thumbImg: 'assets/img/u5e-l2-earth-sun-moon-size.jpg',
      heroImg: 'assets/img/u5e-l2-earth-sun-moon-size.jpg',
      teaser: 'Mặt Trời to gấp 400 lần Mặt Trăng, vậy sao nhìn lên bầu trời hai thiên thể lại có vẻ to bằng nhau?',
      core: 'Đường kính: <strong>Mặt Trăng ~4 000 km</strong> &lt; <strong>Trái Đất ~13 000 km</strong> &lt; <strong>Mặt Trời 1 400 000 km</strong> (lớn hơn Trái Đất &gt;100 lần và hơn Mặt Trăng <strong>400 lần</strong>). Khoảng cách: xếp vừa <strong>30 Trái Đất</strong> tới Mặt Trăng, nhưng phải xếp <strong>hơn 1 000 Trái Đất (~150 triệu km)</strong> mới tới Mặt Trời!',
      example: 'Đứng trên mặt đất thấy đường chân trời (<span class="sci-term">horizon</span>) thẳng tắp vì Trái Đất khổng lồ, nhưng ngồi máy bay bay rất cao thấy đường chân trời cong. Chiếc máy bay chở khách khổng lồ ở xa trông nhỏ hơn máy bay nhỏ ở gần — y hệt lý do Mặt Trời và Mặt Trăng trông to xấp xỉ nhau trên bầu trời!',
      hook: 'Mặt Trời to gấp <strong>400 lần</strong> Mặt Trăng nhưng lại ở <strong>xa hơn rất nhiều</strong> (~150 triệu km vs. 30 đường kính Trái Đất) — nhờ <strong>hiệu ứng xa–gần (perspective)</strong> mà từ Trái Đất ta thấy hai thiên thể tròn to gần bằng nhau!',
      hookEn: 'Diameters: Moon ~4000 km, Earth ~13000 km, Sun 1,400,000 km (over 100x Earth and 400x Moon). The Moon is 30 Earths away while the Sun is over 1000 Earths (150 million km) away, so perspective makes them appear a similar size.',
      funFact: 'Bề mặt Mặt Trời nóng tới 6 000 °C! Nhờ sức nóng khủng khiếp đó mà dù cách tận 150 triệu km, Khải đứng ngoài sân vẫn thấy nắng ấm rực rỡ.',
      historyFact: 'Hơn 2200 năm trước, nhà toán học Hy Lạp Eratosthenes chỉ dùng độ dài bóng nắng ở hai thành phố Ai Cập mà đã tính gần đúng chu vi khổng lồ của Trái Đất.',
      whenUsed: 'Khi sắp xếp thứ tự kích thước/khoảng cách Earth–Sun–Moon, giải thích vì sao Trái Đất trông phẳng dưới chân, giải thích hiệu ứng xa–gần (máy bay chở khách vs. máy bay nhỏ), hoặc lập mô hình tỉ lệ bằng các quả bóng.',
      tts: 'Bài 5Eb: Kích thước và khoảng cách của Trái Đất, Mặt Trời và Mặt Trăng. Trái Đất rất lớn nên khi đứng trên mặt đất ta thấy đường chân trời phẳng thẳng, chỉ khi lên máy bay bay rất cao mới thấy đường chân trời cong nhẹ. Đường kính Mặt Trăng gần 4 nghìn ki-lô-mét, Trái Đất gần 13 nghìn ki-lô-mét, còn Mặt Trời khổng lồ tới 1 triệu 4 trăm nghìn ki-lô-mét, lớn hơn Trái Đất hơn một trăm lần và lớn hơn Mặt Trăng bốn trăm lần. Ta xếp vừa 30 Trái Đất tới Mặt Trăng, nhưng phải xếp hơn 1 nghìn Trái Đất, gần 150 triệu ki-lô-mét mới tới Mặt Trời. Vì Mặt Trời ở xa hơn rất nhiều nên nhìn từ Trái Đất nó trông to xấp xỉ Mặt Trăng. Bề mặt Mặt Trời nóng tới 6 nghìn độ C.',
      ttsEn: 'The Earth looks flat from the ground because it is huge, though high-flying aeroplanes reveal a curved horizon. The Moon has a diameter of nearly 4000 km, Earth nearly 13000 km, and the Sun 1,400,000 km—over 100 times wider than Earth and 400 times wider than the Moon. The Moon is 30 Earths away whereas the Sun is nearly 150 million km away, so they seem similar in size from Earth.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Tỉ lệ kích thước và khoảng cách Mặt Trời, Trái Đất và Mặt Trăng"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><path d="M12 22 A110 110 0 0 1 12 152 Z" fill="#F59E0B" opacity="0.88"/><text x="34" y="92" font-size="12" font-weight="800" fill="var(--ink)">Sun</text><text x="34" y="108" font-size="11" font-weight="700" fill="var(--sci-exam)">1.4M km</text><line x1="76" y1="86" x2="188" y2="86" stroke="var(--sci-exam)" stroke-width="2" stroke-dasharray="5 3"/><text x="132" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">&gt;1000 Earths (150M km)</text><circle cx="204" cy="86" r="14" fill="var(--sci-part1)"/><text x="204" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Earth</text><text x="204" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">13 000 km</text><line x1="222" y1="86" x2="278" y2="86" stroke="var(--sci-part2)" stroke-width="2" stroke-dasharray="3 3"/><text x="250" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part2)">30 Earths</text><circle cx="290" cy="86" r="5" fill="var(--muted)"/><text x="290" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Moon</text><text x="290" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">4000 km</text><text x="160" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Sun = 400× wider than Moon · Surface = 6000 °C</text></svg>',
      hotspots: [
        {
          x: 10,
          y: 50,
          label: 'Mặt Trời khổng lồ (1 400 000 km)',
          text: 'Đường kính Mặt Trời đạt 1 400 000 km, rộng hơn Trái Đất trên 100 lần và hơn Mặt Trăng đúng 400 lần.',
          ttsEn: 'The Sun is 1,400,000 kilometres wide—over 100 times wider than Earth and 400 times wider than the Moon.'
        },
        {
          x: 33,
          y: 50,
          label: 'Xa hơn 1 000 Trái Đất (~150 triệu km)',
          text: 'Khoảng cách tới Mặt Trời xếp vừa hơn 1 000 Trái Đất, nên từ Trái Đất nhìn lên Mặt Trời nhỏ đi rất nhiều.',
          ttsEn: 'The Sun is over 1000 Earths, or nearly 150 million kilometres, away from us.'
        },
        {
          x: 61,
          y: 50,
          label: 'Trái Đất (~13 000 km)',
          text: 'Trái Đất rộng gần 13 000 km, lớn hơn Mặt Trăng hơn 3 lần. Vì quá to nên đứng dưới đất ta thấy <span class="sci-term">horizon</span> phẳng thẳng.',
          ttsEn: 'Earth is nearly 13,000 kilometres across, so huge that the horizon looks flat from the ground.'
        },
        {
          x: 89,
          y: 50,
          label: 'Mặt Trăng (~4 000 km · 30 Trái Đất)',
          text: 'Mặt Trăng nhỏ nhất (~4 000 km) nhưng nằm rất gần ta (chỉ 30 Trái Đất), nên trông to xấp xỉ Mặt Trời trên bầu trời.',
          ttsEn: 'The Moon is nearly 4000 kilometres across and only 30 Earths away, so it looks similar in size to the Sun.'
        }
      ],
      quickPoints: [
        { icon: '📏', title: 'Thứ tự đường kính 3 thiên thể', text: 'Từ lớn đến nhỏ: Sun 1 400 000 km, Earth 13 000 km, Moon 4 000 km. Mặt Trời to gấp 400 lần Mặt Trăng!' },
        { icon: '🌌', title: 'Chênh lệch khoảng cách khủng', text: 'Xếp vừa 30 Trái Đất tới Mặt Trăng, nhưng phải xếp hơn 1 000 Trái Đất (~150 triệu km) mới chạm tới Mặt Trời.' },
        { icon: '✈️', title: 'Hiệu ứng xa–gần (Perspective)', text: 'Vật khổng lồ ở rất xa trông nhỏ lại, y như máy bay chở khách ở xa trông nhỏ bằng máy bay cánh quạt ở gần.' }
      ],
      points: [
        {
          label: 'Vì sao Trái Đất trông phẳng? (Horizon — tr. 56)',
          body: 'Vì Trái Đất quá khổng lồ so với cơ thể người, phần <strong>đường chân trời (<span class="sci-term">horizon</span>)</strong> ta nhìn thấy từ mặt đất trông thẳng tắp. Chỉ khi đi rất xa (như ngồi trên máy bay bay rất cao) ta mới thấy rõ đường chân trời hơi cong.'
        },
        {
          label: 'Bộ 3 Đường kính chuẩn SGK (tr. 56–57)',
          body: '<strong>Moon:</strong> gần <strong>4 000 km</strong> · <strong>Earth:</strong> gần <strong>13 000 km</strong> (gấp hơn 3 lần Mặt Trăng) · <strong>Sun:</strong> <strong>1 400 000 km</strong> (lớn hơn Trái Đất <strong>&gt;100 lần</strong> và lớn hơn Mặt Trăng <strong>400 lần</strong>). Thứ tự từ lớn nhất: <strong>Sun &gt; Earth &gt; Moon</strong>.'
        },
        {
          label: 'Khoảng cách & Nhiệt độ Mặt Trời (tr. 56–57)',
          body: 'Mặt Trăng gần Trái Đất hơn Mặt Trời rất nhiều: xếp vừa <strong>30 Trái Đất</strong> giữa Trái Đất và Mặt Trăng, nhưng phải xếp <strong>hơn 1 000 Trái Đất</strong> (gần <strong>150 triệu km</strong>) tới Mặt Trời! Nhiệt độ bề mặt Mặt Trời đạt <strong>6 000 °C</strong> nên ta vẫn cảm nhận được sức nóng từ khoảng cách 150 triệu km.'
        },
        {
          label: 'Hiệu ứng xa–gần (Apparent size & Scale model — tr. 57)',
          body: 'Chiếc máy bay chở khách khổng lồ (<span class="sci-term">airliner</span>) khi ở rất xa trông nhỏ hơn hẳn máy bay cánh quạt nhỏ ở gần. Tương tự, Mặt Trời và Mặt Trăng trông to gần bằng nhau từ Trái Đất chỉ vì <strong>Mặt Trời ở xa hơn rất nhiều</strong>. Làm mô hình tỉ lệ (<span class="sci-term">scale model</span>): dùng bóng bãi biển (Sun), viên bi nhỏ/hạt đậu (Earth &amp; Moon).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải thích kích thước biểu kiến (Câu 4 tr. 57)',
          problem: 'The Sun is 400 times bigger than the Moon. Why do the Sun and the Moon seem to be about the same size from the Earth?',
          hint: 'Gắn chặt 2 vế: kích thước thật rất khác nhau vs. khoảng cách tới Trái Đất chênh lệch khổng lồ.',
          steps: [
            '<strong>Bước 1 (Nêu nguyên nhân chính):</strong> Dù Mặt Trời lớn hơn Mặt Trăng rất nhiều (400 lần), nhưng Mặt Trời lại ở <strong>xa Trái Đất hơn Mặt Trăng rất nhiều</strong> (~150 triệu km so với khoảng cách 30 Trái Đất).',
            '<strong>Bước 2 (Liên hệ ví dụ):</strong> Vật rất lớn ở xa trông nhỏ lại (như máy bay chở khách ở xa trông nhỏ bằng máy bay nhỏ ở gần).',
            '<strong>Bước 3 (Câu tiếng Anh chuẩn):</strong> <em>Although the Sun is much bigger than the Moon, it is also much further away from the Earth, so they appear about the same size.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Lập kế hoạch mô hình tỉ lệ (Planning Box tr. 57)',
          problem: 'How could you make a scale model to show the Earth, the Sun and the Moon? What information and materials would you need?',
          hint: 'Cần 2 bộ số liệu (đường kính & khoảng cách) và các vật hình cầu có cỡ khác nhau rất lớn.',
          steps: [
            '<strong>Bước 1 (Thông tin cần biết):</strong> Đường kính của Sun (1 400 000 km), Earth (13 000 km), Moon (4 000 km) và khoảng cách giữa chúng (30 Trái Đất tới Mặt Trăng; &gt;1 000 Trái Đất tới Mặt Trời).',
            '<strong>Bước 2 (Vật liệu chọn lọc):</strong> Dùng quả bóng rất lớn (bóng bãi biển) cho Mặt Trời, hạt đậu/hạt tiêu rất nhỏ cho Trái Đất và đầu ghim nhỏ cho Mặt Trăng, kèm thước đo dài ngoài sân trường.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng Mặt Trời và Mặt Trăng có kích thước thật bằng nhau',
          wrong: 'Thấy nhật thực Mặt Trăng che vừa khít Mặt Trời nên tưởng hai thiên thể to bằng nhau.',
          right: 'Mặt Trời có đường kính gấp <strong>400 lần</strong> Mặt Trăng; chúng chỉ <em>trông</em> bằng nhau vì Mặt Trời ở xa hơn khoảng 400 lần!'
        },
        {
          title: 'Nhầm thứ tự đường kính Earth và Moon hoặc nhầm ai gần hơn',
          wrong: 'Nhầm Trái Đất nhỏ hơn Mặt Trăng, hoặc nghĩ Mặt Trời gần Trái Đất hơn Mặt Trăng vì thấy Mặt Trời rất sáng và nóng.',
          right: 'Thứ tự kích thước: <strong>Sun (1 400 000 km) &gt; Earth (13 000 km) &gt; Moon (4 000 km)</strong>. Thiên thể gần Trái Đất hơn hẳn là <strong>Moon</strong> (30 Trái Đất vs. &gt;1 000 Trái Đất).'
        }
      ],
      quickCheck: [
        {
          q: 'Which list puts the Earth, Sun and Moon in order of size, starting with the BIGGEST?',
          opts: ['Earth, Sun, Moon', 'Sun, Moon, Earth', 'Sun, Earth, Moon', 'Moon, Earth, Sun'],
          ans: 2,
          exp: 'Từ lớn nhất đến nhỏ nhất: <strong>Sun (1 400 000 km) → Earth (13 000 km) → Moon (4 000 km)</strong>.'
        },
        {
          q: 'Roughly how many "Earths" could fit in a straight line between the Earth and the Moon?',
          opts: ['3 Earths', '30 Earths', '400 Earths', '1000 Earths'],
          ans: 1,
          exp: 'Theo sơ đồ SGK tr. 56, ta xếp vừa <strong>30 Trái Đất</strong> giữa Trái Đất và Mặt Trăng (còn tới Mặt Trời là hơn 1 000 Trái Đất!).'
        },
        {
          q: 'Why does the Earth look flat when we stand in a wide field?',
          opts: ['Because the Earth is actually a flat disc', 'Because the Earth is so huge that we only see a tiny part of its curve', 'Because the Sun pushes the horizon straight', 'Because air hides the curved ground'],
          ans: 1,
          exp: 'Trái Đất quá khổng lồ nên khi đứng sát mặt đất ta chỉ nhìn thấy một phần rất nhỏ của mặt cầu, khiến <strong>horizon</strong> trông thẳng tắp.'
        }
      ],
      rewardItem: {
        id: 'sci-u5e-l2',
        icon: '📏',
        name: 'Thước Đo Vũ Trụ',
        rarity: 'common',
        desc: 'Nắm chuẩn tỉ lệ kích thước Mặt Trời – Trái Đất – Mặt Trăng.'
      }
    },

    /* ================= LESSON 3: 5Ec ================= */
    {
      num: 'Lesson 3',
      name: '5Ec: What is moving?, Sunrise/Sunset & Sundials (Tự quay 24h & Đồng hồ Mặt Trời)',
      pages: 'tr. 58–61',
      thumbImg: 'assets/img/u5e-l3-day-night-sundial.jpg',
      heroImg: 'assets/img/u5e-l3-day-night-sundial.jpg',
      teaser: 'Ngồi yên học bài mà Khải vẫn đang lao đi 1 000 km/h! Xem Trái Đất tự quay tạo ngày đêm và đồng hồ nắng.',
      core: 'Mặt Trời <em>trông có vẻ</em> mọc ở <strong>Đông (East)</strong>, lên cao ở <strong>Nam (South)</strong> lúc trưa và lặn ở <strong>Tây (West)</strong> — thực chất là vì <strong>Trái Đất tự quay 1 vòng trong 24 giờ quanh trục (<span class="sci-term">axis</span>)</strong> từ Tây sang Đông! Phần hướng về Mặt Trời là <strong>ngày (<span class="sci-term">daytime</span>)</strong>, phần quay lưng lại là <strong>đêm (<span class="sci-term">night-time</span>)</strong>.',
      example: 'TUYỆT ĐỐI không nhìn thẳng vào Mặt Trời — hãy cắm cọc đo bóng (<span class="sci-term">shadow stick</span>) ngoài sân! Trước khi có đồng hồ cơ (thế kỉ 14), con người xem giờ bằng <strong>đồng hồ Mặt Trời (<span class="sci-term">sundial</span>)</strong> gồm kim đổ bóng nghiêng <span class="sci-term">gnomon</span> và mặt số <span class="sci-term">dial</span>.',
      hook: 'Giống như ngồi trên ô tô chạy thấy nhà cửa hai bên lướt qua, ta thấy Mặt Trời “mọc–lặn” là vì <strong>chính Trái Đất đang tự quay ~1 000 km/h quanh trục trong 24 giờ</strong> — và bóng nắng di chuyển chính là chiếc kim của đồng hồ <span class="sci-term">sundial</span>!',
      hookEn: 'The Sun seems to rise in the east, pass the south at noon and set in the west because Earth spins once every 24 hours on its axis, giving us day and night. Safely track this with a shadow stick or a sundial (tilted gnomon + dial)—never look directly at the Sun.',
      funFact: 'Dù Khải đang ngồi yên trong lớp, Trái Đất vẫn quay vèo vèo kéo mình đi với tốc độ khoảng 1 000 km/h, nhanh ngang máy bay phản lực!',
      historyFact: 'Trước khi đồng hồ cơ ra đời vào thế kỉ 14, suốt hàng nghìn năm con người xem giờ bằng sundial, thậm chí mang theo cả đồng hồ Mặt Trời bỏ túi gắn la bàn.',
      whenUsed: 'Khi giải thích nguyên nhân ngày–đêm, đánh giá 2 giả thuyết (Mặt Trời quay quanh Trái Đất vs. Trái Đất tự quay), kiểm tra quy luật bình minh/hoàng hôn Hè–Đông, hoặc trả lời câu hỏi về <span class="sci-term">gnomon</span>, <span class="sci-term">dial</span> và nhược điểm của <span class="sci-term">sundial</span>.',
      tts: 'Bài 5Ec: Vật nào đang chuyển động, bình minh hoàng hôn và đồng hồ Mặt Trời. Mặt Trời trông như mọc ở hướng Đông buổi sáng, ở hướng Nam giữa trưa và lặn ở hướng Tây buổi chiều. Cảnh báo an toàn: tuyệt đối không bao giờ nhìn thẳng vào Mặt Trời vì có thể làm hỏng mắt, hãy dùng cọc đo bóng trên sân để theo dõi. Thực tế Mặt Trời không quay quanh Trái Đất mà chính Trái Đất tự quay quanh trục tưởng tượng gọi là axis hết 24 giờ một vòng, khiến ta dù ngồi yên vẫn đang di chuyển khoảng 1000 ki-lô-mét mỗi giờ. Nửa hướng về Mặt Trời là ban ngày, nửa quay lưng lại là ban đêm. Vào mùa hè Mặt Trời mọc sớm và lặn muộn hơn mùa đông. Đồng hồ Mặt Trời sundial gồm thanh kim nghiêng gnomon đổ bóng lên mặt số chia giờ dial, nhưng không dùng được vào ban đêm hay ngày nhiều mây.',
      ttsEn: 'The Sun appears to move from east in the morning to south at midday and west in the evening, yet it is really the Earth spinning once every 24 hours on its axis. The side facing the Sun has daytime and the side facing away has night-time. Never look directly at the Sun—use a shadow stick instead. A sundial uses a tilted gnomon that casts a moving shadow onto a marked dial, though it cannot work at night or on cloudy days.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Trái Đất tự quay 24 giờ tạo ngày đêm và đồng hồ Mặt Trời sundial"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><line x1="16" y1="54" x2="62" y2="54" stroke="#F59E0B" stroke-width="2.5"/><line x1="16" y1="86" x2="62" y2="86" stroke="#F59E0B" stroke-width="2.5"/><line x1="16" y1="118" x2="62" y2="118" stroke="#F59E0B" stroke-width="2.5"/><text x="38" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">Sunlight</text><circle cx="114" cy="86" r="36" fill="#1E293B" stroke="var(--border)" stroke-width="1.5"/><path d="M114 50 A36 36 0 0 0 114 122 Z" fill="#38BDF8"/><line x1="126" y1="36" x2="102" y2="136" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="4 2"/><text x="95" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">Day</text><text x="133" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#F8FAFC">Night</text><text x="114" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Axis · 24h spin</text><line x1="170" y1="22" x2="170" y2="152" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/><text x="244" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Sundial (tr. 61)</text><ellipse cx="244" cy="112" rx="54" ry="26" fill="var(--sci-exam-soft)" stroke="var(--sci-exam)" stroke-width="2"/><polygon points="244,112 244,72 266,112" fill="var(--sci-lab)" opacity="0.85"/><line x1="244" y1="112" x2="210" y2="98" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/><text x="272" y="84" font-size="11" font-weight="800" fill="var(--sci-lab)">Gnomon</text><text x="244" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Shadow moves on Dial</text></svg>',
      hotspots: [
        {
          x: 8,
          y: 24,
          label: 'Ánh nắng Mặt Trời (An toàn mắt!)',
          text: 'Tuyệt đối không nhìn thẳng vào Mặt Trời vì hỏng mắt! Hãy cắm <span class="sci-term">shadow stick</span> ngoài sân để theo dõi bóng.',
          ttsEn: 'Never look directly at the Sun because it can damage your eyes; use a shadow stick instead.'
        },
        {
          x: 27,
          y: 50,
          label: 'Trái Đất tự quay 24 giờ quanh Axis',
          text: 'Trái Đất xoay 1 vòng quanh <span class="sci-term">axis</span> mỗi 24 giờ: nửa đón nắng là ngày, nửa khuất nắng là đêm.',
          ttsEn: 'Earth spins once every 24 hours on its axis, giving daytime on the lit half and night-time on the dark half.'
        },
        {
          x: 75,
          y: 32,
          label: 'Kim đổ bóng nghiêng (Gnomon)',
          text: 'Thanh <span class="sci-term">gnomon</span> phải đặt nghiêng để bù thay đổi độ cao Mặt Trời giữa mùa Hè và mùa Đông.',
          ttsEn: 'A sundial has a tilted gnomon so it still tells the right time across different seasons.'
        },
        {
          x: 79,
          y: 44,
          label: 'Bóng di chuyển trên mặt số (Dial)',
          text: 'Bóng luôn đổ ngược hướng Mặt Trời và quét qua vạch giờ <span class="sci-term">dial</span>, nhưng không dùng được ban đêm hay trời mây.',
          ttsEn: 'The moving shadow points to hours on the dial, though sundials cannot work at night or in cloudy weather.'
        }
      ],
      quickPoints: [
        { icon: '🔄', title: 'Trái Đất quay, Mặt Trời không quay', text: 'Trái Đất tự xoay quanh <span class="sci-term">axis</span> 24 giờ mỗi vòng nên ta thấy Mặt Trời như mọc Đông, lên Nam rồi lặn Tây.' },
        { icon: '☀️', title: 'Ngày Hè dài hơn ngày Đông', text: 'Mùa Hè Mặt Trời mọc sớm và lặn muộn nên 7 giờ sáng đã sáng trưng; mùa Đông 7 giờ sáng trời còn tối.' },
        { icon: '🕰️', title: 'Đồng hồ Mặt Trời Sundial', text: 'Gồm kim nghiêng <span class="sci-term">gnomon</span> và mặt vạch giờ <span class="sci-term">dial</span>. Nhớ hai nhược điểm: tắt điện vào ban đêm và ngày nhiều mây.' }
      ],
      points: [
        {
          label: 'Chuyển động biểu kiến & Cảnh báo an toàn (tr. 58)',
          body: 'Mặt Trời mọc hướng <strong>Đông (East)</strong> buổi sáng, ở hướng <strong>Nam (South)</strong> lúc trưa và lặn hướng <strong>Tây (West)</strong> buổi chiều. <strong>⚠ KHÔNG BAO GIỜ nhìn thẳng vào Mặt Trời</strong> (hỏng mắt)! Cách đo an toàn: cắm cọc thẳng đứng (<span class="sci-term">shadow stick</span>) và vạch phấn đánh dấu bóng đổ theo từng giờ.'
        },
        {
          label: 'Trái Đất tự quay 24 giờ quanh trục Axis (tr. 58–59)',
          body: 'Có 2 giả thuyết (Mặt Trời quay quanh Trái Đất vs. Trái Đất tự quay) — quan sát các ngôi sao và hành tinh xác nhận <strong>Trái Đất tự quay</strong> (tốc độ ~<strong>1 000 km/h</strong>!). Một vòng quay quanh trục tưởng tượng (<span class="sci-term">axis</span>) mất <strong>24 giờ</strong>: nửa hướng về Mặt Trời là <span class="sci-term">daytime</span>, nửa khuất là <span class="sci-term">night-time</span>.'
        },
        {
          label: 'Quy luật Bình minh – Hoàng hôn Hè & Đông (tr. 59–60)',
          body: 'Cùng lúc <strong>7:00 sáng</strong>: mùa Hè trời đã sáng trưng (Mặt Trời mọc <strong>sớm</strong>, trước cả 6 giờ sáng, tối trời sáng lâu vì lặn <strong>muộn</strong>); mùa Đông trời vẫn tối đen (mọc <strong>muộn</strong>, lặn <strong>sớm</strong> → ít giờ nắng ban ngày hơn).'
        },
        {
          label: 'Đồng hồ Mặt Trời Sundial: Gnomon & Dial (tr. 61)',
          body: 'Trước đồng hồ cơ (thế kỉ 14), người ta dùng <span class="sci-term">sundial</span> gồm kim trung tâm <strong><span class="sci-term">gnomon</span></strong> (đọc <em>no-mon</em>) và mặt vạch giờ <strong><span class="sci-term">dial</span></strong>. Kim <span class="sci-term">gnomon</span> phải đặt <strong>nghiêng</strong> vì độ cao Mặt Trời đổi theo mùa; sundial bỏ túi gắn thêm <strong>la bàn (<span class="sci-term">compass</span>)</strong> để căn chuẩn hướng. Nhược điểm: không xem được ban đêm hoặc ngày nhiều mây!'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Vì sao nói "Mặt Trời mọc" chưa thật chính xác? (Câu 4–6 tr. 59)',
          problem: 'a) Why is it not really correct to say that the Sun "rises"? b) Why do we have day and night?',
          hint: 'Liên hệ ví dụ ngồi trên xe ô tô thấy ngôi nhà trôi qua — cái gì thực sự đang quay?',
          steps: [
            '<strong>Bước 1 (Ý a):</strong> Nói Mặt Trời "mọc" chưa hoàn toàn đúng vì Mặt Trời không đi lên quanh Trái Đất; thực chất là <strong>Trái Đất đang tự quay</strong> khiến Mặt Trời trông như di chuyển trên bầu trời.',
            '<strong>Bước 2 (Ý b):</strong> Khi Trái Đất tự quay 1 vòng mỗi 24 giờ quanh <span class="sci-term">axis</span>, phần bề mặt quay về phía Mặt Trời có <strong>ban ngày</strong>, phần quay lưng lại có <strong>ban đêm</strong>.',
            '<strong>Bước 3 (Câu tiếng Anh chuẩn):</strong> <em>The Sun does not really move up into the sky; the Earth is spinning on its axis once every 24 hours. The side facing the Sun has daytime and the side facing away has night-time.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Thiết kế & Nhược điểm của Sundial (Câu 2, 4, 5 tr. 61)',
          problem: 'Why is the gnomon on a sundial tilted, why does a portable sundial need a compass, and what are two disadvantages of sundials?',
          hint: 'Nghĩ tới độ cao Mặt Trời thay đổi giữa mùa Hè–Đông, việc căn hướng chuẩn Bắc–Nam, và thời điểm không có nắng!',
          steps: [
            '<strong>Bước 1 (Gnomon nghiêng):</strong> Vì độ cao Mặt Trời trên bầu trời thay đổi theo mùa, kim <span class="sci-term">gnomon</span> phải nghiêng để đồng hồ chỉ đúng giờ quanh năm.',
            '<strong>Bước 2 (La bàn &amp; Nhược điểm):</strong> Đồng hồ bỏ túi cần la bàn (<span class="sci-term">compass</span>) để xoay đúng hướng Bắc–Nam mỗi khi đặt xuống. Nhược điểm: <strong>không dùng được vào ban đêm</strong> và <strong>không có bóng vào ngày nhiều mây</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tin rằng câu "The Sun never rises before 6 o’clock" là đúng',
          wrong: 'Đọc các bóng thoại thảo luận tr. 60 rồi nghĩ câu nào học sinh nói cũng đúng.',
          right: 'Đó là giả thuyết <strong>SAI</strong>! Vào mùa Hè ở Anh (và nhiều nơi Bắc bán cầu), Mặt Trời mọc từ trước 5 giờ sáng — đây là ví dụ điển hình cần dùng dữ liệu thực tế để kiểm chứng giả thuyết.'
        },
        {
          title: 'Nhầm chiều bóng cọc với vị trí Mặt Trời',
          wrong: 'Buổi sáng Mặt Trời mọc ở Đông nên tưởng bóng cọc cũng đổ về hướng Đông.',
          right: 'Bóng luôn đổ về <strong>hướng NGƯỢC LẠI</strong> với Mặt Trời: sáng Mặt Trời ở Đông → bóng đổ dài về phía <strong>Tây</strong>; chiều Mặt Trời ở Tây → bóng đổ dài về phía <strong>Đông</strong>!'
        }
      ],
      quickCheck: [
        {
          q: 'How can you safely investigate how the Sun seems to move across the sky?',
          opts: ['Look directly at the Sun through sunglasses', 'Use a shadow stick and mark where its shadow moves each hour', 'Stare at the Sun only at midday', 'Watch the Sun through a magnifying glass'],
          ans: 1,
          exp: 'TUYỆT ĐỐI không nhìn thẳng vào Mặt Trời vì gây hỏng mắt; hãy dùng <strong>cọc đo bóng (<span class="sci-term">shadow stick</span>)</strong> an toàn!'
        },
        {
          q: 'How long does it take the Earth to spin ONCE on its axis?',
          opts: ['12 hours', '24 hours', '28 days', '365¼ days'],
          ans: 1,
          exp: 'Trái Đất tự quay trọn 1 vòng quanh trục (<span class="sci-term">axis</span>) trong <strong>24 giờ</strong> (tạo ra chu kì Ngày và Đêm).'
        },
        {
          q: 'What is the central tilted stick on a sundial called?',
          opts: ['Dial', 'Orbit', 'Gnomon', 'Horizon'],
          ans: 2,
          exp: 'Thanh kim nghiêng ở tâm đồng hồ Mặt Trời gọi là <strong><span class="sci-term">gnomon</span></strong> (đọc <em>no-mon</em>), đổ bóng lên mặt số <span class="sci-term">dial</span>.'
        }
      ],
      rewardItem: {
        id: 'sci-u5e-l3',
        icon: '🕰️',
        name: 'Đồng Hồ Mặt Trời',
        rarity: 'common',
        desc: 'Giải thích ngày đêm 24h và cách đọc bóng nắng Sundial.'
      }
    },

    /* ================= LESSON 4: 5Ed ================= */
    {
      num: 'Lesson 4',
      name: '5Ed: Years & Seasons (Quỹ đạo 365¼ ngày, Năm nhuận & 4 mùa)',
      pages: 'tr. 62–63',
      thumbImg: 'assets/img/u5e-l4-years-seasons.jpg',
      heroImg: 'assets/img/u5e-l4-years-seasons.jpg',
      teaser: 'Tại sao tháng 12 nước Anh lạnh cóng mùa Đông, còn các bạn ở Úc lại mặc đồ bơi đi biển mùa Hè?',
      core: 'Trái Đất chuyển động theo <strong>quỹ đạo (<span class="sci-term">orbit</span>)</strong> quanh Mặt Trời mất <strong>365¼ ngày</strong> (1 năm = 365 ngày; cứ 4 năm cộng dồn ¼ ngày thành 1 ngày dư gọi là <strong>năm nhuận — <span class="sci-term">leap year</span>, 366 ngày</strong>). <strong>4 Mùa</strong> sinh ra do <strong>trục Trái Đất bị nghiêng</strong> khi quay quanh Mặt Trời!',
      example: 'Khi <strong>Cực Bắc (<span class="sci-term">North Pole</span>)</strong> nghiêng <strong>về phía</strong> Mặt Trời → <strong>Mùa Hè ở UK</strong> (Mặt Trời lên cao, góc nắng lớn, bóng 12h trưa ngắn nhất, ngày dài hơn đêm) và đồng thời là <strong>Mùa Đông ở Australia</strong>! Khi Cực Bắc nghiêng <strong>ra xa</strong> Mặt Trời → ngược lại.',
      hook: 'Mùa Hè nóng KHÔNG phải vì Trái Đất lại gần Mặt Trời hơn — mà vì <strong>trục nghiêng Trái Đất</strong> hướng bán cầu đó đón nắng góc cao hơn và có số giờ ban ngày dài hơn hẳn!',
      hookEn: 'Earth takes 365¼ days to orbit the Sun (giving a 366-day leap year every 4 years). Seasons happen because Earth’s axis is tilted: when the North Pole tilts towards the Sun it is summer in the UK (high noon Sun, short shadows, long days) and winter in Australia.',
      funFact: 'Vào giữa mùa Hè ở vùng sát Bắc Cực, Mặt Trời không hề lặn suốt 24 tiếng đồng hồ! Người ta gọi hiện tượng kì lạ này là Mặt Trời nửa đêm (midnight sun).',
      historyFact: 'Từ năm 45 trước Công nguyên, hoàng đế Julius Caesar đã đưa quy tắc 4 năm có 1 năm nhuận 366 ngày vào lịch để khớp đúng quỹ đạo 365¼ ngày của Trái Đất.',
      whenUsed: 'Khi tính năm nhuận, giải thích bóng 12h trưa mùa Hè ngắn vs. mùa Đông dài, đọc sơ đồ 4 vị trí quỹ đạo (tìm mùa tại điểm A), hoặc so sánh mùa đối lập giữa UK (Bắc bán cầu) và Australia (Nam bán cầu).',
      tts: 'Bài 5Ed: Một năm và các mùa. Một năm thông thường có 365 ngày, là thời gian giữa hai sinh nhật liên tiếp hoặc để bóng cọc lúc 12 giờ trưa quay lại độ dài ngắn nhất vào giữa mùa hè. Thực tế, Trái Đất chuyển động hết một vòng quỹ đạo orbit quanh Mặt Trời mất 365 ngày một phần tư. Để bù phần dư một phần tư ngày đó, cứ bốn năm lại có một năm nhuận leap year dài 366 ngày. Bốn mùa Xuân Hạ Thu Đông xảy ra vì trục Trái Đất luôn nghiêng cùng một phương khi quay quanh Mặt Trời. Khi Bắc Cực North Pole nghiêng về phía Mặt Trời, nước Anh đón mùa hè với Mặt Trời lên cao, góc chiếu lớn, bóng trưa ngắn và ngày dài hơn đêm, còn nước Úc ở Nam bán cầu lại là mùa đông. Khi Bắc Cực nghiêng ra xa Mặt Trời thì mọi thứ đảo ngược lại.',
      ttsEn: 'Earth takes 365 and a quarter days to orbit the Sun once, so every four years we add an extra day in a leap year of 366 days. Seasons occur because the Earth’s axis is tilted. When the North Pole tilts towards the Sun, the UK has summer with a high Sun, large angle above the horizon, short midday shadows and long daylight hours, while Australia has winter.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Quỹ đạo Trái Đất 365¼ ngày và trục nghiêng tạo 4 mùa đối lập"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><ellipse cx="160" cy="88" rx="112" ry="48" fill="none" stroke="var(--border)" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="160" cy="88" r="20" fill="#F59E0B"/><text x="160" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">SUN</text><circle cx="48" cy="88" r="15" fill="var(--sci-part1)"/><line x1="56" y1="68" x2="40" y2="108" stroke="#DC2626" stroke-width="2.5"/><text x="58" y="65" font-size="11" font-weight="800" fill="#DC2626">N</text><text x="48" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">UK Summer</text><text x="48" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">AUS Winter</text><circle cx="272" cy="88" r="15" fill="var(--sci-part1)"/><line x1="280" y1="68" x2="264" y2="108" stroke="#DC2626" stroke-width="2.5"/><text x="282" y="65" font-size="11" font-weight="800" fill="#DC2626">N</text><text x="272" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-lab)">UK Winter</text><text x="272" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">AUS Summer</text><circle cx="160" cy="136" r="8" fill="var(--sci-part2)"/><text x="160" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part2)">Point A: Autumn · Orbit = 365¼ days</text></svg>',
      hotspots: [
        {
          x: 12,
          y: 49,
          label: 'Bắc Cực nghiêng vào nắng (UK Hè)',
          text: 'Khi <span class="sci-term">North Pole</span> nghiêng về phía Mặt Trời, nước Anh vào mùa Hè với nắng cao, bóng 12h trưa ngắn nhất và ngày dài.',
          ttsEn: 'When the North Pole tilts towards the Sun, the UK has summer with a high Sun and short midday shadows.'
        },
        {
          x: 50,
          y: 49,
          label: 'Quỹ đạo 365¼ ngày & Năm nhuận',
          text: 'Trái Đất đi hết 1 vòng <span class="sci-term">orbit</span> quanh Mặt Trời mất 365¼ ngày. Cứ 4 năm gom 4 lần ¼ thành 1 năm nhuận 366 ngày.',
          ttsEn: 'Earth takes 365 and a quarter days to orbit the Sun, giving a 366-day leap year every four years.'
        },
        {
          x: 87,
          y: 49,
          label: 'Bắc Cực nghiêng ra xa (UK Đông · Úc Hè)',
          text: 'Bắc bán cầu nghiêng xa Mặt Trời nên UK đón mùa Đông (nắng thấp, bóng dài), còn Australia ở Nam bán cầu lại đón mùa Hè.',
          ttsEn: 'When the North Pole tilts away from the Sun, the UK has winter while Australia has summer.'
        },
        {
          x: 50,
          y: 85,
          label: 'Điểm A: Mùa Thu (Autumn)',
          text: 'Đi ngược kim đồng hồ từ Hè sang Đông, vị trí điểm A là mùa Thu với ngày ngắn hơn mùa Hè nhưng Mặt Trời cao hơn mùa Đông.',
          ttsEn: 'Moving from summer to winter, point A represents autumn.'
        }
      ],
      quickPoints: [
        { icon: '📅', title: 'Quỹ đạo 365¼ ngày & Năm nhuận', text: 'Trái Đất bay 1 vòng <span class="sci-term">orbit</span> quanh Mặt Trời hết 365¼ ngày. Cứ 4 năm cộng thêm 1 ngày tạo <span class="sci-term">leap year</span> 366 ngày.' },
        { icon: '🧭', title: 'Trục nghiêng tạo 4 Mùa', text: 'Mùa sinh ra do trục Trái Đất bị nghiêng, không phải do gần Mặt Trời. Vì thế UK và Australia luôn trái mùa nhau!' },
        { icon: '☀️', title: 'Bóng trưa Hè ngắn, Đông dài', text: 'Mùa Hè Mặt Trời lên rất cao nên bóng 12h trưa ngắn nhất. Mùa Đông Mặt Trời ở thấp nên bóng trưa dài hơn hẳn.' }
      ],
      points: [
        {
          label: 'Quỹ đạo 365¼ ngày & Năm nhuận Leap Year (tr. 62)',
          body: 'Đường Trái Đất đi quanh Mặt Trời gọi là <strong>quỹ đạo (<span class="sci-term">orbit</span>)</strong>, mất chính xác <strong>365¼ ngày</strong>. Cứ <strong>4 năm</strong> gộp 4 phần dư (4 × ¼ = 1 ngày) thành 1 ngày thêm → <strong>năm nhuận (<span class="sci-term">leap year</span>)</strong> có <strong>366 ngày</strong>.'
        },
        {
          label: 'Độ cao Mặt Trời & Bóng lúc 12h trưa theo mùa (tr. 62)',
          body: '<strong>Mùa Hè:</strong> Mặt Trời lên <strong>cao</strong> trên bầu trời (góc với đường chân trời lớn) → bóng cọc lúc 12h trưa <strong>ngắn nhất</strong>. <strong>Mùa Đông:</strong> Mặt Trời ở <strong>thấp</strong> (góc nhỏ) → bóng lúc 12h trưa <strong>dài hơn</strong>. Mất đúng 365 ngày để bóng ngắn nhất lặp lại.'
        },
        {
          label: 'Trục nghiêng tạo ra 4 Mùa (Tilted Axis — tr. 63)',
          body: 'Trục Trái Đất luôn nghiêng cố định một phương khi quay quanh Mặt Trời: khi <strong><span class="sci-term">North Pole</span> nghiêng về phía Mặt Trời</strong> → mùa Hè ở UK (ngày dài hơn đêm, nắng cao); khi <strong>North Pole nghiêng ra xa Mặt Trời</strong> → mùa Đông ở UK (ngày ngắn, nắng thấp). Vị trí <strong>điểm A</strong> giữa Hè và Đông (theo chiều ngược kim đồng hồ) là <strong>mùa Thu (<span class="sci-term">autumn</span>)</strong>.'
        },
        {
          label: 'Mùa đối lập UK vs. Australia & Midnight Sun (tr. 63)',
          body: 'Khi Bắc Cực nghiêng về phía Mặt Trời (Hè ở UK), thì Nam Cực lại nghiêng ra xa Mặt Trời → <strong>Australia (Nam bán cầu) đang là mùa Đông</strong>! Ở vùng cực gần Bắc Cực vào giữa mùa Hè, Mặt Trời không lặn suốt 24 giờ — gọi là hiện tượng <strong>Mặt Trời lúc nửa đêm (<span class="sci-term">midnight sun</span>)</strong>.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc sơ đồ quỹ đạo tại điểm A (Câu 4 tr. 63)',
          problem: 'Earth orbits counter-clockwise from UK Summer (left) through point A (bottom) to UK Winter (right). At point A: a) What season is it? b) How does daylight compare to summer? c) How high is the Sun compared to winter?',
          hint: 'Đi theo thứ tự 4 mùa quanh năm: Summer → Autumn → Winter → Spring!',
          steps: [
            '<strong>Bước 1 (Ý a):</strong> Điểm A nằm ngay sau mùa Hè và trước mùa Đông nên là <strong>mùa Thu (<span class="sci-term">autumn</span>)</strong>.',
            '<strong>Bước 2 (Ý b):</strong> Thời lượng ánh sáng ban ngày ở mùa Thu <strong>ngắn hơn mùa Hè</strong> (<em>shorter than in summer</em>).',
            '<strong>Bước 3 (Ý c):</strong> Độ cao Mặt Trời lúc trưa ở mùa Thu <strong>cao hơn mùa Đông</strong> (<em>higher in the sky than in winter</em>).'
          ]
        },
        {
          type: 'Dạng 2 · So sánh mùa giữa UK và Australia (Câu 5 tr. 63)',
          problem: 'What season is it in Australia when it is summer in the UK? Explain why.',
          hint: 'Nhớ UK ở Bắc bán cầu (gần North Pole) còn Australia ở Nam bán cầu (gần South Pole) — hai cực luôn nghiêng ngược nhau so với Mặt Trời!',
          steps: [
            '<strong>Bước 1 (Kết luận):</strong> Khi ở UK là mùa Hè, thì ở Australia là <strong>mùa Đông (<span class="sci-term">winter</span>)</strong>.',
            '<strong>Bước 2 (Giải thích bản chất):</strong> Lúc đó Cực Bắc nghiêng về phía Mặt Trời nên Cực Nam (phía Australia) bị nghiêng <strong>ra xa Mặt Trời</strong>, nhận tia nắng xiên góc thấp và ngày ngắn hơn.',
            '<strong>Bước 3 (Câu tiếng Anh chuẩn):</strong> <em>It is winter in Australia because while the North Pole is tilted towards the Sun (giving the UK summer), the Southern Hemisphere is tilted away from the Sun.</em>'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nghĩ rằng mùa Hè nóng vì Trái Đất ở gần Mặt Trời hơn',
          wrong: 'Trả lời đề thi rằng mùa Hè xảy ra khi Trái Đất bay lại sát Mặt Trời hơn.',
          right: 'Nếu do khoảng cách thì cả Trái Đất phải nóng cùng lúc! Thực tế khi UK là mùa Hè thì Australia đang là mùa Đông — nguyên nhân duy nhất là <strong>trục Trái Đất bị nghiêng (<span class="sci-term">tilted axis</span>)</strong>.'
        },
        {
          title: 'Quên ¼ ngày nên không giải thích được Năm nhuận',
          wrong: 'Nói một năm chỉ có đúng 365 ngày tròn nên không biết vì sao có năm 366 ngày.',
          right: 'Quỹ đạo Trái Đất quanh Mặt Trời mất <strong>365¼ ngày</strong>; sau 4 năm gom đủ 4 × ¼ = <strong>1 ngày dư</strong> nên năm thứ 4 là <strong>leap year (366 ngày)</strong>.'
        }
      ],
      quickCheck: [
        {
          q: 'Why do we have a leap year with an extra day once every four years?',
          opts: ['Because the Moon orbits Earth in 28 days', 'Because the Earth takes 365¼ days to orbit the Sun, and four ¼ days make 1 extra day', 'Because the Earth spins slower in winter', 'Because the Sun moves closer every four years'],
          ans: 1,
          exp: 'Mỗi vòng quỹ đạo mất <strong>365¼ ngày</strong>; sau 4 năm cộng dồn bốn phần tư ngày tạo thành <strong>1 ngày thêm</strong> của năm nhuận (<span class="sci-term">leap year</span>).'
        },
        {
          q: 'When the North Pole is tilted TOWARDS the Sun, which statement is TRUE?',
          opts: ['It is winter in the UK and winter in Australia', 'It is summer in the UK and winter in Australia', 'Midday shadows in the UK are at their longest', 'The Sun stays low near the horizon in the UK'],
          ans: 1,
          exp: 'Khi <strong>North Pole</strong> nghiêng về phía Mặt Trời: <strong>UK là mùa Hè</strong> (nắng cao, bóng ngắn, ngày dài) và <strong>Australia là mùa Đông</strong>.'
        },
        {
          q: 'At 12 o’clock midday, how does the shadow of a vertical stick in SUMMER compare to WINTER?',
          opts: ['Shorter in summer because the Sun is higher in the sky', 'Longer in summer because the Sun is higher in the sky', 'Exactly the same length all year', 'There is never any shadow in winter'],
          ans: 0,
          exp: 'Mùa Hè Mặt Trời lên cao hơn (góc với đường chân trời lớn) nên bóng cọc lúc 12h trưa <strong>ngắn hơn</strong> nhiều so với mùa Đông.'
        }
      ],
      rewardItem: {
        id: 'sci-u5e-l4',
        icon: '🍂',
        name: 'La Bàn 4 Mùa',
        rarity: 'common',
        desc: 'Hiểu quỹ đạo 365¼ ngày, năm nhuận và trục nghiêng tạo 4 mùa.'
      }
    },

    /* ================= LESSON 5: 5Ee ================= */
    {
      num: 'Lesson 5',
      name: '5Ee: The Moon (Quỹ đạo 28 ngày & Các pha Mặt Trăng)',
      pages: 'tr. 64–65',
      thumbImg: 'assets/img/u5e-l5-moon-phases.jpg',
      heroImg: 'assets/img/u5e-l5-moon-phases.jpg',
      teaser: 'Mặt Trăng có tự đổi hình thành lưỡi liềm rồi tròn vành vạnh không? Giải mã chu kì 28 ngày và mặt khuất bí ẩn!',
      core: 'Mặt Trăng quay quanh Trái Đất mất khoảng <strong>28 ngày</strong> và <strong>phản xạ ánh sáng Mặt Trời</strong> (luôn chỉ có 1 nửa hướng về Mặt Trời được chiếu sáng). Khi Mặt Trăng chuyển động trên quỹ đạo, ta nhìn thấy phần được chiếu sáng theo nhiều góc độ khác nhau gọi là <strong>các pha Mặt Trăng (<span class="sci-term">phases of the Moon</span>)</strong>.',
      example: 'Từ trăng tròn (<span class="sci-term">full moon</span>) này đến trăng tròn tiếp theo mất <strong>28 ngày</strong>; trăng non / lưỡi liềm mảnh (<span class="sci-term">new moon / crescent</span>), bán nguyệt (<span class="sci-term">half / quarter</span>). Ta <strong>luôn thấy đúng 1 mặt</strong> của Mặt Trăng vì thời gian tự quay = thời gian quay quanh Trái Đất (~28 ngày). Năm 1959 tàu <strong>Lunik 3</strong> chụp lần đầu mặt sau Mặt Trăng!',
      hook: 'Mặt Trăng KHÔNG tự phát sáng và KHÔNG đổi hình dạng — nó chỉ là quả cầu đá bụi quay quanh Trái Đất mỗi <strong>28 ngày</strong>, phản chiếu nắng Mặt Trời để vẽ nên các pha từ <span class="sci-term">new moon</span> đến <span class="sci-term">full moon</span>!',
      hookEn: 'The Moon orbits Earth in about 28 days and reflects sunlight; only half is ever lit. As it orbits, we see different fractions of the lit half—the phases of the Moon (new moon, crescent, quarter, full moon). Because it also takes 28 days to spin once, the same side always faces Earth.',
      funFact: 'Khải hoàn toàn có thể nhìn thấy Mặt Trăng ngay giữa trời xanh ban ngày! Và vì trên Mặt Trăng không có gió hay mưa, dấu chân phi hành gia Apollo vẫn còn nguyên.',
      historyFact: 'Năm 1959, tàu không người lái Lunik 3 lần đầu bay ra phía sau Mặt Trăng chụp ảnh mặt khuất; sau đó chỉ mới có 12 phi hành gia Apollo từng đặt chân lên đây.',
      whenUsed: 'Khi giải thích vì sao Mặt Trăng đổi hình dạng, tính chu kì 28 ngày giữa hai lần trăng tròn, giải thích vì sao luôn thấy 1 mặt của Mặt Trăng, hoặc nêu điều kiện khắc nghiệt trên Mặt Trăng (không không khí, không nước → cần space suit).',
      tts: 'Bài 5Ee: Mặt Trăng. Mặt Trăng không thực sự đổi hình dạng và không tự phát sáng, mà phản xạ ánh sáng từ Mặt Trời. Luôn chỉ có một nửa Mặt Trăng hướng về Mặt Trời được chiếu sáng. Vì Mặt Trăng mất khoảng 28 ngày để quay một vòng quỹ đạo quanh Trái Đất, góc nhìn của chúng ta thay đổi đều đặn tạo thành các pha của Mặt Trăng gọi là phases of the Moon, gồm trăng non new moon, trăng lưỡi liềm crescent, trăng bán nguyệt và trăng tròn full moon. Ta có thể nhìn thấy Mặt Trăng vào cả ban ngày lẫn ban đêm. Chúng ta luôn nhìn thấy đúng một mặt của Mặt Trăng vì thời gian nó tự quay một vòng quanh trục đúng bằng thời gian nó quay quanh Trái Đất là 28 ngày. Năm 1959 tàu vũ trụ không người lái Lunik 3 lần đầu chụp ảnh mặt sau Mặt Trăng. Bề mặt Mặt Trăng chỉ có đá bụi, không có không khí và nước nên 12 phi hành gia Apollo phải mặc bộ đồ vũ trụ space suit.',
      ttsEn: 'The Moon takes approximately 28 days to orbit the Earth. It does not change shape or make its own light; it reflects sunlight, so half of it is always lit. As it moves around Earth we see different amounts of the lit half, called the phases of the Moon. Because it takes 28 days to spin once on its axis as well, the same side always faces Earth. The Moon has no air or water, so the 12 Apollo astronauts had to wear space suits.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Quỹ đạo 28 ngày và các pha Mặt Trăng"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><line x1="14" y1="62" x2="48" y2="62" stroke="#F59E0B" stroke-width="2.2"/><line x1="14" y1="90" x2="48" y2="90" stroke="#F59E0B" stroke-width="2.2"/><line x1="14" y1="118" x2="48" y2="118" stroke="#F59E0B" stroke-width="2.2"/><text x="30" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">Sun rays</text><circle cx="128" cy="90" r="46" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="128" cy="90" r="14" fill="var(--sci-part1)"/><text x="128" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">E</text><circle cx="82" cy="90" r="9" fill="#1E293B" stroke="var(--border)" stroke-width="1"/><path d="M82 81 A9 9 0 0 0 82 99 Z" fill="#FDE047"/><circle cx="174" cy="90" r="9" fill="#1E293B" stroke="var(--border)" stroke-width="1"/><path d="M174 81 A9 9 0 0 0 174 99 Z" fill="#FDE047"/><circle cx="128" cy="136" r="9" fill="#1E293B" stroke="var(--border)" stroke-width="1"/><path d="M128 127 A9 9 0 0 0 128 145 Z" fill="#FDE047"/><circle cx="128" cy="44" r="9" fill="#1E293B" stroke="var(--border)" stroke-width="1"/><path d="M128 35 A9 9 0 0 0 128 53 Z" fill="#FDE047"/><rect x="206" y="24" width="96" height="114" rx="10" fill="#0F172A" stroke="var(--sci-lab)" stroke-width="1.5"/><text x="254" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#F8FAFC">4 Key Phases</text><circle cx="232" cy="68" r="12" fill="#334155" stroke="#64748B" stroke-width="1"/><circle cx="276" cy="68" r="12" fill="#334155"/><path d="M276 56 A12 12 0 0 1 276 80 Z" fill="#FDE047"/><circle cx="232" cy="108" r="12" fill="#FDE047"/><circle cx="276" cy="108" r="12" fill="#334155"/><path d="M276 96 A12 12 0 0 0 276 120 Z" fill="#FDE047"/><text x="160" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">28-day orbit = 28-day spin (same face)</text></svg>',
      hotspots: [
        {
          x: 12,
          y: 36,
          label: 'Phản xạ ánh nắng Mặt Trời',
          text: 'Mặt Trăng không tự phát sáng. Tia nắng luôn chỉ rọi sáng đúng một nửa Mặt Trăng hướng về phía Mặt Trời.',
          ttsEn: 'The Moon does not make its own light; it reflects sunlight, so only half is ever lit.'
        },
        {
          x: 26,
          y: 50,
          label: 'Trăng non (New Moon)',
          text: 'Khi Mặt Trăng ở giữa Trái Đất và Mặt Trời, nửa tối quay về phía mình tạo <span class="sci-term">new moon</span>.',
          ttsEn: 'When the Moon is between Earth and the Sun, we see the dark side at new moon.'
        },
        {
          x: 74,
          y: 50,
          label: 'Trăng tròn (Full Moon)',
          text: 'Sang phía đối diện Mặt Trời, trọn vẹn nửa được nắng chiếu quay thẳng về Trái Đất nên ta thấy <span class="sci-term">full moon</span> sáng tròn.',
          ttsEn: 'On the opposite side from the Sun, we see the whole lit half as a full moon.'
        },
        {
          x: 89,
          y: 55,
          label: 'Chu kì 28 ngày & Cùng 1 mặt',
          text: 'Mặt Trăng tự quay 1 vòng mất đúng 28 ngày bằng thời gian quay quanh Trái Đất, nên từ Trái Đất luôn chỉ thấy 1 mặt.',
          ttsEn: 'The Moon takes 28 days to orbit Earth and 28 days to spin once, so the same side always faces us.'
        }
      ],
      quickPoints: [
        { icon: '🌕', title: 'Các pha theo chu kì 28 ngày', text: 'Mặt Trăng phản xạ ánh nắng. Khi bay quanh Trái Đất 28 ngày, ta thấy các <span class="sci-term">phases of the Moon</span> từ new đến full.' },
        { icon: '👀', title: 'Vì sao luôn thấy đúng 1 mặt?', text: 'Mặt Trăng tự quay quanh trục cũng mất đúng 28 ngày, khớp trọn với 1 vòng quỹ đạo quanh Trái Đất.' },
        { icon: '🧑‍🚀', title: 'Không khí, không nước trên Trăng', text: 'Bề mặt Mặt Trăng chỉ có đá bụi, không có không khí hay nước nên 12 phi hành gia Apollo phải mặc <span class="sci-term">space suits</span>.' }
      ],
      points: [
        {
          label: 'Các pha Mặt Trăng (Phases of the Moon — tr. 64)',
          body: 'Hình dạng nhìn thấy của Mặt Trăng lặp lại theo chu kì <strong>28 ngày</strong> (thời gian Mặt Trăng quay 1 vòng quanh Trái Đất): <strong><span class="sci-term">new moon</span></strong> (không trăng / lưỡi liềm rất mảnh), <strong>crescent</strong> (lưỡi liềm), <strong>half / quarter</strong> (bán nguyệt), <strong><span class="sci-term">full moon</span></strong> (trăng tròn). Ta thấy được Mặt Trăng <strong>cả ban ngày lẫn ban đêm</strong>!'
        },
        {
          label: 'Vì sao Mặt Trăng đổi hình dạng? (tr. 64–65)',
          body: 'Mặt Trăng <strong>không hề biến dạng</strong> và không tự phát sáng — nó chỉ <strong>phản xạ ánh sáng Mặt Trời</strong> nên luôn chỉ có đúng một nửa được chiếu sáng. Khi Mặt Trăng chuyển động quanh Trái Đất (như mô hình đèn bàn + quả bóng trắng trong lớp), ta nhìn thấy các phần khác nhau của nửa được chiếu sáng đó.'
        },
        {
          label: 'Luôn hướng 1 mặt về Trái Đất & Lunik 3 (1959 — tr. 65)',
          body: 'Mặt Trăng mất đúng <strong>28 ngày để tự quay 1 vòng quanh trục</strong> — bằng đúng thời gian quay quanh Trái Đất (đi ¼ quỹ đạo đồng thời tự xoay ¼ vòng). Do đó từ Trái Đất ta luôn thấy cùng một mặt! Năm <strong>1959</strong>, tàu vũ trụ không người lái <strong>Lunik 3</strong> lần đầu bay ra phía sau và gửi ảnh mặt khuất về Trái Đất.'
        },
        {
          label: 'Môi trường khắc nghiệt & Phi hành gia Apollo (tr. 65)',
          body: 'Trên Mặt Trăng <strong>không có không khí (<span class="sci-term">no air</span>)</strong> và <strong>không có nước (<span class="sci-term">no water</span>)</strong> → không có thực vật và động vật, bề mặt chỉ toàn đá và bụi. Chỉ mới có <strong>12 người</strong> từng đặt chân lên Mặt Trăng (chương trình <strong>Apollo</strong>) và bắt buộc mặc <strong>bộ đồ vũ trụ (<span class="sci-term">space suits</span>)</strong> để có không khí thở và bảo vệ cơ thể.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải thích chu kì pha & cùng một mặt (Câu 2–4 tr. 64–65)',
          problem: 'a) How many days are there between one full moon and the next? b) How long does the Moon take to spin once on its axis? c) Why does the Moon seem to change shape?',
          hint: 'Nhớ con số vàng 28 ngày cho cả quỹ đạo lẫn tự quay, và giải thích bằng nửa được chiếu sáng + góc nhìn từ Trái Đất.',
          steps: [
            '<strong>Bước 1 (Ý a &amp; b):</strong> Giữa hai lần trăng tròn cách nhau khoảng <strong>28 ngày</strong>. Mặt Trăng cũng mất đúng <strong>28 ngày</strong> để tự quay một vòng quanh trục của nó (nên luôn quay cùng một mặt về Trái Đất).',
            '<strong>Bước 2 (Ý c — Tiếng Việt):</strong> Mặt Trăng phản xạ ánh sáng Mặt Trời nên luôn chỉ có một nửa sáng. Khi nó quay quanh Trái Đất, ta nhìn thấy phần khác nhau của nửa sáng đó.',
            '<strong>Bước 3 (Câu tiếng Anh chuẩn):</strong> <em>The Moon orbits the Earth every 28 days and only half of it is lit by the Sun. As it moves around the Earth, we see different amounts of the lit half from Earth.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Vì sao phi hành gia cần Space Suits? (Câu 5 tr. 65)',
          problem: 'Why did the Apollo astronauts need to wear space suits when they visited the Moon?',
          hint: 'Liệt kê ngay điều kiện môi trường khác biệt giữa Mặt Trăng và Trái Đất ở cuối tr. 65!',
          steps: [
            '<strong>Bước 1 (Điều kiện Mặt Trăng):</strong> Trên Mặt Trăng <strong>không có không khí</strong> (không có oxy để thở) và nhiệt độ khắc nghiệt.',
            '<strong>Bước 2 (Câu trả lời mẫu EN):</strong> <em>There is no air on the Moon, so astronauts had to wear space suits to provide air (oxygen) to breathe and protect them from space conditions.</em>'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng bóng Trái Đất che Mặt Trăng tạo ra các pha hàng tháng',
          wrong: 'Giải thích trăng khuyết/trăng lưỡi liềm là do bóng Trái Đất đổ lên che mất một phần Mặt Trăng.',
          right: '<strong>KHÔNG phải bóng Trái Đất!</strong> Bóng Trái Đất chỉ gây ra nguyệt thực hiếm hoi. Các pha hàng tháng xảy ra vì Mặt Trăng luôn chỉ có 1 nửa hướng về Mặt Trời được chiếu sáng, còn ta nhìn nửa đó từ các góc khác nhau dọc quỹ đạo 28 ngày!'
        },
        {
          title: 'Cho rằng chỉ nhìn thấy Mặt Trăng vào ban đêm',
          wrong: 'Chọn đáp án "only at night" ở Câu 1 tr. 64 vì thói quen gắn Mặt Trăng với bầu trời tối.',
          right: 'Ảnh ngay đầu tr. 64 chụp trăng tròn trên nền trời xanh ban ngày! Ta có thể nhìn thấy Mặt Trăng <strong>vào cả ban ngày lẫn ban đêm</strong> (<em>in the day or at night</em>).'
        }
      ],
      quickCheck: [
        {
          q: 'When can you see the Moon from the Earth?',
          opts: ['Only in the daytime', 'In the day or at night', 'Only at night', 'Only during winter'],
          ans: 1,
          exp: 'Ta có thể thấy Mặt Trăng <strong>cả ban ngày lẫn ban đêm</strong> (<em>in the day or at night</em>), tùy vị trí của nó trên quỹ đạo 28 ngày.'
        },
        {
          q: 'Why do we ALWAYS see the same side of the Moon from the Earth?',
          opts: ['Because the Moon never spins at all', 'Because the Moon takes the same time (28 days) to spin once as to orbit the Earth', 'Because the back of the Moon is invisible', 'Because the Earth does not spin'],
          ans: 1,
          exp: 'Mặt Trăng tự quay 1 vòng quanh trục mất đúng <strong>28 ngày</strong> — khớp đúng chu kì quỹ đạo quanh Trái Đất nên luôn quay cùng 1 mặt về phía ta.'
        },
        {
          q: 'How was the back (far side) of the Moon seen for the very first time in 1959?',
          opts: ['By an astronaut walking around the Moon', 'Through a backyard telescope on Earth', 'By the unmanned spacecraft Lunik 3 flying behind the Moon', 'By a sundial mirror'],
          ans: 2,
          exp: 'Tàu vũ trụ không người lái <strong>Lunik 3</strong> (năm <strong>1959</strong>) đã bay vòng ra phía sau Mặt Trăng và gửi ảnh đầu tiên về Trái Đất.'
        }
      ],
      rewardItem: {
        id: 'sci-u5e-l5',
        icon: '🌗',
        name: 'Bản Đồ Pha Mặt Trăng',
        rarity: 'common',
        desc: 'Đọc vị chu kỳ 28 ngày và các pha Trăng phản chiếu ánh nắng.'
      }
    }
  ];

  /* ================= UNIT 5E METADATA ================= */
  window.SCIENCE6_UNIT_META['p2-u02'] = {
    code: 'Part 2 · Unit 5E',
    title: 'Earth, Sun and Moon (Trái Đất, Mặt Trời & Mặt Trăng)',
    principleTitle: 'Trái Đất tự quay tạo Ngày–Đêm · Trục nghiêng & Quỹ đạo tạo 4 Mùa · Mặt Trăng 28 ngày',
    principle: 'Trái Đất, Mặt Trời và Mặt Trăng đều là <strong>hình cầu (<span class="sci-term">spheres</span>)</strong>. Ba chuyển động cốt lõi chi phối bầu trời: (1) Trái Đất <strong>tự quay quanh trục (<span class="sci-term">axis</span>) trong 24 giờ</strong> tạo Ngày–Đêm và khiến Mặt Trời trông mọc Đông–lặn Tây; (2) Trái Đất <strong>quay quanh Mặt Trời 365¼ ngày</strong> với <strong>trục nghiêng</strong> tạo 4 Mùa đối lập giữa hai bán cầu; (3) Mặt Trăng <strong>quay quanh Trái Đất ~28 ngày</strong> phản xạ ánh sáng Mặt Trời tạo <strong>các pha Mặt Trăng (<span class="sci-term">phases of the Moon</span>)</strong>.',
    principleEn: 'Earth, Sun and Moon are all spheres. Three motions explain our sky: Earth spins on its axis every 24 hours (day and night), Earth orbits the Sun every 365¼ days with a tilted axis (seasons and leap years), and the Moon orbits Earth every 28 days reflecting sunlight (phases of the Moon).',
    ttsSummary: 'Unit 5E: Trái Đất, Mặt Trời và Mặt Trăng. Nguyên lý gốc: Trái Đất, Mặt Trời và Mặt Trăng đều là hình cầu. Trái Đất tự quay một vòng quanh trục mất 24 giờ tạo ra ngày và đêm, khiến Mặt Trời trông như mọc ở hướng Đông và lặn ở hướng Tây. Trái Đất quay một vòng quỹ đạo quanh Mặt Trời mất 365 ngày một phần tư với trục nghiêng, tạo ra năm nhuận bốn năm một lần và bốn mùa đối lập giữa Bắc bán cầu và Nam bán cầu. Mặt Trăng quay quanh Trái Đất và tự quay quanh trục cùng mất 28 ngày, phản xạ ánh sáng Mặt Trời tạo nên các pha Mặt Trăng và luôn hướng cùng một mặt về Trái Đất.',
    ttsEnSummary: 'Unit 5E: Earth, Sun and Moon. Core principle: Earth, Sun and Moon are all spheres. Earth spins once on its axis every 24 hours to create day and night, orbits the Sun every 365 and a quarter days on a tilted axis to create seasons and leap years, and the Moon orbits Earth every 28 days reflecting sunlight to show the phases of the Moon.',
    unitRewardItem: {
      id: 'sci-u5e-badge',
      icon: '🔭',
      name: 'Huy Chương Phi Hành Gia 5E',
      rarity: 'epic',
      desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5E.'
    },
    bridge: {
      prev: { label: 'Unit 5D · Changing states', href: 'p2-unit-01-changing-states.html' },
      why: 'Ở Unit 5D, nhiệt Mặt Trời vận hành Vòng tuần hoàn nước và Khí hậu; sang Unit 5E, ta bay ra vũ trụ giải mã chuyển động của Trái Đất, Mặt Trời và Mặt Trăng tạo nên Ngày–Đêm, 4 Mùa và các pha Trăng!',
      next: { label: 'Unit 5F · Changing sounds', href: 'p2-unit-03-changing-sounds.html' }
    },
    formulaHeading: '🙈 Bảng Thuật ngữ Anh–Việt Unit 5E — Chế độ Che ô',
    formulaCols: ['Thuật ngữ (English) & Phát âm', 'Phiên âm / Loại từ', 'Nghĩa & Bản chất tiếng Việt'],
    formulaTable: [
      ['<strong>sphere</strong>', '(s-fear) · Danh từ', 'Hình cầu 3 chiều giống quả bóng đá (Trái Đất, Mặt Trời, Mặt Trăng đều là sphere).', 'sphere'],
      ['<strong>horizon</strong>', '(hor-I-zon) · Danh từ', 'Đường chân trời: đường rìa Trái Đất mắt ta nhìn thấy (thuyền khuất đáy trước ở đây).', 'horizon'],
      ['<strong>observation</strong>', '(ob-ser-vay-shun) · Danh từ', 'Sự quan sát: điều ta nhìn thấy hoặc đo được làm cơ sở khoa học.', 'observation'],
      ['<strong>evidence</strong>', 'Danh từ', 'Bằng chứng: thông tin/quan sát giúp khẳng định một ý tưởng khoa học là đúng.', 'evidence'],
      ['<strong>axis</strong>', 'Danh từ', 'Trục tự quay: đường thẳng tưởng tượng đi qua tâm Trái Đất (tự quay 1 vòng = 24 giờ).', 'axis'],
      ['<strong>sundial</strong>', 'Danh từ', 'Đồng hồ Mặt Trời: dụng cụ xem giờ nhờ bóng nắng di chuyển khi Trái Đất tự quay.', 'sundial'],
      ['<strong>gnomon</strong>', '(no-mon) · Danh từ', 'Kim đổ bóng nghiêng đặt ở tâm đồng hồ Mặt Trời.', 'gnomon'],
      ['<strong>dial</strong>', 'Danh từ', 'Mặt số chia vạch giờ trên đồng hồ Mặt Trời để đọc bóng của gnomon.', 'dial'],
      ['<strong>orbit</strong>', 'Danh từ / Động từ', 'Quỹ đạo: đường hành tinh quay quanh Mặt Trời (365¼ ngày) hoặc Mặt Trăng quay quanh Trái Đất (28 ngày).', 'orbit'],
      ['<strong>leap year</strong>', 'Cụm danh từ', 'Năm nhuận (366 ngày): 4 năm có 1 lần để cộng dồn 4 phần dư ¼ ngày.', 'leap year'],
      ['<strong>North Pole</strong>', 'Danh từ riêng', 'Bắc Cực: điểm cực Bắc trên Trái Đất; nghiêng về Mặt Trời → mùa Hè ở UK.', 'North Pole'],
      ['<strong>phases of the Moon</strong>', '(fay-zes) · Cụm danh từ', 'Các pha Mặt Trăng: hình dạng nhìn thấy thay đổi theo chu kì 28 ngày (new moon → full moon).', 'phases of the Moon']
    ],
    trapsHeading: '⚠️ Bẫy đề hay mất điểm ở Unit 5E',
    traps: [
      {
        title: 'Bẫy 1: Nhầm nguyên nhân Ngày–Đêm với 4 Mùa (và tưởng mùa Hè do ở gần Mặt Trời)',
        wrong: 'Nói Mặt Trời quay quanh Trái Đất tạo Ngày–Đêm, hoặc mùa Hè nóng vì Trái Đất bay lại gần Mặt Trời hơn.',
        right: '<strong>Ngày–Đêm</strong> do Trái Đất <strong>tự quay quanh trục (24 giờ)</strong>. <strong>4 Mùa</strong> do <strong>trục Trái Đất nghiêng</strong> khi quay quanh Mặt Trời (365¼ ngày) → mùa ở UK và Australia luôn trái ngược nhau!'
      },
      {
        title: 'Bẫy 2: Tưởng Mặt Trăng tự phát sáng, thật sự đổi hình, hoặc chỉ thấy vào ban đêm',
        wrong: 'Nghĩ Mặt Trăng phát sáng rồi bị bóng Trái Đất che khuyết dần mỗi tuần và chỉ thấy lúc trời tối.',
        right: 'Mặt Trăng <strong>phản xạ ánh sáng Mặt Trời</strong> (luôn chỉ 1 nửa sáng), ta thấy các pha vì góc nhìn thay đổi dọc quỹ đạo <strong>28 ngày</strong>, và hoàn toàn có thể thấy Mặt Trăng <strong>cả ban ngày lẫn ban đêm</strong>!'
      },
      {
        title: 'Bẫy 3: Nhìn thẳng vào Mặt Trời & Nhầm kích thước thật của Sun vs. Moon',
        wrong: 'Đề xuất nhìn trực tiếp lên trời để đo đường đi Mặt Trời, hoặc thấy Mặt Trời và Mặt Trăng bằng nhau nên tưởng đường kính bằng nhau.',
        right: '<strong>CẤM nhìn thẳng vào Mặt Trời</strong> (hỏng mắt → dùng <span class="sci-term">shadow stick</span>). Mặt Trời lớn gấp <strong>400 lần</strong> Mặt Trăng (1 400 000 km vs. 4 000 km) nhưng ở xa hơn rất nhiều (&gt;1 000 Trái Đất vs. 30 Trái Đất)!'
      }
    ],
    essaysHeading: '✍️ Giải thích Khoa học Song ngữ Mở Từng Bước',
    essays: [
      {
        id: 'u5e-es-1',
        badge: 'Chuẩn đề 5Ea–5Eb · Bằng chứng hình cầu & Kích thước biểu kiến',
        title: 'Question: Give TWO pieces of evidence that the Earth is a sphere before space travel, and explain why the Sun and Moon look about the same size from Earth.',
        hint: 'Chọn 2 bằng chứng cổ điển (ship over horizon + shadows in different places) và nêu tỉ lệ 400× kích thước vs. khoảng cách xa hơn rất nhiều.',
        steps: [
          '<strong>Bước 1 (Bằng chứng hình cầu — VI):</strong> (1) Tàu buồm đi xa khuất đáy thân tàu trước, đỉnh buồm khuất sau cùng trên đường chân trời cong. (2) Hai chiếc cọc giống nhau ở hai địa điểm khác nhau có chiều dài bóng khác nhau dưới chùm tia nắng song song.',
          '<strong>Bước 2 (Kích thước biểu kiến — VI):</strong> Mặt Trời có đường kính 1 400 000 km (gấp 400 lần Mặt Trăng ~4 000 km), nhưng Mặt Trời ở xa Trái Đất hơn rất nhiều (~150 triệu km so với khoảng cách 30 Trái Đất) nên trông to gần bằng nhau.',
          '<strong>Bước 3 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>1) Sailing ships disappear bottom first over the horizon, and identical sticks cast different shadow lengths in different places. 2) Although the Sun is 400 times wider than the Moon, it is much further away from the Earth, so both appear a similar size.</em>'
        ]
      },
      {
        id: 'u5e-es-2',
        badge: 'Chuẩn đề 5Ec–5Ed · Ngày–Đêm 24h & 4 Mùa Trục Nghiêng',
        title: 'Question: Explain why we have day and night, and explain why it is winter in Australia when it is summer in the UK.',
        hint: 'Tách bạch 2 chuyển động: spinning on axis (24h) cho Ngày–Đêm vs. tilted axis + orbiting Sun (365¼ days) cho mùa đối lập giữa 2 bán cầu.',
        steps: [
          '<strong>Bước 1 (Ngày &amp; Đêm — VI):</strong> Trái Đất tự quay quanh trục (<span class="sci-term">axis</span>) một vòng hết 24 giờ. Phần hướng về Mặt Trời là ban ngày, phần quay lưng lại là ban đêm.',
          '<strong>Bước 2 (Mùa đối lập UK vs. Australia — VI):</strong> Trục Trái Đất bị nghiêng. Khi Bắc Cực (<span class="sci-term">North Pole</span>) nghiêng về phía Mặt Trời, nước Anh (Bắc bán cầu) đón mùa Hè (Mặt Trời lên cao, ngày dài), còn Australia (Nam bán cầu) bị nghiêng ra xa Mặt Trời nên đón mùa Đông.',
          '<strong>Bước 3 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>Earth spins on its axis once every 24 hours; the side facing the Sun has daytime and the side facing away has night-time. Because Earth’s axis is tilted, when the North Pole tilts towards the Sun the UK has summer (higher Sun and longer days), while Australia in the Southern Hemisphere tilts away and has winter.</em>'
        ]
      },
      {
        id: 'u5e-es-3',
        badge: 'Chuẩn đề 5Ee · Các pha Mặt Trăng & Cùng Một Mặt',
        title: 'Question: Explain why the Moon seems to change shape over 28 days, and why we always see the same side of the Moon from Earth.',
        hint: 'Nhấn mạnh 3 từ khóa: reflects sunlight (only half lit) · orbits Earth in 28 days · spins once in 28 days (same time).',
        steps: [
          '<strong>Bước 1 (Các pha Mặt Trăng — VI):</strong> Mặt Trăng không đổi hình dạng mà phản xạ ánh sáng Mặt Trời nên luôn chỉ có một nửa sáng. Khi nó quay quanh Trái Đất mất 28 ngày, ta nhìn thấy phần nhiều hay ít khác nhau của nửa được chiếu sáng đó.',
          '<strong>Bước 2 (Luôn thấy 1 mặt — VI):</strong> Thời gian Mặt Trăng tự quay 1 vòng quanh trục đúng bằng thời gian nó quay 1 vòng quanh Trái Đất (28 ngày), nên mặt gần luôn hướng về phía Trái Đất.',
          '<strong>Bước 3 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>The Moon reflects sunlight so only half is ever lit. As it orbits the Earth every 28 days, we see different fractions of the lit half (phases of the Moon). We always see the same face because it takes 28 days to spin once on its axis—the exact same time as one orbit.</em>'
        ]
      }
    ],
    quiz: [
      {
        tag: 'Transfer Check · 5Ea Sphere Evidence',
        q: 'Hai học sinh ở Hà Nội và Singapore cùng cắm chiếc cọc dài đúng 1 m ngoài sân vào cùng một ngày trưa nắng và đo thấy chiều dài bóng khác nhau rõ rệt. Quan sát này là bằng chứng (evidence) cho điều nào?',
        opts: [
          'Trái Đất là một mặt phẳng khổng lồ',
          'Trái Đất có dạng hình cầu (sphere) nên bề mặt cong đón tia nắng song song ở góc khác nhau',
          'Mặt Trời nhỏ hơn Trái Đất rất nhiều',
          'Chiếc cọc ở nơi có bóng dài hơn đã tự dài ra'
        ],
        ans: 1,
        exp: 'Nếu Trái Đất phẳng, các tia nắng song song tạo bóng dài bằng nhau ở mọi nơi. Bóng khác nhau ở các vĩ độ chứng minh <strong>Trái Đất là hình cầu (<span class="sci-term">sphere</span>)</strong>!'
      },
      {
        tag: 'Transfer Check · 5Eb Scale & Perspective',
        q: 'Khải giơ một đồng xu nhỏ (đường kính 2 cm) ra trước mắt để che khuất hoàn toàn một tòa nhà cao tầng ở rất xa. Hiện tượng này mô phỏng chính xác điều gì trong Hệ Mặt Trời?',
        opts: [
          'Mặt Trời có đường kính nhỏ hơn Mặt Trăng',
          'Mặt Trăng (4 000 km) nhỏ hơn Mặt Trời (1 400 000 km) gấp 400 lần, nhưng ở gần Trái Đất hơn rất nhiều nên trông to xấp xỉ nhau',
          'Trái Đất nằm ở chính giữa Mặt Trăng và Mặt Trời mọi lúc',
          'Khoảng cách tới Mặt Trăng xa hơn khoảng cách tới Mặt Trời'
        ],
        ans: 1,
        exp: 'Giống đồng xu gần mắt che khuất tòa nhà xa, <strong>Mặt Trăng</strong> ở cách chỉ 30 Trái Đất nên trông to bằng <strong>Mặt Trời</strong> khổng lồ ở cách hơn 1 000 Trái Đất (150 triệu km)!'
      },
      {
        tag: 'Transfer Check · 5Ec Spin & Sundial',
        q: 'Lúc 8:00 sáng trên đồng hồ Mặt Trời (<span class="sci-term">sundial</span>) đặt chuẩn hướng, Mặt Trời ở phía Đông (East). Bóng của kim <span class="sci-term">gnomon</span> đổ về phía nào, và vì sao bóng này di chuyển suốt cả ngày?',
        opts: [
          'Đổ về phía Đông, vì Mặt Trời quay quanh Trái Đất mất 24 giờ',
          'Đổ về phía Tây (ngược hướng Mặt Trời), và di chuyển vì Trái Đất tự quay quanh trục (axis) mỗi 24 giờ',
          'Đứng yên một chỗ cho đến tận hoàng hôn',
          'Đổ về phía Nam, và di chuyển vì Mặt Trăng kéo bóng đi'
        ],
        ans: 1,
        exp: 'Bóng luôn ngược phía Mặt Trời (sáng ở Đông → bóng đổ về Tây) và quét qua mặt số <span class="sci-term">dial</span> vì <strong>Trái Đất tự quay quanh trục mỗi 24 giờ</strong>!'
      },
      {
        tag: 'Transfer Check · 5Ed Tilted Axis & Seasons',
        q: 'Vào tháng 12, gia đình Khải đón Giáng sinh trong tiết trời mùa Đông lạnh ở Bắc bán cầu (UK / miền Bắc Việt Nam), còn người dân ở Sydney (Australia) lại đi tắm biển mùa Hè nóng rực. Nguyên nhân khoa học là gì?',
        opts: [
          'Tháng 12 Trái Đất ngừng quay quanh trục',
          'Tháng 12 Cực Bắc (North Pole) nghiêng RA XA Mặt Trời (mùa Đông Bắc bán cầu), còn Nam bán cầu nghiêng VỀ PHÍA Mặt Trời (mùa Hè Australia)',
          'Ở Australia gần Mặt Trăng hơn nên ấm hơn',
          'Năm đó là năm nhuận 366 ngày nên các mùa bị đảo lộn'
        ],
        ans: 1,
        exp: 'Chính <strong>trục nghiêng Trái Đất</strong> tạo mùa đối lập: tháng 12 Cực Bắc nghiêng ra xa Mặt Trời (Đông ở Bắc bán cầu) trong khi Nam bán cầu nghiêng về Mặt Trời (Hè ở Australia).'
      },
      {
        tag: 'Transfer Check · 5Ee 28-Day Moon Orbit',
        q: 'Tối ngày mùng 1 tháng này, Khải thấy trăng tròn sáng rực (<span class="sci-term">full moon</span>). Khoảng bao nhiêu ngày sau Khải mới lại thấy trăng tròn lần kế tiếp, và nếu có tàu vũ trụ hạ cánh xuống Mặt Trăng, phi hành gia bắt buộc mang gì?',
        opts: [
          'Sau 7 ngày; chỉ cần mang áo khoác ấm vì Mặt Trăng có nhiều không khí',
          'Sau khoảng 28 ngày; bắt buộc mặc bộ đồ vũ trụ (space suit) vì Mặt Trăng không có không khí và nước',
          'Sau 365 ngày; mang ô che mưa vì Mặt Trăng có mây',
          'Sau 24 giờ; chỉ cần kính râm là đủ'
        ],
        ans: 1,
        exp: 'Chu kì từ trăng tròn này đến trăng tròn tiếp theo là <strong>~28 ngày</strong> (1 vòng quỹ đạo), và Mặt Trăng <strong>không có không khí, không có nước</strong> nên bắt buộc mặc <span class="sci-term">space suit</span>!'
      }
    ]
  };

  /* ================= INTERACTIVE SVG LAB RENDERERS (UNIT 5E) ================= */
  var MONTHS = [
    { name: 'Tháng 1 (Jan)', short: 'Jan', angleDeg: 30, uk: 'Winter (Đông)', aus: 'Summer (Hè)', sunH: 0.25, daylight: '8.5 giờ' },
    { name: 'Tháng 2 (Feb)', short: 'Feb', angleDeg: 60, uk: 'Winter (Đông)', aus: 'Summer (Hè)', sunH: 0.36, daylight: '10 giờ' },
    { name: 'Tháng 3 (Mar)', short: 'Mar', angleDeg: 90, uk: 'Spring (Xuân)', aus: 'Autumn (Thu)', sunH: 0.55, daylight: '12 giờ' },
    { name: 'Tháng 4 (Apr)', short: 'Apr', angleDeg: 120, uk: 'Spring (Xuân)', aus: 'Autumn (Thu)', sunH: 0.72, daylight: '14 giờ' },
    { name: 'Tháng 5 (May)', short: 'May', angleDeg: 150, uk: 'Spring → Summer', aus: 'Autumn → Winter', sunH: 0.88, daylight: '15.5 giờ' },
    { name: 'Tháng 6 (Jun)', short: 'Jun', angleDeg: 180, uk: 'Summer (Hè)', aus: 'Winter (Đông)', sunH: 1.0, daylight: '16.5 giờ' },
    { name: 'Tháng 7 (Jul)', short: 'Jul', angleDeg: 210, uk: 'Summer (Hè)', aus: 'Winter (Đông)', sunH: 0.9, daylight: '16 giờ' },
    { name: 'Tháng 8 (Aug)', short: 'Aug', angleDeg: 240, uk: 'Summer → Autumn', aus: 'Winter → Spring', sunH: 0.74, daylight: '14.5 giờ' },
    { name: 'Tháng 9 (Sep)', short: 'Sep', angleDeg: 270, uk: 'Autumn (Thu · A)', aus: 'Spring (Xuân)', sunH: 0.55, daylight: '12 giờ' },
    { name: 'Tháng 10 (Oct)', short: 'Oct', angleDeg: 300, uk: 'Autumn (Thu)', aus: 'Spring (Xuân)', sunH: 0.38, daylight: '10.5 giờ' },
    { name: 'Tháng 11 (Nov)', short: 'Nov', angleDeg: 330, uk: 'Autumn → Winter', aus: 'Spring → Summer', sunH: 0.26, daylight: '9 giờ' },
    { name: 'Tháng 12 (Dec)', short: 'Dec', angleDeg: 0, uk: 'Winter (Đông)', aus: 'Summer (Hè)', sunH: 0.2, daylight: '8 giờ' }
  ];

  function getMoonPhaseInfo(day) {
    var d = ((day % 28) + 28) % 28;
    var p = d / 28;
    var pct = Math.round(((1 - Math.cos(p * 2 * Math.PI)) / 2) * 100);
    if (d === 0 || d === 28) return { en: 'New Moon', vi: 'Trăng non (Không trăng)', pct: 0, note: 'Mặt Trăng nằm giữa Trái Đất & Mặt Trời — nửa tối hướng về Trái Đất nên hầu như không thấy!' };
    if (d < 6) return { en: 'Waxing Crescent', vi: 'Trăng lưỡi liềm đầu tháng', pct: pct, note: 'Bắt đầu lộ dải lưỡi liềm sáng mảnh bên phải (sách gọi đơn giản là new moon khi mới ló mảnh).' };
    if (d <= 8) return { en: 'First Quarter (Half)', vi: 'Trăng bán nguyệt đầu tháng', pct: pct, note: 'Đi được ¼ quỹ đạo (và tự quay ¼ vòng) — ta nhìn thấy đúng nửa bên phải được chiếu sáng!' };
    if (d < 13) return { en: 'Waxing Gibbous', vi: 'Trăng khuyết tròn dần', pct: pct, note: 'Hơn một nửa mặt hướng về Trái Đất đón nắng — sắp tới ngày trăng tròn!' };
    if (d <= 15) return { en: 'Full Moon', vi: 'Trăng tròn', pct: 100, note: 'Mặt Trăng ở phía đối diện Mặt Trời — trọn vẹn nửa được chiếu sáng quay thẳng về Trái Đất!' };
    if (d < 20) return { en: 'Waning Gibbous', vi: 'Trăng khuyết sau rằm', pct: pct, note: 'Qua trăng tròn, phần sáng bắt đầu thu hẹp dần từ bên phải sang bên trái.' };
    if (d <= 22) return { en: 'Last Quarter (Half)', vi: 'Trăng bán nguyệt cuối tháng', pct: pct, note: 'Đi được ¾ quỹ đạo — ta nhìn thấy đúng nửa bên trái của Mặt Trăng sáng rõ!' };
    return { en: 'Waning Crescent', vi: 'Trăng lưỡi liềm cuối tháng', pct: pct, note: 'Chỉ còn lưỡi liềm mảnh bên trái trước khi khép tròn chu kì 28 ngày về lại New Moon.' };
  }

  window.SCIENCE6_U5E_LAB = {
    getMonthInfo: function (monthIdx, tilted) {
      var m = MONTHS[Math.max(0, Math.min(11, monthIdx))] || MONTHS[5];
      if (!tilted) {
        return {
          name: m.name,
          short: m.short,
          uk: 'No Seasons (Quanh năm như nhau)',
          aus: 'No Seasons (Quanh năm như nhau)',
          sunH: 0.55,
          daylight: '12 giờ quanh năm',
          angleDeg: m.angleDeg
        };
      }
      return m;
    },

    getMoonInfo: function (day) {
      return getMoonPhaseInfo(day);
    },

    renderModeA: function (svgEl, hour, monthIdx, tilted) {
      if (!svgEl) return;
      var m = window.SCIENCE6_U5E_LAB.getMonthInfo(monthIdx, tilted);
      var h = Math.max(6, Math.min(18, hour));
      var t = (h - 6) / 12; // 0 at 06:00 (East), 0.5 at 12:00 (South), 1 at 18:00 (West)

      /* LEFT PANEL: Apparent Sun Arc (E -> S -> W) + Working Sundial */
      var arcCx = 120;
      var arcBaseY = 122;
      var arcRx = 86;
      var arcRy = 34 + m.sunH * 46; // higher arc in Summer, lower in Winter
      var sunAngle = Math.PI * (1 - t); // pi (left/East) -> pi/2 (top/South) -> 0 (right/West)
      var sunX = arcCx + Math.cos(sunAngle) * arcRx;
      var sunY = arcBaseY - Math.sin(sunAngle) * arcRy;

      /* Sundial shadow: opposite the Sun! At 6:00 (E) points West (right? Wait: on sky arc E is left, W is right, so shadow of gnomon points opposite: right when Sun is left, top/short at noon, left when Sun is right!) */
      var dialCx = 120;
      var dialCy = 186;
      var shadowLenBase = 48 - m.sunH * 18; // shorter shadow in summer, longer in winter
      var middayFactor = Math.sin(sunAngle); // 0 at horizon, 1 at noon
      var shadowLen = Math.max(14, shadowLenBase * (1.28 - 0.62 * middayFactor));
      var shAngle = -Math.PI + t * Math.PI; // -pi (left) -> -pi/2 (up) -> 0 (right); flip so at t=0 (Sun East/left) shadow points right (0), at t=0.5 points up (-pi/2), at t=1 (Sun West/right) points left (-pi)
      var shRad = -t * Math.PI; // 0 (right/West) -> -pi/2 (up/North) -> -pi (left/East)
      var shX = dialCx + Math.cos(shRad) * shadowLen;
      var shY = dialCy + Math.sin(shRad) * (shadowLen * 0.58);

      var hourLabel = (h < 10 ? '0' : '') + h + ':00';
      var skyColor = (h <= 7 || h >= 17) ? 'var(--sci-exam-soft)' : 'var(--sci-part1-soft)';

      /* RIGHT PANEL: Orbit & Tilted Axis (Matches SGK p. 63: June left, Sept bottom, Dec right, Mar top) */
      var orbCx = 356;
      var orbCy = 124;
      var orbRx = 78;
      var orbRy = 46;
      /* angleDeg: Dec=0 (right), Mar=90 (top -> SVG y-), Jun=180 (left), Sep=270 (bottom -> SVG y+) */
      var rad = (m.angleDeg * Math.PI) / 180;
      var ex = orbCx + Math.cos(rad) * orbRx;
      var ey = orbCy - Math.sin(rad) * orbRy;

      /* Earth axis tilt: +23.5 deg leans top (North Pole) to the RIGHT (same fixed direction in space!) */
      var tiltRad = tilted ? (23.5 * Math.PI) / 180 : 0;
      var axDx = Math.sin(tiltRad) * 20;
      var axDy = Math.cos(tiltRad) * 20;

      /* Lit half of Earth faces the Sun at (orbCx, orbCy) */
      var toSunDeg = (Math.atan2(orbCy - ey, orbCx - ex) * 180) / Math.PI;

      svgEl.innerHTML =
        '<rect x="4" y="4" width="464" height="242" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        /* LEFT BOX: Sky + Sundial */
        '<rect x="14" y="14" width="212" height="222" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
        '<text x="120" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">1. Apparent Sun &amp; Sundial (' + hourLabel + ')</text>' +
        '<rect x="22" y="40" width="196" height="86" rx="8" fill="' + skyColor + '" stroke="var(--border)" stroke-width="1"/>' +
        /* Dashed sky arc */
        '<path d="M ' + (arcCx - arcRx) + ' ' + arcBaseY + ' A ' + arcRx + ' ' + arcRy.toFixed(1) + ' 0 0 1 ' + (arcCx + arcRx) + ' ' + arcBaseY + '" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="26" y1="' + arcBaseY + '" x2="214" y2="' + arcBaseY + '" stroke="var(--sci-part2)" stroke-width="2.5"/>' +
        '<text x="34" y="118" font-size="11" font-weight="800" fill="var(--ink)">E</text>' +
        '<text x="120" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">S (Noon)</text>' +
        '<text x="206" y="118" text-anchor="end" font-size="11" font-weight="800" fill="var(--ink)">W</text>' +
        /* Live Sun */
        '<circle cx="' + sunX.toFixed(1) + '" cy="' + sunY.toFixed(1) + '" r="11" fill="#F59E0B" stroke="#FEF08A" stroke-width="2.5"/>' +
        /* Sundial dial + gnomon + shadow */
        '<ellipse cx="' + dialCx + '" cy="' + dialCy + '" rx="74" ry="30" fill="var(--surface)" stroke="var(--sci-exam)" stroke-width="2"/>' +
        '<text x="56" y="190" font-size="11" font-weight="700" fill="var(--muted)">18h</text>' +
        '<text x="120" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">12h</text>' +
        '<text x="184" y="190" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">6h</text>' +
        /* Shadow line */
        '<line x1="' + dialCx + '" y1="' + dialCy + '" x2="' + shX.toFixed(1) + '" y2="' + shY.toFixed(1) + '" stroke="#334155" stroke-width="5" stroke-linecap="round" opacity="0.82"/>' +
        /* Tilted gnomon triangle */
        '<polygon points="' + dialCx + ',' + dialCy + ' ' + dialCx + ',' + (dialCy - 26) + ' ' + (dialCx + 18) + ',' + dialCy + '" fill="var(--sci-lab)" opacity="0.9"/>' +
        '<text x="120" y="229" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">Earth spins W → E (24h) · Sundial</text>' +

        /* RIGHT BOX: 365¼-Day Orbit & Tilted Axis */
        '<rect x="236" y="14" width="222" height="222" rx="12" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
        '<text x="347" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">2. Orbit &amp; Seasons (' + m.short + ')</text>' +
        /* Orbit ellipse */
        '<ellipse cx="' + orbCx + '" cy="' + orbCy + '" rx="' + orbRx + '" ry="' + orbRy + '" fill="none" stroke="var(--border)" stroke-width="1.8" stroke-dasharray="5 3"/>' +
        /* Season labels around orbit */
        '<text x="272" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--sci-exam)">Jun (UK Hè)</text>' +
        '<text x="424" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--sci-lab)">Dec (UK Đông)</text>' +
        '<text x="356" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Mar</text>' +
        '<text x="356" y="187" text-anchor="middle" font-size="11" font-weight="700" fill="var(--sci-part2)">Sep (A)</text>' +
        /* Center Sun */
        '<circle cx="' + orbCx + '" cy="' + orbCy + '" r="18" fill="#F59E0B" stroke="#FEF08A" stroke-width="2.5"/>' +
        '<text x="' + orbCx + '" y="' + (orbCy + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">SUN</text>' +
        /* Earth on orbit with dynamic sunlit hemisphere + tilted axis */
        '<g transform="translate(' + ex.toFixed(1) + ',' + ey.toFixed(1) + ')">' +
          '<circle cx="0" cy="0" r="13" fill="#1E293B" stroke="var(--ink)" stroke-width="1.2"/>' +
          '<g transform="rotate(' + toSunDeg.toFixed(1) + ')">' +
            '<path d="M 0 -13 A 13 13 0 0 1 0 13 Z" fill="#38BDF8"/>' +
          '</g>' +
          '<line x1="' + axDx.toFixed(1) + '" y1="' + (-axDy).toFixed(1) + '" x2="' + (-axDx).toFixed(1) + '" y2="' + axDy.toFixed(1) + '" stroke="#DC2626" stroke-width="2.5"/>' +
          '<text x="' + (axDx + 4).toFixed(1) + '" y="' + (-axDy + 2).toFixed(1) + '" font-size="11" font-weight="800" fill="#DC2626">N</text>' +
        '</g>' +
        /* Live axis badge */
        '<rect x="248" y="198" width="198" height="28" rx="8" fill="var(--surface)" stroke="' + (tilted ? 'var(--sci-part2)' : '#DC2626') + '" stroke-width="1.5"/>' +
        '<text x="347" y="216" text-anchor="middle" font-size="11" font-weight="800" fill="' + (tilted ? 'var(--sci-part2)' : '#DC2626') + '">' + (tilted ? ('Axis 23.5° · UK: ' + m.uk.split(' ')[0] + ' / AUS: ' + m.aus.split(' ')[0]) : 'Axis 0° Upright → Không có 4 mùa!') + '</text>';
    },

    renderModeB: function (svgEl, day) {
      if (!svgEl) return;
      var d = Math.max(0, Math.min(28, day));
      var p = (d % 28) / 28; // 0..1
      var info = getMoonPhaseInfo(d);

      /* LEFT PANEL: Top-Down Space View (Sun rays from LEFT) */
      var ecx = 160;
      var ecy = 124;
      var orR = 68;
      /* Counter-clockwise starting at LEFT (Day 0 = New Moon between Earth & Sun):
         Day 0 -> theta=pi (left); Day 7 -> theta=pi/2 (bottom); Day 14 -> theta=0 (right); Day 21 -> theta=-pi/2 (top) */
      var theta = Math.PI - p * 2 * Math.PI;
      var mx = ecx + Math.cos(theta) * orR;
      var my = ecy + Math.sin(theta) * orR;

      /* Marker dot on Moon always facing Earth (tidal locking: 28d spin = 28d orbit) */
      var faceAng = Math.atan2(ecy - my, ecx - mx);
      var fdx = mx + Math.cos(faceAng) * 9;
      var fdy = my + Math.sin(faceAng) * 9;

      /* RIGHT PANEL: Exact View from Earth (Phase Disc) */
      var vcx = 374;
      var vcy = 112;
      var vr = 48;
      var litPath = '';
      if (d === 0 || d === 28) {
        litPath = '';
      } else if (Math.abs(p - 0.5) < 0.018) {
        litPath = '<circle cx="' + vcx + '" cy="' + vcy + '" r="' + vr + '" fill="#FEF08A"/>';
      } else {
        var rx = Math.abs(Math.cos(p * 2 * Math.PI)) * vr;
        if (p < 0.5) {
          /* Waxing: right side lit */
          var sweepWax = p < 0.25 ? 0 : 1;
          litPath = '<path d="M ' + vcx + ' ' + (vcy - vr) +
            ' A ' + vr + ' ' + vr + ' 0 0 1 ' + vcx + ' ' + (vcy + vr) +
            ' A ' + rx.toFixed(2) + ' ' + vr + ' 0 0 ' + sweepWax + ' ' + vcx + ' ' + (vcy - vr) +
            ' Z" fill="#FEF08A"/>';
        } else {
          /* Waning: left side lit */
          var sweepWan = p < 0.75 ? 0 : 1;
          litPath = '<path d="M ' + vcx + ' ' + (vcy - vr) +
            ' A ' + vr + ' ' + vr + ' 0 0 0 ' + vcx + ' ' + (vcy + vr) +
            ' A ' + rx.toFixed(2) + ' ' + vr + ' 0 0 ' + sweepWan + ' ' + vcx + ' ' + (vcy - vr) +
            ' Z" fill="#FEF08A"/>';
        }
      }

      svgEl.innerHTML =
        '<rect x="4" y="4" width="464" height="232" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        /* LEFT: Space Top-Down View */
        '<rect x="14" y="14" width="256" height="212" rx="12" fill="#0F172A" stroke="var(--border)" stroke-width="1.2"/>' +
        '<text x="142" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#F8FAFC">Space View (Day ' + d + ' / 28)</text>' +
        /* Parallel yellow Sun rays from left */
        '<line x1="20" y1="74" x2="62" y2="74" stroke="#FBBF24" stroke-width="2.2"/><polygon points="62,70 70,74 62,78" fill="#FBBF24"/>' +
        '<line x1="20" y1="124" x2="62" y2="124" stroke="#FBBF24" stroke-width="2.2"/><polygon points="62,120 70,124 62,128" fill="#FBBF24"/>' +
        '<line x1="20" y1="174" x2="62" y2="174" stroke="#FBBF24" stroke-width="2.2"/><polygon points="62,170 70,174 62,178" fill="#FBBF24"/>' +
        '<text x="44" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#FDE047">Sunlight</text>' +
        /* Orbit circle */
        '<circle cx="' + ecx + '" cy="' + ecy + '" r="' + orR + '" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="5 4"/>' +
        /* Line of sight Earth -> Moon */
        '<line x1="' + ecx + '" y1="' + ecy + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.7"/>' +
        /* Earth in center (left half lit) */
        '<circle cx="' + ecx + '" cy="' + ecy + '" r="18" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>' +
        '<path d="M ' + ecx + ' ' + (ecy - 18) + ' A 18 18 0 0 0 ' + ecx + ' ' + (ecy + 18) + ' Z" fill="#38BDF8"/>' +
        '<text x="' + ecx + '" y="' + (ecy + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Earth</text>' +
        /* Moon on orbit: ALWAYS left half lit by Sun on left! */
        '<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="13" fill="#334155" stroke="#94A3B8" stroke-width="1.2"/>' +
        '<path d="M ' + mx.toFixed(1) + ' ' + (my - 13).toFixed(1) + ' A 13 13 0 0 0 ' + mx.toFixed(1) + ' ' + (my + 13).toFixed(1) + ' Z" fill="#FEF08A"/>' +
        /* Red dot showing the same side always faces Earth */
        '<circle cx="' + fdx.toFixed(1) + '" cy="' + fdy.toFixed(1) + '" r="3.2" fill="#F87171"/>' +
        '<text x="142" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#CBD5E1">Chấm đỏ = Mặt luôn hướng về Trái Đất</text>' +

        /* RIGHT: View from Earth */
        '<rect x="280" y="14" width="178" height="212" rx="12" fill="#0F172A" stroke="var(--sci-lab)" stroke-width="1.8"/>' +
        '<text x="369" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#A78BFA">View from Earth</text>' +
        /* Subtle stars */
        '<circle cx="304" cy="64" r="1.5" fill="#E2E8F0"/><circle cx="436" cy="56" r="1.8" fill="#E2E8F0"/>' +
        '<circle cx="312" cy="154" r="1.4" fill="#CBD5E1"/><circle cx="432" cy="146" r="1.6" fill="#E2E8F0"/>' +
        /* Dark base disc + exact lit phase */
        '<circle cx="' + vcx + '" cy="' + vcy + '" r="' + vr + '" fill="#1E293B" stroke="#475569" stroke-width="1.5"/>' +
        litPath +
        /* Live Phase Name */
        '<text x="369" y="184" text-anchor="middle" font-size="13" font-weight="800" fill="#FEF08A">' + info.en + '</text>' +
        '<text x="369" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#E2E8F0">' + info.vi + '</text>' +
        '<text x="369" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#4ADE80">Lit: ' + info.pct + '% · Day ' + d + '</text>';
    }
  };
})();
