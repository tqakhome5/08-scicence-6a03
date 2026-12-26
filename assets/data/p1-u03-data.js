/**
 * assets/data/p1-u03-data.js — Dữ liệu Song ngữ Unit 5C: Gases around us (Part 1 · Chemistry · tr. 30–41)
 * Chuẩn sgk-to-web v5.1 Pro + edtech-humanizer-6a03 (Tranh Text-Free + Điểm nóng + Bóc tầng 3 lớp + Vật phẩm)
 * Nguồn chuẩn: part-1/unit-5c-gases-around-us.md & phu-luc/glossary-index.md (Science 6 NSHM)
 * - 5 Lessons chi tiết (5Ca – 5Ce) chuẩn Không gian Ôn nhanh 5 phút 5 Mảnh + SVG Light/Dark
 * - Bảng 12 thuật ngữ Anh–Việt có nút phát âm EN + Chế độ Che ô
 * - 3 Bẫy đề + 3 Giải thích Khoa học Song ngữ mở từng bước + 5 Câu Quiz Transfer Check
 * - Bộ dựng SVG động cho Lab Xy-lanh 3 thể & Cân không khí / Khoảng trống đất (SCIENCE6_U03_LAB)
 */
(function () {
  'use strict';

  window.SCIENCE6_CHAPTER_LESSONS = window.SCIENCE6_CHAPTER_LESSONS || {};
  window.SCIENCE6_UNIT_META = window.SCIENCE6_UNIT_META || {};

  window.SCIENCE6_CHAPTER_LESSONS['p1-u03'] = [
    /* ================= LESSON 1: 5Ca ================= */
    {
      num: 'Lesson 1',
      name: '5Ca: Solids, liquids and gases (Tính chất 3 thể vật chất)',
      pages: 'tr. 30–31',
      thumbImg: 'assets/img/u5c-l1-three-states.jpg',
      heroImg: 'assets/img/u5c-l1-three-states.jpg',
      teaser: 'Không khí vô hình, vậy Khải lấy bằng chứng nào chứng minh nó có thật? Cùng soi tính chất 3 thể vật chất nhé!',
      core: 'Vật liệu được mô tả qua tính chất (<span class="sci-term">properties</span>): <span class="sci-term">solid</span> giữ nguyên hình dạng &amp; thể tích; <span class="sci-term">liquid</span> chảy được, mang hình dạng vật chứa nhưng giữ nguyên thể tích; không khí gồm các <span class="sci-term">gases</span> vô hình nhưng có bằng chứng (<span class="sci-term">evidence</span>) tồn tại thật.',
      example: 'Băng trong <strong>Ice Hotel</strong> (Thụy Điển) là chất rắn (<span class="sci-term">solid</span>); khi băng tan (<span class="sci-term">melts</span>) thành nước lỏng (<span class="sci-term">liquid</span>); chiếc dù rơi chậm lại nhờ lực cản không khí (<span class="sci-term">air resistance</span>).',
      hook: 'Dù không nhìn thấy không khí, ta biết <span class="sci-term">air</span> là vật chất có thật nhờ <strong>bằng chứng (<span class="sci-term">evidence</span>)</strong>: gió đẩy buồm, không khí nâng cánh máy bay và làm chậm chiếc dù rơi (<span class="sci-term">air resistance</span>).',
      hookEn: 'Solids keep their shape and volume; liquids take their container shape but keep their volume; gases in the air are invisible, yet wind, sails and air resistance give evidence that air is real.',
      funFact: 'Ở Thụy Điển có cả Khách sạn Băng (Ice Hotel) xây tường và giường hoàn toàn bằng băng rắn, cứ đến mùa xuân ấm là băng tan thành nước!',
      historyFact: 'Chiếc thuyền buồm thắng giải Jules Verne Trophy chỉ nhờ sức gió tự nhiên mà vượt trọn vòng quanh Trái Đất trong hơn 64 ngày!',
      whenUsed: 'Khi phiếu yêu cầu phân loại vật rắn/lỏng, điền sơ đồ Venn tính chất 3 thể, giải thích <span class="sci-term">volume</span>, <span class="sci-term">air resistance</span> hoặc chọn hình có <span class="sci-term">evidence</span> không khí tồn tại.',
      tts: 'Bài 5Ca: Chất rắn, chất lỏng và chất khí. Tính chất là cách ta mô tả vật liệu trông như thế nào. Chất rắn cứng và không đổi hình dạng, như tường băng ở Khách sạn Băng Thụy Điển. Chất lỏng chảy được và mang hình dạng vật chứa, nhưng cả rắn và lỏng đều giữ nguyên thể tích, tức là lượng không gian chúng chiếm chỗ. Không khí tạo từ các chất khí vô hình, nhưng ta có bằng chứng nó có thật qua gió, cánh buồm, diều bay, bóng bay căng và lực cản không khí làm chậm chiếc dù.',
      ttsEn: 'Materials have different properties. Solids keep their shape and volume, while liquids are runny and take the shape of their container but still keep the same volume. Air is made of invisible gases, and moving wind or air resistance on a parachute gives clear evidence that air is real.',
      hotspots: [
        {
          x: 21,
          y: 67,
          label: 'Solid · Rắn giữ dáng & thể tích',
          text: 'Khối gỗ và kim loại là <span class="sci-term">solids</span>: giữ nguyên hình dạng, không chảy và luôn giữ cố định thể tích (<span class="sci-term">volume</span>).',
          ttsEn: 'Solids keep a fixed shape and fixed volume, and they cannot flow.'
        },
        {
          x: 50,
          y: 65,
          label: 'Liquid · Lỏng chảy theo vật chứa',
          text: 'Nước là <span class="sci-term">liquid</span>: chảy được (<span class="sci-term">runny</span>) nên ôm trọn hình cái bát, nhưng thể tích vẫn giữ nguyên không đổi.',
          ttsEn: 'Liquids are runny and take the shape of their container, but their volume does not change.'
        },
        {
          x: 80,
          y: 33,
          label: 'Gas & Air · Bằng chứng không khí',
          text: 'Không khí vô hình nhưng làm căng phồng những quả bóng bay này. Đó là <span class="sci-term">evidence</span> chứng tỏ không khí có thật.',
          ttsEn: 'Inflated balloons provide clear evidence that invisible air is a real material.'
        },
        {
          x: 78,
          y: 57,
          label: 'Wind & Air Resistance',
          text: 'Không khí chuyển động tạo thành <span class="sci-term">wind</span> (gió), còn khi cản chậm chiếc dù đang rơi ta gọi là <span class="sci-term">air resistance</span>.',
          ttsEn: 'Moving air is wind, and when air slows down a falling parachute we call it air resistance.'
        }
      ],
      quickPoints: [
        { icon: '🧱', title: 'Chất rắn giữ dáng cố định', text: '<span class="sci-term">Solids</span> như đá, gốm hay tờ giấy đều giữ nguyên hình dạng và thể tích, không tự chảy theo cốc.' },
        { icon: '💧', title: 'Chất lỏng chảy nhưng giữ thể tích', text: '<span class="sci-term">Liquids</span> như sữa, dầu máy chảy theo vật chứa, song vẫn giữ nguyên lượng không gian chiếm chỗ (<span class="sci-term">volume</span>).' },
        { icon: '🪂', title: 'Bằng chứng không khí có thật', text: 'Gió đẩy thuyền buồm, nâng diều bay, làm phồng bóng và tạo <span class="sci-term">air resistance</span> cản dù chứng minh không khí tồn tại.' }
      ],
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="So sánh rắn lỏng khí và bằng chứng không khí"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="18" y="24" width="84" height="104" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.5"/><rect x="38" y="48" width="44" height="44" rx="6" fill="var(--sci-part1)" opacity="0.85"/><text x="60" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">SOLID</text><rect x="118" y="24" width="84" height="104" rx="10" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><path d="M132 72 Q160 64 188 72 L188 94 Q160 98 132 94 Z" fill="var(--sci-lab)" opacity="0.78"/><text x="160" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">LIQUID</text><rect x="218" y="24" width="84" height="104" rx="10" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/><path d="M234 52 Q260 30 286 52 Z" fill="var(--sci-part2)" opacity="0.85"/><line x1="240" y1="52" x2="260" y2="82" stroke="var(--ink)" stroke-width="1.5"/><line x1="280" y1="52" x2="260" y2="82" stroke="var(--ink)" stroke-width="1.5"/><circle cx="260" cy="86" r="5" fill="var(--sci-exam)"/><path d="M260 100 L260 92" stroke="var(--sci-part2)" stroke-width="2"/><text x="260" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">GAS / AIR</text><text x="160" y="154" text-anchor="middle" font-size="13" font-weight="700" fill="var(--muted)">Ice Hotel (Solid) · Water (Liquid) · Air resistance (Gas)</text></svg>',
      points: [
        {
          label: 'Tính chất (Properties) của Solids & Liquids (tr. 30)',
          body: '<strong>Solids</strong> (như <span class="sci-term">ice</span> ở Ice Hotel Thụy Điển, <span class="sci-term">pottery</span>, <span class="sci-term">paper</span>, <span class="sci-term">stone</span>): thường cứng (<span class="sci-term">hard</span>), không đổi hình dạng. <strong>Liquids</strong> (<span class="sci-term">orange juice</span>, <span class="sci-term">milk</span>, <span class="sci-term">engine oil</span>): chảy được (<span class="sci-term">runny</span>), mang hình dạng vật chứa. Khi băng tan (<span class="sci-term">melts</span>), rắn chuyển thành lỏng.'
        },
        {
          label: 'Điểm chung của Solids & Liquids — Thể tích (Volume)',
          body: 'Cả chất rắn và chất lỏng đều giữ nguyên <strong>thể tích (<span class="sci-term">volume</span>)</strong> — tức là <em>lượng không gian mà vật chiếm chỗ</em> (<span class="sci-term">the amount of space they take up</span>) không đổi.'
        },
        {
          label: 'Air resistance & Wind (tr. 31)',
          body: 'Không khí chuyển động gọi là <strong>gió (<span class="sci-term">wind</span>)</strong>. Khi không khí làm chậm vật đang chuyển động qua nó (như chiếc dù mở trên bầu trời), ta gọi là <strong>lực cản không khí (<span class="sci-term">air resistance</span>)</strong>.'
        },
        {
          label: 'Bằng chứng không khí có thật (Evidence)',
          body: '<span class="sci-term">Evidence</span> là thông tin/hiện tượng giúp khẳng định một ý tưởng đúng. Bằng chứng không khí tồn tại: cánh máy bay đạp chân được nâng đỡ, thuyền buồm vượt vòng quanh thế giới hơn 64 ngày (Jules Verne Trophy), diều bay và bóng bay phồng căng.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân loại Solids / Liquids / Both (Câu 1–2 tr. 30)',
          problem: 'Phân loại 6 vật liệu: Orange juice, Pottery, Engine oil, Milk, Paper, Stone và nêu 1 tính chất chung của cả rắn và lỏng.',
          hint: 'Tự hỏi: vật nào đổ ra chảy theo hình cốc? Vật nào giữ nguyên hình dáng ban đầu?',
          steps: [
            '<strong>Bước 1 (Solids):</strong> <span class="sci-term">Pottery</span> (gốm), <span class="sci-term">Paper</span> (giấy), <span class="sci-term">Stone</span> (đá) — đều giữ nguyên hình dạng.',
            '<strong>Bước 2 (Liquids):</strong> <span class="sci-term">Orange juice</span> (nước cam), <span class="sci-term">Engine oil</span> (dầu máy), <span class="sci-term">Milk</span> (sữa) — đều chảy được và theo hình vật chứa.',
            '<strong>Bước 3 (Tính chất chung):</strong> Cả hai đều giữ nguyên thể tích (<span class="sci-term">Their volume does not change</span>).'
          ]
        },
        {
          type: 'Dạng 2 · Nhận diện bằng chứng Evidence (Câu 4 tr. 31)',
          problem: 'Trong 3 hình: A (cậu bé thả diều), B (lọ thủy tinh đậy nút trong suốt ghi "A jar of air"), C (bóng bay xẹp và bóng thổi căng), hình nào cho thấy evidence không khí có thật?',
          hint: 'Nhìn hình nào ta thấy được tác động rõ ràng của không khí lên vật khác!',
          steps: [
            '<strong>Bước 1 (Chọn A &amp; C):</strong> Hình <strong>A</strong> (gió đẩy diều bay lên) và hình <strong>C</strong> (không khí làm quả bóng phồng căng to ra) đều cho thấy bằng chứng rõ ràng.',
            '<strong>Bước 2 (Loại B):</strong> Lọ thủy tinh đậy nút trong suốt nhìn như trống rỗng vì không khí vô hình — một mình hình B không chứng minh được bên trong có khí.',
            '<strong>Bước 3 (Câu trả lời tiếng Anh chuẩn):</strong> <em>Illustrations A and C show evidence that air is real because air lifts the kite and inflates the balloon.</em>'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm giấy (Paper) mềm nên không phải Solid',
          wrong: 'Thấy giấy uốn cong được nên xếp Paper vào nhóm Liquid hoặc nhóm khác.',
          right: 'Paper vẫn là <strong>Solid</strong> vì nó không chảy (<span class="sci-term">not runny</span>) và không tự đổ theo hình cái cốc như nước.'
        },
        {
          title: 'Nhầm Volume với Mass',
          wrong: 'Định nghĩa <span class="sci-term">volume</span> là độ nặng hay khối lượng của vật.',
          right: '<span class="sci-term">Volume</span> là <strong>lượng không gian vật chiếm chỗ</strong> (<span class="sci-term">amount of space</span>), còn lượng vật chất đo bằng gam là <span class="sci-term">mass</span>.'
        }
      ],
      quickCheck: [
        {
          q: 'Which property is shared by BOTH solids and liquids? (Tính chất nào đúng với CẢ rắn và lỏng?)',
          opts: ['They are always hard', 'Their volume does not change', 'They take the shape of their container', 'They are runny'],
          ans: 1,
          exp: 'Cả rắn và lỏng đều có <strong>thể tích cố định</strong> (<span class="sci-term">volume does not change</span>), không bị nén nhỏ lại được.'
        },
        {
          q: 'What is the scientific name for air slowing down a falling parachute?',
          opts: ['Evaporation', 'Air pressure only', 'Air resistance', 'Condensation'],
          ans: 2,
          exp: 'Khi không khí làm chậm vật chuyển động qua nó, ta gọi đó là <span class="sci-term">air resistance</span> (lực cản không khí).'
        },
        {
          q: 'Which set contains ONLY liquids?',
          opts: ['Milk, engine oil, orange juice', 'Paper, milk, stone', 'Ice, pottery, water', 'Stone, engine oil, glass'],
          ans: 0,
          exp: 'Sữa (<span class="sci-term">milk</span>), dầu máy (<span class="sci-term">engine oil</span>) và nước cam (<span class="sci-term">orange juice</span>) đều là chất lỏng chảy được.'
        }
      ],
      rewardItem: {
        id: 'sci-u5c-l1',
        icon: '🧊',
        name: 'Khối 3 Thể Vật Chất',
        rarity: 'common',
        desc: 'Phân biệt rắn, lỏng, khí chuẩn từng tính chất.'
      }
    },

    /* ================= LESSON 2: 5Cb ================= */
    {
      num: 'Lesson 2',
      name: '5Cb: Air is real! (Mass & Evidence — Khối lượng không khí)',
      pages: 'tr. 32–33',
      thumbImg: 'assets/img/u5c-l2-air-mass.jpg',
      heroImg: 'assets/img/u5c-l2-air-mass.jpg',
      teaser: 'Một quả bóng bơm căng không khí có nặng hơn quả bóng xẹp không Khải? Đặt lên cân điện tử là biết ngay đáp án!',
      core: 'Không khí là vật chất nên có <strong>khối lượng (<span class="sci-term">mass</span>)</strong> đo bằng <strong>gam (<span class="sci-term">grams</span>)</strong> trên <strong>cái cân (<span class="sci-term">balance</span>)</strong>. Một số vật rắn như bọt biển (<span class="sci-term">sponge</span>) hoặc lọ bi có các khe hở chứa đầy không khí.',
      example: 'Bóng bãi biển của Ash trên cân điện tử tăng từ <strong>73.23 g</strong> (xẹp) lên <strong>74.13 g</strong> (bơm căng) → không khí bên trong nặng <strong>0.90 g</strong>! Biết 1 lít khí = <strong>1.22 g</strong>, còn 1 lít nước = <strong>1000 g</strong>.',
      hook: 'Không khí nhẹ hơn nước gần <strong>820 lần</strong> (1 L khí = 1.22 g vs 1 L nước = 1000 g), nhưng đặt lên cân điện tử nhạy vẫn thấy tăng khối lượng rõ rệt — đó là bằng chứng sắt đá rằng <span class="sci-term">air is a real material</span>!',
      hookEn: 'Air is a real material with a small mass measured in grams on a balance. Many solids such as sponges or jars of marbles contain gaps that fill with air, shown by bubbles when squeezed or covered with water.',
      funFact: 'Cầu trượt thoát hiểm trên máy bay có thể bơm đầy không khí và căng cứng chỉ trong 5 giây để hành khách trượt xuống an toàn!',
      historyFact: 'Nếu múc đúng 1 lít nước và 1 lít không khí để cân: nước nặng tới 1000 g, còn không khí chỉ nặng 1.22 g, nhẹ hơn gần 820 lần!',
      whenUsed: 'Khi đề cho số đọc cân điện tử trước/sau khi bơm khí, hỏi thứ tự khối lượng các vật cùng thể tích 1 cm³, hoặc giải thích thí nghiệm bọt biển (Anil) và lọ bi (Chelsea).',
      tts: 'Bài 5Cb: Không khí có thật! Cầu trượt thoát hiểm máy bay bơm căng trong 5 giây nhờ không khí. Khối lượng là lượng vật chất trong vật, đo bằng gam trên cái cân. Bạn Ash cân bóng bãi biển xẹp được 73 phẩy 23 gam, khi bơm căng lên 74 phẩy 13 gam, nặng thêm 0 phẩy 90 gam chính là không khí. Một lít không khí nặng 1 phẩy 22 gam, còn một lít nước nặng 1000 gam. Khi bóp bọt biển dưới nước, bọt khí thoát ra chứng minh lỗ rỗng chứa khí, và ta cần lặp lại quan sát để chắc chắn kết quả.',
      ttsEn: 'Mass is the amount of material in an object, measured in grams using a balance. Ash weighed a flat beach ball at 73.23 grams and an inflated one at 74.13 grams, proving that air has mass. One litre of air has a mass of 1.22 grams, while one litre of water has a mass of 1000 grams.',
      hotspots: [
        {
          x: 13,
          y: 52,
          label: 'Deflated Ball · 73.23 g',
          text: 'Quả bóng bãi biển xẹp của Ash đặt lên cái cân (<span class="sci-term">balance</span>) cho khối lượng ban đầu là <strong>73.23 g</strong>.',
          ttsEn: 'On a balance, Ash measured the deflated beach ball with a mass of 73.23 grams.'
        },
        {
          x: 38,
          y: 58,
          label: 'Inflated Ball · 74.13 g (+0.90 g)',
          text: 'Bóng bơm đầy không khí trĩu nặng xuống (<strong>74.13 g</strong>, nặng thêm <strong>0.90 g</strong>) — chứng minh <span class="sci-term">air</span> có <span class="sci-term">mass</span> thật!',
          ttsEn: 'The inflated ball tilts down at 74.13 grams, proving the air inside has a mass of 0.90 grams.'
        },
        {
          x: 74,
          y: 66,
          label: 'Sponge Bubbles · Bọt biển giấu khí',
          text: 'Bóp miếng bọt biển dưới nước thấy sủi đầy bọt khí (<span class="sci-term">bubbles</span>), chứng tỏ các lỗ rỗng bên trong chứa không khí.',
          ttsEn: 'Squeezing a sponge under water releases air bubbles from the gaps inside the solid sponge.'
        }
      ],
      quickPoints: [
        { icon: '⚖️', title: 'Không khí có khối lượng thật', text: 'Bóng của Ash tăng từ 73.23 g lên 74.13 g khi bơm khí, chứng minh <span class="sci-term">air</span> có <span class="sci-term">mass</span> đo bằng gam.' },
        { icon: '🧽', title: 'Bọt biển & Lọ bi giấu khí', text: 'Bọt biển là chất rắn chứa nhiều lỗ khí; bóp dưới nước hay rót nước vào lọ bi đều thấy bọt khí nổi lên.' },
        { icon: '🔁', title: 'Luôn lặp lại quan sát', text: 'Sau khi dự đoán (<span class="sci-term">predict</span>), nhà khoa học cần lặp lại quan sát để chắc chắn kết quả không bị nhầm lẫn.' }
      ],
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Cân điện tử bóng bãi biển 73.23g và 74.13g"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><ellipse cx="82" cy="84" rx="28" ry="10" fill="var(--sci-part1)" opacity="0.75"/><rect x="34" y="96" width="96" height="40" rx="8" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><rect x="48" y="106" width="68" height="20" rx="4" fill="var(--ink)"/><text x="82" y="121" text-anchor="middle" font-size="13" font-weight="800" fill="var(--surface)">73.23 g</text><text x="82" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Deflated (Xẹp)</text><path d="M142 84 L168 84" stroke="var(--sci-lab)" stroke-width="3" stroke-linecap="round"/><polygon points="168,78 178,84 168,90" fill="var(--sci-lab)"/><circle cx="236" cy="58" r="34" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="2"/><path d="M236 24 A34 34 0 0 1 270 58 L236 58 Z" fill="var(--sci-part1)" opacity="0.55"/><rect x="188" y="96" width="96" height="40" rx="8" fill="var(--surface-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><rect x="202" y="106" width="68" height="20" rx="4" fill="var(--ink)"/><text x="236" y="121" text-anchor="middle" font-size="13" font-weight="800" fill="#4ADE80">74.13 g</text><text x="236" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-lab)">+0.90 g air!</text></svg>',
      points: [
        {
          label: 'Vật bơm căng (Inflatable) & Cầu trượt máy bay (tr. 32)',
          body: 'Cầu trượt thoát hiểm máy bay (<span class="sci-term">escape slide</span>) bơm căng khí chỉ trong khoảng <strong>5 giây</strong> để đủ cứng cho hành khách trượt xuống. Các vật bơm hơi khác: lốp xe (<span class="sci-term">tyre</span>), bóng bãi biển (<span class="sci-term">beach ball</span>), phao bơi (<span class="sci-term">armbands</span>).'
        },
        {
          label: 'Khối lượng không khí (Mass on a Balance)',
          body: '<span class="sci-term">Mass</span> là lượng vật chất trong vật, đo bằng <strong>gam (<span class="sci-term">grams</span>)</strong> bằng <strong>cân (<span class="sci-term">balance</span>)</strong>. Thí nghiệm của Ash: bóng xẹp <strong>73.23 g</strong> → bóng bơm căng <strong>74.13 g</strong>. Chuẩn SGK: <strong>1 L air = 1.22 g</strong>; <strong>1 L water = 1000 g</strong>.'
        },
        {
          label: 'Thứ tự khối lượng cùng thể tích 1 cm³',
          body: 'Xếp từ nhẹ nhất đến nặng nhất: <strong>1 cm³ air</strong> &lt; <strong>1 cm³ sponge</strong> (chất rắn có rất nhiều lỗ khí) &lt; <strong>1 cm³ water</strong> &lt; <strong>1 cm³ steel</strong>.'
        },
        {
          label: 'Bọt biển (Anil) & Lọ bi (Chelsea) — Observation & Predict (tr. 33)',
          body: 'Bọt biển (<span class="sci-term">sponge</span>) là <strong>solid</strong> có lỗ rỗng: ở biển chứa nước, đặt cạnh bồn tắm chứa không khí. Bóp bọt biển dưới nước thấy <strong>bọt khí (<span class="sci-term">bubbles</span>)</strong> thoát ra. Rót nước vào lọ bi, nước chảy xuống khe hở và đẩy khí nổi bọt lên. Cần <strong>lặp lại quan sát (<span class="sci-term">repeat observations</span>)</strong> để chắc chắn kết quả đúng!'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính khối lượng không khí trong vật bơm hơi (Câu 3 tr. 32)',
          problem: 'When does an aeroplane escape slide have the MOST mass: just before it opens, or after it is fully open? Explain.',
          hint: 'So sánh trạng thái chưa có không khí bên trong với trạng thái đã bơm căng đầy không khí.',
          steps: [
            '<strong>Bước 1 (Kết luận):</strong> Cầu trượt có khối lượng lớn nhất <strong>sau khi đã mở căng hoàn toàn</strong> (<em>after it is fully open</em>).',
            '<strong>Bước 2 (Giải thích bản chất):</strong> Khi mở ra, cầu trượt được bơm đầy không khí, và không khí là vật chất nên có khối lượng (<span class="sci-term">air has mass</span>).',
            '<strong>Bước 3 (Câu tiếng Anh mẫu):</strong> <em>It has the most mass after it is fully open because it is filled with air, and air has mass.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Dự đoán (Predict) & Kiểm chứng (Observation) (tr. 33)',
          problem: 'Chelsea pours water into a full jar of marbles. Predict what she will observe and explain why.',
          hint: 'Giữa các viên bi tròn có còn khoảng trống nào không? Nước đi vào sẽ đẩy thứ gì ra?',
          steps: [
            '<strong>Bước 1 (Prediction):</strong> Nước sẽ chảy lọt vào các khe giữa viên bi và ta sẽ thấy <strong>bọt khí (<span class="sci-term">air bubbles</span>)</strong> nổi lên.',
            '<strong>Bước 2 (Lý do):</strong> Dù lọ đầy bi rắn, giữa các viên bi vẫn có khe hở chứa đầy không khí (<span class="sci-term">gaps filled with air</span>). Nước nặng hơn tràn xuống đẩy không khí thoát ra ngoài.',
            '<strong>Bước 3 (Kiểm chứng):</strong> Thực hiện rót nước thật từ từ và lặp lại quan sát (<span class="sci-term">repeat the observation</span>) để kiểm tra dự đoán.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Cho rằng bọt biển là thể khí vì mềm và nén được',
          wrong: 'Thấy bóp bọt biển xẹp nhỏ lại được nên nói <span class="sci-term">sponge</span> là chất khí.',
          right: 'Bọt biển là <strong>chất rắn (<span class="sci-term">solid</span>)</strong> có vô số lỗ rỗng chứa khí; khi bóp là ta đẩy không khí ra khỏi lỗ chứ bản thân sợi bọt biển rắn không bị nén mất thể tích.'
        },
        {
          title: 'Quên bước lặp lại đo đạc (Repeat observations)',
          wrong: 'Thấy hiện tượng lạ 1 lần (như Anil thấy bọt khí) là kết luận ngay mà không thử lại.',
          right: 'Khoa học luôn yêu cầu <strong>lặp lại quan sát (<span class="sci-term">repeat observations</span>)</strong> để đảm bảo kết quả không phải do nhầm lẫn.'
        }
      ],
      quickCheck: [
        {
          q: 'Ash measures a deflated beach ball (73.23 g) and then inflates it (74.13 g). What is the mass of the air inside?',
          opts: ['0.90 g', '1.22 g', '73.23 g', '147.36 g'],
          ans: 0,
          exp: 'Khối lượng không khí bơm thêm = 74.13 − 73.23 = <strong>0.90 g</strong>, chứng tỏ không khí có khối lượng.'
        },
        {
          q: 'Which list is in order from LEAST mass to MOST mass (for 1 cm³ of each)?',
          opts: ['air, water, sponge, steel', 'air, sponge, water, steel', 'sponge, air, water, steel', 'steel, water, sponge, air'],
          ans: 1,
          exp: '1 cm³ khí nhẹ nhất → bọt biển (nhiều lỗ khí) → nước → thép nặng nhất.'
        },
        {
          q: 'When a dry sea sponge is sitting on the side of a bath, what are its holes full of?',
          opts: ['Nothing at all', 'Sea water', 'Air', 'Solid rock'],
          ans: 2,
          exp: 'Ở ngoài cạn cạnh bồn tắm, các lỗ rỗng trong bọt biển chứa đầy <strong>không khí (<span class="sci-term">air</span>)</strong>.'
        }
      ],
      rewardItem: {
        id: 'sci-u5c-l2',
        icon: '⚖️',
        name: 'Chiếc Cân Không Khí',
        rarity: 'common',
        desc: 'Chứng minh không khí có khối lượng thật bằng cân bóng.'
      }
    },

    /* ================= LESSON 3: 5Cc ================= */
    {
      num: 'Lesson 3',
      name: '5Cc: Air spaces, Different gases & Lighting (Đất xốp & Các chất khí)',
      pages: 'tr. 34–36',
      thumbImg: 'assets/img/u5c-l3-air-spaces-gases.jpg',
      heroImg: 'assets/img/u5c-l3-air-spaces-gases.jpg',
      teaser: 'Giun đất thở thế nào dưới đất, và sao đèn biển hiệu lại sáng đỏ xanh? Soi ngay bí mật hỗn hợp khí!',
      core: 'Đất có các khoảng trống chứa khí (<span class="sci-term">air spaces</span>) cho giun thở: đất cát (<span class="sci-term">sandy soil</span>) nhiều khe khí hơn đất sét (<span class="sci-term">clay soil</span>). Không khí là hỗn hợp nhiều chất khí có công dụng riêng: <span class="sci-term">nitrogen</span>, <span class="sci-term">oxygen</span>, <span class="sci-term">carbon dioxide</span>, <span class="sci-term">helium</span> và nhóm khí chiếu sáng <span class="sci-term">argon</span>, <span class="sci-term">neon</span>, <span class="sci-term">xenon</span>.',
      example: 'Đổ nước vào 2 cốc đất cát và đất sét bằng nhau → đất cát thấm nhiều nước và sủi nhiều bọt hơn. Trong chiếu sáng: <strong>argon</strong> bảo vệ dây tóc bóng đèn, <strong>neon</strong> phát sáng đỏ, <strong>xenon</strong> làm đèn pha ô tô siêu sáng.',
      hook: 'Mọi thứ chiếm chỗ đều gọi là <strong>vật chất (<span class="sci-term">matter</span>)</strong> với 3 thể (<span class="sci-term">states of matter</span>). Không khí không chỉ là 1 chất duy nhất mà là <strong>hỗn hợp nhiều khí vô hình</strong>, mỗi khí giữ 1 nhiệm vụ kỳ diệu!',
      hookEn: 'Matter exists in three states: solid, liquid and gas. Air is a mixture of gases—mostly nitrogen, plus oxygen, carbon dioxide, helium, and noble gases like argon, neon and xenon used in lighting.',
      funFact: 'Nhà khoa học Joseph Priestley đã phát minh ra nước ngọt có ga từ tận năm 1772 bằng cách hòa khí carbon dioxide vào nước!',
      historyFact: 'Nhà hóa học William Ramsay (1852–1916) đặt ra lý thuyết khoa học rồi khám phá ra cả 4 khí hiếm Argon, Neon, Krypton và Xenon!',
      whenUsed: 'Khi thiết kế thí nghiệm đo lượng khí trong đất (fair test), kể tên 3 thể vật chất, hoặc ghép đúng từng chất khí với công dụng thực tế (nước ngọt, bóng bay, bệnh viện, đèn chiếu sáng).',
      tts: 'Bài 5Cc: Khoảng trống không khí và các chất khí khác nhau. Đất cát tơi xốp có nhiều khoảng trống chứa khí hơn đất sét, giúp giun và sinh vật đất hô hấp. Để đo lượng khí trong đất công bằng, ta lấy thể tích đất bằng nhau, rót nước vào và đo lượng nước thấm xuống thế chỗ khí. Không khí là hỗn hợp khí gồm chủ yếu là nitơ, oxy cho hô hấp và bệnh viện, cacbonic tạo bọt nước ngọt có ga, heli bơm bóng bay bay lên. Nhà khoa học William Ramsay đã tìm ra khí hiếm neon phát sáng đỏ, argon bảo vệ dây tóc bóng đèn và xenon cho đèn pha ô tô siêu sáng.',
      ttsEn: 'Sandy soils have more air spaces than clay soils, which helps worms breathe. Air is a mixture of different gases: mostly nitrogen, oxygen for breathing, carbon dioxide in fizzy drinks, and helium in balloons. William Ramsay discovered neon, argon, krypton and xenon, which are now used in glowing signs, light bulbs and bright car headlights.',
      hotspots: [
        {
          x: 24,
          y: 66,
          label: 'Soil Air Spaces · Khe khí trong đất',
          text: 'Rót nước vào đất cát (<span class="sci-term">sandy soil</span>) thấy sủi nhiều bọt khí hơn đất sét vì đất cát có nhiều <span class="sci-term">air spaces</span> cho giun thở!',
          ttsEn: 'Sandy soil has more air spaces than clay soil, releasing many bubbles when water is poured in.'
        },
        {
          x: 64,
          y: 66,
          label: 'Neon & Argon · Biển hiệu & Bóng đèn',
          text: 'Khí <span class="sci-term">neon</span> phát ánh sáng đỏ rực trong biển hiệu, <span class="sci-term">argon</span> bảo vệ dây tóc bóng đèn, còn <span class="sci-term">xenon</span> làm đèn pha ô tô siêu sáng.',
          ttsEn: 'Neon glows red in signs, argon protects light bulb wires, and xenon makes bright car headlights.'
        },
        {
          x: 75,
          y: 24,
          label: 'Helium · Bóng bay nổi lên',
          text: '<span class="sci-term">Helium</span> là chất khí cực nhẹ giúp bóng bay bay lên cao (còn khí nhiều nhất trong không khí là <span class="sci-term">nitrogen</span>!).',
          ttsEn: 'Light helium gas makes party balloons float, while nitrogen makes up most of the air.'
        },
        {
          x: 88,
          y: 68,
          label: 'Carbon Dioxide · Nước ngọt có ga',
          text: '<span class="sci-term">Carbon dioxide</span> hòa trong nước tạo bọt sủi cho nước ngọt có ga (do Joseph Priestley phát minh năm 1772).',
          ttsEn: 'Carbon dioxide makes the bubbles in fizzy drinks.'
        }
      ],
      quickPoints: [
        { icon: '🪱', title: 'Đất cát nhiều khe khí hơn đất sét', text: '<span class="sci-term">Sandy soil</span> hạt thô nên nhiều <span class="sci-term">air spaces</span> giúp giun dễ thở; rót nước vào sẽ thấy nhiều bọt khí nổi lên.' },
        { icon: '🌬️', title: 'Không khí là hỗn hợp khí vô hình', text: 'Không khí gồm nhiều nhất là <span class="sci-term">nitrogen</span>, kèm <span class="sci-term">oxygen</span>, <span class="sci-term">carbon dioxide</span>, <span class="sci-term">helium</span> và các khí hiếm.' },
        { icon: '💡', title: 'Bộ 3 khí chiếu sáng của Ramsay', text: '<span class="sci-term">Argon</span> bảo vệ dây tóc đèn, <span class="sci-term">neon</span> sáng đỏ biển hiệu, còn <span class="sci-term">xenon</span> làm đèn pha ô tô rất sáng.' }
      ],
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Hỗn hợp khí trong không khí và đèn khí hiếm"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="18" y="22" width="132" height="114" rx="10" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="84" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Air Mixture</text><rect x="30" y="52" width="108" height="18" rx="5" fill="var(--sci-part1)"/><text x="84" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">Nitrogen (Most)</text><rect x="30" y="76" width="76" height="18" rx="5" fill="var(--sci-part2)"/><text x="68" y="89" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">Oxygen</text><rect x="30" y="100" width="96" height="18" rx="5" fill="var(--sci-lab)"/><text x="78" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">CO₂ · He · Ar · Ne</text><rect x="164" y="22" width="138" height="114" rx="10" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><text x="233" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Lighting Gases</text><circle cx="192" cy="76" r="14" fill="#EF4444" opacity="0.85"/><text x="192" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Neon</text><circle cx="234" cy="76" r="14" fill="#3B82F6" opacity="0.85"/><text x="234" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Argon</text><circle cx="276" cy="76" r="14" fill="#FBBF24" opacity="0.9"/><text x="276" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Xenon</text><text x="160" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Sandy soil = more air spaces · William Ramsay (1852–1916)</text></svg>',
      points: [
        {
          label: 'Khoảng trống không khí trong đất (Air spaces in soil — tr. 34)',
          body: 'Giun đất (<span class="sci-term">worms</span>) cần không khí trong đất để thở. <strong>Đất cát (<span class="sci-term">sandy soil</span>)</strong> có hạt thô nên có <strong>rất nhiều khoảng trống khí</strong> (nhiều động vật đất hơn); <strong>đất sét (<span class="sci-term">clay soil</span>)</strong> kết chặt nên có rất ít khe khí. Cách đo công bằng (<span class="sci-term">fair test</span>): dùng lượng đất bằng nhau, rót nước từ ống đong và đo thể tích nước thấm vào (lặp lại để chắc chắn).'
        },
        {
          label: 'Vật chất (Matter) & 3 Thể của vật chất (tr. 35)',
          body: 'Mọi thứ chiếm chỗ trong không gian gọi là <strong>vật chất (<span class="sci-term">matter</span>)</strong>. Đất chứa đủ cả 3 thể (<span class="sci-term">states of matter</span>): hạt đất (<span class="sci-term">solids</span>), nước (<span class="sci-term">liquid</span>) và không khí (<span class="sci-term">gases</span>).'
        },
        {
          label: 'Các khí quen thuộc trong không khí (tr. 35)',
          body: '<span class="sci-term">Nitrogen</span> chiếm phần lớn nhất. <span class="sci-term">Oxygen</span> giúp động vật hô hấp và dùng trong bệnh viện. <span class="sci-term">Carbon dioxide</span> tạo bọt nước ngọt có ga (Joseph Priestley phát minh năm 1772). <span class="sci-term">Helium</span> rất nhẹ dùng bơm bóng bay nổi lên. Điểm giống nhau: đều là khí <strong>không màu, vô hình</strong>.'
        },
        {
          label: 'William Ramsay & Khí chiếu sáng (Lighting — tr. 36)',
          body: 'William Ramsay đặt ra lý thuyết (<span class="sci-term">theory</span>) và phát hiện 4 khí hiếm: <strong><span class="sci-term">argon</span></strong> (nạp bóng đèn dây tóc để ngăn oxy làm đứt dây; pha thủy ngân phát sáng xanh dương), <strong><span class="sci-term">neon</span></strong> (biển hiệu phát sáng đỏ), <strong><span class="sci-term">krypton</span></strong> và <strong><span class="sci-term">xenon</span></strong> (đọc <em>zen-on</em>, dùng cho đèn pha ô tô rất sáng).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Lập kế hoạch Fair Test đo không khí trong đất (tr. 34)',
          problem: 'How would you carry out a fair test to find out whether sandy soil or clay soil contains more air spaces?',
          hint: 'Giữ yếu tố nào giống nhau? Thay đổi yếu tố nào? Đo đại lượng gì bằng ống đong (measuring cylinder)?',
          steps: [
            '<strong>Bước 1 (Giữ cố định — Fair test):</strong> Lấy cùng một thể tích (ví dụ 100 cm³) đất cát và đất sét cho vào 2 cốc giống hệt nhau.',
            '<strong>Bước 2 (Đo thể tích nước thế chỗ khí):</strong> Dùng ống đong (<span class="sci-term">measuring cylinder</span>) rót nước từ từ cho đến khi nước vừa ngập mặt đất. Ghi lại thể tích nước đã đổ vào (thể tích nước thấm vào chính bằng thể tích khe khí).',
            '<strong>Bước 3 (Lặp lại &amp; Kết luận):</strong> Lặp lại phép đo để chắc chắn; đất cát thấm nhiều nước hơn → đất cát có nhiều <span class="sci-term">air spaces</span> hơn.'
          ]
        },
        {
          type: 'Dạng 2 · Nhận diện khí chiếu sáng (Câu 2–3 tr. 36)',
          problem: 'In a glowing hotel sign, tube A glows red and tube B glows blue. Which gases are inside tubes A and B, and why is argon used in ordinary light bulbs?',
          hint: 'Nhớ cặp màu: Đỏ = Neon · Xanh dương = Argon + mercury · Bảo vệ dây tóc = Argon!',
          steps: [
            '<strong>Bước 1 (Tube A &amp; B):</strong> Ống A phát sáng đỏ chứa <strong><span class="sci-term">neon</span></strong>; ống B phát sáng xanh dương chứa <strong><span class="sci-term">argon</span></strong> (trộn ít thủy ngân — <em>mercury</em>).',
            '<strong>Bước 2 (Light bulbs):</strong> Bóng đèn dây tóc nạp <strong><span class="sci-term">argon</span></strong> để ngăn <span class="sci-term">oxygen</span> tiếp xúc với dây tóc đang nóng sáng (nếu gặp oxy dây tóc sẽ đứt ngay).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm Oxygen chiếm nhiều nhất trong không khí',
          wrong: 'Nghĩ rằng vì ta thở oxy nên <span class="sci-term">oxygen</span> là khí chiếm nhiều nhất trong không khí.',
          right: '<strong><span class="sci-term">Nitrogen</span></strong> mới là khí chiếm phần lớn nhất trong không khí (tr. 36: <em>Most of the air is nitrogen gas</em>).'
        },
        {
          title: 'Nhầm công dụng của Helium và Carbon dioxide',
          wrong: 'Nói bóng bay bay lên nhờ bơm khí <span class="sci-term">carbon dioxide</span> hoặc nước ngọt có ga dùng <span class="sci-term">helium</span>.',
          right: '<strong>Helium</strong> nhẹ hơn không khí nên làm bóng bay nổi lên; <strong>Carbon dioxide</strong> tạo bọt sủi trong nước ngọt có ga (<span class="sci-term">fizzy drinks / lemonade</span>).'
        }
      ],
      quickCheck: [
        {
          q: 'Why would you expect to find MORE earthworms in sandy soil than in clay soil?',
          opts: ['Sandy soil is heavier', 'Sandy soil has more air spaces for worms to breathe', 'Clay soil has too much helium', 'Sandy soil contains no solids'],
          ans: 1,
          exp: 'Đất cát (<span class="sci-term">sandy soil</span>) có nhiều khoảng trống chứa không khí (<span class="sci-term">air spaces</span>) hơn giúp giun hô hấp dễ dàng.'
        },
        {
          q: 'Which gas is put inside ordinary light bulbs to stop oxygen from breaking the glowing wire?',
          opts: ['Carbon dioxide', 'Helium', 'Argon', 'Natural gas'],
          ans: 2,
          exp: '<span class="sci-term">Argon</span> được nạp vào bóng đèn sợi đốt để ngăn khí oxy làm cháy đứt dây tóc phát sáng.'
        },
        {
          q: 'What are the three states of matter?',
          opts: ['Air, water and soil', 'Solid, liquid and gas', 'Oxygen, nitrogen and helium', 'Hard, runny and invisible'],
          ans: 1,
          exp: 'Ba thể của vật chất (<span class="sci-term">states of matter</span>) là <strong>solid</strong> (rắn), <strong>liquid</strong> (lỏng) và <strong>gas</strong> (khí).'
        }
      ],
      rewardItem: {
        id: 'sci-u5c-l3',
        icon: '💡',
        name: 'Bóng Đèn Khí Hiếm',
        rarity: 'common',
        desc: 'Nhận diện Nitơ, Oxy, Heli, CO₂ và khí đèn Neon.'
      }
    },

    /* ================= LESSON 4: 5Cd ================= */
    {
      num: 'Lesson 4',
      name: '5Cd: Evaporation, Smelly gases & Detecting gases (Bay hơi & Mùi khí)',
      pages: 'tr. 37–39',
      thumbImg: 'assets/img/u5c-l4-diffusion-evap.jpg',
      heroImg: 'assets/img/u5c-l4-diffusion-evap.jpg',
      teaser: 'Vì sao đứng cuối lớp vẫn ngửi thấy mùi nước hoa từ đầu lớp, và sao khí gas nấu ăn lại có mùi hăng?',
      core: '<strong>Sự bay hơi (<span class="sci-term">evaporation</span>)</strong> là quá trình chất lỏng chuyển thành chất khí (nước → <span class="sci-term">water vapour</span>). Chất khí có mùi tự lan tỏa khắp không gian (<span class="sci-term">spread out</span>). Khí nguy hiểm không màu không mùi như <span class="sci-term">carbon monoxide</span> và <span class="sci-term">natural gas</span> cần thiết bị phát hiện hoặc thêm mùi cảnh báo.',
      example: 'Ao nước ở Shropshire khô cạn mùa hè 1976 do bay hơi. Thầy Mr Hamilton xịt <span class="sci-term">aftershave</span>: thứ tự ngửi thấy mùi là <strong>Jody → Harry → Dina → Megan → Bill</strong>. Khí <strong>bromine</strong> màu nâu lan kín bình.',
      hook: 'Tại sao ta ngửi được mùi nước hoa hay bể bơi từ xa? Vì chất lỏng <strong>bay hơi (<span class="sci-term">evaporates</span>)</strong> thành khí có mùi và <strong>lan tỏa (<span class="sci-term">spreads</span>)</strong> khắp phòng để đi vào mũi ta!',
      hookEn: 'Evaporation is when a liquid turns into a gas (water becomes water vapour). Gases spread out to fill containers, which is how smells travel and why safety smells or detectors are needed for dangerous invisible gases.',
      funFact: 'Một số loài hoa nhiệt đới còn cố tình tỏa mùi thịt thối bay lan trong không khí để dụ ruồi bay tới giúp hoa thụ phấn!',
      historyFact: 'Sau thảm họa nổ mỏ than Senghenydd năm 1913 ở xứ Wales (436 thợ mỏ thiệt mạng), người ta bắt buộc thêm mùi vào khí gas để báo rò rỉ!',
      whenUsed: 'Khi giải thích quần áo khô/ao cạn, chỉ ra lỗi unfair test của Lucy, sắp xếp thứ tự người ngửi mùi trong lớp học, hoặc nêu cách phòng tránh khí CO &amp; khí gas rò rỉ.',
      tts: 'Bài 5Cd: Sự bay hơi, chất khí có mùi và phát hiện khí nguy hiểm. Khi chất lỏng chuyển thành khí gọi là sự bay hơi, ví dụ nước lỏng biến thành hơi nước làm ao cạn và quần áo khô. Lượng nước càng nhiều bay hơi càng lâu, nhưng thí nghiệm của Lucy không công bằng vì hai vật chứa có độ rộng miệng khác nhau. Ta ngửi được chất lỏng vì nó bay hơi rồi khí mùi lan tỏa dần từ gần tới xa, như học sinh Jody ngửi thấy mùi nước hoa của thầy Hamilton trước Bill, hay khí brom màu nâu lan khắp bình. Khí cacbon monoxit gây độc và khí thiên nhiên dễ nổ đều vô hình không mùi, nên thợ mỏ xưa dùng chim hoàng yến, nhà hiện đại dùng máy báo CO và khí gas được thêm chất tạo mùi để dễ phát hiện rò rỉ.',
      ttsEn: 'Evaporation happens when a liquid turns into a gas, such as liquid water turning into invisible water vapour. We smell liquids when they evaporate and the smelly gas spreads through the air, just like brown bromine gas filling a flask. Carbon monoxide is poisonous and natural gas can explode, so detectors are used and a smell is added to natural gas to warn of leaks.',
      hotspots: [
        {
          x: 26,
          y: 72,
          label: 'Evaporation · Vũng nước bay hơi',
          text: 'Nước lỏng chuyển thành hơi nước (<span class="sci-term">water vapour</span>) làm vũng nước khô cạn dưới ánh nắng.',
          ttsEn: 'Evaporation is when liquid water turns into invisible water vapour under the sun.'
        },
        {
          x: 28,
          y: 44,
          label: 'Water Vapour · Hơi nước bay lên',
          text: 'Lượng nước càng nhiều bay hơi càng lâu. Nhớ bẫy Lucy: thí nghiệm công bằng phải dùng 2 cốc cùng độ rộng miệng!',
          ttsEn: 'Liquid water turns into water vapour gas and spreads into the air.'
        },
        {
          x: 60,
          y: 66,
          label: 'Smelly Gases · Nước hoa bay hơi',
          text: 'Chất lỏng thơm bay hơi thành khí có mùi rồi <span class="sci-term">spread out</span> lan tỏa khắp phòng (Jody ngửi đầu tiên, Bill ngửi sau cùng).',
          ttsEn: 'Perfume evaporates into a smelly gas that spreads through the room.'
        },
        {
          x: 82,
          y: 46,
          label: 'Detecting Gases · Cảnh báo CO & Gas',
          text: '<span class="sci-term">Carbon monoxide</span> là khí độc cần máy báo; <span class="sci-term">natural gas</span> dễ nổ nên được thêm mùi hăng để phát hiện rò rỉ.',
          ttsEn: 'Carbon monoxide needs alarms, while a smell is added to natural gas to warn of leaks.'
        }
      ],
      quickPoints: [
        { icon: '☀️', title: 'Bay hơi & Bài học Fair Test', text: '<span class="sci-term">Evaporation</span> biến nước lỏng thành <span class="sci-term">water vapour</span>; thử lượng nước nào khô nhanh hơn phải dùng 2 cốc giống hệt nhau.' },
        { icon: '🌸', title: 'Mùi hương lan từ gần tới xa', text: 'Chất lỏng bay hơi rồi khí mùi <span class="sci-term">spread</span> khắp phòng theo thứ tự gần đến xa: Jody → Harry → Dina → Megan → Bill.' },
        { icon: '🚨', title: 'Nhớ rạch ròi 2 khí nguy hiểm', text: '<span class="sci-term">Carbon monoxide</span> gây độc cần đầu báo CO; <span class="sci-term">natural gas</span> dễ nổ nên phải pha thêm mùi báo rò rỉ.' }
      ],
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Bay hơi và khuếch tán mùi từ gần tới xa"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="18" y="24" width="126" height="108" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.5"/><ellipse cx="81" cy="108" rx="44" ry="12" fill="var(--sci-part1)" opacity="0.75"/><path d="M58 94 Q52 78 60 64" fill="none" stroke="var(--sci-part1)" stroke-width="2.5" stroke-dasharray="4 3"/><path d="M81 92 Q75 74 83 58" fill="none" stroke="var(--sci-part1)" stroke-width="2.5" stroke-dasharray="4 3"/><path d="M104 94 Q98 78 106 64" fill="none" stroke="var(--sci-part1)" stroke-width="2.5" stroke-dasharray="4 3"/><text x="81" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Evaporation</text><rect x="158" y="24" width="144" height="108" rx="10" fill="var(--sci-exam-soft)" stroke="var(--sci-exam)" stroke-width="1.5"/><text x="230" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Smelly Gas Spreads</text><circle cx="276" cy="86" r="12" fill="var(--sci-exam)"/><text x="276" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Mr H</text><circle cx="242" cy="86" r="9" fill="var(--sci-part2)"/><text x="242" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Jody 1st</text><circle cx="182" cy="86" r="9" fill="var(--muted)"/><text x="182" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Bill Last</text><path d="M262 86 C235 62, 210 62, 194 82" fill="none" stroke="var(--sci-exam)" stroke-width="2" stroke-dasharray="4 3"/><text x="160" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Water → Water vapour · CO (poisonous) · Natural gas (+smell)</text></svg>',
      points: [
        {
          label: 'Sự bay hơi (Evaporation & Water vapour — tr. 37)',
          body: '<span class="sci-term">Evaporation</span> là khi chất lỏng chuyển thành khí: nước lỏng biến thành <strong>hơi nước (<span class="sci-term">water vapour</span>)</strong> làm khô vũng nước (vài giờ), quần áo ướt và cả ao Shropshire năm 1976 (nhiều tháng). Lượng nước càng lớn bay hơi càng lâu.'
        },
        {
          label: 'Lỗi thí nghiệm của Lucy (Evaluating a Fair Test — tr. 37)',
          body: 'Lucy muốn so sánh 2 thể tích nước khác nhau nhưng lại dùng <strong>chậu miệng rộng</strong> cho lượng nước nhiều và <strong>cốc miệng hẹp</strong> cho lượng nước ít → <strong>KHÔNG phải <span class="sci-term">fair test</span></strong> vì đã thay đổi 2 yếu tố cùng lúc (thể tích &amp; độ rộng mặt thoáng)!'
        },
        {
          label: 'Chất khí có mùi & Khuếch tán (Smelly gases — tr. 38)',
          body: 'Mùi thơm/hôi (bể bơi, hoa mùi thịt thối dụ ruồi thụ phấn, nước hoa <span class="sci-term">aftershave</span>) do chất lỏng bay hơi thành khí lan tỏa đều vào không khí. Ở lớp thầy Mr Hamilton, khí lan từ gần tới xa: <strong>Jody → Harry → Dina → Megan → Bill</strong>. Khí <strong><span class="sci-term">bromine</span></strong> độc, màu nâu đỏ nhìn thấy rõ cách khí lan kín bình chứa.'
        },
        {
          label: 'Phát hiện khí nguy hiểm (Detecting gases — tr. 39)',
          body: '<strong><span class="sci-term">Carbon monoxide</span></strong> (CO): khí độc vô hình, không mùi sinh ra trong mỏ than hoặc bếp/lò gas bảo trì kém → thợ mỏ xưa mang chim hoàng yến (<span class="sci-term">canary</span>), nay dùng đầu báo CO đổi màu cam sang đen. <strong><span class="sci-term">Natural gas</span></strong>: dễ nổ (thảm họa Senghenydd 1913 ở Wales làm 436 thợ mỏ thiệt mạng) → ngày nay được <strong>thêm mùi đặc trưng</strong> để dễ phát hiện rò rỉ.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đánh giá Fair Test (Thí nghiệm của Lucy tr. 37)',
          problem: 'Lucy tested two different volumes of water to see which evaporated faster, using a wide bowl for the larger volume and a narrow glass for the smaller volume. Both dried in the same time. Why was this not a fair test?',
          hint: 'Nhớ định nghĩa fair test: chỉ được thay đổi DUY NHẤT 1 yếu tố (only one factor changed)!',
          steps: [
            '<strong>Bước 1 (Chỉ lỗi):</strong> Cô bé đã thay đổi <strong>hai yếu tố</strong> cùng lúc: thể tích nước và hình dạng/độ rộng miệng vật chứa (<span class="sci-term">surface area / container shape</span>).',
            '<strong>Bước 2 (Cách sửa):</strong> Muốn công bằng, phải dùng <strong>hai chiếc cốc giống hệt nhau</strong> đặt cạnh nhau cùng chỗ nắng gió, chỉ khác lượng nước ban đầu.'
          ]
        },
        {
          type: 'Dạng 2 · An toàn với khí độc & khí dễ nổ (Câu 1–3 tr. 39)',
          problem: 'Why are carbon monoxide and natural gas dangerous, and why does natural gas now have a smell added to it?',
          hint: 'Tách rõ 2 loại nguy hiểm: độc (poisonous) vs cháy nổ (explode), và nhớ điểm chung là cả hai đều vô hình, không mùi tự nhiên.',
          steps: [
            '<strong>Bước 1 (Carbon monoxide):</strong> Gây độc chết người (<span class="sci-term">poisonous</span>) nhưng vô hình, không mùi; có thể sinh ra từ bếp/lò gas bảo trì kém.',
            '<strong>Bước 2 (Natural gas):</strong> Có thể gây nổ dữ dội (<span class="sci-term">can explode</span>) khi gặp tia lửa.',
            '<strong>Bước 3 (Thêm mùi):</strong> Thêm mùi vào <span class="sci-term">natural gas</span> giúp mọi người ngửi thấy ngay khi đường ống bị rò rỉ (<span class="sci-term">detect a leak</span>) để tránh nổ.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm lẫn tác hại của Carbon monoxide và Natural gas',
          wrong: 'Viết rằng <span class="sci-term">carbon monoxide</span> dễ phát nổ còn <span class="sci-term">natural gas</span> là khí độc dùng chim hoàng yến phát hiện.',
          right: '<strong>Carbon monoxide</strong> = khí ĐỘC (<span class="sci-term">poisonous</span>, chim hoàng yến &amp; đầu báo CO); <strong>Natural gas</strong> = khí DỄ NỔ (<span class="sci-term">explosive</span>, thêm mùi báo rò rỉ).'
        },
        {
          title: 'Nghĩ rằng chất khí có mùi đứng yên một chỗ',
          wrong: 'Nghĩ Bill và Jody trong lớp học sẽ ngửi thấy mùi nước hoa cùng một lúc.',
          right: 'Khí cần thời gian để <strong>lan tỏa (<span class="sci-term">spread</span>)</strong> qua không khí, nên người đứng gần nhất (<strong>Jody</strong>) ngửi thấy đầu tiên, người xa nhất (<strong>Bill</strong>) ngửi thấy sau cùng.'
        }
      ],
      quickCheck: [
        {
          q: 'What does liquid water turn into when it evaporates?',
          opts: ['Ice', 'Water vapour', 'Carbon dioxide', 'Bromine'],
          ans: 1,
          exp: 'Khi bay hơi (<span class="sci-term">evaporates</span>), nước lỏng chuyển thành thể khí gọi là <strong>hơi nước (<span class="sci-term">water vapour</span>)</strong>.'
        },
        {
          q: 'Why does natural gas piped into homes now have a strong smell added to it?',
          opts: ['To make food taste better', 'So people can tell immediately if there is a dangerous leak', 'To stop evaporation', 'To turn it into a liquid'],
          ans: 1,
          exp: 'Khí thiên nhiên tự nhiên không màu, không mùi và dễ nổ nên phải <strong>thêm mùi</strong> để con người phát hiện rò rỉ kịp thời.'
        },
        {
          q: 'In Mr Hamilton’s classroom, who smells the aftershave LAST?',
          opts: ['Jody (closest)', 'Harry', 'Dina', 'Bill (furthest away)'],
          ans: 3,
          exp: '<strong>Bill</strong> ngồi xa thầy nhất nên khí có mùi mất nhiều thời gian nhất để lan tỏa tới mũi bạn.'
        }
      ],
      rewardItem: {
        id: 'sci-u5c-l4',
        icon: '🌸',
        name: 'Lọ Hương Khuếch Tán',
        rarity: 'common',
        desc: 'Giải thích mùi hương lan khắp phòng và sự bay hơi.'
      }
    },

    /* ================= LESSON 5: 5Ce ================= */
    {
      num: 'Lesson 5',
      name: '5Ce: States matter (Squashing, Flowing & Shape — Nén, Chảy & Hình dạng)',
      pages: 'tr. 40–41',
      thumbImg: 'assets/img/u5c-l5-squashing.jpg',
      heroImg: 'assets/img/u5c-l5-squashing.jpg',
      teaser: 'Sao bình thợ lặn nhỏ gọn chứa đủ khí thở 1 giờ, còn tay máy xúc lại phải dùng chất lỏng thay vì khí?',
      core: 'Bảng 3 tiêu chí vàng phân biệt 3 thể vật chất: <strong>Nén được (<span class="sci-term">squashed</span>)</strong> chỉ có Gas; <strong>Chảy được (<span class="sci-term">flow</span>)</strong> &amp; <strong>Đổi hình theo vật chứa</strong> có cả Liquid và Gas; còn <strong>Solid</strong> không nén, không chảy và giữ nguyên hình dạng.',
      example: 'Bình khí thợ lặn (<span class="sci-term">diver’s tank</span>) nén được lượng không khí đủ thở 1 giờ; cánh tay máy xúc (<span class="sci-term">digger</span>) dùng chất lỏng không nén được; ống dẫn khí thiên nhiên uốn quanh góc cua nhờ khí dễ đổi hình dạng.',
      hook: 'Chỉ cần nhớ <strong>3 cột dấu ✅ / ❌</strong> của Unit 5Ce (Nén · Chảy · Đổi hình) là Khải giải sạch mọi câu so sánh rắn – lỏng – khí trong đề thi!',
      hookEn: 'Only gases can be squashed to change volume (as in a diver’s tank). Both liquids and gases can flow and change shape to fit containers or pipes, while solids keep a fixed shape, fixed volume and do not flow.',
      funFact: 'Một chiếc bình thợ lặn nhỏ bằng ba lô học sinh có thể nén chặt lượng không khí đủ cho thợ lặn thở thoải mái suốt 1 tiếng dưới biển!',
      historyFact: 'Các đường ống dẫn khí thiên nhiên chạy ngầm hàng trăm cây số uốn lượn quanh góc cua, và luôn phải kiểm tra kín rò rỉ thật kỹ trước khi chôn!',
      whenUsed: 'Khi điền bảng dấu tick/cross (Câu 7 tr. 41), chọn chất nén được (Câu 3 tr. 40), mô tả chuyện xảy ra khi vỡ lọ chứa khí nâu &amp; lỏng xanh (Câu 4 tr. 41) hoặc giải thích ống dẫn khí/máy xúc.',
      tts: 'Bài 5Ce: So sánh sự khác biệt giữa ba thể của vật chất. Về khả năng nén, chỉ có chất khí nén được dễ dàng để chiếm thể tích nhỏ hơn, ví dụ bình khí của thợ lặn; chất rắn và chất lỏng không nén được nên cánh tay thủy lực của máy xúc chứa chất lỏng đẩy đầu này thì đầu kia đẩy ra. Về khả năng chảy và đổi hình dạng, chất khí chảy rất dễ và lan khắp không gian, chất lỏng chảy xuống theo hình vật chứa như dung nham núi lửa và nước chanh rót ra cốc, còn chất rắn giữ hình dạng cố định và không chảy.',
      ttsEn: 'Each state of matter has a different set of properties. Gases can be squashed easily into a smaller volume, like air in a diver’s tank, whereas liquids and solids cannot be squashed. Both gases and liquids flow and take the shape of their containers, while solids keep a fixed shape and do not flow.',
      hotspots: [
        {
          x: 25,
          y: 56,
          label: 'Solid · Không nén, không chảy (✗ ✗ ✗)',
          text: 'Chất rắn giữ dáng cứng, không nén nhỏ và không chảy qua đường ống uốn cong được.',
          ttsEn: 'Solids keep a fixed shape and cannot be squashed or flow through curved pipes.'
        },
        {
          x: 50,
          y: 56,
          label: 'Liquid · Không nén, nhưng chảy (✗ ✓ ✓)',
          text: 'Chất lỏng chảy và đổi hình theo vật chứa, nhưng <strong>không nén được</strong> nên dùng làm cánh tay thủy lực máy xúc cực khỏe!',
          ttsEn: 'Liquids flow and take the shape of containers, but cannot be squashed, making them ideal for digger arms.'
        },
        {
          x: 75,
          y: 68,
          label: 'Gas · Chỉ Gas nén được (✓ ✓ ✓)',
          text: 'Chỉ <span class="sci-term">gases</span> mới nén nhỏ thể tích dễ dàng (<span class="sci-term">squashed</span>) như bình khí thợ lặn, đồng thời chảy lan mọi hướng!',
          ttsEn: 'Only gases can be squashed easily into a smaller volume, like air inside a diver tank.'
        }
      ],
      quickPoints: [
        { icon: '🤿', title: 'Chỉ chất khí nén giảm thể tích', text: 'Bình khí thợ lặn tận dụng khí nén được (<span class="sci-term">squashed</span>); cánh tay máy xúc dùng chất lỏng vì lỏng không bị nén lún.' },
        { icon: '🌊', title: 'Khác biệt khi chảy lan', text: 'Nếu vỡ lọ, chất lỏng chảy thành vũng trên sàn, còn chất khí lan tỏa ra mọi hướng ngập khắp căn phòng.' },
        { icon: '✅', title: 'Bảng dấu Tick & Cross tr. 41', text: 'Rắn: 3 dấu ✗ · Lỏng: không nén, nhưng chảy và đổi hình (✗ ✓ ✓) · Khí: đủ cả 3 dấu (✓ ✓ ✓).' }
      ],
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Bảng so sánh nén chảy đổi hình của 3 thể"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><text x="160" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">3 States Matrix (SGK tr. 41)</text><line x1="18" y1="42" x2="302" y2="42" stroke="var(--border)" stroke-width="1.5"/><text x="172" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-part1)">Solid</text><text x="224" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-lab)">Liquid</text><text x="276" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-part2)">Gas</text><text x="24" y="92" font-size="12" font-weight="700" fill="var(--ink)">Squashed (Volume)</text><text x="172" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626">✗</text><text x="224" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626">✗</text><text x="276" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#15803D">✓</text><text x="24" y="122" font-size="12" font-weight="700" fill="var(--ink)">Flow easily</text><text x="172" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626">✗</text><text x="224" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#15803D">✓</text><text x="276" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#15803D">✓</text><text x="24" y="152" font-size="12" font-weight="700" fill="var(--ink)">Container shape</text><text x="172" y="152" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626">✗</text><text x="224" y="152" text-anchor="middle" font-size="14" font-weight="800" fill="#15803D">✓</text><text x="276" y="152" text-anchor="middle" font-size="14" font-weight="800" fill="#15803D">✓</text></svg>',
      points: [
        {
          label: 'Nén thay đổi thể tích (Squashing — tr. 40)',
          body: '<strong>Chỉ có Gases nén được dễ dàng</strong> để giảm thể tích (<span class="sci-term">smaller volume</span>): bình khí thợ lặn (<span class="sci-term">diver’s tank</span>) nén đủ không khí cho 1 giờ thở dưới biển. <strong>Solids &amp; Liquids KHÔNG nén được</strong>: tay máy xúc (<span class="sci-term">digger</span>) chứa chất lỏng nên đẩy một đầu sẽ đẩy đầu kia ra ngay.'
        },
        {
          label: 'Chảy lan (Flowing — tr. 41)',
          body: '<strong>Gases</strong> chảy cực dễ và lan ra mọi hướng (khói khí núi lửa bay tán vào không trung). <strong>Liquids</strong> chảy xuống bề mặt thấp hơn (dung nham lỏng chảy xuống sườn núi). <strong>Solids</strong> không chảy (thân núi đá, sông băng <span class="sci-term">glacier</span> đứng yên).'
        },
        {
          label: 'Đổi hình dạng (Changing shape — tr. 41)',
          body: '<strong>Liquids &amp; Gases</strong> đổi hình dạng dễ dàng để vừa khít vật chứa hoặc đường ống gấp khúc (ống dẫn <span class="sci-term">natural gas</span> dùng nấu ăn, sưởi ấm — phải kiểm tra rò rỉ kỹ trước khi chôn ngầm). <strong>Solids</strong> giữ hình dạng cố định nên không thể chảy qua ống uốn góc cua.'
        },
        {
          label: 'Bảng Ticks & Crosses kinh điển (Câu 7 tr. 41)',
          body: '<strong>Solids:</strong> Nén ❌ · Chảy ❌ · Theo hình vật chứa ❌. <strong>Liquids:</strong> Nén ❌ · Chảy ✅ · Theo hình vật chứa ✅. <strong>Gases:</strong> Nén ✅ · Chảy ✅ · Theo hình vật chứa ✅.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tình huống vỡ lọ chứa khí nâu & lỏng xanh (Câu 4 tr. 41)',
          problem: 'A jar containing a brown gas and a blue liquid is dropped on the floor and breaks. Describe how the gas and the liquid would flow.',
          hint: 'Cả hai đều chảy (flow), nhưng hướng lan của chất lỏng và chất khí khác nhau rõ rệt!',
          steps: [
            '<strong>Bước 1 (Blue liquid):</strong> Chất lỏng màu xanh sẽ <strong>chảy tràn thành vũng trên mặt sàn</strong> (<em>flows across the floor in a puddle</em>) theo trọng lực.',
            '<strong>Bước 2 (Brown gas):</strong> Chất khí màu nâu sẽ <strong>lan tỏa đi mọi hướng trong không khí</strong> khắp căn phòng (<em>spreads out in all directions into the air</em>).'
          ]
        },
        {
          type: 'Dạng 2 · Ống dẫn góc cua (Câu 5 tr. 41)',
          problem: 'Can liquids and solids be carried in a curved underground pipeline like natural gas? Explain.',
          hint: 'Dùng 2 tính chất: chảy (flow) và đổi hình dạng quanh góc cua (change shape around corners).',
          steps: [
            '<strong>Bước 1 (Liquids — YES):</strong> Chất lỏng <strong>có thể</strong> dẫn qua ống gấp khúc vì chất lỏng chảy được và đổi hình dạng theo khúc cua của ống (như ống nước).',
            '<strong>Bước 2 (Solids — NO):</strong> Chất rắn <strong>không thể</strong> chảy qua ống gấp khúc như vậy vì chất rắn không chảy và giữ nguyên hình dạng cứng.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng chất lỏng nén được như chất khí',
          wrong: 'Đánh dấu ✅ vào ô <em>Can be squashed</em> cho cả Liquids và Gases.',
          right: '<strong>Liquids KHÔNG nén được!</strong> Nếu chất lỏng nén được thì cánh tay thủy lực máy xúc sẽ bị lún xẹp thay vì nâng gầu đất.'
        },
        {
          title: 'Nhầm cát/muối đổ ra được nên tưởng là Liquid',
          wrong: 'Thấy hạt cát đổ vào cốc thành đống nên tưởng chất rắn cũng có thể dẫn qua ống như chất lỏng.',
          right: 'Mỗi hạt cát riêng lẻ vẫn là <strong>solid</strong> có hình dạng cố định; một khối rắn liền (như đá, gỗ) không hề chảy hay đổi hình theo góc cua của ống.'
        }
      ],
      quickCheck: [
        {
          q: 'Which substances from the list can be SQUASHED into a smaller volume? (carbon dioxide, water, wood, air, cooking oil)',
          opts: ['Water and cooking oil', 'Carbon dioxide and air', 'Wood and water', 'All five substances'],
          ans: 1,
          exp: 'Chỉ các chất khí (<span class="sci-term">carbon dioxide</span> và <span class="sci-term">air</span>) mới bị nén nhỏ thể tích được dễ dàng.'
        },
        {
          q: 'Why does a digger’s mechanical arm use a LIQUID inside its pipes?',
          opts: ['Because liquids can be squashed easily', 'Because liquids cannot be squashed, so pushing one end pushes the other end out', 'Because liquids are invisible', 'Because liquids keep a fixed shape'],
          ans: 1,
          exp: 'Chất lỏng <strong>không thể bị nén</strong> (<span class="sci-term">cannot be squashed</span>) nhưng chảy được trong ống, nên lực đẩy ở đầu này truyền trọn sang đầu kia.'
        },
        {
          q: 'In the p. 41 comparison table, which state gets THREE ticks (✓ ✓ ✓)?',
          opts: ['Solids', 'Liquids', 'Gases', 'None of them'],
          ans: 2,
          exp: '<strong>Gases</strong> đạt trọn 3 dấu ✓: nén được (squashed), chảy rất dễ (flow easily) và mang hình dạng vật chứa (take container shape).'
        }
      ],
      rewardItem: {
        id: 'sci-u5c-l5',
        icon: '💉',
        name: 'Xy-lanh Nén Khí',
        rarity: 'common',
        desc: 'Biết vì sao chỉ chất khí mới nén gọn lại dễ dàng.'
      }
    }
  ];

  /* ================= UNIT 5C METADATA ================= */
  window.SCIENCE6_UNIT_META['p1-u03'] = {
    code: 'Part 1 · Unit 5C',
    title: 'Gases around us (Chất khí quanh ta)',
    principleTitle: 'Khí vô hình nhưng có khối lượng · Chảy lan · Dễ nén',
    principle: 'Mọi thứ chiếm chỗ đều là <strong>vật chất (<span class="sci-term">matter</span>)</strong> ở 3 thể: <span class="sci-term">solid</span>, <span class="sci-term">liquid</span>, <span class="sci-term">gas</span>. Dù hầu hết chất khí vô hình, chúng là vật chất có thật — có <strong>khối lượng (<span class="sci-term">mass</span>)</strong>, tạo lực cản (<span class="sci-term">air resistance</span>), <strong>tự lan tỏa (<span class="sci-term">spread</span>)</strong> lấp đầy vật chứa và là thể duy nhất <strong>nén nhỏ thể tích được (<span class="sci-term">squashed</span>)</strong>.',
    principleEn: 'Air and other gases are real matter: they have mass (1 L air = 1.22 g), spread out to fill containers, flow easily, and—unlike solids and liquids—can be squashed into a smaller volume.',
    ttsSummary: 'Unit 5C: Chất khí quanh ta. Nguyên lý gốc: Khí vô hình nhưng có khối lượng, chảy lan và dễ nén. Vật chất có ba thể là rắn, lỏng và khí. Chất rắn giữ nguyên hình dạng và thể tích, không chảy và không nén được. Chất lỏng chảy được và mang hình dạng vật chứa, nhưng vẫn giữ nguyên thể tích và không nén được. Chất khí có khối lượng rất nhỏ, một lít không khí nặng 1 phẩy 22 gam, tự lan tỏa lấp đầy vật chứa và là thể duy nhất có thể nén nhỏ thể tích dễ dàng.',
    ttsEnSummary: 'Unit 5C: Gases around us. Core principle: Gases are invisible, yet they are real matter with mass, they spread out to fill containers, flow easily, and are the only state of matter that can be squashed into a smaller volume.',
    unitRewardItem: {
      id: 'sci-u5c-badge',
      icon: '⚗️',
      name: 'Huy Chương Nhà Hóa Học 5C',
      rarity: 'epic',
      desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5C.'
    },
    bridge: {
      prev: { label: 'Unit 5B · Life cycles', href: 'p1-unit-02-life-cycles.html' },
      why: 'Từ thế giới sinh vật sống (5A–5B), ta bước sang Hóa học: giải mã không khí vô hình và 3 thể vật chất, bước đệm trực tiếp cho phần chuyển thể ở Part 2!',
      next: { label: 'Unit 5D · Changing states (Part 2)', href: 'p2-unit-01-changing-states.html' }
    },
    formulaHeading: '🙈 Bảng Thuật ngữ Anh–Việt Unit 5C — Chế độ Che ô',
    formulaCols: ['Thuật ngữ (English) & Phát âm', 'Phiên âm / Loại từ', 'Nghĩa & Bản chất tiếng Việt'],
    formulaTable: [
      ['<strong>properties</strong>', 'Danh từ (số nhiều)', 'Tính chất mô tả vật liệu như thế nào (ví dụ: rắn cứng, giữ nguyên hình dạng).', 'properties'],
      ['<strong>air resistance</strong>', 'Cụm danh từ', 'Lực cản không khí: không khí làm chậm vật chuyển động qua nó (chiếc dù rơi).', 'air resistance'],
      ['<strong>evidence</strong>', 'Danh từ', 'Bằng chứng: thông tin/hiện tượng giúp khẳng định một ý tưởng khoa học là đúng.', 'evidence'],
      ['<strong>mass</strong>', 'Danh từ (đơn vị: gram)', 'Khối lượng: lượng vật chất chứa trong vật, đo bằng cái cân (balance).', 'mass'],
      ['<strong>volume</strong>', 'Danh từ', 'Thể tích: lượng không gian vật chiếm chỗ (rắn &amp; lỏng cố định; khí đổi được).', 'volume'],
      ['<strong>states of matter</strong>', 'Cụm danh từ', '3 thể của vật chất (solid, liquid, gas). Mọi thứ chiếm chỗ gọi là matter.', 'states of matter'],
      ['<strong>nitrogen</strong>', '(nye-trow-gen) · Danh từ', 'Khí nitơ: chất khí chiếm tỷ lệ lớn nhất trong không khí.', 'nitrogen'],
      ['<strong>carbon dioxide</strong>', 'Cụm danh từ', 'Khí cacbonic: có trong không khí, dùng tạo bọt nước ngọt có ga (fizzy drinks).', 'carbon dioxide'],
      ['<strong>evaporation</strong>', '(ev-vap-or-ay-shun)', 'Sự bay hơi: quá trình chất lỏng chuyển thành chất khí (làm khô quần áo, ao cạn).', 'evaporation'],
      ['<strong>water vapour</strong>', '(war-ter vay-per)', 'Hơi nước: tên gọi của nước khi ở thể khí (vô hình trong không khí).', 'water vapour'],
      ['<strong>carbon monoxide</strong>', 'Cụm danh từ', 'Khí CO: khí độc không màu, không mùi từ lò/bếp gas bảo trì kém hoặc mỏ than.', 'carbon monoxide'],
      ['<strong>theory</strong>', 'Danh từ', 'Lý thuyết khoa học: ý tưởng có thể kiểm chứng và giải thích các quan sát (W. Ramsay).', 'theory']
    ],
    trapsHeading: '⚠️ Bẫy đề hay mất điểm ở Unit 5C',
    traps: [
      {
        title: 'Bẫy 1: Nhầm "Vô hình = Không có khối lượng"',
        wrong: 'Cho rằng không khí không nhìn thấy nên nhẹ bằng 0 g và không chiếm chỗ trong không gian.',
        right: 'Không khí là vật chất có thật: <strong>1 L air = 1.22 g</strong>. Bóng bãi biển của Ash tăng từ <strong>73.23 g → 74.13 g</strong> (+0.90 g) khi bơm căng khí!'
      },
      {
        title: 'Bẫy 2: Nhầm Chất lỏng nén được giống Chất khí',
        wrong: 'Thấy nước chảy và đổi hình dạng dễ dàng nên đánh dấu <em>Liquids can be squashed</em> là ĐÚNG.',
        right: '<strong>Liquids KHÔNG nén được</strong> (cánh tay máy xúc dùng nước/dầu thủy lực đẩy lực trực tiếp). Chỉ có <strong>Gases</strong> mới bị nén giảm thể tích (bình khí thợ lặn).'
      },
      {
        title: 'Bẫy 3: Bỏ sót điều kiện Fair Test (Bay hơi & Đo khí trong đất)',
        wrong: 'Đo tốc độ bay hơi của 2 lượng nước bằng 1 chậu rộng miệng và 1 cốc hẹp miệng (thí nghiệm của Lucy) rồi kết luận thể tích không ảnh hưởng.',
        right: '<strong>Fair test</strong> chỉ được đổi <strong>1 yếu tố duy nhất</strong>: phải dùng 2 vật chứa giống hệt nhau khi thử bay hơi, và dùng 2 lượng đất bằng nhau khi đo <span class="sci-term">air spaces</span>.'
      }
    ],
    essaysHeading: '✍️ Giải thích Khoa học Song ngữ Mở Từng Bước',
    essays: [
      {
        id: 'u03-es-1',
        badge: 'Chuẩn đề 5Ca–5Cb · Chứng minh không khí có thật',
        title: 'Question: We cannot see air. Give TWO pieces of evidence to prove that air is a real material, including one using a balance.',
        hint: 'Nhớ 2 nhóm bằng chứng: (1) cảm nhận/tác động lực (wind, parachute air resistance, inflatable escape slide) và (2) số đo khối lượng trên cân (Ash’s beach ball 73.23 g → 74.13 g).',
        steps: [
          '<strong>Bước 1 (Ý tiếng Việt):</strong> Bằng chứng 1 dùng cân điện tử: khi bơm không khí vào bóng bãi biển xẹp, khối lượng tăng từ 73.23 g lên 74.13 g → chứng tỏ không khí có khối lượng (<span class="sci-term">mass</span>). Bằng chứng 2: không khí tạo lực cản (<span class="sci-term">air resistance</span>) làm chậm chiếc dù hoặc làm căng cứng cầu trượt máy bay.',
          '<strong>Bước 2 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>1) Using a digital balance, an inflated beach ball has a greater mass (74.13 g) than a deflated one (73.23 g), proving that air has mass. 2) Air resistance slows down a falling parachute, and air fills an escape slide to make it stiff.</em>'
        ]
      },
      {
        id: 'u03-es-2',
        badge: 'Chuẩn đề 5Cd · Bay hơi, Khuếch tán & An toàn khí',
        title: 'Question: Explain how Jody and Bill can smell Mr Hamilton’s aftershave across the classroom, why Jody smells it first, and why a smell is added to natural gas.',
        hint: 'Đi theo chuỗi 3 bước: Liquid evaporates → smelly gas spreads through air → distance decides who smells it first → safety leak detection.',
        steps: [
          '<strong>Bước 1 (Cơ chế ngửi mùi — VI):</strong> Nước hoa lỏng bay hơi (<span class="sci-term">evaporates</span>) thành khí có mùi, rồi khí lan tỏa (<span class="sci-term">spreads</span>) khắp phòng. Jody ngồi gần thầy nhất nên khí tới mũi Jody trước, còn Bill ngồi xa nhất nên mất nhiều thời gian hơn.',
          '<strong>Bước 2 (Liên hệ an toàn Natural gas — VI):</strong> Khí thiên nhiên vô hình, không mùi và dễ nổ, nên người ta thêm chất tạo mùi để khi rò rỉ khí lan ra, con người ngửi thấy và xử lý kịp thời.',
          '<strong>Bước 3 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>The liquid aftershave evaporates into a smelly gas that spreads through the air. Jody smells it first because she is closest to Mr Hamilton, while it takes longer to reach Bill. Natural gas has a smell added so people can detect a leak quickly before it causes an explosion.</em>'
        ]
      },
      {
        id: 'u03-es-3',
        badge: 'Chuẩn đề 5Ce · So sánh 3 thể & Ứng dụng thực tế',
        title: 'Question: Compare solids, liquids and gases in terms of squashing, flowing and shape. Explain why a diver’s tank holds gas while a digger’s hydraulic arm uses liquid.',
        hint: 'Nêu rõ 3 tính chất của từng thể rồi nối trực tiếp tính chất "nén được / không nén được" vào bình thợ lặn và cánh tay máy xúc.',
        steps: [
          '<strong>Bước 1 (So sánh 3 thể — VI):</strong> Rắn không nén, không chảy, giữ hình dạng cố định. Lỏng không nén được nhưng chảy được và mang hình dạng vật chứa. Khí nén được dễ dàng, chảy rất dễ và lan đầy vật chứa.',
          '<strong>Bước 2 (Ứng dụng thực tế — VI):</strong> Bình thợ lặn dùng <strong>khí</strong> vì khí nén nhỏ thể tích được, chứa đủ không khí thở 1 giờ. Tay máy xúc dùng <strong>chất lỏng</strong> vì chất lỏng không bị nén lún, đẩy đầu này là đầu kia đẩy ra ngay.',
          '<strong>Bước 3 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>Solids keep a fixed shape, cannot flow and cannot be squashed. Liquids flow and take their container’s shape, but cannot be squashed. Gases flow easily, fill their container and can be squashed. Therefore, lots of air can be squashed into a small diver’s tank, while an unsquashable liquid in a digger’s arm transfers a push from one end to the other.</em>'
        ]
      }
    ],
    quiz: [
      {
        tag: 'Transfer Check · 5Cb Mass of Air',
        q: 'Khải đặt một quả bóng đá xẹp lên cân điện tử thấy 410.50 g. Sau khi bơm căng không khí, cân chỉ 412.10 g. Kết luận khoa học nào ĐÚNG NHẤT?',
        opts: [
          'Vỏ da bóng đá tự nặng thêm khi bị kéo giãn',
          'Không khí bên trong có khối lượng 1.60 g, chứng tỏ air là vật chất có thật',
          'Cân điện tử bị hỏng vì không khí vô hình nên nặng 0 g',
          'Không khí bên trong đã biến thành nước lỏng'
        ],
        ans: 1,
        exp: 'Độ tăng khối lượng = 412.10 − 410.50 = <strong>1.60 g</strong> chính là khối lượng không khí bơm thêm (tương tự thí nghiệm bóng bãi biển của Ash: 73.23 g → 74.13 g).'
      },
      {
        tag: 'Transfer Check · 5Cc Soil Air Spaces',
        q: 'Hai chậu cây cùng chứa 200 cm³ đất: Chậu 1 là đất cát tơi (sandy soil), Chậu 2 là đất sét nén chặt (clay soil). Khi rót nước từ từ vào hai chậu, hiện tượng nào xảy ra?',
        opts: [
          'Chậu 2 sủi nhiều bọt khí hơn và có nhiều giun đất hơn',
          'Chậu 1 thấm nhiều nước hơn, sủi nhiều bọt khí hơn vì đất cát có nhiều air spaces',
          'Cả hai chậu thấm lượng nước y hệt nhau vì cùng thể tích 200 cm³',
          'Nước không thể chảy vào đất cát vì cát là chất rắn'
        ],
        ans: 1,
        exp: 'Đất cát (<span class="sci-term">sandy soil</span>) có hạt thô nên nhiều khoảng trống chứa khí (<span class="sci-term">air spaces</span>) → nước tràn xuống đẩy nhiều bọt khí thoát ra hơn.'
      },
      {
        tag: 'Transfer Check · 5Cc Gases & Lighting',
        q: 'Ghép cặp ĐÚNG giữa chất khí và ứng dụng thực tế theo SGK Science 6:',
        opts: [
          'Neon → bóng đèn dây tóc; Argon → nước ngọt có ga; Helium → đèn pha ô tô',
          'Argon → bảo vệ dây tóc bóng đèn; Neon → biển hiệu đỏ; Xenon → đèn pha ô tô siêu sáng',
          'Oxygen → làm bóng bay nổi lên; Nitrogen → biển hiệu phát sáng xanh',
          'Carbon dioxide → cho bệnh nhân thở ở bệnh viện; Helium → làm nước chanh có bọt'
        ],
        ans: 1,
        exp: 'Chuẩn SGK tr. 36: <strong>Argon</strong> ngăn oxy làm đứt dây tóc bóng đèn, <strong>Neon</strong> phát sáng đỏ trong biển hiệu, và <strong>Xenon</strong> tạo ánh sáng đèn pha ô tô rất sáng!'
      },
      {
        tag: 'Transfer Check · 5Cd Evaporation & Safety',
        q: 'Mẹ đặt một đĩa nước hoa rộng miệng và một lọ cổ hẹp chứa cùng lượng nước hoa trong phòng. Vì sao đĩa rộng miệng cạn nhanh hơn và tỏa mùi khắp phòng nhanh hơn?',
        opts: [
          'Vì nước hoa trong đĩa biến thành chất rắn',
          'Vì diện tích mặt thoáng lớn hơn giúp evaporation nhanh hơn, khí mùi spread nhanh khắp phòng',
          'Vì khí mùi chỉ bay ra khỏi đĩa chứ không bay ra khỏi lọ',
          'Vì lọ cổ hẹp làm tăng khối lượng của nước hoa'
        ],
        ans: 1,
        exp: 'Mặt thoáng rộng giúp chất lỏng <strong>bay hơi (<span class="sci-term">evaporation</span>)</strong> nhanh hơn tạo nhiều khí có mùi lan tỏa (<span class="sci-term">spread</span>) khắp phòng — cũng chính là lý do thí nghiệm của Lucy (chậu rộng vs cốc hẹp) không phải fair test!'
      },
      {
        tag: 'Transfer Check · 5Ce Squashing & Volume',
        q: 'Bịt kín đầu 2 chiếc xi-lanh y hệt nhau: Xi-lanh X chứa dầu ăn (cooking oil), Xi-lanh Y chứa khí carbon dioxide. Khi ấn mạnh pít-tông của cả hai, điều gì xảy ra?',
        opts: [
          'Cả X và Y đều ấn lún sâu xuống một nửa thể tích',
          'Chỉ pít-tông Y (carbon dioxide) ấn lún vào được vì chất khí có thể nén (squashed); pít-tông X hầu như không nhúc nhích',
          'Chỉ pít-tông X ấn vào được vì chất lỏng chảy được',
          'Cả hai pít-tông đều không thể di chuyển chút nào'
        ],
        ans: 1,
        exp: '<strong>Carbon dioxide</strong> là chất khí nên nén giảm thể tích được dễ dàng; <strong>cooking oil</strong> là chất lỏng nên <strong>không nén được</strong> (<span class="sci-term">cannot be squashed</span>).'
      }
    ]
  };

  /* ================= INTERACTIVE SVG LAB RENDERERS (UNIT 5C) ================= */
  window.SCIENCE6_U03_LAB = {
    renderModeA: function (svgEl, state, pushPct, pourOpen) {
      if (!svgEl) return;
      var isGas = state === 'gas';
      var isLiq = state === 'liquid';
      var isSol = state === 'solid';
      var strokeCol = isSol ? 'var(--sci-part1)' : isLiq ? 'var(--sci-lab)' : 'var(--sci-part2)';
      var fillSoft = isSol ? 'var(--sci-part1-soft)' : isLiq ? 'var(--sci-lab-soft)' : 'var(--sci-part2-soft)';

      /* Only gas compresses meaningfully! Solid & liquid resist plunger */
      var effCompress = isGas ? Math.round(pushPct * 0.62) : (pushPct > 5 ? 3 : 0);
      var plungerX = 78 + Math.round(effCompress * 1.45);
      var chamberEnd = 248;
      var chamberW = Math.max(46, chamberEnd - plungerX);
      var volMl = isGas ? Math.max(20, Math.round(100 - pushPct * 0.72)) : 100;

      /* Particles inside syringe */
      var contentSvg = '';
      if (isSol) {
        contentSvg += '<rect x="' + (plungerX + 6) + '" y="58" width="' + (chamberW - 12) + '" height="54" rx="6" fill="var(--sci-part1)" opacity="0.82"/>';
        contentSvg += '<text x="' + (plungerX + chamberW / 2) + '" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">WOOD (Fixed)</text>';
      } else if (isLiq) {
        contentSvg += '<rect x="' + (plungerX + 3) + '" y="55" width="' + (chamberW - 6) + '" height="60" rx="5" fill="var(--sci-lab)" opacity="0.62"/>';
        for (var li = 0; li < 12; li++) {
          var lx = plungerX + 14 + (li % 6) * ((chamberW - 28) / 5);
          var ly = 70 + Math.floor(li / 6) * 26;
          contentSvg += '<circle cx="' + lx.toFixed(1) + '" cy="' + ly + '" r="6" fill="var(--sci-lab)" opacity="0.9"/>';
        }
      } else {
        for (var gi = 0; gi < 14; gi++) {
          var gx = plungerX + 12 + ((gi * 37) % 100) / 100 * (chamberW - 24);
          var gy = 62 + ((gi * 53) % 44);
          contentSvg += '<circle cx="' + gx.toFixed(1) + '" cy="' + gy.toFixed(1) + '" r="5" fill="var(--sci-part2)" opacity="0.88"/>';
        }
      }

      /* Curved container / pipe on right when valve opened */
      var rightSvg = '';
      if (!pourOpen) {
        rightSvg =
          '<rect x="248" y="76" width="20" height="18" rx="4" fill="#DC2626"/>' +
          '<text x="258" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">SEALED</text>' +
          '<rect x="292" y="42" width="160" height="142" rx="14" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>' +
          '<text x="372" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="var(--muted)">Mở van để thử</text>' +
          '<text x="372" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="var(--muted)">chảy &amp; đổi hình dạng</text>';
      } else {
        rightSvg =
          '<path d="M248 80 L294 80 Q314 80 314 100 L314 128" fill="none" stroke="' + strokeCol + '" stroke-width="10" stroke-linecap="round" opacity="0.35"/>' +
          '<path d="M294 128 L442 128 Q452 128 452 138 L452 174 Q452 184 442 184 L304 184 Q294 184 294 174 Z" fill="var(--surface)" stroke="' + strokeCol + '" stroke-width="2"/>';
        if (isSol) {
          rightSvg +=
            '<rect x="254" y="68" width="28" height="32" rx="4" fill="var(--sci-part1)"/>' +
            '<text x="373" y="152" text-anchor="middle" font-size="13" font-weight="800" fill="#DC2626">STUCK! (Không chảy)</text>' +
            '<text x="373" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Solid giữ nguyên hình dạng</text>';
        } else if (isLiq) {
          rightSvg +=
            '<path d="M297 154 L449 154 L449 174 Q449 181 442 181 L304 181 Q297 181 297 174 Z" fill="var(--sci-lab)" opacity="0.72"/>' +
            '<text x="373" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-lab)">Chảy &amp; ôm đáy bình</text>';
        } else {
          rightSvg += '<rect x="297" y="131" width="152" height="50" rx="8" fill="var(--sci-part2)" opacity="0.22"/>';
          for (var pi = 0; pi < 12; pi++) {
            var px = 310 + (pi % 4) * 38;
            var py = 142 + Math.floor(pi / 4) * 16;
            rightSvg += '<circle cx="' + px + '" cy="' + py + '" r="4.5" fill="var(--sci-part2)"/>';
          }
          rightSvg += '<text x="373" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-part2)">Lan kín 100% bình!</text>';
        }
      }

      svgEl.innerHTML =
        '<rect x="4" y="4" width="464" height="212" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="18" y="28" font-size="13" font-weight="800" fill="var(--ink)">Syringe · Vol: ' + volMl + ' cm³</text>' +
        '<text x="250" y="28" text-anchor="end" font-size="12" font-weight="700" fill="' + strokeCol + '">' + (pushPct > 0 ? ('Force: ' + pushPct + '%') : 'Chưa ấn lực') + '</text>' +
        /* Plunger rod & handle */
        '<rect x="16" y="64" width="14" height="42" rx="5" fill="var(--ink)"/>' +
        '<rect x="30" y="79" width="' + (plungerX - 30) + '" height="12" rx="3" fill="var(--muted)"/>' +
        /* Syringe barrel */
        '<rect x="74" y="48" width="176" height="74" rx="10" fill="' + fillSoft + '" stroke="' + strokeCol + '" stroke-width="2"/>' +
        contentSvg +
        /* Plunger stopper */
        '<rect x="' + (plungerX - 8) + '" y="52" width="12" height="66" rx="4" fill="var(--ink)"/>' +
        /* Force warning if solid/liquid pushed */
        ((!isGas && pushPct > 15) ? '<text x="148" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">⛔ Không nén được! (No squash)</text>' : '<text x="148" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">' + (isGas ? '✅ Nén giảm thể tích (bình khí)!' : 'Kéo thanh lực ấn thử pít-tông!') + '</text>') +
        /* Scale ticks */
        '<line x1="86" y1="168" x2="244" y2="168" stroke="var(--border)" stroke-width="2"/>' +
        '<text x="86" y="186" font-size="12" font-weight="700" fill="var(--muted)">100 cm³</text>' +
        '<text x="165" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">50 cm³</text>' +
        '<text x="244" y="186" text-anchor="end" font-size="12" font-weight="700" fill="var(--muted)">0</text>' +
        rightSvg;
    },

    renderModeB: function (svgEl, pumps, soilType) {
      if (!svgEl) return;
      var addedMass = +(pumps * 0.09).toFixed(2);
      var totalMass = (73.23 + addedMass).toFixed(2);
      var airVolL = +(addedMass / 1.22).toFixed(2);
      var ballR = 16 + pumps * 2.6;
      var ballCy = 114 - ballR;
      var isSandy = soilType === 'sandy';

      /* Soil bubbles & grains */
      var soilContent = '';
      if (isSandy) {
        /* Coarse grains + many air spaces & rising bubbles */
        for (var si = 0; si < 18; si++) {
          var sx = 288 + (si % 6) * 24 + (Math.floor(si / 6) % 2) * 8;
          var sy = 128 + Math.floor(si / 6) * 16;
          soilContent += '<circle cx="' + sx + '" cy="' + sy + '" r="7" fill="#D97706" opacity="0.82"/>';
        }
        /* Many escaping air bubbles */
        var sandyB = [[305, 92, 6], [332, 74, 7], [362, 86, 6], [390, 68, 8], [412, 95, 5], [348, 102, 5], [376, 104, 6]];
        sandyB.forEach(function (b) {
          soilContent += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="var(--surface)" stroke="var(--sci-part1)" stroke-width="2"/>';
        });
      } else {
        /* Dense clay block + only 2 tiny bubbles */
        soilContent += '<rect x="278" y="116" width="152" height="58" rx="6" fill="#92400E" opacity="0.85"/>';
        soilContent += '<circle cx="336" cy="96" r="4" fill="var(--surface)" stroke="var(--sci-part1)" stroke-width="1.8"/>';
        soilContent += '<circle cx="378" cy="84" r="3.5" fill="var(--surface)" stroke="var(--sci-part1)" stroke-width="1.8"/>';
      }

      svgEl.innerHTML =
        '<rect x="4" y="4" width="464" height="212" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        /* LEFT HALF: Ash's Digital Balance */
        '<text x="122" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">1. Digital Balance (Ash, tr. 32)</text>' +
        (pumps === 0
          ? '<ellipse cx="122" cy="106" rx="34" ry="10" fill="var(--sci-lab)" opacity="0.75"/>'
          : '<circle cx="122" cy="' + ballCy.toFixed(1) + '" r="' + ballR.toFixed(1) + '" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="2.2"/>' +
            '<path d="M122 ' + (ballCy - ballR).toFixed(1) + ' A' + ballR.toFixed(1) + ' ' + ballR.toFixed(1) + ' 0 0 1 ' + (122 + ballR).toFixed(1) + ' ' + ballCy.toFixed(1) + ' L122 ' + ballCy.toFixed(1) + ' Z" fill="var(--sci-part1)" opacity="0.65"/>') +
        '<rect x="46" y="116" width="152" height="10" rx="4" fill="var(--muted)"/>' +
        '<rect x="34" y="126" width="176" height="54" rx="10" fill="var(--surface-soft)" stroke="var(--sci-lab)" stroke-width="2"/>' +
        '<rect x="54" y="138" width="136" height="30" rx="6" fill="#0F172A"/>' +
        '<text x="122" y="159" text-anchor="middle" font-size="17" font-weight="800" fill="#4ADE80">' + totalMass + ' g</text>' +
        '<text x="122" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="var(--sci-lab)">+' + addedMass.toFixed(2) + ' g air (~' + airVolL.toFixed(2) + ' L)</text>' +
        /* Divider */
        '<line x1="240" y1="22" x2="240" y2="202" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        /* RIGHT HALF: Soil Air-Space Tester */
        '<text x="354" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">2. Soil Air Spaces (tr. 34)</text>' +
        /* Beaker + Water */
        '<rect x="272" y="54" width="164" height="126" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="2"/>' +
        '<rect x="274" y="76" width="160" height="44" fill="var(--sci-part1)" opacity="0.28"/>' +
        soilContent +
        '<text x="354" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="' + (isSandy ? 'var(--sci-part2)' : 'var(--sci-exam)') + '">' + (isSandy ? 'Sandy soil: Nhiều bọt khí &amp; giun thở tốt!' : 'Clay soil: Rất ít bọt khí, đất chặt!') + '</text>';
    }
  };
})();
