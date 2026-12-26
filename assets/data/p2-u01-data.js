/**
 * assets/data/p2-u01-data.js — Dữ liệu Song ngữ Unit 5D: Changing states (Part 2 · Chemistry · tr. 42–53)
 * Nguồn chuẩn: part-2/unit-5d-changing-states.md & phu-luc/glossary-index.md (Science 6 NSHM)
 * - 5 Lessons chi tiết (5Da – 5De) chuẩn Không gian Ôn nhanh 5 phút 5 Mảnh + SVG Light/Dark
 * - Bảng 12 thuật ngữ Anh–Việt có nút phát âm EN + Chế độ Che ô
 * - 3 Bẫy đề + 3 Giải thích Khoa học Song ngữ mở từng bước + 5 Câu Quiz Transfer Check
 * - Bộ dựng SVG động cho Lab Đồ thị nhiệt (-10 °C → 100 °C) & Vòng tuần hoàn nước / Phơi đồ (SCIENCE6_U5D_LAB)
 */
(function () {
  'use strict';

  window.SCIENCE6_CHAPTER_LESSONS = window.SCIENCE6_CHAPTER_LESSONS || {};
  window.SCIENCE6_UNIT_META = window.SCIENCE6_UNIT_META || {};

  window.SCIENCE6_CHAPTER_LESSONS['p2-u01'] = [
    /* ================= LESSON 1: 5Da ================= */
    {
      num: 'Lesson 1',
      name: '5Da: Evaporation & Using evaporation (Bay hơi & Sơn khô)',
      pages: 'tr. 42–43',
      thumbImg: 'assets/img/u5d-l1-evaporation-paint.jpg',
      heroImg: 'assets/img/u5d-l1-evaporation-paint.jpg',
      teaser: 'Vũng nước sau mưa trốn đi đâu mất và vì sao sơn ướt tự khô lại? Cùng Khải khám phá phép màu bay hơi quanh nhà!',
      core: '<strong>Sự bay hơi (<span class="sci-term">evaporation</span>)</strong> là quá trình chất lỏng chuyển thành chất khí rồi hòa lẫn vào không khí. Nước khi ở thể khí gọi là <strong>hơi nước (<span class="sci-term">water vapour</span>)</strong> vô hình. Sơn là hỗn hợp chất lỏng + <strong>chất màu (<span class="sci-term">pigment</span>)</strong>, khô lại nhờ chất lỏng bay hơi.',
      example: 'Vũng nước sau mưa khô cạn, quần áo ướt khô trên dây phơi; một cái cây lớn có thể cho bay hơi hơn <strong>1000 lít nước/ngày</strong>! Khi dùng sơn bóng (<span class="sci-term">gloss paint</span>), phải <strong>mở cửa sổ</strong> để hơi dung môi độc hại thoát ra ngoài.',
      hook: 'Đâu chỉ nước mới bay hơi! Nước hoa (<span class="sci-term">perfume</span>), cà phê nóng, sơn móng tay và sơn bóng đều bay hơi vào không khí. Nhờ vậy mũi mình ngửi thấy mùi thơm và lớp sơn ướt tự khô lại.',
      hookEn: 'Liquids change into gases by evaporation and mix with gases in the air. Paint is a mixture of a liquid and coloured pigment; when the liquid evaporates, the paint dries—and windows must be opened when using gloss paint so harmful vapour escapes.',
      funFact: 'Một cái cây lớn ngoài sân có thể cho bay hơi hơn 1000 lít nước chỉ trong một ngày, đủ đổ đầy hơn 5 chiếc bồn tắm lớn!',
      historyFact: 'Từ thời cổ đại, con người đã nghiền đá khoáng và đất màu làm pigment trộn cùng nước hoặc dầu để vẽ tranh hang động bền hàng nghìn năm.',
      whenUsed: 'Khi phiếu hỏi vì sao vũng nước/quần áo khô, vì sao ngửi thấy mùi nước hoa/cà phê, thành phần của sơn (<span class="sci-term">pigment</span> + chất lỏng) và lưu ý an toàn khi quét <span class="sci-term">gloss paint</span>.',
      tts: 'Bài 5Da: Sự bay hơi và ứng dụng làm khô sơn. Vũng nước sau mưa biến mất và quần áo ướt khô đi vì nước lỏng đã bay hơi chuyển thành hơi nước dạng khí vô hình hòa lẫn vào không khí. Một cái cây lớn có thể cho bay hơi hơn 1000 lít nước chỉ trong một ngày. Nước hoa, cà phê bay hơi thành khí lan tới mũi nên ta ngửi thấy mùi. Sơn là hỗn hợp giữa chất lỏng và chất màu gọi là pigment. Màu nước khô khi nước bay hơi, còn sơn móng tay, bút xóa và sơn bóng dùng chất lỏng khác vì chất màu không tan tốt trong nước. Khi quét sơn bóng phải mở cửa sổ để hơi sơn có hại thoát khỏi phòng.',
      ttsEn: 'Puddles dry up and wet clothes dry because liquid water evaporates into invisible water vapour and mixes with the air. Over 1000 litres of water can evaporate from a tree in one day. Paint is a mixture of a liquid and coloured pigment; paint dries as the liquid evaporates, and you must open windows when using gloss paint so its harmful vapour can escape.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Nước bay hơi thành hơi nước và sơn khô để lại lớp pigment"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="18" y="22" width="134" height="114" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.5"/><text x="85" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Puddle → Vapour</text><ellipse cx="85" cy="114" rx="44" ry="11" fill="var(--sci-part1)" opacity="0.78"/><path d="M62 98 Q56 80 64 64" fill="none" stroke="var(--sci-part1)" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M85 96 Q79 76 87 58" fill="none" stroke="var(--sci-part1)" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M108 98 Q102 80 110 64" fill="none" stroke="var(--sci-part1)" stroke-width="2.4" stroke-dasharray="4 3"/><rect x="166" y="22" width="136" height="114" rx="10" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/><text x="234" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Paint = Liquid + Pigment</text><rect x="186" y="96" width="96" height="24" rx="6" fill="var(--sci-exam)" opacity="0.88"/><text x="234" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Dry Pigment Left</text><path d="M210 90 Q204 72 212 58" fill="none" stroke="var(--sci-lab)" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M256 90 Q250 72 258 58" fill="none" stroke="var(--sci-lab)" stroke-width="2.4" stroke-dasharray="4 3"/><text x="160" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">1 tree: &gt;1000 L/day · Open windows for gloss paint!</text></svg>',
      hotspots: [
        {
          x: 25,
          y: 76,
          label: 'Vũng nước thu nhỏ (Puddle drying)',
          text: 'Nước trong vũng không biến mất đâu nhé! Nó bay hơi thành <span class="sci-term">water vapour</span> vô hình rồi hòa vào không khí.',
          ttsEn: 'Puddles dry up as liquid water evaporates into invisible water vapour and mixes with the air.'
        },
        {
          x: 25,
          y: 48,
          label: 'Hơi bay lên & Mùi thơm lan tới mũi',
          text: 'Không chỉ nước mà nước hoa, cà phê và <span class="sci-term">aftershave</span> cũng bay hơi thành khí lan tới mũi nên ta ngửi thấy ngay.',
          ttsEn: 'Perfume, aftershave and coffee evaporate into gases that travel through the air to your nose.'
        },
        {
          x: 74,
          y: 58,
          label: 'Lớp chất màu khô (Pigment)',
          text: 'Sơn gồm chất lỏng trộn với chất màu <span class="sci-term">pigment</span>. Khi chất lỏng bay đi hết, lớp màu khô bám chặt trên hàng rào.',
          ttsEn: 'Paint is a mixture of liquid and coloured pigment; when the liquid evaporates, dry pigment stays behind.'
        },
        {
          x: 75,
          y: 24,
          label: 'Hơi sơn bóng · Nhớ mở cửa sổ!',
          text: 'Sơn bóng (<span class="sci-term">gloss paint</span>) dùng dung môi khác nước có mùi nồng. Hít nhiều có hại nên phải mở cửa sổ cho hơi thoát ra.',
          ttsEn: 'Gloss paint uses a non-water liquid whose vapour can be harmful, so open windows to let it escape.'
        }
      ],
      quickPoints: [
        { icon: '💧', title: 'Bay hơi thành khí vô hình', text: 'Khi vũng nước hay áo ướt khô đi, nước đã đổi thành <span class="sci-term">water vapour</span> vô hình hòa lẫn trong không khí.' },
        { icon: '🎨', title: 'Bí mật lớp sơn tự khô', text: 'Sơn trộn chất lỏng cùng <span class="sci-term">pigment</span> màu để dễ quét. Khi chất lỏng bay hơi hết, lớp màu khô bám lại.' },
        { icon: '🪟', title: 'Mở cửa sổ khi dùng sơn bóng', text: '<span class="sci-term">Gloss paint</span> và sơn móng tay dùng dung môi khác nước. Hơi bay ra có hại nên phải mở cửa cho thoáng.' }
      ],
      points: [
        {
          label: 'Vũng nước & Quần áo khô nhờ Evaporation (tr. 42)',
          body: 'Khi vũng nước (<span class="sci-term">puddles</span>) khô đi hay quần áo ướt khô trên dây phơi, nước lỏng đã <strong>bay hơi (<span class="sci-term">evaporated</span>)</strong> thành khí gọi là <strong>hơi nước (<span class="sci-term">water vapour</span>)</strong> vô hình và hòa lẫn vào không khí. Một cây lớn có thể làm bay hơi hơn <strong>1000 lít nước/ngày</strong>.'
        },
        {
          label: 'Vì sao ta ngửi được Perfume, Aftershave & Coffee? (tr. 42)',
          body: 'Các chất lỏng như nước hoa (<span class="sci-term">perfume</span>), kem sau cạo râu (<span class="sci-term">aftershave</span>) và cà phê (<span class="sci-term">coffee</span>) bay hơi rất dễ thành khí, hòa trộn với không khí rồi lan tới mũi ta.'
        },
        {
          label: 'Sơn = Chất lỏng + Pigment (tr. 43)',
          body: 'Sơn cần ở thể lỏng để quét trải đều lên giấy/tường. Sơn gồm chất lỏng trộn với chất tạo màu gọi là <strong><span class="sci-term">pigment</span></strong>. Khi quét xong, chất lỏng bay hơi đi, để lại lớp <span class="sci-term">pigment</span> khô bám chắc.'
        },
        {
          label: 'Sơn bóng (Gloss paint) & An toàn mở cửa sổ (tr. 43)',
          body: 'Một số <span class="sci-term">pigment</span> không trộn tốt với nước nên sơn móng tay (<span class="sci-term">nail varnish</span>), sơn bóng (<span class="sci-term">gloss paint</span>) và bút xóa (<span class="sci-term">correction fluid</span>) phải dùng chất lỏng khác (có mùi nồng khi bay hơi). Hít quá nhiều hơi này có hại → cần <strong>mở cửa sổ</strong> để hơi thoát ra ngoài.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải thích vũng nước khô & mùi nước hoa (Câu 1–3 tr. 42)',
          problem: 'What happens to the water in puddles when they dry up, and why can you smell perfume or coffee?',
          hint: 'Dùng cặp từ khóa chuẩn SGK: evaporates → turns into a gas (water vapour) → mixes with the air → reaches your nose.',
          steps: [
            '<strong>Bước 1 (Vũng nước):</strong> Nước lỏng trong vũng bay hơi (<span class="sci-term">evaporates</span>) thành khí vô hình (<span class="sci-term">water vapour</span>) và hòa lẫn vào không khí. Quá trình này gọi là <span class="sci-term">evaporation</span>.',
            '<strong>Bước 2 (Nước hoa &amp; Cà phê):</strong> Chất lỏng bay hơi thành khí hòa vào không khí; khi khí đó đi tới mũi, ta ngửi thấy mùi.',
            '<strong>Bước 3 (Câu mẫu EN):</strong> <em>The water evaporates into water vapour and mixes with the air. Liquids like perfume and coffee evaporate into gases that mix with the air and reach your nose.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Cơ chế khô của sơn & An toàn Gloss paint (Câu 2–5 tr. 43)',
          problem: 'Paint is a mixture of which two things? Why isn’t water used in gloss paints, and why should you open windows when using gloss paint?',
          hint: 'Nhớ 2 thành phần: liquid + pigment; lý do không dùng nước: pigment không trộn tốt với nước; lý do mở cửa sổ: hơi dung môi có hại khi hít nhiều.',
          steps: [
            '<strong>Bước 1 (Thành phần &amp; cách khô):</strong> Sơn gồm <strong>chất lỏng</strong> (nước hoặc dung môi khác) và <strong><span class="sci-term">pigment</span></strong> (chất màu). Sơn khô khi chất lỏng bay hơi vào không khí.',
            '<strong>Bước 2 (Gloss paint):</strong> Không dùng nước vì sắc tố của sơn bóng không trộn đều với nước (<span class="sci-term">do not mix with water very well</span>).',
            '<strong>Bước 3 (Mở cửa sổ):</strong> Hơi chất lỏng bay ra có hại nếu hít quá nhiều, nên mở cửa sổ giúp hơi (<span class="sci-term">vapour</span>) thoát ra khỏi phòng.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nghĩ rằng nước đã "biến mất hoàn toàn" khi vũng nước khô',
          wrong: 'Trả lời vũng nước biến mất khỏi Trái Đất hoặc ngấm mất tiêu không còn nữa.',
          right: 'Nước vẫn còn đó! Nó chỉ đổi sang thể khí vô hình gọi là <strong><span class="sci-term">water vapour</span></strong> và trộn lẫn trong không khí (<em>You cannot see it any more, but it is still there</em>).'
        },
        {
          title: 'Tưởng mọi loại sơn đều pha bằng nước',
          wrong: 'Nói rằng sơn bóng (<span class="sci-term">gloss paint</span>) và sơn móng tay khô nhờ nước bay hơi.',
          right: 'Chỉ màu nước dùng nước; <span class="sci-term">gloss paint</span>, <span class="sci-term">nail varnish</span> và <span class="sci-term">correction fluid</span> dùng <strong>chất lỏng khác</strong> vì pigment của chúng không trộn tốt với nước.'
        }
      ],
      quickCheck: [
        {
          q: 'What is water called when it changes into an invisible gas in the air?',
          opts: ['Pigment', 'Water vapour', 'Condensation', 'Gloss liquid'],
          ans: 1,
          exp: 'Khi ở thể khí vô hình trong không khí, nước được gọi là <strong><span class="sci-term">water vapour</span></strong>.'
        },
        {
          q: 'Why must you open windows when painting with gloss paint indoors?',
          opts: ['To stop the pigment from changing colour', 'To let the harmful evaporated liquid (vapour) escape from the room', 'To make the paint stay wet longer', 'Because gloss paint is made only of pure water'],
          ans: 1,
          exp: 'Hơi chất lỏng bay hơi từ <span class="sci-term">gloss paint</span> có hại nếu hít quá nhiều, nên mở cửa sổ giúp hơi thoát ra ngoài.'
        },
        {
          q: 'Roughly how much water can evaporate from a single tree in just one day (SGK p. 42)?',
          opts: ['About 10 litres', 'About 50 litres', 'Over 1000 litres', 'Exactly 150 litres'],
          ans: 2,
          exp: 'Mục <em>! Fact</em> trang 42 ghi rõ: hơn <strong>1000 lít nước</strong> có thể bay hơi từ một cái cây chỉ trong một ngày!'
        }
      ],
      rewardItem: {
        id: 'sci-u5d-l1',
        icon: '☀️',
        name: 'Tia Nắng Bay Hơi',
        rarity: 'common',
        desc: 'Hiểu vì sao vũng nước biến thành hơi và sơn mau khô.'
      }
    },

    /* ================= LESSON 2: 5Db ================= */
    {
      num: 'Lesson 2',
      name: '5Db: Investigating evaporation & Dry it faster! (4 Yếu tố bay hơi)',
      pages: 'tr. 44–45',
      thumbImg: 'assets/img/u5d-l2-dry-faster.jpg',
      heroImg: 'assets/img/u5d-l2-dry-faster.jpg',
      teaser: 'Sáng mai đá bóng mà chiếc áo đấu vẫn còn ướt sũng! Khải cần mẹo khoa học gì để phơi khô áo nhanh nhất?',
      core: 'Nước bay hơi nhanh hơn nhờ <strong>3 yếu tố cốt lõi</strong>: nhiệt độ <strong>ấm (<span class="sci-term">warm</span>)</strong>, <strong>diện tích bề mặt lớn (<span class="sci-term">large area</span>)</strong> và có <strong>gió thổi bay hơi nước đi (<span class="sci-term">wind blows vapour away</span>)</strong>. Khi thử nghiệm phải lập <span class="sci-term">fair test</span> — chỉ đổi 1 yếu tố duy nhất!',
      example: 'Phơi quần áo <strong>trải phẳng</strong> (không gấp gọn) vào ngày nắng ấm có gió sẽ khô nhanh nhất. <strong>Máy sấy quần áo (<span class="sci-term">tumble dryer</span>)</strong> và <strong>máy sấy tóc (<span class="sci-term">hairdryer</span>)</strong> kết hợp cùng lúc 2 cơ chế: thổi <strong>khí ấm</strong> + <strong>đẩy hơi nước đi</strong>.',
      hook: 'Muốn làm khô đồ siêu tốc chỉ cần nhớ công thức <strong>3 chữ W–A–W</strong>: <strong>W</strong>arm (ấm) + <strong>A</strong>rea (trải rộng) + <strong>W</strong>ind (gió thổi bay hơi nước đi)!',
      hookEn: 'Evaporation happens faster when water is warm, spread over a large surface area, and when moving air (wind) blows the water vapour away—which is exactly how tumble dryers and hairdryers work.',
      funFact: 'Khi Khải lau bát bằng khăn tea towel, nước chưa bay hơi ngay đâu mà thấm sang khăn trước, rồi lúc treo khăn lên mới bay hơi vào không khí!',
      historyFact: 'Chiếc máy sấy tóc điện cầm tay đầu tiên ra đời đầu thế kỉ 20 nặng gần 1 kg, nhưng nguyên lí vẫn y hệt máy sấy ngày nay: thổi luồng khí ấm đẩy hơi nước đi.',
      whenUsed: 'Khi lập kế hoạch <span class="sci-term">fair test</span> kiểm chứng tốc độ bay hơi (tr. 44), giải thích tại sao không gấp quần áo lúc phơi, hoặc phân tích 2 cơ chế của <span class="sci-term">tumble dryer</span> &amp; <span class="sci-term">hairdryer</span>.',
      tts: 'Bài 5Db: Khảo sát sự bay hơi và cách làm khô nhanh hơn. Có bốn ý tưởng ảnh hưởng tốc độ bay hơi gồm trời nắng, diện tích bề mặt, nhiệt độ không khí và gió. Để làm thí nghiệm công bằng gọi là fair test, ta chỉ thay đổi duy nhất một yếu tố và giữ nguyên lượng nước đo bằng thìa hay ống đong cùng loại khăn giấy giống hệt nhau. Nước bay hơi nhanh hơn khi nước ấm, khi trải rộng diện tích bề mặt nên ta phơi quần áo phẳng chứ không gấp lại, và khi gió thổi hơi nước đi xa để thêm nước lỏng tiếp tục bay hơi. Máy sấy quần áo và máy sấy tóc đều thổi luồng khí ấm, kết hợp cả nhiệt độ ấm lẫn gió đẩy hơi nước đi nên làm khô cực nhanh.',
      ttsEn: 'To run a fair test on evaporation, change only one factor at a time while keeping the amount of water and the material the same. Water evaporates faster if it is warm, has a large surface area, and if wind blows the water vapour away. Tumble dryers and hairdryers dry things quickly in two ways: they use warm air and blow the water vapour away.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="3 yếu tố tăng tốc độ bay hơi: ấm, diện tích rộng và gió"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="16" y="22" width="90" height="112" rx="10" fill="var(--sci-exam-soft)" stroke="var(--sci-exam)" stroke-width="1.5"/><circle cx="61" cy="60" r="16" fill="var(--sci-exam)"/><text x="61" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">1. Warm</text><text x="61" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Nhiệt độ cao</text><rect x="115" y="22" width="90" height="112" rx="10" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/><rect x="131" y="44" width="58" height="36" rx="5" fill="var(--sci-part2)" opacity="0.82"/><text x="160" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">2. Big Area</text><text x="160" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Trải phẳng</text><rect x="214" y="22" width="90" height="112" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.5"/><path d="M228 54 Q254 44 282 54 M228 68 Q254 58 282 68" fill="none" stroke="var(--sci-part1)" stroke-width="3" stroke-linecap="round"/><text x="259" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">3. Wind</text><text x="259" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Thổi bay hơi</text><text x="160" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Tumble dryer &amp; Hairdryer = Warm air + Blowing vapour away</text></svg>',
      hotspots: [
        {
          x: 32,
          y: 17,
          label: '1. Nhiệt độ ấm (Warm Sun)',
          text: 'Nước càng ấm thì bay hơi càng nhanh. Ngày nắng ấm lúc nào cũng giúp vũng nước và quần áo khô mau hơn trời lạnh.',
          ttsEn: 'Water evaporates faster when it is warm.'
        },
        {
          x: 31,
          y: 54,
          label: '2. Diện tích trải rộng (Big Area)',
          text: 'Áo vàng phơi trải phẳng có <span class="sci-term">large area</span> tiếp xúc với không khí nên khô nhanh gấp bội.',
          ttsEn: 'Spreading wet clothes flat creates a bigger surface area so water evaporates faster.'
        },
        {
          x: 16,
          y: 68,
          label: '3. Gió & Máy sấy 2 trong 1 (Wind + Warm Air)',
          text: 'Gió và máy sấy (<span class="sci-term">hairdryer</span> / <span class="sci-term">tumble dryer</span>) thổi khí ấm và đẩy <span class="sci-term">water vapour</span> ra xa mặt vải.',
          ttsEn: 'Wind, hairdryers and tumble dryers blow warm air and carry water vapour away so more water can evaporate.'
        },
        {
          x: 70,
          y: 54,
          label: '4. Gấp dày trong bóng râm (Khô rất chậm)',
          text: 'Khăn xanh gấp nhiều lớp, đặt trong bóng mát không có gió nên diện tích tiếp xúc nhỏ và khô cực kỳ chậm!',
          ttsEn: 'A thick folded towel in cool shady still air has a small exposed area and dries very slowly.'
        }
      ],
      quickPoints: [
        { icon: '⚖️', title: 'Luật thí nghiệm Fair test', text: 'Muốn kiểm chứng tốc độ bay hơi, chỉ đổi duy nhất 1 yếu tố và giữ nguyên lượng nước cùng loại khăn giấy.' },
        { icon: '👕', title: 'Bộ 3 tăng tốc W–A–W', text: 'Nước bay hơi nhanh nhất khi trời ấm, quần áo trải phẳng có <span class="sci-term">large area</span> và có gió thổi hơi đi.' },
        { icon: '💨', title: 'Chiêu kép của máy sấy', text: '<span class="sci-term">Tumble dryer</span> và máy sấy tóc ghép cả 2 cách: làm ấm không khí và thổi luồng gió đẩy hơi nước đi.' }
      ],
      points: [
        {
          label: 'Thiết kế Fair Test điều tra bay hơi (tr. 44)',
          body: '4 yếu tố gợi ý: <strong>nắng (<span class="sci-term">sunny</span>)</strong>, <strong>diện tích (<span class="sci-term">bigger area</span>)</strong>, <strong>nhiệt độ khí (<span class="sci-term">air temperature</span>)</strong> và <strong>gió (<span class="sci-term">wind</span>)</strong>. Muốn công bằng (<span class="sci-term">fair test</span>), phải đong <strong>cùng lượng nước</strong> lên 2 mảnh vải/khăn giấy giống nhau và chỉ đổi <strong>1 yếu tố</strong>.'
        },
        {
          label: 'Diện tích bề mặt lớn (Large Area — tr. 45)',
          body: 'Khi phơi đồ trên dây, ta <strong>trải phẳng (<span class="sci-term">flat</span>)</strong> chứ không gấp gọn (<span class="sci-term">fold</span>) để tạo <strong>diện tích bề mặt lớn hơn</strong> cho nước tiếp xúc không khí và bay hơi nhanh hơn.'
        },
        {
          label: 'Ấm (Warm) & Gió thổi (Wind — tr. 45)',
          body: 'Nước ấm bay hơi nhanh hơn. Gió <strong>thổi hơi nước đã bay hơi ra xa</strong> (<span class="sci-term">blows away the evaporated water</span>) để khoảng không sát mặt vải khô thoáng, giúp thêm nhiều nước tiếp tục bay hơi.'
        },
        {
          label: 'Tumble dryer, Hairdryer & Tea towel (tr. 45)',
          body: '<strong>Máy sấy quần áo (<span class="sci-term">tumble dryer</span>)</strong> và <strong>máy sấy tóc (<span class="sci-term">hairdryer</span>)</strong> đều hoạt động bằng <strong>2 cách cùng lúc</strong>: làm ấm không khí (<span class="sci-term">warm air</span>) + thổi hơi nước đi (<span class="sci-term">blows water vapour away</span>). Khăn lau bát (<span class="sci-term">tea towel</span>) thấm nước từ bát đĩa, sau đó nước từ khăn lại bay hơi vào không khí.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân tích 2 cách hoạt động của Tumble dryer / Hairdryer (Câu 2–3 tr. 45)',
          problem: 'A tumble dryer helps water to evaporate quickly in TWO ways. Explain how a tumble dryer (or hairdryer) helps to dry wet clothes quickly.',
          hint: 'Tách rõ 2 thành phần của cụm "blows warm air": (1) warm và (2) blows air/vapour away.',
          steps: [
            '<strong>Bước 1 (Cách 1 — Warm):</strong> Máy làm ấm không khí bên trong (<span class="sci-term">warm air</span>), vì nước bay hơi nhanh hơn khi ấm.',
            '<strong>Bước 2 (Cách 2 — Blowing air):</strong> Máy thổi luồng khí xuyên qua quần áo, đẩy hơi nước đã bay hơi đi xa (<span class="sci-term">blows the water vapour away</span>) để nước mới tiếp tục bay hơi.',
            '<strong>Bước 3 (Câu mẫu EN):</strong> <em>A tumble dryer blows warm air through the clothes. Warmth makes water evaporate faster, and the moving air blows the water vapour away so more water can evaporate.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Khăn lau bát Tea towel (Câu 4 tr. 45)',
          problem: 'a) What happens to the water on dishes when you dry them using a tea towel? b) What happens to the tea towel afterwards?',
          hint: 'Chú ý: nước ban đầu chưa bay hơi ngay lúc lau, mà chuyển sang khăn trước!',
          steps: [
            '<strong>Bước 1 (Câu a):</strong> Nước trên bát đĩa được <strong>khăn lau bát thấm hút vào</strong> (<em>soaked up / absorbed by the tea towel</em>), khiến khăn bị ướt.',
            '<strong>Bước 2 (Câu b):</strong> Sau đó khi treo khăn lên, nước trong chiếc khăn sẽ <strong>bay hơi (<span class="sci-term">evaporates</span>)</strong> vào không khí và khăn khô trở lại.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Đổi cùng lúc 2 biến khi làm thí nghiệm bay hơi',
          wrong: 'Đặt 1 khăn trải phẳng ngoài trời nắng gió và 1 khăn gấp gọn trong phòng lạnh rồi kết luận do diện tích.',
          right: 'Đó KHÔNG phải <span class="sci-term">fair test</span>! Nếu muốn kiểm tra diện tích (<span class="sci-term">area</span>), cả hai khăn phải có <strong>cùng lượng nước</strong> và đặt ở <strong>cùng một chỗ</strong> (cùng nhiệt độ và gió).'
        },
        {
          title: 'Nêu thiếu 1 cơ chế của máy sấy (Tumble dryer / Hairdryer)',
          wrong: 'Chỉ viết "máy sấy nóng nên làm khô nhanh" mà quên nhắc luồng gió thổi.',
          right: 'Đề luôn chấm đủ <strong>2 ý</strong>: (1) khí ấm (<span class="sci-term">warm air</span>) VÀ (2) thổi hơi nước đi (<span class="sci-term">blows water vapour away</span>).'
        }
      ],
      quickCheck: [
        {
          q: 'Why do people peg wet washing FLAT on a washing line instead of folding it up?',
          opts: ['To make the clothes heavier', 'To create a bigger surface area so water evaporates faster', 'To stop the wind from touching the clothes', 'To turn water into ice'],
          ans: 1,
          exp: 'Phơi phẳng tạo <strong>diện tích bề mặt lớn hơn (<span class="sci-term">bigger area</span>)</strong> nên nước bay hơi nhanh hơn.'
        },
        {
          q: 'How does wind help wet clothes dry faster?',
          opts: ['Wind freezes the water on the clothes', 'Wind blows away the water vapour so more liquid water can evaporate', 'Wind turns water into pigment', 'Wind makes the clothes folded'],
          ans: 1,
          exp: 'Gió thổi hơi nước đã bay hơi ra xa (<span class="sci-term">blows away the evaporated water</span>), giúp nước lỏng trên vải tiếp tục bay hơi nhanh.'
        },
        {
          q: 'Which two factors are combined inside both a hairdryer and a tumble dryer?',
          opts: ['Cold air and darkness', 'Warm air and blowing water vapour away', 'Water and pigment', 'Freezing and condensing'],
          ans: 1,
          exp: 'Cả máy sấy tóc và máy sấy quần áo đều kết hợp <strong>khí ấm</strong> (<span class="sci-term">warm air</span>) và <strong>luồng gió thổi bay hơi nước</strong>.'
        }
      ],
      rewardItem: {
        id: 'sci-u5d-l2',
        icon: '💨',
        name: 'Máy Sấy Siêu Tốc',
        rarity: 'common',
        desc: 'Làm chủ 4 yếu tố tăng tốc độ bay hơi (Fair test).'
      }
    },

    /* ================= LESSON 3: 5Dc ================= */
    {
      num: 'Lesson 3',
      name: '5Dc: Condensation (Ngưng tụ — Ấm nước, Lon lạnh & Vệt máy bay)',
      pages: 'tr. 46–47',
      thumbImg: 'assets/img/u5d-l3-condensation.jpg',
      heroImg: 'assets/img/u5d-l3-condensation.jpg',
      teaser: 'Lon Cola lấy từ tủ lạnh bỗng "đổ mồ hôi" ướt đẫm bên ngoài! Nước đó thấm từ trong lon ra hay từ đâu tới?',
      core: '<strong>Sự ngưng tụ (<span class="sci-term">condensation</span>)</strong> là quá trình chất khí lạnh đi và chuyển ngược lại thành chất lỏng. Hơi nước (<span class="sci-term">water vapour</span>) vốn vô hình; đám mây trắng ngoài vòi ấm (<em>steam</em>), hơi thở trời lạnh và vệt trắng sau máy bay (<strong><span class="sci-term">contrails</span></strong>) đều là <strong>các giọt nước lỏng li ti</strong> đã ngưng tụ!',
      example: 'Chỉ <strong>vòi nước lạnh</strong> trong phòng tắm đọng giọt nước (vòi nóng không có); giọt nước ngoài vỏ <strong>lon Cola lạnh</strong> hay cốc nước của <strong>Sally</strong> không thấm từ trong ra mà ngưng tụ từ hơi nước trong không khí!',
      hook: 'Cú lừa kinh điển của mắt thường: Hễ Khải <strong>nhìn thấy</strong> đám mây trắng (khói vòi ấm, mây trời, hơi thở mùa đông, vệt máy bay), đó <strong>KHÔNG còn là khí vô hình</strong> nữa mà là hàng triệu <strong>giọt nước lỏng li ti đã ngưng tụ</strong>!',
      hookEn: 'Gases change back into liquids by condensation when they cool down. Water vapour is an invisible gas; clouds, bathroom mirror mist, the white cloud of steam from a kettle and aeroplane contrails are all tiny drops of liquid water.',
      funFact: 'Sát ngay miệng vòi ấm nước đang sôi luôn có một khoảng trống trong suốt! Chỗ đó chính là water vapour vô hình trước khi gặp lạnh hóa mây trắng.',
      historyFact: 'Từ thập niên 1920, khi máy bay bắt đầu bay cao vào tầng khí lạnh trên bầu trời, các nhà khí tượng đặt tên vệt trắng sau đuôi là contrails (viết tắt của condensation trails).',
      whenUsed: 'Khi giải thích sơ đồ vòi ấm đun nước, vòi bồn tắm lạnh vs nóng, cửa kính bếp mùa đông, phản bác ý tưởng của Sally (cốc nước đổ mồ hôi), hơi thở mùa lạnh và tên gọi <span class="sci-term">contrails</span>.',
      tts: 'Bài 5Dc: Sự ngưng tụ. Khi nước trong ấm đun sôi bay hơi thành hơi nước, hơi nước thoát ra sát miệng vòi vốn là khí vô hình nên ta không nhìn thấy. Gặp không khí lạnh bên ngoài, hơi nước lạnh đi và ngưng tụ thành đám mây trắng gồm vô số giọt nước lỏng li ti, hay gọi vui là steam. Trong phòng tắm, hơi nước gặp gương lạnh và vòi nước lạnh sẽ ngưng tụ thành giọt, còn vòi nước nóng không có. Tương tự, giọt nước ngoài lon nước lạnh hay cốc nước của Sally không thấm từ trong ra mà ngưng tụ từ hơi nước luôn có sẵn trong không khí. Hơi thở mùa đông và vệt trắng contrails sau máy bay đều là các giọt nước lỏng li ti ngưng tụ khi khí ẩm gặp trời lạnh.',
      ttsEn: 'Water vapour is an invisible gas. When water vapour cools down—either in colder air or on a cold surface like a mirror, cold bath tap or cold drink can—it condenses into tiny drops of liquid water. The white cloud outside a kettle, clouds in the sky, misty breath on a cold day, and aeroplane contrails are all made of condensed liquid water droplets.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Ấm đun nước có khoảng trống hơi vô hình và đám mây giọt nước ngưng tụ cùng lon lạnh"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="18" y="22" width="160" height="114" rx="10" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><text x="98" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Kettle Spout (tr. 46)</text><path d="M36 118 L36 74 Q36 62 50 62 L86 62 L104 48 L112 56 L98 76 L98 118 Z" fill="var(--sci-part1)" opacity="0.82"/><text x="66" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Kettle</text><text x="116" y="46" font-size="10" font-weight="700" fill="var(--muted)">Gap (Gas)</text><circle cx="138" cy="64" r="11" fill="var(--surface)" stroke="var(--sci-lab)" stroke-width="1.6"/><circle cx="152" cy="58" r="13" fill="var(--surface)" stroke="var(--sci-lab)" stroke-width="1.6"/><circle cx="162" cy="70" r="10" fill="var(--surface)" stroke="var(--sci-lab)" stroke-width="1.6"/><text x="148" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-lab)">Tiny liquid</text><text x="148" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-lab)">drops!</text><rect x="190" y="22" width="112" height="114" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.5"/><text x="246" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Cold Can</text><rect x="224" y="54" width="44" height="66" rx="8" fill="#DC2626" opacity="0.85"/><text x="246" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">COLA</text><circle cx="220" cy="72" r="3.5" fill="var(--sci-part1)"/><circle cx="272" cy="82" r="3.5" fill="var(--sci-part1)"/><circle cx="220" cy="98" r="3.5" fill="var(--sci-part1)"/><circle cx="272" cy="104" r="3.5" fill="var(--sci-part1)"/><text x="160" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Contrails = Condensation trails (tiny liquid drops, NOT gas)</text></svg>',
      hotspots: [
        {
          x: 19,
          y: 47,
          label: 'Khoảng trong sát miệng vòi (Gas)',
          text: 'Chỗ trong suốt ngay đầu vòi ấm là <span class="sci-term">water vapour</span> nóng dạng khí nên mắt thường không nhìn thấy.',
          ttsEn: 'The clear gap right at the kettle spout is invisible hot water vapour gas.'
        },
        {
          x: 23,
          y: 34,
          label: 'Gương lạnh đọng giọt & "Steam" (Tiny drops)',
          text: 'Hơi nước nóng gặp gương lạnh hoặc không khí lạnh liền ngưng tụ thành hàng triệu giọt nước lỏng li ti.',
          ttsEn: 'When hot water vapour cools on a cold mirror or in cool air, it condenses into tiny drops of liquid water.'
        },
        {
          x: 50,
          y: 50,
          label: 'Lon nước lạnh & Thí nghiệm Sally',
          text: 'Giọt nước bám ngoài lon lạnh không hề thấm từ bên trong, mà ngưng tụ từ hơi nước sẵn có trong không khí quanh lon.',
          ttsEn: 'Water drops on a cold drink can condense from water vapour in the surrounding air.'
        },
        {
          x: 82,
          y: 46,
          label: 'Vệt máy bay (Contrails)',
          text: 'Hơi nước từ động cơ máy bay gặp khí lạnh trên cao tạo <span class="sci-term">contrails</span> gồm các giọt nước lỏng li ti, không phải khí vô hình.',
          ttsEn: 'Aeroplane contrails are condensation trails made of tiny condensed liquid water droplets.'
        }
      ],
      quickPoints: [
        { icon: '☁️', title: 'Thấy trắng là nước lỏng', text: '<span class="sci-term">Water vapour</span> vốn vô hình. Đám mây vòi ấm, sương gương hay hơi thở trời lạnh đều là giọt nước lỏng đã ngưng tụ.' },
        { icon: '🥤', title: 'Bí mật lon lạnh & vòi lạnh', text: 'Chỉ bề mặt lạnh như lon Cola, gương hay vòi nước lạnh mới làm hơi nước trong khí <span class="sci-term">condense</span> thành giọt.' },
        { icon: '✈️', title: 'Đừng gọi sai tên Contrails', text: 'Vệt trắng sau máy bay gọi đúng là <span class="sci-term">contrails</span> vì đó là giọt nước ngưng tụ, gọi vapour trails là sai khoa học.' }
      ],
      points: [
        {
          label: 'Sơ đồ ấm đun nước & Bí mật của "Steam" (tr. 46)',
          body: 'Trong ấm nước sôi bay hơi thành <span class="sci-term">water vapour</span> (khí vô hình — tạo khoảng trong suốt sát miệng vòi). Ra ngoài gặp không khí lạnh, hơi nước <strong>ngưng tụ (<span class="sci-term">condenses</span>)</strong> thành đám mây trắng gồm vô số <strong>giọt nước lỏng li ti</strong> (<em>tiny drops of liquid water</em>).'
        },
        {
          label: 'Phòng tắm & Cửa kính bếp mùa đông (tr. 46)',
          body: 'Hơi nước nóng trong phòng tắm/bếp chạm bề mặt lạnh như gương, <strong>vòi nước lạnh</strong> hay cửa kính mùa đông sẽ ngưng tụ thành giọt. Vòi nước nóng và kính mùa hè ấm nên hơi nước không lạnh đi để ngưng tụ.'
        },
        {
          label: 'Lon nước lạnh & Kiểm chứng giả thuyết của Sally (tr. 47)',
          body: 'Sally đoán giọt nước ngoài thành cốc thấm từ nước bên trong ra → <strong>SAI!</strong> Cách kiểm chứng: pha <strong>phẩm màu</strong> vào nước trong cốc (giọt ngoài vẫn trong suốt!) hoặc dùng <strong>lon Cola kín</strong> lấy từ tủ lạnh: không khí quanh lon lạnh đi làm hơi nước trong không khí ngưng tụ ngoài vỏ.'
        },
        {
          label: 'Hơi thở mùa lạnh & Vệt máy bay Contrails (tr. 47)',
          body: 'Bên trong phổi ấm nên hơi nước giữ thể khí; thở ra trời lạnh, hơi nước lạnh đi và ngưng tụ thành mây nhỏ (trời ấm không thấy). Động cơ máy bay thải nhiều hơi nước gặp không khí trên cao lạnh tạo <strong><span class="sci-term">contrails</span></strong> (<em>condensation trails</em> — gọi là <em>vapour trails</em> là <strong>sai</strong> vì hơi nước vô hình!).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Hai vòi bồn tắm & Cửa kính mùa đông (Câu 2–3 tr. 46)',
          problem: 'Why can you only see condensation on ONE of the two bath taps? Why do kitchen windows get condensation in winter but rarely in summer?',
          hint: 'Hơi nước chỉ ngưng tụ khi chạm bề mặt LẠNH (colder surface)!',
          steps: [
            '<strong>Bước 1 (Vòi bồn tắm):</strong> Chỉ có <strong>vòi nước lạnh</strong> (<em>cold tap</em>) đủ lạnh để làm hơi nước trong phòng tắm lạnh đi và ngưng tụ thành giọt; vòi nước nóng ấm nên hơi nước không ngưng tụ lên đó.',
            '<strong>Bước 2 (Cửa kính bếp):</strong> Mùa đông mặt kính rất lạnh nên hơi nước từ việc nấu ăn gặp kính liền ngưng tụ. Mùa hè mặt kính ấm hơn nên hơi nước giữ nguyên thể khí.'
          ]
        },
        {
          type: 'Dạng 2 · Phản bác Sally & Tên gọi Contrails (Câu 4–6 tr. 47)',
          problem: 'a) How could you test if Sally’s idea (drips came from inside the glass) is right? b) Why is calling aeroplane trails "vapour trails" NOT correct?',
          hint: 'Nhớ thí nghiệm phẩm màu / lon kín và phân biệt gas (vô hình) vs tiny liquid drops (nhìn thấy được).',
          steps: [
            '<strong>Bước 1 (Kiểm chứng Sally):</strong> Cho <strong>phẩm màu</strong> (<em>food colouring</em>) vào nước lạnh trong cốc (hoặc dùng lon đóng kín). Các giọt nước bên ngoài vẫn <strong>không màu</strong> → chứng minh chúng ngưng tụ từ hơi nước trong không khí, không phải từ nước bên trong!',
            '<strong>Bước 2 (Contrails):</strong> Gọi là <span class="sci-term">contrails</span> (<em>condensation trails</em>) mới đúng; gọi <em>vapour trails</em> là <strong>SAI</strong> vì <span class="sci-term">water vapour</span> là khí vô hình, còn vệt trắng ta nhìn thấy tạo từ <strong>các giọt nước lỏng li ti đã ngưng tụ</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Gọi đám mây trắng ngoài vòi ấm hoặc vệt máy bay là "Water vapour"',
          wrong: 'Viết rằng ta nhìn thấy <span class="sci-term">water vapour</span> bốc ra từ vòi ấm hay sau đuôi máy bay.',
          right: '<span class="sci-term">Water vapour</span> là <strong>khí vô hình</strong>! Đám mây trắng nhìn thấy được là <strong>tiny drops of liquid water</strong> đã ngưng tụ (<span class="sci-term">condensed</span>).'
        },
        {
          title: 'Cho rằng hơi thở mùa lạnh không có nước vào mùa hè',
          wrong: 'Nghĩ rằng mùa hè trong phổi không có hơi nước nên thở ra không thấy khói.',
          right: 'Mùa nào phổi cũng có hơi nước bay hơi; mùa hè không khí bên ngoài <strong>ấm</strong> nên hơi nước không lạnh đi để ngưng tụ thành mây nhỏ.'
        }
      ],
      quickCheck: [
        {
          q: 'What is the white cloud of "steam" coming out of a boiling kettle really made of?',
          opts: ['Invisible water vapour gas', 'Tiny drops of liquid water that have condensed', 'Solid ice crystals', 'Smoke from the electricity'],
          ans: 1,
          exp: 'Đám mây trắng ngoài miệng vòi ấm là <strong>các giọt nước lỏng li ti</strong> (<em>tiny drops of liquid water</em>) do hơi nước gặp không khí lạnh ngưng tụ lại.'
        },
        {
          q: 'Why do drops of water appear on the outside of a sealed cold Cola can taken from a fridge?',
          opts: ['Cola leaks through the metal can', 'Water vapour in the surrounding air cools down near the cold can and condenses', 'The fridge sprays water onto the can', 'The air freezes into ice'],
          ans: 1,
          exp: 'Không khí quanh lon lạnh đi làm <strong>hơi nước trong không khí ngưng tụ</strong> (<span class="sci-term">condenses</span>) thành giọt nước lỏng ngoài vỏ.'
        },
        {
          q: 'Why is the name "vapour trails" scientifically INCORRECT for aeroplane contrails?',
          opts: ['Because aeroplanes do not make water vapour', 'Because water vapour is an invisible gas, while visible contrails are tiny drops of liquid water', 'Because contrails are made of pigment', 'Because contrails only form in warm air'],
          ans: 1,
          exp: 'Hơi nước (<span class="sci-term">water vapour</span>) hoàn toàn vô hình; vệt trắng ta thấy được là các <strong>giọt nước lỏng li ti</strong> hình thành do ngưng tụ (<span class="sci-term">condensation</span>).'
        }
      ],
      rewardItem: {
        id: 'sci-u5d-l3',
        icon: '🥤',
        name: 'Lon Nước Đọng Giọt',
        rarity: 'common',
        desc: 'Giải thích chuẩn sự ngưng tụ (Condensation) quanh ta.'
      }
    },

    /* ================= LESSON 4: 5Dd ================= */
    {
      num: 'Lesson 4',
      name: '5Dd: Changing state (Chuyển thể thuận nghịch · 0 °C · 20 °C · 100 °C)',
      pages: 'tr. 48–49',
      thumbImg: 'assets/img/u5d-l4-heating-curve.jpg',
      heroImg: 'assets/img/u5d-l4-heating-curve.jpg',
      teaser: 'Đun nước sôi ùng ục thêm 10 phút nữa thì nhiệt kế có vượt 100 °C không? Mở bí mật 2 bậc phẳng nhiệt độ!',
      core: 'Chuyển thể là quá trình <strong>thuận nghịch (<span class="sci-term">reversible</span>)</strong> bằng cách gia nhiệt (<span class="sci-term">heating</span>: melting, evaporating) hoặc làm lạnh (<span class="sci-term">cooling</span>: freezing, condensing). <strong>Điểm nóng chảy &amp; đông đặc của nước = 0 °C</strong>, <strong>nhiệt độ phòng ≈ 20 °C</strong>, <strong>điểm sôi = 100 °C</strong>. Nhiệt độ nước <strong>KHÔNG ĐỔI</strong> suốt lúc đang tan (0 °C) hoặc đang sôi (100 °C)!',
      example: 'Đặt cốc đá ngoài phòng: đá ấm dần lên 0 °C → <strong>nằm ngang tại 0 °C</strong> cho tới khi tan hết → nước ấm lên 20 °C rồi dừng lại. Đun nước sôi: nhiệt độ tăng tới 100 °C rồi <strong>nằm ngang vĩnh viễn tại 100 °C</strong> (không bao giờ vượt 100 °C làm nổ nhiệt kế!).',
      hook: 'Bí mật của hai "bậc thang phẳng" trên đồ thị nhiệt: tại <strong>0 °C</strong> và <strong>100 °C</strong>, nhiệt lượng truyền vào dùng trọn để <strong>đổi thể</strong> (tan đá hoặc tạo bọt khí sôi bên trong chất lỏng), nên nhiệt kế <strong>đứng yên không nhúc nhích</strong>!',
      hookEn: 'Changes of state are reversible. Ice melts and water freezes at 0 °C, room temperature is about 20 °C, and water boils at 100 °C. During melting or boiling, temperature stays flat—liquid water never goes above 100 °C.',
      funFact: 'Dù bật lửa thật lớn dưới nồi nước đang sôi, nhiệt kế nhúng trong nước vẫn đứng im ở 100 °C. Lửa to chỉ làm nước hóa hơi nhanh hơn thôi!',
      historyFact: 'Năm 1742, nhà thiên văn Thụy Điển Anders Celsius chọn đúng 2 mốc đóng băng (0 °C) và sôi (100 °C) của nước để tạo ra thang nhiệt độ °C dùng toàn cầu.',
      whenUsed: 'Khi đọc đồ thị gia nhiệt (heating curve tr. 48–49), điền mũi tên chuyển thể thuận nghịch, so sánh <span class="sci-term">evaporation</span> vs <span class="sci-term">boiling</span> hoặc dự đoán đồ thị đá tan trong phòng ấm hơn.',
      tts: 'Bài 5Dd: Sự chuyển thể và nhiệt độ. Các biến đổi thể có thể đảo ngược: gia nhiệt làm rắn nóng chảy thành lỏng và lỏng bay hơi thành khí; làm lạnh làm khí ngưng tụ thành lỏng và lỏng đông đặc thành rắn. Điểm nóng chảy của đá và điểm đông đặc của nước đều là 0 độ C. Nhiệt độ phòng khoảng 20 độ C. Khi đá đang tan, nhiệt từ phòng dùng để làm tan đá chứ không làm tăng nhiệt độ nên đồ thị nằm ngang tại 0 độ C. Khi tan hết, nước ấm dần lên 20 độ C rồi ngang bằng nhiệt độ phòng. Khi đun sôi đến 100 độ C, các bọt khí hơi nước hình thành ngay bên trong chất lỏng và nhiệt độ dừng hẳn tại 100 độ C, nước lỏng không bao giờ vượt quá 100 độ C.',
      ttsEn: 'Changes of state can be reversed by heating or cooling. Water melts and freezes at 0 degrees Celsius, room temperature is about 20 degrees Celsius, and water boils at 100 degrees Celsius. While ice is melting at 0 degrees or water is boiling at 100 degrees, the temperature stops rising; bubbles of water vapour form inside boiling liquid, and liquid water never goes above 100 degrees Celsius.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Đồ thị gia nhiệt nước có hai bậc phẳng tại 0 độ C và 100 độ C"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><line x1="42" y1="22" x2="42" y2="146" stroke="var(--ink)" stroke-width="1.8"/><line x1="42" y1="146" x2="302" y2="146" stroke="var(--ink)" stroke-width="1.8"/><text x="36" y="38" text-anchor="end" font-size="11" font-weight="800" fill="#DC2626">100°C</text><text x="36" y="100" text-anchor="end" font-size="11" font-weight="700" fill="var(--sci-part2)">20°C</text><text x="36" y="122" text-anchor="end" font-size="11" font-weight="800" fill="var(--sci-part1)">0°C</text><line x1="42" y1="34" x2="296" y2="34" stroke="#DC2626" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/><line x1="42" y1="118" x2="296" y2="118" stroke="var(--sci-part1)" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/><polyline points="48,136 74,118 134,118 172,96 226,34 294,34" fill="none" stroke="var(--sci-lab)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><text x="104" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part1)">Melting 0°C</text><text x="260" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Boiling 100°C</text><text x="172" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Flat plateaus: Temp stays constant while melting or boiling!</text></svg>',
      hotspots: [
        {
          x: 20,
          y: 60,
          label: 'Bậc phẳng 0 °C (Melting & Freezing)',
          text: 'Cả điểm nóng chảy lẫn đông đặc của nước đều là 0 °C. Lúc đá đang tan, nhiệt dùng để đổi thể nên nhiệt kế đứng yên tại 0 °C.',
          ttsEn: 'Ice melts and water freezes at 0 degrees Celsius; temperature stays flat while ice is melting.'
        },
        {
          x: 35,
          y: 27,
          label: 'Thuận nghịch (Heating ↔ Cooling)',
          text: 'Mũi tên đỏ (gia nhiệt) làm tan chảy & bay hơi; mũi tên xanh (làm lạnh) làm ngưng tụ & đông đặc. Mọi chuyển thể đều <span class="sci-term">reversible</span>!',
          ttsEn: 'Heating causes melting and evaporation; cooling reverses them by condensation and freezing.'
        },
        {
          x: 50,
          y: 60,
          label: 'Nước lỏng & Nhiệt độ phòng (~20 °C)',
          text: 'Khi tan hết thành nước lỏng, nước ấm dần lên đến ~20 °C bằng nhiệt độ phòng; <span class="sci-term">evaporation</span> diễn ra ở mọi nhiệt độ.',
          ttsEn: 'After melting, liquid water warms up to room temperature around 20 degrees Celsius, and evaporation happens at any temperature.'
        },
        {
          x: 81,
          y: 52,
          label: 'Bậc phẳng 100 °C (Boiling point)',
          text: 'Tại 100 °C nước sôi tạo bọt khí hơi nước ngay bên trong chất lỏng và nhiệt độ nước lỏng không bao giờ vượt 100 °C.',
          ttsEn: 'Water boils at 100 degrees Celsius with vapour bubbles inside the liquid, never rising above 100 degrees.'
        }
      ],
      quickPoints: [
        { icon: '🔄', title: 'Chuyển thể đảo ngược được', text: 'Gia nhiệt làm đá tan và nước bay hơi; làm lạnh làm hơi ngưng tụ và nước đông đặc. Mọi bước đều <span class="sci-term">reversible</span>.' },
        { icon: '🌡️', title: '3 mốc nhiệt độ thuộc lòng', text: 'Nước tan chảy và đóng băng tại 0 °C, nhiệt độ phòng khoảng 20 °C và điểm sôi đúng 100 °C.' },
        { icon: '🫧', title: 'Phân biệt Bay hơi với Sôi', text: 'Bay hơi xảy ra ở mọi nhiệt độ nước lỏng, còn <span class="sci-term">boiling</span> chỉ xảy ra ở 100 °C và tạo bọt khí bên trong nước.' }
      ],
      points: [
        {
          label: 'Chuyển thể thuận nghịch (Reversible changes — tr. 48)',
          body: '<strong>Heating (Gia nhiệt):</strong> Solid → <em>melting</em> → Liquid → <em>evaporating</em> → Gas.<br/><strong>Cooling (Làm lạnh):</strong> Gas → <em>condensing</em> → Liquid → <em>freezing</em> → Solid. Mọi chuyển thể đều đảo ngược được.'
        },
        {
          label: '3 Mốc nhiệt độ vàng của nước (tr. 48–49)',
          body: '<strong>Melting point</strong> (điểm nóng chảy của đá) = <strong>0 °C</strong> · <strong>Freezing point</strong> (điểm đông đặc của nước) = <strong>0 °C</strong> · <strong>Room temperature</strong> (nhiệt độ phòng) ≈ <strong>20 °C</strong> · <strong>Boiling point</strong> (điểm sôi) = <strong>100 °C</strong>.'
        },
        {
          label: 'Vì sao đồ thị nằm ngang tại 0 °C, 20 °C & 100 °C?',
          body: 'Tại <strong>0 °C</strong>: nhiệt truyền vào dùng để làm tan đá nên nhiệt độ không tăng. Tại <strong>20 °C</strong>: nước đã bằng nhiệt độ phòng nên ngừng ấm lên. Tại <strong>100 °C</strong>: nước đang sôi hết công suất và nhiệt độ nước lỏng <strong>không bao giờ vượt 100 °C</strong>!'
        },
        {
          label: 'Phân biệt Evaporation vs. Boiling (Câu 6 tr. 49)',
          body: '<span class="sci-term">Evaporation</span> xảy ra ở <strong>mọi nhiệt độ</strong> khi nước là chất lỏng (chậm hay nhanh tùy nhiệt độ). <span class="sci-term">Boiling</span> là bay hơi nhanh tối đa, chỉ xảy ra tại <strong>100 °C</strong> và tạo <strong>bọt khí hơi nước ngay bên trong chất lỏng</strong> (<em>bubbles form inside the liquid</em>).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Dự đoán đá tan trong phòng ấm hơn (Planning tr. 49)',
          problem: 'Look at the melting ice graph (p. 48, room temp 20 °C). Predict what the graph would look like if you left the ice to melt in a MUCH WARMER room (e.g. 30 °C).',
          hint: 'So sánh 3 phần của đường đồ thị: (1) độ dài bậc 0 °C, (2) độ dốc đoạn tăng nhiệt, (3) độ cao bậc phẳng cuối cùng.',
          steps: [
            '<strong>Bước 1 (Vẫn phẳng tại 0 °C nhưng ngắn hơn):</strong> Đá vẫn tan ở đúng <strong>0 °C</strong>, nhưng vì phòng ấm hơn nên đá tan nhanh hơn → đoạn ngang ở 0 °C sẽ <strong>ngắn hơn</strong>.',
            '<strong>Bước 2 (Tăng nhanh và dừng cao hơn):</strong> Sau khi tan hết, nước ấm lên nhanh hơn (đường dốc hơn) và chỉ nằm ngang khi đạt <strong>nhiệt độ cao hơn của căn phòng</strong> (ví dụ 30 °C thay vì 20 °C).'
          ]
        },
        {
          type: 'Dạng 2 · Khác biệt giữa Evaporation và Boiling (Câu 6 tr. 49)',
          problem: 'Describe one clear difference between evaporation and boiling, and state the boiling point of water.',
          hint: 'Chốt 2 điểm đắt giá nhất trong SGK: nhiệt độ 100 °C và vị trí hình thành bọt khí (bubbles inside the liquid).',
          steps: [
            '<strong>Bước 1 (Boiling point):</strong> Điểm sôi của nước là <strong>100 °C</strong>.',
            '<strong>Bước 2 (Khác biệt):</strong> Sự bay hơi (<span class="sci-term">evaporation</span>) xảy ra ở bất kỳ nhiệt độ nào khi nước ở thể lỏng, còn sự sôi (<span class="sci-term">boiling</span>) chỉ xảy ra ở <strong>100 °C</strong> và tạo <strong>bọt khí hơi nước ngay bên trong chất lỏng</strong>.',
            '<strong>Bước 3 (Câu mẫu EN):</strong> <em>Water boils at 100 °C. Evaporation can happen at any temperature when water is a liquid, whereas boiling only happens at 100 °C and bubbles of water vapour form inside the liquid.</em>'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nghĩ rằng tiếp tục đun sôi sẽ làm nước nóng lên 110 °C – 120 °C',
          wrong: 'Nhìn ngọn lửa vẫn cháy dưới nồi nên đoán nhiệt kế trong nước sôi sẽ tiếp tục tăng quá 100 °C.',
          right: '<strong>KHÔNG BAO GIỜ!</strong> SGK tr. 49 nhấn mạnh: <em>The temperature of liquid water never goes above 100 °C</em>. Nhiệt lượng thêm vào chỉ làm nước chuyển thành hơi nhanh hơn.'
        },
        {
          title: 'Nhầm điểm nóng chảy (0 °C) và điểm đông đặc khác nhau',
          wrong: 'Nghĩ đá tan ở 10 °C còn nước đóng băng ở -5 °C.',
          right: 'Cả <strong>melting point</strong> của đá và <strong>freezing point</strong> của nước đều đúng bằng <strong>0 °C</strong>!'
        }
      ],
      quickCheck: [
        {
          q: 'While ice is melting in a beaker, what happens to its temperature on the heating graph?',
          opts: ['It rises quickly from 0 °C to 20 °C', 'It stays flat at 0 °C until all the ice has melted', 'It drops below 0 °C', 'It jumps straight to 100 °C'],
          ans: 1,
          exp: 'Trong suốt quá trình đá tan, nhiệt lượng dùng để đổi thể rắn sang lỏng nên nhiệt độ <strong>giữ nguyên phẳng tại 0 °C</strong>.'
        },
        {
          q: 'If you keep heating a pan of boiling water on a high flame, what happens to the temperature of the liquid water?',
          opts: ['It rises to 120 °C and breaks the thermometer', 'It stays at 100 °C and never goes above 100 °C', 'It cools down to 20 °C', 'It freezes immediately'],
          ans: 1,
          exp: 'Nhiệt độ của nước lỏng đang sôi <strong>dừng hẳn ở 100 °C</strong> và không bao giờ vượt quá 100 °C.'
        },
        {
          q: 'How is boiling different from ordinary evaporation?',
          opts: ['Boiling only happens at 0 °C', 'During boiling, bubbles of water vapour form inside the liquid at 100 °C', 'Evaporation only happens at 100 °C', 'Boiling turns gas into solid'],
          ans: 1,
          exp: 'Khi sôi (<span class="sci-term">boiling</span> ở 100 °C), các bọt khí hơi nước hình thành ngay <strong>bên trong chất lỏng</strong>.'
        }
      ],
      rewardItem: {
        id: 'sci-u5d-l4',
        icon: '🌡️',
        name: 'Nhiệt Kế 0°–100°C',
        rarity: 'common',
        desc: 'Thuộc lòng 2 mốc nóng chảy 0 °C và sôi 100 °C của nước.'
      }
    },

    /* ================= LESSON 5: 5De ================= */
    {
      num: 'Lesson 5',
      name: '5De: The water cycle & Climate (Tuần hoàn nước · Himalaya · X vs Y)',
      pages: 'tr. 50–53',
      thumbImg: 'assets/img/u5d-l5-water-cycle.jpg',
      heroImg: 'assets/img/u5d-l5-water-cycle.jpg',
      teaser: 'Vì sao cùng nằm sát dãy Himalaya mà Bắc Ấn Độ mưa ngập lụt còn Tây Tạng bên kia núi lại khô cằn quanh năm?',
      core: '<strong>Vòng tuần hoàn nước (<span class="sci-term">water cycle</span>)</strong> xoay tròn nhờ 2 động cơ chính: <strong>evaporation</strong> (từ biển, sông hồ, cây) và <strong>condensation</strong> (tạo mây → mưa/tuyết rơi → sông chảy về biển). Con người lọc nước qua <strong>hồ chứa (<span class="sci-term">reservoirs</span>)</strong>, bể cát lọc và <strong>nhà máy xử lý nước thải (<span class="sci-term">sewage works</span>)</strong>. Núi cao tạo mưa sườn đón gió (<strong>X</strong> ẩm ướt) và vùng khuất gió khô (<strong>Y</strong>).',
      example: 'Năm <strong>1825</strong>, <strong>James Simpson</strong> (London) lần đầu lọc nước uống qua bể cát; mỗi người ở Anh dùng ~<strong>150 L/ngày</strong>. Dãy <strong>Himalayas</strong> chắn gió Tây Nam giúp Bắc Ấn Độ mưa tới <strong>2400 mm</strong> (tháng 6–9), còn Tây Tạng phía sau chỉ có <strong>430 mm/năm</strong> (UK: ~1000 mm/năm, khí hậu <span class="sci-term">mild</span>)!',
      hook: 'Cùng một ngọn núi nhưng hai bên trời đất trái ngược: bên đón gió biển (<strong>X</strong> — Ấn Độ) khí đẩy lên cao gặp lạnh ngưng tụ trút mưa xối xả; bên khuất gió (<strong>Y</strong> — Tây Tạng) khí đổ xuống ấm lại nên khô hạn quanh năm!',
      hookEn: 'The water cycle depends on evaporation and condensation to move water from the sea to clouds, rain, rivers and back to the sea. Mountains force warm moist sea air to rise, cool and condense on windward side X (heavy rain, like India), leaving leeward side Y dry (like Tibet).',
      funFact: 'Mỗi người dân ở Anh dùng trung bình 150 lít nước mỗi ngày, và chính giọt nước Khải uống hôm nay từng chảy qua đại dương từ thời khủng long!',
      historyFact: 'Năm 1825, kỹ sư James Simpson tại London lần đầu lọc nước sông qua các bể cát lớn để làm nước uống sạch, giúp chặn đứng nhiều trận dịch bệnh nguy hiểm.',
      whenUsed: 'Khi mô tả hành trình giọt nước trong <span class="sci-term">water cycle</span>, nguồn nước máy &amp; <span class="sci-term">sewage works</span>, giải thích khí hậu điểm <strong>X vs Y</strong> trên sơ đồ núi, hoặc so sánh lượng mưa Ấn Độ – Tây Tạng – Anh.',
      tts: 'Bài 5De: Vòng tuần hoàn nước và Khí hậu. Vòng tuần hoàn nước dựa vào bay hơi và ngưng tụ: nước bay hơi từ biển, hồ, sông và thực vật; hơi nước lạnh đi ngưng tụ thành mây; gió thổi mây vào đất liền trút mưa hoặc tuyết khi trời lạnh; nước chảy vào sông hồ, ngấm vào đất tạo nước giếng rồi trở lại biển. Con người đắp đập tạo hồ chứa gọi là reservoir, lọc sạch nước về nhà dân, rồi xử lý nước thải ở sewage works. Năm 1825, James Simpson ở Luân Đôn lần đầu lọc nước uống qua bể cát, và mỗi người Anh dùng khoảng 150 lít nước mỗi ngày. Khí hậu là quy luật thời tiết thường gặp, như nước Anh ẩm và ôn hòa. Khi không khí ấm ẩm từ biển bị đẩy lên sườn núi X, khí lạnh đi, ngưng tụ gây mưa lớn; sang sườn khuất gió Y, khí đi xuống ấm lại nên rất khô. Vì dãy Himalaya chắn gió Tây Nam từ Ấn Độ Dương, miền Bắc Ấn Độ mưa tới 2400 mi-li-mét trong bốn tháng 6 đến 9, còn Tây Tạng phía sau khô lạnh chỉ khoảng 430 mi-li-mét cả năm.',
      ttsEn: 'In the water cycle, water evaporates from the sea, lakes, rivers and plants, condenses into tiny liquid droplets to form clouds, falls as rain or snow, and runs back to the sea. People store water in reservoirs, filter it before sending it to houses, and treat waste water in sewage works. Mountains affect climate: warm moist air rises, cools and condenses to bring heavy rain to windward place X, such as northern India with up to 2400 millimetres in four months, while leeward place Y, such as Tibet with only 430 millimetres a year, stays dry.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Vòng tuần hoàn nước và sơ đồ mưa địa hình sườn đón gió X vs khuất gió Y"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="14" y="118" width="90" height="44" rx="6" fill="var(--sci-part1)" opacity="0.72"/><text x="59" y="145" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">SEA</text><polygon points="98,162 192,48 296,162" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.8"/><polygon points="169,76 192,48 216,76" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/><path d="M54 110 Q66 80 96 68" fill="none" stroke="var(--sci-part1)" stroke-width="2.4" stroke-dasharray="4 3"/><circle cx="122" cy="54" r="14" fill="var(--surface)" stroke="var(--sci-lab)" stroke-width="1.8"/><circle cx="142" cy="50" r="16" fill="var(--surface)" stroke="var(--sci-lab)" stroke-width="1.8"/><circle cx="158" cy="58" r="12" fill="var(--surface)" stroke="var(--sci-lab)" stroke-width="1.8"/><line x1="126" y1="74" x2="120" y2="96" stroke="var(--sci-part1)" stroke-width="2.2"/><line x1="142" y1="74" x2="136" y2="96" stroke="var(--sci-part1)" stroke-width="2.2"/><circle cx="136" cy="116" r="11" fill="var(--sci-part2)"/><text x="136" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">X</text><path d="M214 68 Q242 92 260 124" fill="none" stroke="var(--sci-exam)" stroke-width="2.4" stroke-dasharray="4 3"/><circle cx="264" cy="140" r="11" fill="var(--sci-exam)"/><text x="264" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Y</text><text x="160" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">X: Wet (India 2400 mm) · Y: Dry (Tibet 430 mm)</text></svg>',
      hotspots: [
        {
          x: 15,
          y: 66,
          label: 'Biển bốc hơi (Evaporation)',
          text: 'Nắng làm nước từ biển, sông hồ và cây cối bay hơi thành khí bay lên bầu trời, mở đầu <span class="sci-term">water cycle</span>.',
          ttsEn: 'Water evaporates from the sea, lakes, rivers and plants to start the water cycle.'
        },
        {
          x: 40,
          y: 20,
          label: 'Mây ngưng tụ & Mưa (Condensation)',
          text: 'Hơi nước lên cao gặp lạnh sẽ ngưng tụ thành các giọt nước lỏng li ti tụ lại làm mây rồi trút mưa hoặc tuyết.',
          ttsEn: 'As water vapour rises and cools, it condenses into tiny liquid droplets forming clouds and rain.'
        },
        {
          x: 41,
          y: 55,
          label: 'Sườn đón gió X (Bắc Ấn Độ 2400 mm)',
          text: 'Gió Tây Nam đẩy khí ẩm lên cao qua dãy Himalaya, khí lạnh đi ngưng tụ trút tới 2400 mm mưa trong 4 tháng (6–9).',
          ttsEn: 'Warm moist sea air rises up side X, cools and condenses, bringing heavy rainfall like northern India.'
        },
        {
          x: 84,
          y: 72,
          label: 'Sườn khuất gió Y (Tây Tạng 430 mm)',
          text: 'Qua đỉnh núi sang phía Y, khí đã trút hết ẩm và đổ xuống ấm trở lại nên Tây Tạng khô hạn quanh năm (~430 mm/năm).',
          ttsEn: 'On side Y, the air moves down and warms up with little vapour left, keeping Tibet very dry.'
        }
      ],
      quickPoints: [
        { icon: '🔄', title: '2 động cơ của Water cycle', text: 'Nước biển <span class="sci-term">evaporates</span> lên trời, gặp lạnh ngưng tụ thành mây mưa rồi theo sông suối chảy ngược về biển.' },
        { icon: '🚰', title: 'Hành trình nước sạch tới nhà', text: 'Nước trữ ở hồ <span class="sci-term">reservoirs</span>, lọc sạch qua bể cát rồi sau khi dùng được xử lý tại sewage works.' },
        { icon: '🏔️', title: 'Núi cao chia đôi khí hậu', text: 'Sườn đón gió X (Ấn Độ) mưa lớn do khí lên cao gặp lạnh; sườn Y (Tây Tạng) khô vì khí hạ xuống ấm lại.' }
      ],
      points: [
        {
          label: 'Chu trình Water Cycle khép kín (tr. 50–51)',
          body: 'Nước bay hơi từ biển, sông hồ và thực vật → hơi nước lạnh đi ngưng tụ thành giọt nước li ti tạo mây → gió thổi mây vào đất liền → rơi xuống thành <strong>mưa (<span class="sci-term">rain</span>)</strong> hoặc <strong>tuyết/mưa đá (<span class="sci-term">snow/hail</span>)</strong> khi trời lạnh → chảy vào sông hồ hoặc ngấm xuống đất (lấy qua giếng <span class="sci-term">wells</span>) rồi đổ về biển.'
        },
        {
          label: 'Hồ chứa, Lọc nước 1825 & Xử lý nước thải (tr. 50–51)',
          body: 'Con người xây đập giữ nước trong <strong><span class="sci-term">reservoirs</span></strong>, lọc sạch trước khi dẫn tới vòi nhà dân (năm <strong>1825</strong>, <strong>James Simpson</strong> ở London lần đầu lọc nước qua bể cát để ngừa dịch bệnh; mỗi người Anh dùng ~<strong>150 L/ngày</strong>). Nước thải qua cống tới <strong><span class="sci-term">sewage works</span></strong> xử lý sạch trước khi trả lại sông/biển.'
        },
        {
          label: 'Khí hậu (Climate) & Mưa địa hình X vs Y (tr. 52)',
          body: '<span class="sci-term">Climate</span> là quy luật thời tiết thường gặp (UK: ẩm và <strong><span class="sci-term">mild</span></strong> — không quá nóng hay quá lạnh, ~1000 mm/năm). Gió thổi không khí ấm ẩm từ biển lên sườn núi <strong>X</strong> → khí lên cao lạnh đi, ngưng tụ gây mưa lớn. Vượt đỉnh sang sườn <strong>Y</strong> → khí đi xuống ấm lại, đã mất ẩm nên <strong>Y khô ráo</strong>.'
        },
        {
          label: 'Dãy Himalayas: Ấn Độ (2400 mm) vs Tây Tạng (430 mm) (tr. 52–53)',
          body: 'Tháng 6–9, gió Tây Nam (<span class="sci-term">south westerly winds</span>) từ Ấn Độ Dương thổi vào bị Himalayas chắn lại → Bắc Ấn Độ mưa tới <strong>2400 mm trong 4 tháng</strong> (dễ gây lũ lụt phá hủy nhà cửa, ruộng đồng); các tháng còn lại gió Đông Bắc làm Ấn Độ khô hơn. Tây Tạng khuất sau núi nên lạnh khô quanh năm (chỉ ~<strong>430 mm/năm</strong>).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Kể hành trình giọt nước trong Water Cycle (Câu 7 tr. 50)',
          problem: 'Describe the water cycle by recounting what happens to a drop of water from when it leaves the sea to when it returns to the sea.',
          hint: 'Đi đủ 4 trạm vàng: Evaporates (sea) → Condenses (clouds) → Falls as rain/snow (land) → Runs into rivers back to sea.',
          steps: [
            '<strong>Bước 1 (Evaporation):</strong> Giọt nước ở biển ấm lên, <strong>bay hơi (<span class="sci-term">evaporates</span>)</strong> thành hơi nước bay lên không khí.',
            '<strong>Bước 2 (Condensation):</strong> Lên cao gặp lạnh, hơi nước <strong>ngưng tụ (<span class="sci-term">condenses</span>)</strong> thành giọt nước li ti tạo thành mây; gió thổi mây vào đất liền.',
            '<strong>Bước 3 (Rain &amp; Return):</strong> Nước rơi xuống thành mưa (hoặc tuyết), chảy vào sông hồ rồi xuôi dòng quay trở lại biển — khép kín vòng tuần hoàn!'
          ]
        },
        {
          type: 'Dạng 2 · So sánh khí hậu X vs Y & Ấn Độ vs Tây Tạng (Câu 4–6 tr. 52–53)',
          problem: 'Explain why place X (and northern India in June–September) has a very wet climate, while place Y (and Tibet behind the Himalayas) is dry.',
          hint: 'Nhớ chuỗi 3 mũi tên của không khí: Sea (warm, moist) → Pushed up over mountain (cools & condenses → rain at X) → Moves down other side (warms up, little vapour left → dry at Y).',
          steps: [
            '<strong>Bước 1 (Điểm X / Bắc Ấn Độ):</strong> Gió Tây Nam mang không khí ấm ẩm từ biển (Ấn Độ Dương) bị dãy núi đẩy lên cao → khí lạnh đi → hơi nước ngưng tụ tạo mây và trút mưa rất lớn tại <strong>X</strong> (lên tới 2400 mm trong 4 tháng ở Bắc Ấn Độ).',
            '<strong>Bước 2 (Điểm Y / Tây Tạng):</strong> Khi vượt qua đỉnh núi sang phía <strong>Y</strong> (Tây Tạng), phần lớn hơi nước đã rơi hết ở sườn đón gió, không khí hạ xuống ấm trở lại nên không ngưng tụ → <strong>Y rất khô</strong> (Tây Tạng chỉ ~430 mm/năm).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Quên rằng mây là nước LỎNG chứ không phải hơi khí',
          wrong: 'Giải thích rằng hơi nước bay lên rồi tự tụ lại thành mây ở thể khí.',
          right: 'Mây hình thành khi hơi nước <strong>lạnh đi và ngưng tụ (<span class="sci-term">condenses</span>)</strong> thành vô số <strong>giọt nước lỏng li ti</strong>!'
        },
        {
          title: 'Nhầm hướng gió gây mưa ở Ấn Độ',
          wrong: 'Nói gió Đông Bắc (từ Tây Tạng xuống) gây mưa lớn tháng 6–9 cho Ấn Độ.',
          right: '<strong>Gió Tây Nam (<span class="sci-term">south westerly winds</span>)</strong> từ Ấn Độ Dương ẩm mới gây mưa lớn tháng 6–9; còn gió Đông Bắc thổi từ lục địa khô khiến Ấn Độ khô hơn trong các tháng còn lại.'
        }
      ],
      quickCheck: [
        {
          q: 'Which two changes of state keep the water cycle working continuously?',
          opts: ['Melting and freezing only', 'Evaporation and condensation', 'Boiling and pigment mixing', 'Squashing and flowing'],
          ans: 1,
          exp: 'Vòng tuần hoàn nước vận hành liên tục nhờ <strong><span class="sci-term">evaporation</span></strong> (nước biển bay hơi) và <strong><span class="sci-term">condensation</span></strong> (hơi nước ngưng tụ tạo mây mưa).'
        },
        {
          q: 'Why is place Y on the far side of a mountain range (like Tibet behind the Himalayas) much drier than place X?',
          opts: ['There is no air at place Y', 'Most water vapour already condensed and fell as rain on side X, and the air warms up again as it moves down side Y', 'Snow never melts on mountains', 'Rivers flow uphill from Y to X'],
          ans: 1,
          exp: 'Hơi nước đã ngưng tụ trút mưa ở sườn đón gió <strong>X</strong>; sang bên <strong>Y</strong> không khí đi xuống ấm trở lại nên rất khô (Tây Tạng chỉ ~430 mm/năm).'
        },
        {
          q: 'Why did James Simpson start filtering London’s drinking water through beds of sand in 1825?',
          opts: ['To make the water boil above 100 °C', 'To clean river water and prevent diseases caused by dirty water and sewage', 'To turn seawater into salt', 'To measure 150 litres per person'],
          ans: 1,
          exp: 'Trước năm 1825 người dân uống thẳng nước sông có nước thải gây nhiều dịch bệnh; <strong>James Simpson</strong> dùng bể cát lọc để làm sạch nước uống.'
        }
      ],
      rewardItem: {
        id: 'sci-u5d-l5',
        icon: '🌧️',
        name: 'Đám Mây Vòng Nước',
        rarity: 'common',
        desc: 'Làm chủ vòng tuần hoàn nước và mưa sườn núi.'
      }
    }
  ];

  /* ================= UNIT 5D METADATA ================= */
  window.SCIENCE6_UNIT_META['p2-u01'] = {
    code: 'Part 2 · Unit 5D',
    title: 'Changing states (Chuyển thể vật chất)',
    principleTitle: 'Gia nhiệt hay làm lạnh giúp chuyển thể thuận nghịch · 0 °C & 100 °C',
    principle: 'Vật chất chuyển qua lại thuận nghịch giữa <strong>rắn ↔ lỏng ↔ khí</strong> khi <strong>gia nhiệt</strong> (<span class="sci-term">melting</span>, <span class="sci-term">evaporating</span>) hoặc <strong>làm lạnh</strong> (<span class="sci-term">freezing</span>, <span class="sci-term">condensing</span>). Nước nóng chảy/đông đặc tại <strong>0 °C</strong>, nhiệt độ phòng ≈ <strong>20 °C</strong>, sôi tại <strong>100 °C</strong> và <strong>giữ nguyên nhiệt độ</strong> suốt lúc đang đổi thể; chính cặp đôi bay hơi – ngưng tụ vận hành toàn bộ <strong>vòng tuần hoàn nước (<span class="sci-term">water cycle</span>)</strong> và khí hậu địa hình.',
    principleEn: 'Changes of state are reversible by heating or cooling: water melts and freezes at 0 °C, room temperature is around 20 °C, and water boils at 100 °C without ever exceeding 100 °C. Together, evaporation and condensation power the water cycle and shape mountain climates.',
    ttsSummary: 'Unit 5D: Chuyển thể vật chất. Nguyên lý gốc: Gia nhiệt hay làm lạnh giúp chuyển thể thuận nghịch với hai mốc vàng 0 độ C và 100 độ C. Chất lỏng bay hơi nhanh hơn khi ấm, diện tích rộng và có gió thổi. Khi hơi nước vô hình gặp lạnh sẽ ngưng tụ thành giọt nước lỏng li ti như đám mây ngoài vòi ấm, gương mờ hay vệt contrails sau máy bay. Đá tan và nước đóng băng ở 0 độ C, nhiệt độ phòng khoảng 20 độ C, nước sôi ở 100 độ C và nhiệt độ nằm ngang không đổi suốt lúc đang tan hoặc đang sôi. Bay hơi và ngưng tụ kết hợp tạo nên vòng tuần hoàn nước và mưa địa hình tại dãy Himalaya.',
    ttsEnSummary: 'Unit 5D: Changing states. Heating causes melting and evaporation, while cooling causes condensation and freezing. Water melts and freezes at 0 degrees Celsius, room temperature is about 20 degrees, and liquid water boils at 100 degrees Celsius without ever getting hotter. Evaporation and condensation drive the water cycle and mountain rainfall patterns.',
    unitRewardItem: {
      id: 'sci-u5d-badge',
      icon: '💧',
      name: 'Huy Chương Chúa Tể Nước 5D',
      rarity: 'epic',
      desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5D.'
    },
    bridge: {
      prev: { label: 'Unit 5C · Gases around us (Part 1)', href: 'p1-unit-03-gases-around-us.html' },
      why: 'Sau khi hiểu rõ tính chất 3 thể rắn–lỏng–khí ở Unit 5C, ta khám phá cách nhiệt độ biến đổi qua lại giữa 3 thể này để vận hành vòng tuần hoàn nước trên Trái Đất!',
      next: { label: 'Unit 5E · Earth, Sun and Moon', href: 'p2-unit-02-earth-sun-moon.html' }
    },
    formulaHeading: '🙈 Bảng Thuật ngữ Anh–Việt Unit 5D — Chế độ Che ô',
    formulaCols: ['Thuật ngữ (English) & Phát âm', 'Phiên âm / Loại từ', 'Nghĩa & Bản chất tiếng Việt'],
    formulaTable: [
      ['<strong>evaporation</strong>', '(ev-vap-or-ay-shun) · Danh từ', 'Sự bay hơi: quá trình chất lỏng chuyển thành chất khí (nhanh hơn khi ấm, rộng, có gió).', 'evaporation'],
      ['<strong>water vapour</strong>', '(war-ter vay-per) · Danh từ', 'Hơi nước: nước ở thể khí vô hình hòa lẫn trong không khí.', 'water vapour'],
      ['<strong>pigment</strong>', 'Danh từ', 'Chất màu / sắc tố: chất có màu trộn với chất lỏng tạo nên sơn (paint).', 'pigment'],
      ['<strong>fair test</strong>', 'Cụm danh từ', 'Thí nghiệm công bằng: chỉ thay đổi duy nhất 1 yếu tố (factor), giữ nguyên mọi yếu tố khác.', 'fair test'],
      ['<strong>condensation</strong>', '(con-den-say-shun) · Danh từ', 'Sự ngưng tụ: chất khí lạnh đi chuyển thành chất lỏng (hoặc giọt nước đọng trên bề mặt lạnh).', 'condensation'],
      ['<strong>melt / melting</strong>', 'Động từ / Danh từ', 'Nóng chảy: chất rắn chuyển thành chất lỏng khi gia nhiệt (đá tan ở 0 °C).', 'melting'],
      ['<strong>freeze / freezing</strong>', 'Động từ / Danh từ', 'Đông đặc: chất lỏng chuyển thành chất rắn khi làm lạnh (nước đóng băng ở 0 °C).', 'freezing'],
      ['<strong>boiling</strong>', 'Danh từ / Động từ', 'Sự sôi: chất lỏng bay hơi nhanh tối đa tại 100 °C, tạo bọt khí ngay bên trong chất lỏng.', 'boiling'],
      ['<strong>reversible</strong>', 'Tính từ', 'Thuận nghịch: có thể đảo ngược trở lại trạng thái ban đầu (như mọi quá trình chuyển thể).', 'reversible'],
      ['<strong>water cycle</strong>', 'Cụm danh từ', 'Vòng tuần hoàn nước: biển → bay hơi → ngưng tụ thành mây → mưa/tuyết → sông về biển.', 'water cycle'],
      ['<strong>reservoir</strong>', '(rez-erv-wah) · Danh từ', 'Hồ chứa nước nhân tạo được tạo ra bằng cách xây đập chắn sông để tích trữ nước sạch.', 'reservoir'],
      ['<strong>climate &amp; mild</strong>', 'Danh từ &amp; Tính từ', 'Khí hậu (quy luật thời tiết thường gặp) và ôn hòa (mild: không quá nóng hay quá lạnh, như UK).', 'climate, mild']
    ],
    trapsHeading: '⚠️ Bẫy đề hay mất điểm ở Unit 5D',
    traps: [
      {
        title: 'Bẫy 1: Nhầm "Steam" / Vệt máy bay Contrails là khí vô hình',
        wrong: 'Viết rằng đám mây trắng ngoài vòi ấm đun nước và vệt trắng sau máy bay là <span class="sci-term">water vapour</span> (thể khí).',
        right: '<span class="sci-term">Water vapour</span> hoàn toàn <strong>vô hình</strong>! Mọi đám mây trắng ta nhìn thấy (<em>steam</em>, mây trời, hơi thở mùa đông, <span class="sci-term">contrails</span>) đều là <strong>giọt nước lỏng li ti</strong> đã ngưng tụ (<span class="sci-term">condensed</span>)!'
      },
      {
        title: 'Bẫy 2: Tưởng nước sôi tiếp tục tăng quá 100 °C & Đá tan tăng nhiệt liên tục',
        wrong: 'Vẽ đồ thị gia nhiệt dốc thẳng từ -10 °C lên 120 °C không có đoạn nằm ngang.',
        right: 'Phải có <strong>2 bậc nằm ngang</strong>: tại <strong>0 °C</strong> suốt lúc đá đang tan và tại <strong>100 °C</strong> suốt lúc nước đang sôi. Nhiệt độ nước lỏng <strong>không bao giờ vượt 100 °C</strong>!'
      },
      {
        title: 'Bẫy 3: Nghĩ giọt nước ngoài cốc/lon lạnh thấm từ bên trong ra (Lỗi của Sally)',
        wrong: 'Thấy vỏ ngoài cốc nước lạnh hay lon Cola ướt đẫm nên đoán nước thấm xuyên qua thành cốc/vỏ kim loại.',
        right: 'Nước đó đến từ <strong>hơi nước trong không khí xung quanh</strong> bị làm lạnh bởi vỏ cốc/lon rồi <strong>ngưng tụ</strong> (<span class="sci-term">condenses</span>) thành giọt nước lỏng!'
      }
    ],
    essaysHeading: '✍️ Giải thích Khoa học Song ngữ Mở Từng Bước',
    essays: [
      {
        id: 'u5d-es-1',
        badge: 'Chuẩn đề 5Db · Cơ chế làm khô nhanh & Fair Test',
        title: 'Question: State THREE factors that make water evaporate faster, and explain the TWO ways a tumble dryer dries wet clothes quickly.',
        hint: 'Gọi tên 3 yếu tố (warm, large area, wind) rồi tách cụm "blows warm air" của tumble dryer thành 2 cơ chế riêng biệt.',
        steps: [
          '<strong>Bước 1 (3 yếu tố — VI):</strong> Nước bay hơi nhanh hơn khi (1) nhiệt độ <strong>ấm</strong> (<span class="sci-term">warm</span>), (2) <strong>diện tích bề mặt lớn</strong> (<span class="sci-term">large area</span> — phơi phẳng) và (3) có <strong>gió</strong> thổi hơi nước đi (<span class="sci-term">wind</span>).',
          '<strong>Bước 2 (Tumble dryer — VI):</strong> Máy sấy làm khô nhanh bằng 2 cách cùng lúc: làm <strong>ấm không khí</strong> bên trong và <strong>thổi luồng khí đẩy hơi nước đi</strong> khỏi quần áo.',
          '<strong>Bước 3 (Câu trả lời mẫu EN — Exam-ready):</strong> <em>Water evaporates faster when it is warm, has a large surface area, and when wind blows the water vapour away. A tumble dryer dries clothes quickly in two ways: it heats the air so it is warm, and it blows moving air through the clothes to carry the water vapour away.</em>'
        ]
      },
      {
        id: 'u5d-es-2',
        badge: 'Chuẩn đề 5Dc–5Dd · Đồ thị 0 °C / 100 °C & Ngưng tụ',
        title: 'Question: Explain why the temperature graph of melting ice is flat at 0 °C, and explain why drops of water form on the outside of a cold drink can.',
        hint: 'Ý 1: nhiệt truyền vào dùng để đổi thể (melting) chứ không làm tăng nhiệt độ. Ý 2: water vapour in the air → cools down near cold can → condenses.',
        steps: [
          '<strong>Bước 1 (Đoạn phẳng 0 °C — VI):</strong> Khi đá đang tan ở 0 °C, nhiệt từ không khí trong phòng vẫn đi vào đá nhưng dùng để <strong>làm tan chảy đá</strong> (chuyển rắn → lỏng) chứ không làm tăng nhiệt độ của nó.',
          '<strong>Bước 2 (Lon nước lạnh — VI):</strong> Trong không khí luôn có hơi nước; khi chạm vùng khí lạnh quanh vỏ lon, hơi nước lạnh đi và <strong>ngưng tụ</strong> thành các giọt nước lỏng bám bên ngoài.',
          '<strong>Bước 3 (Câu trả lời mẫu EN — Exam-ready):</strong> <em>At 0 °C, heat from the room is used to melt the ice rather than raise its temperature, so the graph stays flat. On a cold drink can, air near the can cools down and water vapour in the air condenses into drops of liquid water on the outside.</em>'
        ]
      },
      {
        id: 'u5d-es-3',
        badge: 'Chuẩn đề 5De · Vòng tuần hoàn nước & Khí hậu Himalaya',
        title: 'Question: Using evaporation and condensation, explain why northern India receives up to 2400 mm of rain from June to September while Tibet behind the Himalayas gets only 430 mm all year.',
        hint: 'Nối 4 mắt xích: Indian Ocean evaporation → SW winds push moist air up Himalayas → cools & condenses (heavy rain on India) → air descends dry over Tibet.',
        steps: [
          '<strong>Bước 1 (Gió Tây Nam &amp; Ấn Độ — VI):</strong> Nước từ Ấn Độ Dương bay hơi tạo không khí ấm ẩm. Tháng 6–9, gió Tây Nam đẩy luồng khí ẩm này lên cao qua dãy Himalaya; lên cao khí lạnh đi làm hơi nước ngưng tụ tạo mây và trút mưa rất lớn xuống Bắc Ấn Độ (tới 2400 mm).',
          '<strong>Bước 2 (Vùng khuất gió Tây Tạng — VI):</strong> Khi vượt qua đỉnh núi sang Tây Tạng, phần lớn hơi nước đã rơi hết và không khí đi xuống ấm trở lại nên Tây Tạng rất khô (chỉ ~430 mm/năm).',
          '<strong>Bước 3 (Câu trả lời mẫu EN — Exam-ready):</strong> <em>From June to September, south-westerly winds blow warm, moist air from the Indian Ocean up over the Himalayas. As the air rises it cools, so the water vapour condenses and falls as heavy rain on northern India (up to 2400 mm). By the time the air moves down over Tibet, most water has already fallen and the air warms up again, making Tibet cold and dry (430 mm/year).</em>'
        ]
      }
    ],
    quiz: [
      {
        tag: 'Transfer Check · 5Da Using Evaporation',
        q: 'Bố sơn lại khung cửa sắt bằng sơn bóng (gloss paint) trong nhà. Lời khuyên khoa học nào ĐÚNG NHẤT cho bố?',
        opts: [
          'Đóng kín mọi cửa sổ để hơi nước không bay đi quá nhanh',
          'Mở rộng cửa sổ vì dung môi khác nước trong gloss paint khi bay hơi có thể gây hại nếu hít nhiều',
          'Đổ thêm nước lạnh vào sơn bóng vì pigment sơn bóng tan hoàn toàn trong nước',
          'Đặt lò sưởi đóng kín cửa để sơn đông đặc thành đá'
        ],
        ans: 1,
        exp: 'Sơn bóng (<span class="sci-term">gloss paint</span>) dùng chất lỏng khác nước để trộn với <span class="sci-term">pigment</span>; hơi chất lỏng bay hơi có hại nếu hít quá nhiều nên phải <strong>mở cửa sổ</strong> (SGK tr. 43).'
      },
      {
        tag: 'Transfer Check · 5Db Fair Test',
        q: 'Khải muốn kiểm chứng xem GIÓ có làm khăn khô nhanh hơn không. Cách bố trí thí nghiệm nào là một Fair Test chuẩn xác?',
        opts: [
          'Một khăn trải phẳng trước quạt gió ấm; một khăn gấp tư trong tủ lạnh',
          'Hai khăn giống hệt nhau thấm cùng lượng nước, cùng trải phẳng ở cùng nhiệt độ phòng; chỉ một khăn đặt trước quạt gió',
          'Một khăn thấm 50 ml nước đặt ngoài nắng; một khăn thấm 20 ml nước đặt trong bóng râm có gió',
          'Chỉ đặt một chiếc khăn duy nhất trước quạt rồi đo thời gian'
        ],
        ans: 1,
        exp: '<strong>Fair test</strong> chỉ thay đổi duy nhất <strong>1 yếu tố (gió)</strong> và giữ cố định mọi yếu tố khác (loại khăn, lượng nước, diện tích trải phẳng và nhiệt độ).'
      },
      {
        tag: 'Transfer Check · 5Dc Condensation',
        q: 'Vào buổi sáng mùa đông lạnh, Khải hà hơi ra ngoài cửa thấy một làn khói trắng nhỏ, nhưng buổi trưa mùa hè nắng ấm lại không thấy. Giải thích nào ĐÚNG?',
        opts: [
          'Mùa hè trong phổi không có nước nên không có hơi nước bay ra',
          'Hơi nước ấm từ phổi gặp không khí lạnh mùa đông liền ngưng tụ thành giọt nước lỏng li ti; mùa hè trời ấm nên hơi nước không ngưng tụ',
          'Làn khói trắng mùa đông là khí carbon dioxide đóng băng',
          'Làn khói trắng là water vapour vô hình đột ngột đổi màu'
        ],
        ans: 1,
        exp: 'Hơi nước trong phổi luôn giữ thể khí vì cơ thể ấm; thở ra trời lạnh nó <strong>ngưng tụ</strong> (<span class="sci-term">condenses</span>) thành các giọt nước lỏng li ti nhìn như đám mây nhỏ (SGK tr. 47).'
      },
      {
        tag: 'Transfer Check · 5Dd Heating Curve',
        q: 'Một cốc nước đá (-10 °C) được đun liên tục trên bếp cho đến khi sôi mạnh suốt 5 phút. Nhiệt kế nhúng trong cốc sẽ đi qua những đoạn NẰM NGANG nào?',
        opts: [
          'Không có đoạn nằm ngang nào, nhiệt độ tăng thẳng lên 120 °C',
          'Một đoạn nằm ngang tại 0 °C (đang tan) và một đoạn nằm ngang tại 100 °C (đang sôi — không vượt quá 100 °C)',
          'Chỉ nằm ngang tại 20 °C rồi nhảy lên 150 °C',
          'Nằm ngang tại -10 °C và 50 °C'
        ],
        ans: 1,
        exp: 'Nhiệt độ giữ nguyên phẳng tại <strong>0 °C</strong> suốt khi đá tan và tại <strong>100 °C</strong> suốt khi nước sôi — nước lỏng <strong>không bao giờ vượt quá 100 °C</strong> (SGK tr. 48–49).'
      },
      {
        tag: 'Transfer Check · 5De Relief Rainfall',
        q: 'Một dãy núi cao chạy dọc bờ biển. Gió ẩm từ biển thổi thẳng vào sườn phía Tây (điểm X), vượt đỉnh sang sườn phía Đông (điểm Y). Khí hậu hai nơi sẽ khác nhau thế nào?',
        opts: [
          'Cả X và Y đều khô như nhau vì núi chặn hết gió',
          'Điểm X mưa nhiều và ẩm ướt vì khí lên cao lạnh đi ngưng tụ; điểm Y khô ráo vì khí đi xuống ấm lại và đã mất hơi nước',
          'Điểm Y mưa nhiều hơn X vì nước chảy xuôi theo gió',
          'Điểm X đóng băng quanh năm còn điểm Y không có không khí'
        ],
        ans: 1,
        exp: 'Đúng chuẩn sơ đồ mưa địa hình trang 52: không khí ấm ẩm bị đẩy lên sườn đón gió <strong>X</strong> gặp lạnh ngưng tụ gây mưa lớn, rồi đổ xuống sườn khuất gió <strong>Y</strong> ấm lại và khô ráo (giống Ấn Độ vs Tây Tạng)!'
      }
    ]
  };

  /* ================= INTERACTIVE SVG LAB RENDERERS (UNIT 5D) ================= */
  window.SCIENCE6_U5D_LAB = {
    /**
     * Map slider heatPos (0..100) to temperature (°C), stage metadata & SVG Heating Curve coordinates
     * 0..14  : -10 -> 0 °C (Ice warming)
     * 15..34 : 0 °C FLAT (Melting plateau)
     * 35..52 : 0 -> 20 °C (Liquid warming to Room Temp 20 °C)
     * 53..74 : 20 -> 100 °C (Liquid heating toward boiling)
     * 75..100: 100 °C FLAT (Boiling plateau — NEVER > 100 °C!)
     */
    getHeatState: function (pos) {
      var p = Math.max(0, Math.min(100, pos));
      var temp, stageKey, stageTitle, stageVi, stageEn, accent;
      if (p < 15) {
        temp = -10 + (p / 14) * 10;
        stageKey = 'ice';
        stageTitle = 'Solid Ice (Đá đang ấm dần)';
        stageVi = 'Đá đang lạnh hơn phòng và hấp thụ nhiệt tăng dần từ -10 °C lên 0 °C.';
        stageEn = 'Ice is warming up towards 0 °C.';
        accent = 'var(--sci-part1)';
      } else if (p <= 34) {
        temp = 0;
        stageKey = 'melting';
        stageTitle = 'Melting Plateau · 0 °C (Bậc phẳng nóng chảy)';
        stageVi = 'Đá đang tan! Nhiệt truyền vào dùng để đổi rắn → lỏng nên nhiệt kế ĐỨNG YÊN ở 0 °C.';
        stageEn = 'Melting plateau: heat melts the ice instead of raising temperature (flat at 0 °C).';
        accent = 'var(--sci-lab)';
      } else if (p <= 52) {
        temp = ((p - 34) / 18) * 20;
        stageKey = p >= 50 ? 'room' : 'warming';
        stageTitle = p >= 50 ? 'Room Temp · 20 °C (Nhiệt độ phòng)' : 'Liquid Water (Nước lỏng ấm dần)';
        stageVi = p >= 50
          ? 'Nước đã đạt nhiệt độ phòng (~20 °C). Nếu không đun thêm, đồ thị sẽ nằm ngang tại 20 °C!'
          : 'Đá đã tan hoàn toàn thành nước lỏng và đang ấm dần từ 0 °C lên nhiệt độ phòng 20 °C.';
        stageEn = p >= 50
          ? 'Water reaches room temperature (~20 °C) and stays steady unless heated further.'
          : 'All ice has melted; liquid water warms up towards 20 °C.';
        accent = 'var(--sci-part2)';
      } else if (p < 75) {
        temp = 20 + ((p - 52) / 23) * 80;
        stageKey = 'heating';
        stageTitle = 'Heating Liquid (Đun nóng & Bay hơi)';
        stageVi = 'Bếp gia nhiệt làm nước nóng nhanh từ 20 °C → 100 °C; một phần nước đang bay hơi (evaporating).';
        stageEn = 'Water is heated; temperature rises and evaporation speeds up.';
        accent = 'var(--sci-exam)';
      } else {
        temp = 100;
        stageKey = 'boiling';
        stageTitle = 'Boiling Plateau · 100 °C (Bậc phẳng sôi)';
        stageVi = 'Nước đạt điểm sôi 100 °C! Bọt khí hơi nước sủi ngay BÊN TRONG chất lỏng và nhiệt độ KHÔNG BAO GIỜ vượt 100 °C!';
        stageEn = 'Boiling plateau at 100 °C: vapour bubbles form inside the liquid; temperature never exceeds 100 °C!';
        accent = '#DC2626';
      }
      return {
        pos: p,
        temp: Math.round(temp),
        stageKey: stageKey,
        stageTitle: stageTitle,
        stageVi: stageVi,
        stageEn: stageEn,
        accent: accent
      };
    },

    renderModeA: function (svgEl, heatPos) {
      if (!svgEl) return;
      var st = this.getHeatState(heatPos);
      /* Graph coordinate system: X in [238..448], Y in [40 (100°C) .. 168 (-10°C)] */
      var gx = function (p) { return 238 + (p / 100) * 210; };
      var gy = function (t) { return 156 - (t / 100) * 114; }; /* 0°C -> 156, 20°C -> 133.2, 100°C -> 42, -10°C -> 167.4 */
      var curX = gx(st.pos);
      var curY = gy(st.temp);

      /* Thermometer mercury height: bulb at y=166, top 100°C at y=46, 0°C at y=144, -10°C at y=154 */
      var mercTop = 144 - (st.temp / 100) * 98;
      var mercCol = st.temp >= 100 ? '#DC2626' : (st.temp > 20 ? '#D97706' : (st.temp > 0 ? '#15803D' : '#0284C7'));

      /* Beaker dynamic contents */
      var beakerInner = '';
      if (st.stageKey === 'ice') {
        beakerInner =
          '<rect x="34" y="102" width="32" height="32" rx="6" fill="#38BDF8" stroke="#0284C7" stroke-width="1.6"/>' +
          '<rect x="68" y="108" width="30" height="26" rx="6" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.6"/>' +
          '<rect x="48" y="84" width="28" height="24" rx="5" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>';
      } else if (st.stageKey === 'melting') {
        var meltFrac = (st.pos - 15) / 19; /* 0..1 */
        var waterH = Math.round(14 + meltFrac * 36);
        var iceScale = Math.max(0.28, 1 - meltFrac * 0.7);
        var iceW = Math.round(28 * iceScale);
        beakerInner =
          '<rect x="26" y="' + (142 - waterH) + '" width="84" height="' + waterH + '" rx="4" fill="var(--sci-part1)" opacity="0.55"/>' +
          '<rect x="38" y="' + (136 - waterH - Math.round(iceW * 0.45)) + '" width="' + iceW + '" height="' + iceW + '" rx="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>' +
          '<rect x="74" y="' + (138 - waterH - Math.round(iceW * 0.35)) + '" width="' + Math.max(8, iceW - 4) + '" height="' + Math.max(8, iceW - 4) + '" rx="4" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.5"/>';
      } else {
        /* Liquid water + optional evaporation wisps + boiling bubbles */
        var liqH = st.stageKey === 'boiling' ? 50 : 54;
        beakerInner = '<rect x="26" y="' + (142 - liqH) + '" width="84" height="' + liqH + '" rx="4" fill="var(--sci-part1)" opacity="0.65"/>';
        if (st.stageKey === 'heating' || st.stageKey === 'boiling') {
          beakerInner +=
            '<path d="M46 82 Q40 66 48 52" fill="none" stroke="var(--sci-lab)" stroke-width="2" stroke-dasharray="3 3"/>' +
            '<path d="M68 80 Q62 62 70 46" fill="none" stroke="var(--sci-lab)" stroke-width="2" stroke-dasharray="3 3"/>' +
            '<path d="M90 82 Q84 66 92 52" fill="none" stroke="var(--sci-lab)" stroke-width="2" stroke-dasharray="3 3"/>';
        }
        if (st.stageKey === 'boiling') {
          /* Bubbles inside liquid + condensed steam cloud high above */
          beakerInner +=
            '<circle cx="44" cy="126" r="4.5" fill="#FFFFFF" opacity="0.9"/>' +
            '<circle cx="64" cy="112" r="5.5" fill="#FFFFFF" opacity="0.9"/>' +
            '<circle cx="84" cy="122" r="4" fill="#FFFFFF" opacity="0.9"/>' +
            '<circle cx="56" cy="98" r="4" fill="#FFFFFF" opacity="0.85"/>' +
            '<circle cx="78" cy="100" r="5" fill="#FFFFFF" opacity="0.85"/>' +
            '<circle cx="56" cy="36" r="9" fill="var(--surface-soft)" stroke="var(--sci-lab)" stroke-width="1.4"/>' +
            '<circle cx="72" cy="32" r="11" fill="var(--surface-soft)" stroke="var(--sci-lab)" stroke-width="1.4"/>' +
            '<circle cx="86" cy="38" r="8" fill="var(--surface-soft)" stroke="var(--sci-lab)" stroke-width="1.4"/>';
        }
      }

      /* Burner flame when actively heating (> 52) */
      var burnerSvg = st.pos > 52
        ? '<path d="M56 176 Q68 148 80 176 Q68 168 56 176 Z" fill="#F97316"/><path d="M62 176 Q68 158 74 176 Z" fill="#FACC15"/>'
        : '<rect x="44" y="160" width="48" height="10" rx="4" fill="var(--border)"/>';

      /* Curve polyline matching getHeatState */
      var pts = [
        gx(0).toFixed(1) + ',' + gy(-10).toFixed(1),
        gx(15).toFixed(1) + ',' + gy(0).toFixed(1),
        gx(34).toFixed(1) + ',' + gy(0).toFixed(1),
        gx(52).toFixed(1) + ',' + gy(20).toFixed(1),
        gx(75).toFixed(1) + ',' + gy(100).toFixed(1),
        gx(100).toFixed(1) + ',' + gy(100).toFixed(1)
      ].join(' ');

      svgEl.innerHTML =
        '<rect x="4" y="4" width="464" height="212" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        /* 1. Beaker panel */
        '<text x="68" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">1. Beaker</text>' +
        beakerInner +
        '<path d="M24 72 L24 140 Q24 146 30 146 L106 146 Q112 146 112 140 L112 72" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>' +
        '<line x1="20" y1="150" x2="116" y2="150" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/>' +
        burnerSvg +
        '<text x="68" y="198" text-anchor="middle" font-size="11" font-weight="800" fill="' + mercCol + '">' + (st.stageKey === 'ice' ? 'Solid Ice' : st.stageKey === 'melting' ? 'Ice + Water' : st.stageKey === 'boiling' ? 'Boiling (Bubbles!)' : 'Liquid Water') + '</text>' +
        /* 2. Thermometer */
        '<text x="160" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">2. Temp</text>' +
        '<rect x="152" y="38" width="16" height="126" rx="8" fill="var(--surface-soft)" stroke="var(--ink)" stroke-width="1.8"/>' +
        '<rect x="155" y="' + mercTop.toFixed(1) + '" width="10" height="' + (166 - mercTop).toFixed(1) + '" rx="4" fill="' + mercCol + '"/>' +
        '<circle cx="160" cy="170" r="13" fill="' + mercCol + '" stroke="var(--ink)" stroke-width="1.8"/>' +
        '<line x1="168" y1="46" x2="176" y2="46" stroke="#DC2626" stroke-width="1.6"/>' +
        '<text x="180" y="50" font-size="10" font-weight="800" fill="#DC2626">100°</text>' +
        '<line x1="168" y1="124" x2="176" y2="124" stroke="var(--sci-part2)" stroke-width="1.6"/>' +
        '<text x="180" y="128" font-size="10" font-weight="700" fill="var(--sci-part2)">20°</text>' +
        '<line x1="168" y1="144" x2="176" y2="144" stroke="var(--sci-part1)" stroke-width="1.6"/>' +
        '<text x="180" y="148" font-size="10" font-weight="800" fill="var(--sci-part1)">0°</text>' +
        '<text x="160" y="202" text-anchor="middle" font-size="13" font-weight="800" fill="' + mercCol + '">' + st.temp + ' °C</text>' +
        /* 3. Heating Curve */
        '<text x="342" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">3. Heating Curve (SGK tr. 48–49)</text>' +
        '<line x1="236" y1="34" x2="236" y2="176" stroke="var(--ink)" stroke-width="1.8"/>' +
        '<line x1="236" y1="176" x2="454" y2="176" stroke="var(--ink)" stroke-width="1.8"/>' +
        /* Plateau reference lines */
        '<line x1="236" y1="42" x2="450" y2="42" stroke="#DC2626" stroke-width="1" stroke-dasharray="4 3" opacity="0.55"/>' +
        '<line x1="236" y1="133" x2="450" y2="133" stroke="var(--sci-part2)" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>' +
        '<line x1="236" y1="156" x2="450" y2="156" stroke="var(--sci-part1)" stroke-width="1" stroke-dasharray="4 3" opacity="0.55"/>' +
        '<text x="231" y="46" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">100</text>' +
        '<text x="231" y="137" text-anchor="end" font-size="10" font-weight="700" fill="var(--sci-part2)">20</text>' +
        '<text x="231" y="160" text-anchor="end" font-size="10" font-weight="800" fill="var(--sci-part1)">0</text>' +
        /* Curve line */
        '<polyline points="' + pts + '" fill="none" stroke="var(--sci-lab)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        /* Plateau badges */
        '<text x="288" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sci-part1)">Melting 0°C</text>' +
        '<text x="422" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#DC2626">Max 100°C!</text>' +
        /* Active glowing marker */
        '<circle cx="' + curX.toFixed(1) + '" cy="' + curY.toFixed(1) + '" r="10" fill="' + mercCol + '" opacity="0.24"/>' +
        '<circle cx="' + curX.toFixed(1) + '" cy="' + curY.toFixed(1) + '" r="5.5" fill="' + mercCol + '" stroke="#FFFFFF" stroke-width="2"/>' +
        '<text x="345" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Time / Heat Energy → (Flat = Changing state)</text>';
    },

    calcEvapMetrics: function (warm, windy, flat) {
      var score = 1 + (warm ? 2 : 0) + (windy ? 2 : 0) + (flat ? 2 : 0); /* 1..7 */
      var hours = +(9.0 - score * 1.08).toFixed(1);
      if (hours < 1.2) hours = 1.2;
      var rateLabel = score >= 6 ? 'Siêu nhanh (Fastest)' : (score >= 4 ? 'Khá nhanh (Moderate)' : 'Chậm (Slow)');
      return { score: score, hours: hours, rateLabel: rateLabel };
    },

    renderModeB: function (svgEl, warm, windy, flat) {
      if (!svgEl) return;
      var m = this.calcEvapMetrics(warm, windy, flat);
      var evapCount = warm ? (windy ? 4 : 3) : (windy ? 2 : 1);
      var rainCount = warm ? (windy ? 6 : 4) : (windy ? 3 : 2);
      var precipType = warm ? 'Rain' : 'Rain / Snow';

      /* Evaporation arrows from sea */
      var evapSvg = '';
      for (var ei = 0; ei < evapCount; ei++) {
        var ex = 26 + ei * 22;
        evapSvg += '<path d="M' + ex + ' 146 Q' + (ex - 5) + ' 124 ' + (ex + 4) + ' 104" fill="none" stroke="var(--sci-part1)" stroke-width="2.4" stroke-dasharray="4 3"/>';
      }

      /* Wind arrows */
      var windSvg = windy
        ? '<path d="M84 74 L132 62 M88 86 L136 74" stroke="var(--sci-part2)" stroke-width="2.6" stroke-linecap="round"/><polygon points="132,57 142,60 134,67" fill="var(--sci-part2)"/>'
        : '<text x="112" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Calm air</text>';

      /* Rain / Snow drops at windward X */
      var precipSvg = '';
      for (var ri = 0; ri < rainCount; ri++) {
        var rx = 152 + (ri % 3) * 16;
        var ry = 82 + Math.floor(ri / 3) * 18;
        precipSvg += warm
          ? '<line x1="' + rx + '" y1="' + ry + '" x2="' + (rx - 4) + '" y2="' + (ry + 11) + '" stroke="var(--sci-part1)" stroke-width="2.4" stroke-linecap="round"/>'
          : '<circle cx="' + rx + '" cy="' + (ry + 5) + '" r="3.2" fill="#FFFFFF" stroke="var(--sci-part1)" stroke-width="1.4"/>';
      }

      /* Clothesline fair-test widget on bottom right (x: 326..456) */
      var clothSvg = flat
        ? '<rect x="352" y="138" width="76" height="44" rx="5" fill="var(--sci-part2)" opacity="0.86"/><text x="390" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">FLAT (Big Area)</text>'
        : '<rect x="372" y="138" width="36" height="44" rx="5" fill="var(--sci-exam)" opacity="0.86"/><line x1="390" y1="138" x2="390" y2="182" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3 2"/><text x="390" y="196" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sci-exam)">FOLDED</text>';

      var sunSvg = warm
        ? '<circle cx="48" cy="40" r="14" fill="#F59E0B"/><circle cx="48" cy="40" r="20" fill="#F59E0B" opacity="0.22"/>'
        : '<circle cx="48" cy="40" r="12" fill="var(--muted)" opacity="0.45"/><text x="48" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">Cool</text>';

      svgEl.innerHTML =
        '<rect x="4" y="4" width="464" height="212" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="164" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">1. Water Cycle &amp; Relief Rainfall (X vs Y)</text>' +
        sunSvg +
        /* Sea */
        '<rect x="14" y="150" width="108" height="46" rx="6" fill="var(--sci-part1)" opacity="0.78"/>' +
        '<text x="68" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">SEA (Evaporation)</text>' +
        evapSvg +
        windSvg +
        /* Mountain */
        '<polygon points="116,196 218,52 316,196" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.8"/>' +
        '<polygon points="196,84 218,52 240,84" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
        /* Cloud over windward slope X */
        '<g opacity="' + (warm && windy ? '1' : '0.82') + '">' +
        '<circle cx="152" cy="56" r="15" fill="var(--surface-soft)" stroke="var(--sci-lab)" stroke-width="1.8"/>' +
        '<circle cx="174" cy="50" r="18" fill="var(--surface-soft)" stroke="var(--sci-lab)" stroke-width="1.8"/>' +
        '<circle cx="194" cy="58" r="14" fill="var(--surface-soft)" stroke="var(--sci-lab)" stroke-width="1.8"/>' +
        '</g>' +
        precipSvg +
        /* Point X (Wet) & Point Y (Dry rain shadow) */
        '<circle cx="164" cy="144" r="13" fill="var(--sci-part2)"/>' +
        '<text x="164" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">X</text>' +
        '<text x="164" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sci-part2)">Wet (' + precipType + ')</text>' +
        '<path d="M236 78 Q264 104 282 140" fill="none" stroke="var(--sci-exam)" stroke-width="2.4" stroke-dasharray="4 3"/>' +
        '<circle cx="284" cy="158" r="13" fill="var(--sci-exam)"/>' +
        '<text x="284" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Y</text>' +
        '<text x="284" y="186" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sci-exam)">Dry (430mm)</text>' +
        /* Divider */
        '<line x1="322" y1="18" x2="322" y2="204" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        /* 2. Fair Test Washing Line Panel */
        '<text x="392" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">2. Fair Test Phơi đồ</text>' +
        '<rect x="334" y="38" width="116" height="66" rx="10" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/>' +
        '<text x="392" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Thời gian khô dự kiến</text>' +
        '<text x="392" y="88" text-anchor="middle" font-size="22" font-weight="800" fill="var(--sci-lab)">' + m.hours + ' giờ</text>' +
        /* Washing line & towel */
        '<line x1="334" y1="136" x2="450" y2="136" stroke="var(--ink)" stroke-width="2"/>' +
        clothSvg +
        '<text x="392" y="208" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part2)">' + m.rateLabel + '</text>';
    }
  };
})();
