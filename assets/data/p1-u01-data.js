/**
 * assets/data/p1-u01-data.js — Dữ Liệu Song Ngữ Unit 5A: Keeping healthy (Part 1 · Biology)
 * Giáo trình Science 6 NSHM (Exploring Science 5, tr. 4–17) · Lớp 6A03
 */
(function () {
  'use strict';

  window.SCIENCE6_CHAPTER_LESSONS = window.SCIENCE6_CHAPTER_LESSONS || {};
  window.SCIENCE6_UNIT_META = window.SCIENCE6_UNIT_META || {};

  window.SCIENCE6_CHAPTER_LESSONS['p1-u01'] = [
    {
      num: 'Lesson 1',
      name: '5Aa: Food for thought & Scurvy (Chế độ ăn & Bệnh Scurvy)',
      pages: 'tr. 4–6',
      core: 'Cơ thể cần <span class="sci-term">balanced diet</span> đủ 5 nhóm chất (<span class="sci-term">carbohydrates</span>, <span class="sci-term">fat</span>, <span class="sci-term">proteins</span>, <span class="sci-term">vitamins &amp; minerals</span>, <span class="sci-term">fibre</span>) để tạo năng lượng, lớn lên và khỏe mạnh. Thiếu vitamin C gây bệnh <span class="sci-term">scurvy</span>.',
      example: 'Đọc nhãn ngũ cốc ăn sáng: 100 g có 63.5 g carbohydrate (19.5 g sugar), 10.3 g protein, 8.8 g fat, 7.3 g fibre — giàu năng lượng nhưng cần thêm rau quả &amp; sữa để cân bằng.',
      hook: 'Không có món ăn đơn lẻ nào (kể cả sô-cô-la!) chứa đủ mọi chất cơ thể cần — muốn khỏe mạnh phải ăn <strong>balanced diet</strong> đủ cả 3 mục tiêu: <strong>energy</strong> (năng lượng), <strong>growth</strong> (tăng trưởng) và <strong>health</strong> (khỏe mạnh).',
      hookEn: 'A balanced diet includes all five food groups — carbohydrates, fats, proteins, vitamins &amp; minerals, and fibre — to give your body energy, growth, and health.',
      whenUsed: 'Gặp khi phân loại thức ăn (như danh sách mua sắm của Mel hoặc hộp cơm trưa), đọc bảng thành phần dinh dưỡng (food label), hoặc giải thích thí nghiệm bệnh scurvy của bác sĩ James Lind.',
      tts: 'Bài 1, 5Aa: Chế độ ăn cân bằng và bệnh Scurvy. Cơ thể cần 3 nhóm vai trò chính: năng lượng từ chất bột đường và chất béo; phát triển cơ bắp từ chất đạm protein; và giữ cơ thể khỏe mạnh từ chất xơ, vitamin và khoáng chất như canxi trong sữa. Thiếu vitamin C gây bệnh scurvy làm sưng chân, chảy máu lợi và rụng răng. Bác sĩ James Lind đã thử nghiệm 6 chế độ trên thủy thủ và chứng minh ăn cam chanh chữa khỏi scurvy.',
      ttsEn: 'Lesson 1, Food for thought and Scurvy. A balanced diet gives your body energy from carbohydrates and fat, growth from proteins, and health from fibre, vitamins and minerals such as calcium. Doctor James Lind tested his theory on sailors with scurvy and proved that eating an orange and a lemon cured the disease because they contain vitamin C.',
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Sơ đồ 3 nhóm dinh dưỡng và bệnh Scurvy">' +
          '<rect x="8" y="8" width="304" height="164" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="160" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">BALANCED DIET (3 GOALS)</text>' +
          '<rect x="18" y="40" width="90" height="72" rx="10" fill="var(--surface-soft)" stroke="var(--sci-exam)" stroke-width="1.8"/>' +
          '<text x="63" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">ENERGY</text>' +
          '<text x="63" y="74" text-anchor="middle" font-size="10" fill="var(--ink)">Carbohydrates</text>' +
          '<text x="63" y="88" text-anchor="middle" font-size="9.5" fill="var(--muted)">sugar · starch</text>' +
          '<text x="63" y="102" text-anchor="middle" font-size="10" fill="var(--ink)">Fat (oil, butter)</text>' +
          '<rect x="115" y="40" width="90" height="72" rx="10" fill="var(--surface-soft)" stroke="var(--sci-part1)" stroke-width="1.8"/>' +
          '<text x="160" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part1)">GROWTH</text>' +
          '<text x="160" y="76" text-anchor="middle" font-size="10" fill="var(--ink)">Proteins</text>' +
          '<text x="160" y="90" text-anchor="middle" font-size="9.5" fill="var(--muted)">meat, fish, eggs</text>' +
          '<text x="160" y="103" text-anchor="middle" font-size="9.5" fill="var(--muted)">make muscles</text>' +
          '<rect x="212" y="40" width="90" height="72" rx="10" fill="var(--surface-soft)" stroke="var(--sci-part2)" stroke-width="1.8"/>' +
          '<text x="257" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part2)">HEALTH</text>' +
          '<text x="257" y="74" text-anchor="middle" font-size="10" fill="var(--ink)">Fibre · Vitamins</text>' +
          '<text x="257" y="88" text-anchor="middle" font-size="9.5" fill="var(--muted)">Minerals (Calcium)</text>' +
          '<text x="257" y="102" text-anchor="middle" font-size="9.5" fill="var(--muted)">bones &amp; teeth</text>' +
          '<rect x="18" y="122" width="284" height="40" rx="10" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.5"/>' +
          '<text x="160" y="139" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">James Lind (1747): Treatment 5 (Orange &amp; Lemon)</text>' +
          '<text x="160" y="154" text-anchor="middle" font-size="10" fill="var(--ink)">Vitamin C cures Scurvy → British sailors = "limeys" (1795)</text>' +
        '</svg>',
      points: [
        {
          label: 'Food for energy (Thức ăn tạo năng lượng)',
          body: 'Gồm <span class="sci-term">fat</span> (chất béo: bơ <em>butter</em>, dầu ăn <em>cooking oil</em>) và <span class="sci-term">carbohydrates</span> (chất bột đường). Trong carbohydrates chia 2 loại: đồ ngọt/mứt (<em>jam</em>) giàu <span class="sci-term">sugar</span> (đường), còn bánh mì/mì ống (<em>bread, pasta</em>) giàu <span class="sci-term">starch</span> (tinh bột).'
        },
        {
          label: 'Food for growth & health (Tăng trưởng & Khỏe mạnh)',
          body: '<span class="sci-term">Proteins</span> (thịt, gà, cá, trứng, phô mai, đậu) giúp lớn lên và xây dựng cơ bắp (<em>make muscles</em>). Rau củ &amp; trái cây chứa <span class="sci-term">fibre</span> (chất xơ giúp ruột khỏe), <span class="sci-term">vitamins</span> và <span class="sci-term">minerals</span> (khoáng chất). <span class="sci-term">Calcium</span> trong sữa giúp xương và răng chắc khỏe.'
        },
        {
          label: 'Balanced diet & Food labels (Chế độ ăn cân bằng & Nhãn dinh dưỡng)',
          body: '<span class="sci-term">Diet</span> là những gì bạn ăn hằng ngày; <span class="sci-term">balanced diet</span> là ăn đủ 5 <span class="sci-term">food groups</span>. Trên nhãn hộp ngũ cốc (per 40 g / per 100 g): Energy 540 kJ / 1350 kJ, Protein 4.1 g / 10.3 g, <strong>Carbohydrate 25.4 g / 63.5 g</strong> (sugars 7.8 g / 19.5 g), Fat 3.5 g / 8.8 g, Fibre 2.9 g / 7.3 g.'
        },
        {
          label: 'Scurvy & James Lind\'s theory (Bệnh Scurvy & Lý thuyết kiểm chứng)',
          body: '<span class="sci-term">Scurvy</span> làm sưng chân, chảy máu lợi, rụng răng (thế kỉ 18, một thủy thủ bị bỏ trên đảo ăn cỏ lại khỏi!). Bác sĩ <strong>James Lind (1716–1794)</strong> đặt <span class="sci-term">theory</span> (ý tưởng khoa học có thể kiểm chứng) rằng scurvy do thiếu chất trong ăn uống và thử 6 nhóm: (1) cider, (2) mild acid, (3) vinegar, (4) salty water, <strong>(5) orange &amp; lemon (khỏi nhờ Vitamin C!)</strong>, (6) barley water. Từ 1795 Hải quân Anh uống nước chanh xanh (<em>lime juice</em>) → biệt danh <em>"limeys"</em>.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân tích hộp cơm trưa (Lunch box check)',
          problem: 'Một hộp cơm trưa gồm: bánh mì sandwich, 2 gói snack khoai tây chiên (crisps), thanh sô-cô-la và hộp sữa nhỏ. Hộp cơm này thiếu nhóm chất nào và cần thêm món gì?',
          hint: 'Đối chiếu đủ 5 food groups: carbohydrates, fats, proteins, vitamins & minerals, fibre.',
          steps: [
            '<strong>Bước 1 (Kiểm đếm):</strong> Bánh mì &amp; sô-cô-la cho <em>carbohydrates</em> (starch, sugar); snack chiên cho <em>fat</em>; sữa cho <em>protein</em> &amp; <em>calcium</em>.',
            '<strong>Bước 2 (Tìm nhóm thiếu):</strong> Không có rau củ hay trái cây → thiếu <strong>fibre</strong> (chất xơ) và nhiều <strong>vitamins &amp; minerals</strong> (như vitamin C).',
            '<strong>Bước 3 (Trả lời chuẩn EN):</strong> <em>"The lunch box is missing fibre and vitamins/minerals. I would add fruit (like an apple or orange) and vegetables (like carrots or salad)."</em>'
          ]
        },
        {
          type: 'Dạng 2 · Giải thích thí nghiệm James Lind (Testing a theory)',
          problem: 'What was James Lind\'s theory about scurvy, and how did he test it? Which vitamin prevents scurvy?',
          hint: 'Nhớ định nghĩa theory (scientific idea that can be tested) và 6 nhóm thử nghiệm của Lind.',
          steps: [
            '<strong>Bước 1 (Theory):</strong> James Lind\'s theory was that <em>scurvy was caused by something missing from the sailors\' diets</em> (inspired by a sailor who got better after eating grass on an island).',
            '<strong>Bước 2 (How he tested it):</strong> He gave groups of sailors with scurvy <strong>6 different extra treatments</strong> each day (cider, mild acid, vinegar, salty water, an orange &amp; a lemon, or barley water). Only Treatment 5 got better.',
            '<strong>Bước 3 (Vitamin):</strong> Scurvy is caused by a lack of <strong>Vitamin C</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm nghĩa từ "diet" trong khoa học',
          wrong: 'Nghĩ "diet" chỉ có nghĩa là ăn kiêng giảm cân.',
          right: 'Trong Science, <strong>diet</strong> đơn giản là <em>toàn bộ những gì bạn ăn</em> ("what you eat"). Ăn đủ 5 nhóm mới gọi là <strong>balanced diet</strong>.'
        },
        {
          title: 'Quên phân biệt sugar và starch đều là carbohydrates',
          wrong: 'Cho rằng chỉ có bánh mì/cơm mới là carbohydrate, còn đường/mứt là nhóm riêng.',
          right: 'Cả <strong>sugar</strong> (đồ ngọt, jam) và <strong>starch</strong> (bread, pasta) đều thuộc nhóm <strong>carbohydrates</strong> cung cấp <em>energy</em>.'
        }
      ],
      quickCheck: [
        {
          q: 'Which mineral found in milk helps to make strong bones and teeth?',
          opts: ['Fibre', 'Calcium', 'Starch', 'Protein'],
          ans: 1,
          exp: 'Calcium (canxi) là khoáng chất (mineral) có nhiều trong sữa giúp tạo xương và răng chắc khỏe.'
        },
        {
          q: 'In James Lind\'s 6 treatments for scurvy, which treatment cured the sailors?',
          opts: ['Drinking salty water', 'Drinking vinegar', 'Eating an orange and a lemon', 'Drinking barley water'],
          ans: 2,
          exp: 'Chỉ nhóm 5 ăn cam và chanh (orange & lemon) khỏi bệnh scurvy vì cung cấp Vitamin C.'
        },
        {
          q: 'On the cereal label (per 100 g), Carbohydrate is 63.5 g (of which sugars 19.5 g). What is the main job of carbohydrates?',
          opts: ['To give the body energy', 'To build bones directly', 'To cure infections like antibiotics', 'To replace oxygen in blood'],
          ans: 0,
          exp: 'Carbohydrates (gồm starch và sugar) là nguồn cung cấp năng lượng (energy) chính cho cơ thể.'
        }
      ]
    },
    {
      num: 'Lesson 2',
      name: '5Ab: Healthy exercises & Where the heart is (Vận động & Tim mạch)',
      pages: 'tr. 7–9',
      core: 'Tập thể dục giúp <span class="sci-term">muscles</span> và <span class="sci-term">bones</span> chắc khỏe. <span class="sci-term">Heart</span> là cơ quan bằng cơ được <span class="sci-term">ribs</span> bảo vệ, co bóp (<span class="sci-term">contracts</span>) bơm máu mang thức ăn &amp; oxy qua <span class="sci-term">arteries</span> và nhận máu về qua <span class="sci-term">veins</span>.',
      example: 'Chân bị bó bột lâu ngày bắp chân thon yếu hẳn đi vì cơ không vận động; còn tim ta to cỡ nắm tay, bơm khoảng 3 lít máu mỗi phút!',
      hook: 'Tim là một <strong>cái bơm cơ bắp</strong> (size of a clenched fist) nằm sau khung xương sườn <strong>ribcage</strong>: mỗi lần <strong>contract</strong> (co lại), nó đẩy máu giàu thức ăn &amp; oxy đi nuôi cả cơ thể theo vòng tròn <strong>circulatory system</strong>.',
      hookEn: 'Your heart is a muscular organ protected by the ribcage; it contracts to pump blood with food and oxygen out through arteries and fills again from veins.',
      whenUsed: 'Gặp khi phân biệt artery vs vein, giải thích vai trò xương sườn (ribs/ribcage), mô tả cách tim co bóp (contract), hoặc giải thích vì sao chân bó bột/nằm giường lâu bị yếu cơ.',
      tts: 'Bài 2, 5Ab: Tập thể dục và vị trí trái tim. Muốn cơ bắp và xương khỏe không chỉ cần protein và canxi mà còn phải vận động; nếu nằm yên 4 tháng hoặc bó bột, cơ sẽ yếu đi rõ rệt. Tim là cơ quan cấu tạo chủ yếu từ cơ, to cỡ nắm tay, được các xương sườn tạo thành lồng ngực bảo vệ. William Harvey là người đầu tiên chứng minh tim là một cái bơm, bơm khoảng 3 lít máu mỗi phút. Tim co lại đẩy máu ra động mạch arteries và giãn ra đón máu về từ tĩnh mạch veins.',
      ttsEn: 'Lesson 2, Healthy exercises and Where the heart is. Exercise keeps muscles and bones strong. The heart is a muscular organ about the size of your clenched fist, protected by the ribs in the ribcage. William Harvey showed that the heart acts like a pump. When it contracts, it squeezes blood out into arteries, and when it gets bigger again, it fills with blood from veins.',
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Sơ đồ tim bơm máu qua tĩnh mạch và động mạch">' +
          '<rect x="8" y="8" width="304" height="164" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<rect x="108" y="22" width="104" height="132" rx="18" fill="none" stroke="var(--muted)" stroke-dasharray="5 4" stroke-width="1.5"/>' +
          '<text x="160" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--muted)">RIBCAGE (ribs)</text>' +
          '<path d="M160 132 C132 112 122 88 134 68 C144 54 156 60 160 72 C164 60 176 54 186 68 C198 88 188 112 160 132 Z" fill="var(--active-beacon)" fill-opacity="0.22" stroke="var(--active-beacon)" stroke-width="2.2"/>' +
          '<text x="160" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">HEART</text>' +
          '<text x="160" y="110" text-anchor="middle" font-size="9.5" fill="var(--muted)">~3 L / min</text>' +
          '<line x1="26" y1="88" x2="122" y2="88" stroke="var(--sci-part1)" stroke-width="3.5"/>' +
          '<polygon points="122,88 112,82 112,94" fill="var(--sci-part1)"/>' +
          '<text x="64" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sci-part1)">VEIN (IN)</text>' +
          '<text x="64" y="105" text-anchor="middle" font-size="9.5" fill="var(--muted)">fills heart</text>' +
          '<line x1="198" y1="88" x2="294" y2="88" stroke="var(--active-beacon)" stroke-width="3.5"/>' +
          '<polygon points="294,88 284,82 284,94" fill="var(--active-beacon)"/>' +
          '<text x="256" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--active-beacon)">ARTERY (OUT)</text>' +
          '<text x="256" y="105" text-anchor="middle" font-size="9.5" fill="var(--muted)">Food + Oxygen</text>' +
          '<text x="160" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Heart contracts → squeezes blood into arteries</text>' +
        '</svg>',
      points: [
        {
          label: 'Why we need exercise (Vì sao cần tập thể dục)',
          body: '<span class="sci-term">Proteins</span> tạo cơ và <span class="sci-term">calcium</span> tạo xương, nhưng phải vận động thì cơ và xương mới chắc khỏe. Người nằm giường thí nghiệm 4 tháng hay chân bị bó bột (<em>plaster cast</em>) sẽ có cơ nhỏ và yếu hẳn vì không vận động. Khi tập nặng: cơ mỏi, đổ mồ hôi, thở gấp và tim đập mạnh.'
        },
        {
          label: 'Heart, Organ & Ribcage (Trái tim & Lồng xương sườn)',
          body: '<span class="sci-term">Heart</span> là một <span class="sci-term">organ</span> (cơ quan giữ nhiệm vụ quan trọng) làm chủ yếu từ cơ, to cỡ nắm tay (<em>clenched fist</em>). Tim nằm trong ngực (<em>chest</em>) giữa hai phổi và được các xương sườn (<span class="sci-term">ribs</span>) ghép thành khung sườn (<span class="sci-term">ribcage</span>) bảo vệ.'
        },
        {
          label: 'How the heart pumps (Cơ chế bơm máu — William Harvey)',
          body: '<strong>William Harvey (1578–1678)</strong> chứng minh tim là một cái bơm, bơm khoảng <strong>3 lít máu/phút</strong>. Mỗi <span class="sci-term">heartbeat</span> gồm 2 nhịp: tim co lại (<span class="sci-term">contracts</span> = squashes up) đẩy máu ra ngoài, rồi phồng lớn lại để đón máu vào.'
        },
        {
          label: 'Arteries, Veins & Circulatory system (Mạch máu & Hệ tuần hoàn)',
          body: 'Mọi ống dẫn máu gọi là <span class="sci-term">blood vessels</span>, gồm <span class="sci-term">arteries</span> (dẫn máu <strong>RA khỏi tim</strong> khi tim co) và <span class="sci-term">veins</span> (dẫn máu <strong>VÀO tim</strong> khi tim giãn). Hệ tuần hoàn (<span class="sci-term">circulatory system</span>) đưa <strong>food</strong> (từ thức ăn) và <strong>oxygen</strong> (từ không khí hít vào) tới mọi bộ phận.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân biệt Động mạch & Tĩnh mạch (Artery vs Vein)',
          problem: 'What is the difference between an artery and a vein? Which organs in the list are blood vessels: artery, chest, lung, muscle, stomach, vein?',
          hint: 'Mẹo nhớ tiếng Anh: Artery bắt đầu bằng chữ A = Away from the heart (đi RA xa tim).',
          steps: [
            '<strong>Bước 1 (Khác nhau cốt lõi):</strong> An <strong>artery</strong> carries blood <em>away from the heart</em> (when the heart contracts). A <strong>vein</strong> carries blood <em>back into the heart</em> (when the heart gets bigger again).',
            '<strong>Bước 2 (Chọn blood vessels):</strong> Trong danh sách trên, chỉ có <strong>artery</strong> và <strong>vein</strong> là mạch máu (<em>blood vessels</em>); lung và stomach là các cơ quan khác.'
          ]
        },
        {
          type: 'Dạng 2 · Giải thích hiện tượng chân bó bột (Plaster cast leg)',
          problem: 'Một người mới tháo bột ở chân bị gãy; bắp chân bên trái thon nhỏ hơn bên phải. Chân nào vừa được bó bột và vì sao?',
          hint: 'Liên hệ vai trò của vận động (exercise) đối với sức mạnh và kích thước cơ bắp.',
          steps: [
            '<strong>Bước 1 (Xác định):</strong> <strong>The left leg</strong> (chân trái thon nhỏ hơn) là chân vừa bó bột.',
            '<strong>Bước 2 (Giải thích chuẩn EN):</strong> <em>"While the leg was in a plaster cast, its muscles could not move or exercise, so they became smaller and weaker."</em>'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Đảo ngược chiều chảy của artery và vein',
          wrong: 'Nghĩ vein bơm máu ra khỏi tim còn artery đưa máu về tim.',
          right: 'Nhớ chữ cái đầu: <strong>A</strong>rtery = <strong>A</strong>way (đi ra khỏi tim); <strong>Ve</strong>in = đi <strong>Về</strong> tim!'
        },
        {
          title: 'Quên 2 thứ máu vận chuyển tới mọi bộ phận',
          wrong: 'Chỉ ghi máu mang oxygen mà quên mất food.',
          right: 'Máu luôn vận chuyển cả <strong>food</strong> (từ thức ăn) VÀ <strong>oxygen</strong> (từ không khí hít vào) tới mọi bộ phận cơ thể.'
        }
      ],
      quickCheck: [
        {
          q: 'Which bones protect the heart and lungs inside the chest?',
          opts: ['Shoulder blades', 'Ribs (forming the ribcage)', 'Elbow joints', 'Leg bones'],
          ans: 1,
          exp: 'Các xương sườn (ribs) hợp thành lồng xương sườn (ribcage) bảo vệ tim và phổi.'
        },
        {
          q: 'When the heart muscle contracts, where is the blood squeezed into?',
          opts: ['Into the stomach', 'Into the veins', 'Into the arteries', 'Into the lungs only'],
          ans: 2,
          exp: 'Khi tim co (contracts), máu bị ép đẩy ra ngoài vào các động mạch (arteries).'
        },
        {
          q: 'Why does the heart need to pump blood continuously around the body?',
          opts: ['To carry food and oxygen to all parts of the body', 'To make the ribs grow softer', 'To stop muscles from ever contracting', 'To store starch inside the chest'],
          ans: 0,
          exp: 'Tim bơm máu liên tục qua hệ tuần hoàn để cung cấp đủ thức ăn (food) và oxy (oxygen) cho mọi tế bào.'
        }
      ]
    },
    {
      num: 'Lesson 3',
      name: '5Ac: Heartbeat, Pulse rates & Heart bypass (Nhịp tim & Mạch vành)',
      pages: 'tr. 10–13',
      core: '<span class="sci-term">Pulse rate</span> đo bằng <span class="sci-term">beats per minute</span> (bpm), tăng khi vận động hoặc hồi hộp và cần thời gian hồi phục. Mỡ làm tắc <span class="sci-term">coronary arteries</span> gây bệnh tim và có thể phải phẫu thuật <span class="sci-term">heart bypass</span>.',
      example: 'Eric đo mạch 4 lần được 88, 86, 89, 45 bpm → số 45 bị sai lệch rõ rệt (do mất mạch hoặc đếm thiếu nửa phút) nên phải đo lặp lại!',
      hook: 'Cảm giác đập ở cổ tay (<span class="sci-term">pulse</span>) chính là từng đợt máu bị tim đẩy qua động mạch; và chính cơ tim cũng cần máu nuôi qua <strong>coronary arteries</strong> — nếu mỡ làm tắc mạch này, bác sĩ phải ghép 1 đoạn tĩnh mạch đi vòng (<strong>bypass</strong>).',
      hookEn: 'Your pulse rate (beats per minute) rises with exercise or nerves and takes time to return to normal; if fat blocks a coronary artery, a heart bypass routes blood around the blockage.',
      whenUsed: 'Gặp khi thiết kế thí nghiệm công bằng (fair test), tìm số đo bất thường (như bảng của Eric), so sánh tốc độ hồi phục mạch, hoặc giải thích phẫu thuật bắc cầu mạch vành.',
      tts: 'Bài 3, 5Ac: Nhịp tim, mạch đập và phẫu thuật bắc cầu tim. Bác sĩ nghe tim bằng ống nghe stethoscope do René Laënnec phát minh năm 1816. Ta bắt mạch ở cổ tay và đo nhịp mạch theo đơn vị beats per minute. Khi làm thí nghiệm công bằng fair test, chỉ thay đổi một yếu tố duy nhất và giữ nguyên các yếu tố khác. Nhịp mạch tăng khi tập thể dục hoặc lo lắng, nhưng tập càng nặng thì thời gian hồi về mức bình thường càng lâu. Nếu ăn nhiều chất béo, hút thuốc và lười vận động, động mạch vành coronary arteries có thể bị tắc, cần ghép đoạn tĩnh mạch từ chân nối vòng qua chỗ tắc gọi là heart bypass operation.',
      ttsEn: 'Lesson 3, Heartbeat, pulse rates and heart bypass surgery. Your pulse is blood pushed through your arteries with each heartbeat, measured in beats per minute. In a fair test, you change only one factor at a time. Coronary arteries supply the heart muscle with food and oxygen. If fat blocks them, a surgeon sews a piece of vein around the blockage in a heart bypass operation.',
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Sơ đồ tắc động mạch vành và phẫu thuật bắc cầu tim">' +
          '<rect x="8" y="8" width="304" height="164" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="160" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">CORONARY ARTERY &amp; HEART BYPASS</text>' +
          '<line x1="28" y1="88" x2="292" y2="88" stroke="var(--active-beacon)" stroke-width="14" stroke-linecap="round" stroke-opacity="0.25"/>' +
          '<line x1="28" y1="88" x2="124" y2="88" stroke="var(--active-beacon)" stroke-width="6" stroke-linecap="round"/>' +
          '<line x1="196" y1="88" x2="292" y2="88" stroke="var(--active-beacon)" stroke-width="6" stroke-linecap="round"/>' +
          '<ellipse cx="160" cy="88" rx="34" ry="12" fill="var(--sci-exam)" stroke="var(--ink)" stroke-width="1.4"/>' +
          '<text x="160" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--surface)">FAT BLOCK</text>' +
          '<path d="M84 88 C94 38 226 38 236 88" fill="none" stroke="var(--sci-lab)" stroke-width="5.5" stroke-dasharray="6 3"/>' +
          '<polygon points="168,51 156,45 156,57" fill="var(--sci-lab)"/>' +
          '<text x="160" y="42" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sci-lab)">Bypass: piece of vein (from leg)</text>' +
          '<rect x="24" y="118" width="272" height="44" rx="10" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="160" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Blood detours around blockage → heart muscle gets food + O₂</text>' +
          '<text x="160" y="152" text-anchor="middle" font-size="9.5" fill="var(--muted)">Pulse rate = beats per minute (bpm) · Fair test = change 1 factor only</text>' +
        '</svg>',
      points: [
        {
          label: 'Pulse, Stethoscope & Repeat Measurements (Bắt mạch & Đo lặp lại)',
          body: 'Ống nghe <span class="sci-term">stethoscope</span> do <strong>René Laënnec</strong> phát minh năm 1816 (từ 24 tờ giấy cuộn tròn). <span class="sci-term">Pulse</span> ở cổ tay là máu bị đẩy qua động mạch theo mỗi nhịp tim; <span class="sci-term">pulse rate</span> đo bằng <span class="sci-term">beats per minute</span> (bpm). Trong bảng Eric (88, 86, 89, <strong>45</strong>), kết quả <strong>45</strong> kém chính xác nhất vì lệch quá xa 3 lần kia.'
        },
        {
          label: 'Fair test & Prediction (Thí nghiệm công bằng & Dự đoán)',
          body: 'Các yếu tố có thể thay đổi gọi là <span class="sci-term">factors</span>. Trong một <span class="sci-term">fair test</span>, ta chỉ thay đổi <strong>DUY NHẤT 1 yếu tố</strong> (ví dụ độ nặng của bài tập), giữ nguyên mọi yếu tố khác (cùng người, cùng thời gian đo, nghỉ về mức ban đầu). Dự đoán trước kết quả gọi là <span class="sci-term">prediction</span>.'
        },
        {
          label: 'Changing pulse rates (Biến đổi & Hồi phục nhịp mạch)',
          body: 'Nhịp mạch tăng khi lo lắng (<em>nervous</em>) hoặc tập thể dục (<em>exercise</em>). Tập càng nặng, mạch tăng càng cao (tới mức tối đa) và <strong>mất nhiều thời gian hơn</strong> để trở về bình thường so với khi tập nhẹ hay chỉ hồi hộp (VD: Owen lướt sóng &gt; Rachel đi bộ &gt; Ben xem TV; Dina chạy hết sức hồi phục lâu hơn Megan đi tàu lượn siêu tốc).'
        },
        {
          label: 'Coronary arteries & Heart bypass (Mạch vành & Phẫu thuật bắc cầu)',
          body: '<span class="sci-term">Coronary arteries</span> nuôi chính cơ tim. Ăn quá nhiều mỡ, ít tập, uống nhiều rượu, hút thuốc làm mỡ bám vào thành mạch gây tắc → cơ tim thiếu food &amp; oxygen → một phần tim chết dần (<span class="sci-term">heart disease</span>). Phẫu thuật <span class="sci-term">heart bypass operation</span> cắt 1 đoạn tĩnh mạch (từ chân) khâu nối vòng qua chỗ tắc.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phát hiện số đo sai lệch (Anomalous reading — Eric)',
          problem: 'Eric measured his pulse rate 4 times in a row: 88, 86, 89, 45 bpm. Which result is least accurate and why?',
          hint: 'So sánh 4 con số xem số nào lệch hẳn khỏi cụm còn lại.',
          steps: [
            '<strong>Bước 1 (Chọn số sai lệch):</strong> <strong>Try 4 (45 bpm)</strong> is the least accurate result.',
            '<strong>Bước 2 (Giải thích chuẩn EN):</strong> <em>"45 bpm is much lower than the other three readings (86–89 bpm), which are all close together. Eric probably lost his pulse or only counted for 30 seconds without doubling."</em>'
          ]
        },
        {
          type: 'Dạng 2 · So sánh thời gian hồi phục (Harry, Dina, Megan)',
          problem: 'Harry đi bộ leo dốc nhẹ, Dina chạy hết tốc lực, Megan vừa ngồi tàu lượn siêu tốc vì sợ. Nhịp mạch của ai mất lâu nhất để về bình thường?',
          hint: 'So sánh 2 nguyên nhân làm mạch tăng: hồi hộp (nervous) vs vận động nặng (hard exercise).',
          steps: [
            '<strong>Bước 1 (Xác định):</strong> <strong>Dina\'s pulse rate</strong> will take the longest to go back to normal.',
            '<strong>Bước 2 (Giải thích):</strong> Dina đang làm <em>hard exercise</em> (chạy hết sức), còn Harry chỉ tập nhẹ và Megan chỉ tăng mạch do <em>nervous</em> (sợ hãi) nên mạch hạ nhanh hơn nhiều.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Đổi cùng lúc 2 yếu tố trong Fair test',
          wrong: 'Cho bạn A chạy 1 phút rồi so sánh với bạn B nhảy dây 3 phút để kết luận bài nào làm mạch tăng cao hơn.',
          right: '<strong>Fair test</strong> chỉ được đổi <strong>1 factor</strong> duy nhất (chỉ đổi kiểu bài tập; phải giữ nguyên người tập và thời gian tập!).'
        },
        {
          title: 'Nhầm tim bơm máu nên bản thân tim không cần mạch máu nuôi',
          wrong: 'Nghĩ tim chứa sẵn đầy máu bên trong nên không cần động mạch nuôi cơ tim.',
          right: 'Thành cơ tim dày cần riêng hệ <strong>coronary arteries</strong> (động mạch vành) cung cấp <em>food and oxygen</em>.'
        }
      ],
      quickCheck: [
        {
          q: 'In a fair test investigating how exercise affects pulse rate, how many factors should you change at a time?',
          opts: ['Change all factors at once', 'Change only one factor and keep others the same', 'Change no factors at all', 'Never repeat measurements'],
          ans: 1,
          exp: 'Nguyên tắc vàng của fair test là chỉ thay đổi đúng 1 yếu tố (factor) để biết chắc nguyên nhân gây ra kết quả.'
        },
        {
          q: 'What does a surgeon use to route blood around a blocked coronary artery during a heart bypass operation?',
          opts: ['A piece of rib bone', 'A piece of vein (e.g. from the leg)', 'A plastic tube filled with starch', 'A biceps muscle'],
          ans: 1,
          exp: 'Bác sĩ cắt một đoạn tĩnh mạch (piece of vein, thường lấy từ chân) khâu nối vòng hai đầu chỗ tắc để máu đi vòng qua.'
        },
        {
          q: 'Whose pulse rate takes longer to return to normal: someone who just finished a hard sprint, or someone who felt nervous on a rollercoaster?',
          opts: ['The person who felt nervous', 'The person who did the hard sprint', 'Both return in 1 second', 'Neither pulse rate ever went up'],
          ans: 1,
          exp: 'Nhịp mạch sau vận động nặng (hard exercise) luôn mất nhiều thời gian hồi về bình thường hơn so với khi chỉ hồi hộp (nervous).'
        }
      ]
    },
    {
      num: 'Lesson 4',
      name: '5Ad: On the pulse & Muscles–Bones (Đồ thị mạch & Cơ nhị đầu–tam đầu)',
      pages: 'tr. 14–15',
      core: 'Nhà khoa học đo nhiều người &amp; vẽ <span class="sci-term">line graph</span> để thấy xu hướng hồi phục. Cơ luôn đi theo cặp đối kháng gắn vào xương qua khớp (<span class="sci-term">joints</span>): nâng cẳng tay thì <span class="sci-term">biceps contracts</span> &amp; <span class="sci-term">triceps relaxes</span>.',
      example: 'Bethany tập nặng hơn Anita vì mạch lúc 0 phút cao hơn (145 vs 130 bpm) và mất tới 6 phút mới ổn định ở 86 bpm (Anita chỉ mất 4 phút ổn định ở 88 bpm).',
      hook: 'Cơ bắp chỉ biết <strong>kéo</strong> khi co ngắn lại (<span class="sci-term">contracts</span>), không biết đẩy — nên muốn gập và duỗi cánh tay tại khớp khuỷu (<span class="sci-term">elbow joint</span>) bắt buộc phải có cặp <strong>biceps</strong> &amp; <strong>triceps</strong> thay phiên kéo ngược chiều!',
      hookEn: 'Muscles work in pairs at joints: to lift your lower arm, the biceps contracts while the triceps relaxes; during exercise, muscles work faster so the heart beats faster to supply more blood.',
      whenUsed: 'Gặp khi đọc/chọn biểu đồ đường (line graph như bảng Anita, Bethany, Sasha), giải thích vì sao phải đo nhiều người, hoặc điền contracts/relaxes cho cặp cơ biceps và triceps.',
      tts: 'Bài 4, 5Ad: Đồ thị nhịp mạch và cặp cơ đối kháng. Nhà khoa học lặp lại phép đo để tránh sai sót và đo trên nhiều người để kiểm tra quy luật chung. Dữ liệu thay đổi theo thời gian được vẽ bằng biểu đồ đường line graph. So sánh hai bảng: Bethany tập nặng hơn Anita vì nhịp mạch ban đầu là 145 nhịp mỗi phút so với 130, và mất 6 phút mới về mức ổn định so với 4 phút của Anita. Cơ gắn vào xương và kéo xương chuyển động tại các khớp joints như khớp khuỷu tay. Khi gập tay lên, cơ nhị đầu biceps co lại ngắn hơn và cơ tam đầu triceps giãn dài ra; khi duỗi tay xuống thì ngược lại.',
      ttsEn: 'Lesson 4, On the pulse and Muscles and exercise. Scientists repeat measurements and test many people to spot reliable patterns, shown on a line graph. Muscles are attached to bones and work in pairs at joints. To lift your lower arm, your biceps contracts and gets shorter while your triceps relaxes and gets longer. When muscles work harder during exercise, they need more blood, so your heart beats faster.',
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Sơ đồ cặp cơ nhị đầu tam đầu và đồ thị hồi phục nhịp mạch">' +
          '<rect x="8" y="8" width="304" height="164" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="88" y="26" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sci-part1)">ARM LIFT (UP)</text>' +
          '<line x1="72" y1="42" x2="72" y2="122" stroke="var(--muted)" stroke-width="7" stroke-linecap="round"/>' +
          '<line x1="72" y1="122" x2="136" y2="96" stroke="var(--muted)" stroke-width="6.5" stroke-linecap="round"/>' +
          '<circle cx="72" cy="122" r="6" fill="var(--sci-exam)"/>' +
          '<ellipse cx="86" cy="80" rx="11" ry="26" fill="var(--active-beacon)" fill-opacity="0.35" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<ellipse cx="58" cy="82" rx="6" ry="30" fill="var(--sci-part1)" fill-opacity="0.22" stroke="var(--sci-part1)" stroke-width="1.6"/>' +
          '<text x="128" y="64" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--active-beacon)">Biceps</text>' +
          '<text x="128" y="76" text-anchor="middle" font-size="9" fill="var(--ink)">contracts</text>' +
          '<text x="36" y="78" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sci-part1)">Triceps</text>' +
          '<text x="36" y="90" text-anchor="middle" font-size="9" fill="var(--muted)">relaxes</text>' +
          '<text x="72" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--sci-exam)">Elbow joint</text>' +
          '<line x1="164" y1="22" x2="164" y2="160" stroke="var(--border)" stroke-width="1.2"/>' +
          '<text x="240" y="26" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sci-lab)">RECOVERY GRAPH</text>' +
          '<line x1="184" y1="140" x2="298" y2="140" stroke="var(--muted)" stroke-width="1.5"/>' +
          '<line x1="184" y1="42" x2="184" y2="140" stroke="var(--muted)" stroke-width="1.5"/>' +
          '<polyline points="188,52 214,84 240,106 266,118 292,118" fill="none" stroke="var(--active-beacon)" stroke-width="2.4"/>' +
          '<polyline points="188,68 214,96 240,116 266,116 292,116" fill="none" stroke="var(--sci-part1)" stroke-width="2.4"/>' +
          '<text x="242" y="54" font-size="9.5" font-weight="800" fill="var(--active-beacon)">Bethany (145→86, 6m)</text>' +
          '<text x="242" y="68" font-size="9.5" font-weight="800" fill="var(--sci-part1)">Anita (130→88, 4m)</text>' +
          '<text x="240" y="156" text-anchor="middle" font-size="9.5" fill="var(--muted)">Time after exercise (min)</text>' +
        '</svg>',
      points: [
        {
          label: 'Repeat measurements & Many people (Đo lặp lại & Đo nhiều người)',
          body: 'Đo lặp lại (<em>repeat measurements</em>) giúp chắc chắn không bị sai sót; đo trên <strong>nhiều người khác nhau</strong> giúp kiểm chứng quy luật chung (ví dụ kiểm tra dự đoán "nhịp mạch không bao giờ vượt 140 bpm" — chỉ đo 1 người thì không thể kết luận đúng hay sai!).'
        },
        {
          label: 'Line graph: Anita vs Bethany & Sasha (Biểu đồ đường)',
          body: '<strong>Line graph</strong> nối liền các điểm đo liên tục theo thời gian (khác cột rời <em>bar chart</em>). So sánh: <strong>Anita</strong> (0→130, 2→104, 4→88, 6→88, 8→88 bpm; hồi phục sau <strong>4 phút</strong>) vs <strong>Bethany</strong> (0→145, 2→115, 4→96, 6→86, 8→86 bpm; hồi phục sau <strong>6 phút</strong>) → Bethany tập nặng hơn! Đồ thị Sasha: đoạn A (~82 bpm) = ăn uống; đoạn B (~120 bpm) = chạy bắt xe buýt; đoạn C (~137 bpm) = tập aerobics cường độ cao.'
        },
        {
          label: 'Muscles, Bones & Joints (Cặp cơ đối kháng Biceps – Triceps)',
          body: '<span class="sci-term">Muscles</span> gắn vào <span class="sci-term">bones</span> và kéo xương di chuyển tại <span class="sci-term">joints</span> (khớp: khuỷu tay <em>elbow</em>, đầu gối <em>knee</em>, vai <em>shoulder</em>). Nâng cẳng tay lên: <span class="sci-term">biceps contracts</span> (ngắn &amp; phồng) + <span class="sci-term">triceps relaxes</span> (dài &amp; mảnh). Hạ cẳng tay xuống: <strong>triceps contracts</strong> + <strong>biceps relaxes</strong>.'
        },
        {
          label: 'Why heart beats faster during exercise (Mối liên hệ Cơ ↔ Tim)',
          body: 'Khi tập thể dục (chống đẩy dùng cơ tay, chạy dùng cơ chân, bơi dùng cả tay &amp; chân), cơ phải <em>contract and relax</em> liên tục → cần <strong>nhiều máu hơn</strong> (chở thêm food &amp; oxygen) → tim bắt buộc đập nhanh hơn!'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc bảng so sánh Anita & Bethany',
          problem: 'From the tables: Anita (0m: 130, 2m: 104, 4m: 88, 6m: 88, 8m: 88) and Bethany (0m: 145, 2m: 115, 4m: 96, 6m: 86, 8m: 86). Who was doing the harder exercise? Give TWO reasons.',
          hint: 'Nhìn vào 2 cột mốc vàng: (1) nhịp mạch ngay lúc 0 phút và (2) số phút để mạch ngừng giảm (ổn định).',
          steps: [
            '<strong>Bước 1 (Kết luận):</strong> <strong>Bethany</strong> was doing the harder exercise.',
            '<strong>Bước 2 (Lý do 1 — Đỉnh mạch cao hơn):</strong> At 0 minutes, Bethany\'s pulse rate was higher (<strong>145 bpm</strong> compared to Anita\'s <strong>130 bpm</strong>).',
            '<strong>Bước 3 (Lý do 2 — Hồi phục lâu hơn):</strong> Bethany\'s pulse rate took longer to return to normal (<strong>6 minutes</strong> to level off at 86 bpm, while Anita only took <strong>4 minutes</strong> to level off at 88 bpm).'
          ]
        },
        {
          type: 'Dạng 2 · Điền trạng thái cơ Biceps / Triceps',
          problem: 'Describe what happens to the biceps and triceps muscles when you lower your forearm straight back down.',
          hint: 'Hạ cẳng tay xuống ngược chiều với nâng lên — cơ phía sau cánh tay (triceps) phải kéo!',
          steps: [
            '<strong>Bước 1 (Xác định cơ kéo):</strong> Để kéo cẳng tay hạ xuống, cơ ở mặt sau là <strong>triceps</strong> co lại.',
            '<strong>Bước 2 (Viết câu chuẩn EN):</strong> <em>"To move the lower arm back down, the triceps muscle contracts (gets shorter) and the biceps muscle relaxes (gets longer)."</em>'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Chọn nhầm Bar chart thay vì Line graph cho dữ liệu theo thời gian',
          wrong: 'Vẽ các cột đứng rời rạc (bar chart) để biểu diễn nhịp mạch sau 0, 2, 4, 6, 8 phút.',
          right: 'Dữ liệu biến thiên liên tục theo thời gian phải dùng <strong>line graph</strong> (nối liền các điểm tọa độ bằng đường gấp khúc).'
        },
        {
          title: 'Viết "muscles push bones" (cơ đẩy xương)',
          wrong: 'Giải thích khi hạ tay xuống thì biceps đẩy xương cẳng tay ra xa.',
          right: 'Cơ <strong>CHỈ CÓ THỂ KÉO (pull)</strong> khi co lại! Muốn chuyển động chiều ngược lại, cơ đối diện (<em>triceps</em>) phải co để kéo.'
        }
      ],
      quickCheck: [
        {
          q: 'When you lift your lower arm up towards your shoulder, what do your upper arm muscles do?',
          opts: ['Both biceps and triceps relax', 'Biceps contracts and triceps relaxes', 'Triceps contracts and biceps relaxes', 'Both biceps and triceps push the bone'],
          ans: 1,
          exp: 'Khi gập/nâng cẳng tay lên, cơ phía trước (biceps) co ngắn lại (contracts) còn cơ phía sau (triceps) giãn ra (relaxes).'
        },
        {
          q: 'Why did Bethany take 6 minutes to recover while Anita only took 4 minutes?',
          opts: ['Bethany was doing harder exercise', 'Anita has no arteries', 'Bethany stopped breathing', 'Anita was measuring with a bar chart'],
          ans: 0,
          exp: 'Tập càng nặng thì nhịp mạch lúc dừng càng cao (145 vs 130) và mất nhiều thời gian hồi phục hơn (6 phút vs 4 phút).'
        },
        {
          q: 'Why does your heart beat faster when you exercise?',
          opts: ['Because muscles need more blood carrying food and oxygen', 'Because bones melt when moving', 'Because the ribcage stops protecting the heart', 'Because veins turn into muscles'],
          ans: 0,
          exp: 'Khi tập thể dục, cơ bắp co giãn liên tục nên cần nhiều máu mang thức ăn và oxy hơn, khiến tim đập nhanh hơn.'
        }
      ]
    },
    {
      num: 'Lesson 5',
      name: '5Ae: Drugs, Smoking & Alcohol (Thuốc, thuốc lá & rượu bia)',
      pages: 'tr. 16–17',
      core: '<span class="sci-term">Drug</span> là chất làm thay đổi cách cơ thể hoạt động. <span class="sci-term">Medicines</span> giúp chữa bệnh nhưng có thể gây <span class="sci-term">side-effects</span>; còn <span class="sci-term">nicotine</span>, <span class="sci-term">tar</span>, <span class="sci-term">alcohol</span>, <span class="sci-term">illegal drugs</span> và <span class="sci-term">solvent abuse</span> tàn phá tim, phổi, gan và não.',
      example: 'Ben Johnson (1988) bị tước HCV Olympic 100 m sau 2 ngày vì dùng doping; trong khi Maurice Green (1999) lập kỉ lục 9.79 giây công bằng.',
      hook: 'Không phải mọi <strong>drug</strong> đều xấu (<em>medicines</em> cứu người khi dùng đúng chỉ định!), nhưng lạm dụng thuốc, thuốc lá (<strong>nicotine + tar</strong>), rượu bia (<strong>alcohol</strong>), ma túy (<strong>illegal drugs</strong>) hay hít keo (<strong>solvent abuse</strong>) đều gây nghiện và hủy hoại cơ quan sống.',
      hookEn: 'A drug changes how the body works: medicines help cure illness when used safely, whereas nicotine, tar, excess alcohol, illegal drugs, and solvent abuse cause addiction and severe organ damage.',
      whenUsed: 'Gặp khi định nghĩa drug/medicine/side-effect/addictive, phân biệt tác hại của nicotine vs tar trong khói thuốc, hoặc phân loại chất trẻ em/người lớn được mua vs chất cấm hoàn toàn.',
      tts: 'Bài 5, 5Ae: Thuốc, thuốc lá, rượu bia và các chất gây hại. Drug là bất kỳ chất nào làm thay đổi cách cơ thể hoạt động. Thuốc chữa bệnh medicines như aspirin hay kháng sinh antibiotics rất có ích, nhưng phải uống đúng hướng dẫn vì có thể gây dị ứng, quá liều hoặc tác dụng phụ side-effects như đau đầu, buồn nôn. Thuốc lá chứa nicotine gây nghiện và làm tắc động mạch dẫn tới đau tim heart attacks, cùng nhựa hắc ín tar bám đen phổi gây ung thư phổi lung cancer. Rượu bia uống nhiều làm hại dạ dày, gan và não. Ma túy bất hợp pháp như heroin, cocaine và hít hơi keo solvent abuse gây nghiện nặng, tổn thương não nghiêm trọng và có thể dẫn đến tử vong.',
      ttsEn: 'Lesson 5, Drugs, smoking and alcohol. A drug is a substance that changes the way your body works. Medicines like aspirin and antibiotics help us recover, though they can cause side-effects or harm if taken wrongly. Cigarettes contain addictive nicotine, which can block arteries and cause heart attacks, and sticky black tar, which causes lung cancer. Large amounts of alcohol damage the stomach, liver and brain, while illegal drugs and solvent abuse cause addiction, serious brain damage and death.',
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Sơ đồ phân loại thuốc và tác hại lên các cơ quan">' +
          '<rect x="8" y="8" width="304" height="164" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="160" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">DRUGS: CHANGE HOW YOUR BODY WORKS</text>' +
          '<rect x="16" y="40" width="90" height="118" rx="10" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.8"/>' +
          '<text x="61" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">MEDICINES</text>' +
          '<text x="61" y="74" text-anchor="middle" font-size="9.5" fill="var(--ink)">Aspirin</text>' +
          '<text x="61" y="88" text-anchor="middle" font-size="9.5" fill="var(--ink)">Antibiotics</text>' +
          '<text x="61" y="106" text-anchor="middle" font-size="9" fill="var(--muted)">Help recover</text>' +
          '<text x="61" y="122" text-anchor="middle" font-size="9" fill="var(--sci-exam)">Beware: allergy,</text>' +
          '<text x="61" y="135" text-anchor="middle" font-size="9" fill="var(--sci-exam)">overdose,</text>' +
          '<text x="61" y="148" text-anchor="middle" font-size="9" fill="var(--sci-exam)">side-effects</text>' +
          '<rect x="115" y="40" width="90" height="118" rx="10" fill="var(--surface-soft)" stroke="var(--sci-exam)" stroke-width="1.8"/>' +
          '<text x="160" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sci-exam)">SMOKE &amp; DRINK</text>' +
          '<text x="160" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Nicotine</text>' +
          '<text x="160" y="89" text-anchor="middle" font-size="9" fill="var(--muted)">addictive · heart</text>' +
          '<text x="160" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Tar (black)</text>' +
          '<text x="160" y="119" text-anchor="middle" font-size="9" fill="var(--muted)">lung cancer</text>' +
          '<text x="160" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Alcohol</text>' +
          '<text x="160" y="149" text-anchor="middle" font-size="9" fill="var(--muted)">stomach/liver/brain</text>' +
          '<rect x="214" y="40" width="90" height="118" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<text x="259" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--active-beacon)">BANNED / ABUSE</text>' +
          '<text x="259" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Illegal drugs</text>' +
          '<text x="259" y="89" text-anchor="middle" font-size="9" fill="var(--muted)">heroin, cocaine</text>' +
          '<text x="259" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Solvent abuse</text>' +
          '<text x="259" y="121" text-anchor="middle" font-size="9" fill="var(--muted)">glues, lighter fluid</text>' +
          '<text x="259" y="142" text-anchor="middle" font-size="9" font-weight="700" fill="var(--active-beacon)">Brain damage</text>' +
          '<text x="259" y="153" text-anchor="middle" font-size="9" font-weight="700" fill="var(--active-beacon)">&amp; death!</text>' +
        '</svg>',
      points: [
        {
          label: 'Drugs, Medicines & Side-effects (Thuốc chữa bệnh & Tác dụng phụ)',
          body: '<span class="sci-term">Drug</span> là chất làm thay đổi cách cơ thể hoạt động. <span class="sci-term">Medicines</span> (thuốc chữa bệnh: <em>aspirin, antibiotics</em>) giúp khỏi bệnh, nhưng nhiều loại cần đơn bác sĩ (<em>prescription</em>) vì nguy hiểm nếu dị ứng (<em>allergic</em>), uống quá liều, hoặc gây <span class="sci-term">side-effects</span> (tác dụng phụ khó chịu như đau đầu, buồn nôn).'
        },
        {
          label: 'Cigarettes: Nicotine vs Tar (Thuốc lá tàn phá tim & phổi)',
          body: 'Khói thuốc chứa <span class="sci-term">nicotine</span> (gây cảm giác thư giãn giả, <span class="sci-term">addictive</span> = gây nghiện, làm tắc động mạch → <span class="sci-term">heart attacks</span>) và <span class="sci-term">tar</span> (chất nhựa đen dính bám kín phổi → <span class="sci-term">lung cancer</span> và khó thở).'
        },
        {
          label: 'Alcohol (Rượu bia & Nghiện rượu)',
          body: '<span class="sci-term">Alcohol</span> uống lượng rất nhỏ ít hại, nhưng uống nhiều (<em>large quantities</em>) sẽ phá hủy <strong>dạ dày (stomach), gan (liver) và não (brain)</strong>. Người nghiện rượu (<em>alcoholics</em>) cảm thấy không thể sống thiếu rượu.'
        },
        {
          label: 'Illegal drugs & Solvent abuse (Ma túy cấm & Hít dung môi)',
          body: '<span class="sci-term">Illegal drugs</span> (như <em>heroin, cocaine</em>) bị cấm hoàn toàn vì cực kỳ nguy hiểm: gây nghiện, tổn thương não và tử vong. Hít hơi keo dán mạnh hoặc ga bật lửa gọi là <span class="sci-term">solvent abuse</span> — cũng gây nghiện và hủy hoại não nghiêm trọng.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân biệt tác hại Nicotine và Tar',
          problem: 'Name two harmful substances in cigarette smoke and state one health problem each substance causes.',
          hint: 'Ghép cặp chuẩn: Nicotine → mạch máu & tim; Tar → lá phổi.',
          steps: [
            '<strong>Bước 1 (Nicotine):</strong> <strong>Nicotine</strong> is <em>addictive</em> and can block arteries, causing <strong>heart attacks</strong>.',
            '<strong>Bước 2 (Tar):</strong> <strong>Tar</strong> is a sticky black substance that collects in the lungs and causes <strong>lung cancer</strong> and breathing problems.'
          ]
        },
        {
          type: 'Dạng 2 · Vì sao phải uống thuốc đúng liều trên hộp?',
          problem: 'Why should you always take medicines exactly as the instructions say on the packet?',
          hint: 'Nhớ 3 lý do thuốc chữa bệnh có thể trở nên nguy hiểm.',
          steps: [
            '<strong>Bước 1 (Ý chính):</strong> Taking too much medicine can be dangerous or harmful to your body, and may cause serious <strong>side-effects</strong> (like headaches or feeling sick).',
            '<strong>Bước 2 (Lưu ý thêm):</strong> Một số người còn bị dị ứng (<em>allergic</em>) với thành phần thuốc nên thuốc kê đơn phải có bác sĩ chỉ định.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Đánh đồng "drug" chỉ là ma túy bất hợp pháp',
          wrong: 'Trả lời aspirin hay caffeine trong cola không phải là drug.',
          right: 'Mọi chất làm thay đổi cách cơ thể hoạt động đều là <strong>drug</strong> (gồm cả <em>medicines</em> có ích lẫn <em>illegal drugs</em> bị cấm).'
        },
        {
          title: 'Trộn lẫn tác hại của nicotine và tar',
          wrong: 'Nói nicotine làm đen phổi gây ung thư phổi, còn tar gây nghiện.',
          right: '<strong>Nicotine</strong> = gây nghiện (<em>addictive</em>) + tắc động mạch (<em>heart attacks</em>); <strong>Tar</strong> = nhựa đen bám phổi → <em>lung cancer</em>.'
        }
      ],
      quickCheck: [
        {
          q: 'Which sticky black substance in cigarette smoke causes lung cancer and breathing problems?',
          opts: ['Calcium', 'Tar', 'Starch', 'Antibiotics'],
          ans: 1,
          exp: 'Tar (nhựa hắc ín đen dính) bám vào phổi người hút thuốc gây ung thư phổi (lung cancer) và khó thở.'
        },
        {
          q: 'Which three organs are damaged by drinking large quantities of alcohol?',
          opts: ['Ribs, biceps and triceps', 'Stomach, liver and brain', 'Teeth, gums and elbow', 'Ears, hair and nails'],
          ans: 1,
          exp: 'Uống nhiều rượu (alcohol) làm tổn thương 3 cơ quan: dạ dày (stomach), gan (liver) và não (brain).'
        },
        {
          q: 'What is sniffing fumes from strong glues or lighter fluid called?',
          opts: ['Balanced diet', 'Heart bypass', 'Solvent abuse', 'Fair test'],
          ans: 2,
          exp: 'Hít hơi keo dán mạnh hoặc dung dịch bật lửa là solvent abuse — gây nghiện và tổn thương não nghiêm trọng.'
        }
      ]
    }
  ];

  window.SCIENCE6_UNIT_META['p1-u01'] = {
    code: 'Part 1 · Unit 5A',
    title: 'Keeping healthy (Sống khỏe mạnh)',
    principleTitle: 'Đủ chất · Tim khỏe · Cơ vững · Tránh chất độc hại',
    principle: 'Một cơ thể khỏe mạnh dựa trên 3 trụ cột liên kết chặt chẽ: <strong>ăn cân bằng 5 nhóm chất</strong> (cung cấp năng lượng, tạo cơ–xương, ngừa bệnh), <strong>vận động thường xuyên</strong> để cơ bắp &amp; trái tim bơm máu giàu thức ăn + oxy hiệu quả, và <strong>tránh xa chất độc gây nghiện</strong>.',
    principleEn: 'Staying healthy relies on three connected pillars: eating a balanced diet, exercising regularly so muscles and the heart pump food and oxygen efficiently, and avoiding harmful or addictive drugs.',
    ttsSummary: 'Unit 5A, Keeping healthy — Sống khỏe mạnh. Nguyên lý gốc: cơ thể cần chế độ ăn cân bằng đủ 5 nhóm chất gồm bột đường, chất béo, đạm, chất xơ, vitamin và khoáng chất. Khi tập thể dục, cặp cơ đối kháng biceps và triceps kéo xương chuyển động tại khớp, làm cơ cần nhiều máu hơn nên tim đập nhanh hơn để bơm thức ăn và oxy qua động mạch arteries và đón máu về qua tĩnh mạch veins. Để bảo vệ tim, phổi, gan và não, cần tránh ăn quá nhiều mỡ gây tắc mạch vành, không hút thuốc lá chứa nicotine và tar, không lạm dụng rượu bia, ma túy hay hít dung môi.',
    ttsEnSummary: 'Unit 5A, Keeping healthy. A healthy body needs a balanced diet for energy, growth and health. Your heart is a muscular pump protected by the ribcage that sends blood carrying food and oxygen through arteries and receives blood from veins. Muscles work in pairs such as the biceps and triceps at joints. Avoid smoking, excess alcohol, illegal drugs and solvent abuse to protect your heart, lungs, liver and brain.',
    bridge: {
      prev: null,
      why: 'Mở đầu Part 1 Biology bằng chính cơ thể người: hiểu cách ăn uống, tim mạch, cơ xương vận hành trước khi mở rộng sang vòng đời thực vật và động vật.',
      next: { label: 'Unit 5B · Life cycles', href: 'p1-unit-02-life-cycles.html' }
    },
    formulaHeading: '🙈 Bảng Thuật ngữ Anh–Việt Unit 5A — Chế độ Che ô',
    formulaCols: ['Thuật ngữ (English) & Phát âm', 'Phiên âm / Loại từ', 'Nghĩa & Bản chất tiếng Việt'],
    formulaTable: [
      ['<span class="sci-term">balanced diet</span>', '/ˈbæl.ənst ˈdaɪ.ət/ (n)', 'Chế độ ăn cân bằng đủ 5 nhóm chất (carbohydrates, fats, proteins, vitamins &amp; minerals, fibre).', 'balanced diet'],
      ['<span class="sci-term">carbohydrates</span>', '/ˌkɑː.bəʊˈhaɪ.dreɪts/ (n)', 'Chất bột đường tạo năng lượng, gồm <em>sugar</em> (đường) và <em>starch</em> (tinh bột).', 'carbohydrates'],
      ['<span class="sci-term">proteins</span>', '/ˈprəʊ.tiːnz/ (n)', 'Chất đạm (thịt, cá, trứng, đậu, phô mai) giúp lớn lên và xây dựng cơ bắp (<em>make muscles</em>).', 'proteins'],
      ['<span class="sci-term">theory</span>', '/ˈθɪə.ri/ (n)', 'Lý thuyết khoa học — ý tưởng khoa học có thể đem kiểm chứng bằng thí nghiệm (như James Lind).', 'theory'],
      ['<span class="sci-term">heart &amp; ribs</span>', '/hɑːt/ · /rɪbz/ (n)', 'Tim (cơ quan bơm máu bằng cơ) được các xương sườn (<em>ribs</em> → <em>ribcage</em>) bảo vệ.', 'heart and ribs'],
      ['<span class="sci-term">contract</span>', '/kənˈtrækt/ (v)', 'Co lại (ngắn hơn / ép chặt lại): tim <em>contracts</em> đẩy máu ra; cơ <em>contracts</em> kéo xương.', 'contract'],
      ['<span class="sci-term">arteries</span>', '/ˈɑː.tər.iz/ (n)', 'Động mạch — ống dẫn máu đi <strong>RA khỏi tim</strong> (Away from the heart).', 'arteries'],
      ['<span class="sci-term">veins</span>', '/veɪnz/ (n)', 'Tĩnh mạch — ống dẫn máu đi <strong>VÀO tim</strong> (khi tim giãn ra).', 'veins'],
      ['<span class="sci-term">pulse rate</span>', '/pʌls reɪt/ (n)', 'Nhịp mạch — số lần cảm nhận mạch đập trong 1 phút, đo bằng <em>beats per minute (bpm)</em>.', 'pulse rate'],
      ['<span class="sci-term">coronary arteries</span>', '/ˈkɒr.ə.nər.i ˈɑː.tər.iz/ (n)', 'Động mạch vành — mạch máu cấp thức ăn &amp; oxy cho chính cơ tim; bị mỡ làm tắc cần <em>heart bypass</em>.', 'coronary arteries'],
      ['<span class="sci-term">biceps &amp; triceps</span>', '/ˈbaɪ.seps/ · /ˈtraɪ.seps/ (n)', 'Cặp cơ đối kháng cánh tay trên: gập tay thì <em>biceps contracts</em>, duỗi tay thì <em>triceps contracts</em>.', 'biceps and triceps'],
      ['<span class="sci-term">addictive &amp; tar</span>', '/əˈdɪk.tɪv/ (adj) · /tɑː/ (n)', '<em>Addictive</em>: gây nghiện (như nicotine); <em>Tar</em>: nhựa hắc ín đen trong khói thuốc gây ung thư phổi.', 'addictive and tar']
    ],
    trapsHeading: '⚠️ Bẫy đề hay mất điểm ở Unit 5A',
    traps: [
      {
        title: '1. Đảo chiều máu của Artery và Vein',
        wrong: 'Nghĩ <em>vein</em> đẩy máu từ tim ra cơ thể, còn <em>artery</em> đưa máu về tim.',
        right: '<strong>A</strong>rtery = <strong>A</strong>way from heart (đi RA khỏi tim khi tim <em>contracts</em>); <strong>Vein</strong> = đưa máu quay <strong>VỀ tim</strong> khi tim phồng lớn lại.'
      },
      {
        title: '2. Viết "cơ đẩy xương" (Muscles push bones)',
        wrong: 'Cho rằng khi duỗi tay ra thì cơ nhị đầu <em>biceps</em> đẩy xương cẳng tay xuống.',
        right: 'Cơ <strong>chỉ biết kéo (pull)</strong> khi co (<em>contract</em>), tuyệt đối không đẩy! Vì thế cơ phải đi theo cặp đối kháng (<em>biceps</em> kéo lên, <em>triceps</em> kéo xuống).'
      },
      {
        title: '3. Nhầm Nicotine vs Tar và nghĩ mọi Drug đều là chất cấm',
        wrong: 'Nói <em>nicotine</em> gây ung thư phổi, hoặc khẳng định thuốc kháng sinh không phải là <em>drug</em>.',
        right: '<strong>Nicotine</strong> gây nghiện &amp; tắc động mạch (<em>heart attacks</em>); <strong>Tar</strong> bám đen phổi gây <em>lung cancer</em>. Còn <strong>medicines</strong> (aspirin, antibiotics) là <em>useful drugs</em>!'
      }
    ],
    essaysHeading: '✍️ Giải thích Khoa học Song ngữ Mở Từng Bước',
    essays: [
      {
        id: 'u5a-es1',
        badge: '5Ac–5Ad · Pulse & Graph',
        title: 'Why does your pulse rate go up during exercise, and how do Anita\'s (130→104→88 bpm) &amp; Bethany\'s (145→115→96→86 bpm) tables show who exercised harder?',
        hint: 'Nối 2 ý: (1) Cơ hoạt động cần thêm máu chở food + oxygen → tim đập nhanh hơn; (2) So đỉnh mạch ở phút 0 và thời gian hồi phục của Anita (4 phút) vs Bethany (6 phút).',
        steps: [
          '<strong>Bước 1 (Giải thích sinh học — tiếng Việt):</strong> Khi tập thể dục, cơ bắp co giãn nhiều hơn nên cần thêm <strong>thức ăn (food) và oxy (oxygen)</strong> từ máu → tim phải đập nhanh hơn để bơm nhiều máu hơn.',
          '<strong>Bước 2 (So sánh số liệu):</strong> Ngay lúc dừng (0 phút), mạch Bethany cao hơn (<strong>145 vs 130 bpm</strong>) và mất tới <strong>6 phút</strong> mới ổn định ở 86 bpm (trong khi Anita chỉ mất <strong>4 phút</strong> về 88 bpm) → <strong>Bethany tập nặng hơn</strong>.',
          '<strong>Bước 3 (Câu trả lời mẫu chuẩn thi EN):</strong> <em>"During exercise, muscles contract and relax more often, so they need more blood carrying food and oxygen, making the heart beat faster. Bethany exercised harder because her pulse rate started higher (145 vs 130 bpm) and took longer to return to normal (6 minutes vs 4 minutes)."</em>'
        ]
      },
      {
        id: 'u5a-es2',
        badge: '5Ac · Coronary Bypass',
        title: 'How can eating too much fat block a coronary artery, and how does a heart bypass operation fix this?',
        hint: 'Đi theo chuỗi nhân–quả: Mỡ bám thành mạch → thiếu máu/food/oxygen nuôi cơ tim → ghép đoạn tĩnh mạch (vein) đi vòng qua chỗ tắc.',
        steps: [
          '<strong>Bước 1 (Nguyên nhân tắc mạch):</strong> Ăn quá nhiều chất béo (fat) khiến mỡ bám vào mặt trong thành <strong>coronary arteries</strong> làm hẹp và tắc dòng máu nuôi cơ tim.',
          '<strong>Bước 2 (Hậu quả &amp; Cách xử lý):</strong> Cơ tim thiếu <em>food and oxygen</em> sẽ chết dần (<em>heart disease</em>). Bác sĩ cắt một đoạn <strong>vein</strong> (từ chân) khâu nối 2 bên chỗ tắc để máu chảy vòng (<em>bypass</em>) qua đoạn bị nghẽn.',
          '<strong>Bước 3 (Câu trả lời mẫu chuẩn thi EN):</strong> <em>"Fat can stick to the inside of coronary arteries and block blood from reaching the heart muscle, starving it of food and oxygen. In a heart bypass operation, a piece of vein (e.g. from the leg) is sewn around the blockage so blood can flow around it."</em>'
        ]
      },
      {
        id: 'u5a-es3',
        badge: '5Ad · Antagonistic Muscles',
        title: 'Explain how the biceps and triceps muscles work together to lift and then lower your forearm at the elbow joint.',
        hint: 'Dùng đúng 2 cặp từ khóa vàng: contracts (gets shorter) và relaxes (gets longer) cho hai chiều chuyển động.',
        steps: [
          '<strong>Bước 1 (Nâng cẳng tay lên):</strong> Cơ nhị đầu phía trước (<strong>biceps</strong>) co ngắn lại (<em>contracts</em>) để kéo xương cẳng tay lên tại khớp khuỷu (<em>elbow joint</em>), đồng thời cơ tam đầu phía sau (<strong>triceps</strong>) giãn dài ra (<em>relaxes</em>).',
          '<strong>Bước 2 (Hạ cẳng tay xuống):</strong> Hai cơ đổi vai hoàn toàn: <strong>triceps contracts</strong> kéo cẳng tay thẳng xuống, còn <strong>biceps relaxes</strong>.',
          '<strong>Bước 3 (Câu trả lời mẫu chuẩn thi EN):</strong> <em>"Muscles work in pairs because they can only pull. To lift the forearm, the biceps contracts (gets shorter) and the triceps relaxes (gets longer). To lower the forearm, the triceps contracts and the biceps relaxes."</em>'
        ]
      }
    ],
    quiz: [
      {
        tag: '5Aa · Transfer Check',
        q: 'An astronaut eats only pasta, butter and sugary biscuits for 2 months on a space station. Which food groups are missing from their diet?',
        opts: [
          'Carbohydrates and fat',
          'Proteins, fibre, vitamins and minerals',
          'Sugar and starch only',
          'Fat and sugar only'
        ],
        ans: 1,
        exp: 'Pasta, butter và bánh ngọt chỉ có carbohydrates (starch, sugar) và fat (năng lượng) — thiếu hẳn proteins (tạo cơ) cùng fibre, vitamins & minerals (rau củ, trái cây, sữa)!'
      },
      {
        tag: '5Ab · Circulatory System',
        q: 'Which statement correctly describes blood vessels during one heartbeat?',
        opts: [
          'When the heart contracts, blood is squeezed into veins',
          'Arteries carry blood away from the heart and veins carry blood back into the heart',
          'Blood only carries oxygen and never carries food',
          'Ribs pump blood through the arteries'
        ],
        ans: 1,
        exp: 'Động mạch (arteries) đưa máu RA khỏi tim khi tim co (contracts); tĩnh mạch (veins) đưa máu VỀ tim khi tim giãn; máu mang cả food lẫn oxygen.'
      },
      {
        tag: '5Ac · Fair Test & Pulse',
        q: 'Minh wants a fair test to check if sprinting raises pulse rate more than walking. What must Minh keep the SAME?',
        opts: [
          'Change both the person and the exercise time at once',
          'Same person, same exercise duration (e.g. 2 min), and rest back to normal before the second test',
          'Measure one test for 10 seconds and the other for 1 minute',
          'Only measure while watching TV'
        ],
        ans: 1,
        exp: 'Trong fair test chỉ thay đổi đúng 1 factor (kiểu vận động: đi bộ vs chạy nước rút); mọi yếu tố khác (cùng người, cùng thời lượng, cùng cách đo) phải giữ nguyên.'
      },
      {
        tag: '5Ad · Line Graph & Muscles',
        q: 'In Sasha\'s 2.5-hour pulse graph, Section A stays flat at 82 bpm, Section B rises briefly to 120 bpm, and Section C climbs to 137 bpm for longer. When was Sasha at a power aerobics class, and why?',
        opts: [
          'Section A, because eating needs the most blood',
          'Section B, because 120 bpm is the lowest value',
          'Section C, because hard exercise makes muscles need the most blood so pulse rate reaches the highest peak',
          'None of them, because exercise lowers pulse rate'
        ],
        ans: 2,
        exp: 'Đoạn C đạt đỉnh cao nhất (~137 bpm) và kéo dài tương ứng với buổi tập power aerobics nặng nhất; đoạn B là chạy bắt xe buýt và đoạn A là lúc ăn/nghỉ.'
      },
      {
        tag: '5Ae · Drugs & Organ Safety',
        q: 'Which pairing of substance and health harm is 100% scientifically accurate?',
        opts: [
          'Tar → causes lung cancer; Nicotine → addictive and can block arteries (heart attacks)',
          'Tar → cures scurvy; Alcohol → builds bones like calcium',
          'Solvent abuse → safe medicine for headaches',
          'Antibiotics → illegal drug banned for doctors'
        ],
        ans: 0,
        exp: 'Tar (nhựa hắc ín đen) gây lung cancer và khó thở; Nicotine gây nghiện (addictive) và tắc động mạch dẫn tới heart attacks!'
      }
    ],
    labActivity: {
      rest: { bpm: 75, ms: 800, flow: 'Steady', o2: 'Normal', vi: 'Ở trạng thái nghỉ (Rest · 75 bpm), tim co bóp (contracts) đều đặn đẩy máu qua arteries và đón máu về qua veins.' },
      jog: { bpm: 110, ms: 545, flow: 'Fast', o2: 'High', vi: 'Khi chạy nhẹ (Jogging · 110 bpm), cơ chân co giãn nhiều hơn nên tim đập nhanh hơn để cấp thêm food &amp; oxygen.' },
      sprint: { bpm: 145, ms: 414, flow: 'Very fast', o2: 'Maximum', vi: 'Khi chạy nước rút (Sprint · 145 bpm), cơ cần tối đa máu giàu thức ăn &amp; oxy nên nhịp tim vọt cao và mất nhiều thời gian hồi phục hơn!' }
    }
  };
})();
