/**
 * assets/data/p2-u03-data.js — Dữ liệu Song ngữ Unit 5F: Changing sounds (Part 2 · Physics · tr. 66–77)
 * Nguồn chuẩn: part-2/unit-5f-changing-sounds.md & phu-luc/glossary-index.md (Science 6 NSHM)
 * - 5 Lessons chi tiết (5Fa – 5Fe) chuẩn Không gian Ôn nhanh 5 phút 5 Mảnh + SVG Light/Dark
 * - Bảng 12 thuật ngữ Anh–Việt có nút phát âm EN + Chế độ Che ô
 * - 3 Bẫy đề + 3 Giải thích Khoa học Song ngữ mở từng bước + 5 Câu Quiz Transfer Check
 * - Bộ dựng SVG động + Web Audio API cho Lab Đàn dây (Pitch vs Loudness) & 5 Chai nước / Tốc độ âm (SCIENCE6_U5F_LAB)
 */
(function () {
  'use strict';

  window.SCIENCE6_CHAPTER_LESSONS = window.SCIENCE6_CHAPTER_LESSONS || {};
  window.SCIENCE6_UNIT_META = window.SCIENCE6_UNIT_META || {};

  window.SCIENCE6_CHAPTER_LESSONS['p2-u03'] = [
    /* ================= LESSON 1: 5Fa ================= */
    {
      num: 'Lesson 1',
      name: '5Fa: Making sounds & Animal sounds (Dao động tạo âm & Dây thanh âm)',
      pages: 'tr. 66–67',
      thumbImg: 'assets/img/u5f-l1-making-sounds.jpg',
      heroImg: 'assets/img/u5f-l1-making-sounds.jpg',
      teaser: 'Đặt tay lên cổ họng khi hát, Khải có thấy cổ mình rung lên không? Xem mọi âm thanh quanh ta sinh ra từ đâu!',
      core: 'Mọi âm thanh đều sinh ra khi vật <strong>dao động (<span class="sci-term">vibrates</span></strong> — chuyển động qua lại nhanh). Người và nhiều thú tạo âm nhờ <strong>thanh quản (<span class="sci-term">larynx</span>)</strong> và <strong>dây thanh âm (<span class="sci-term">vocal cords</span>)</strong>; động vật khác có cơ chế riêng như cọ chân hay vỗ cánh.',
      example: 'Đặt tay lên cổ họng khi nói sẽ cảm nhận rung động; rắc cát lên màng loa (<span class="sci-term">loudspeaker</span>) sẽ thấy hạt cát bật nảy; châu chấu (<span class="sci-term">grasshopper</span>) cọ chân sau có gai nhỏ (<span class="sci-term">little pegs</span>) vào cánh để kêu.',
      hook: 'Không có <strong>dao động (<span class="sci-term">vibrations</span>)</strong> thì không có âm thanh — dù mắt không thấy rung (như màng loa hay cổ họng), ta vẫn chứng minh được bằng cảm giác tay hoặc hạt cát bật nảy!',
      hookEn: 'All sounds are made when objects vibrate (move backwards and forwards quickly). Humans use vocal cords inside the larynx, while animals also use rubbing legs, splashing water or fast-flapping wings.',
      funFact: 'Cá voi lưng gù nặng hàng chục tấn có thể phóng vọt khỏi mặt biển rồi đập mạnh xuống nước tạo tiếng vang đi xa tới vài ki-lô-mét!',
      historyFact: 'Năm 1924, kỹ sư Chester Rice và Edward Kellogg phát minh chiếc loa điện động hiện đại giúp biến dòng điện thành dao động âm thanh cực rõ.',
      whenUsed: 'Khi phiếu hỏi định nghĩa <span class="sci-term">vibrations</span>, cách chứng minh loa đang rung (rắc cát), cơ chế nói ở người (<span class="sci-term">larynx</span> &amp; <span class="sci-term">vocal cords</span>), hoặc so sánh cách phát âm của châu chấu, cá voi và chim ruồi.',
      tts: 'Bài 5Fa: Tạo ra âm thanh và âm thanh của động vật. Mọi âm thanh đều được tạo ra khi vật rung động, tức là chuyển động qua lại rất nhanh. Với dây thun hay thước kẻ kẹp mép bàn, ta nhìn thấy rung động. Với cổ họng khi nói, ta sờ tay để cảm nhận rung động. Chiếc loa chuyển điện năng thành âm thanh, và ta rắc hạt cát lên màng loa sẽ thấy cát nhảy lên để chứng minh loa đang rung. Con người có thanh quản chứa các dây thanh âm rung lên khi nói hoặc hát, giống chó và bò. Châu chấu không có dây thanh âm mà cọ các mấu nhỏ ở chân sau vào cánh. Cá voi dùng thanh quản hoặc nhảy vọt đập xuống biển tạo tiếng vang xa vài kilômét. Chim ruồi vỗ cánh cực nhanh để bay lơ lửng tạo tiếng vo ve ngoài chủ ý.',
      ttsEn: 'Sounds are made when something vibrates, moving backwards and forwards quickly. You can see vibrations on an elastic band or ruler, feel them on your throat, and show a loudspeaker vibrates by watching sand jump on its cone. Humans use vocal cords inside the larynx to speak or sing. Grasshoppers rub pegs on their back legs against their wings, whales leap and crash into the sea, and hummingbirds hum unintentionally by flapping their wings very fast.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Cơ chế dao động màng loa làm cát nảy và thanh quản dây thanh âm"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><rect x="18" y="16" width="136" height="122" rx="10" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/><text x="86" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">Loudspeaker + Sand</text><path d="M36 86 L58 86 L106 58 L106 114 L58 86 Z" fill="var(--sci-part2)" opacity="0.82"/><circle cx="118" cy="68" r="3.5" fill="var(--sci-exam)"/><circle cx="128" cy="80" r="3.5" fill="var(--sci-exam)"/><circle cx="116" cy="92" r="3.5" fill="var(--sci-exam)"/><circle cx="132" cy="102" r="3.5" fill="var(--sci-exam)"/><path d="M114 60 Q122 50 130 60" fill="none" stroke="var(--sci-lab)" stroke-width="2"/><text x="86" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sci-part2)">Sand jumps = Vibrates!</text><rect x="166" y="16" width="136" height="122" rx="10" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><text x="234" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">Larynx &amp; Animals</text><ellipse cx="204" cy="78" rx="17" ry="22" fill="var(--surface)" stroke="var(--sci-lab)" stroke-width="2"/><path d="M196 63 Q204 78 196 93" fill="none" stroke="var(--sci-lab)" stroke-width="2.5"/><path d="M212 63 Q204 78 212 93" fill="none" stroke="var(--sci-lab)" stroke-width="2.5"/><text x="204" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Vocal cords</text><text x="265" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sci-part2)">Grasshopper</text><text x="265" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sci-part1)">Whale leap</text><text x="265" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sci-exam)">Hummingbird</text><text x="160" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Vibration = Backwards &amp; forwards quickly</text></svg>',
      hotspots: [
        {
          x: 16,
          y: 49,
          label: 'Màng loa dao động (Loudspeaker)',
          text: 'Chiếc <span class="sci-term">loudspeaker</span> biến điện năng thành âm thanh bằng cách làm màng loa rung qua lại rất nhanh.',
          ttsEn: 'A loudspeaker changes electricity into sound by making its cone vibrate quickly.'
        },
        {
          x: 24,
          y: 51,
          label: 'Hạt cát bật nhảy chứng minh rung',
          text: 'Mắt không thấy màng loa rung, nhưng chỉ cần rắc ít cát lên mặt loa là thấy ngay hạt cát nhảy tưng tưng.',
          ttsEn: 'Sprinkling sand on a loudspeaker proves it is vibrating because the sand jumps about.'
        },
        {
          x: 52,
          y: 62,
          label: 'Thanh quản & Dây thanh âm',
          text: 'Người, chó và bò đều có <span class="sci-term">larynx</span> trong cổ họng chứa các dải <span class="sci-term">vocal cords</span> rung lên khi nói hát.',
          ttsEn: 'Humans use vocal cords inside the larynx that vibrate when we talk or sing.'
        },
        {
          x: 82,
          y: 48,
          label: 'Chiêu phát âm của 3 loài vật',
          text: 'Châu chấu cọ gai chân sau vào cánh; cá voi nhảy đập nước; còn chim ruồi vỗ cánh siêu nhanh tạo tiếng vo ve ngoài chủ ý.',
          ttsEn: 'Grasshoppers rub pegs on their legs, whales splash the sea, and hummingbirds hum by flapping wings fast.'
        }
      ],
      quickPoints: [
        { icon: '〰️', title: 'Rung động tạo mọi âm thanh', text: 'Âm thanh chỉ sinh ra khi vật <span class="sci-term">vibrates</span> qua lại thật nhanh. Rắc cát lên màng loa sẽ thấy hạt cát bật nảy.' },
        { icon: '🗣️', title: 'Giọng nói từ cổ họng mình', text: 'Trong thanh quản <span class="sci-term">larynx</span> có các dải <span class="sci-term">vocal cords</span> rung mạnh khi ta nói, gọi bạn hoặc hát vang.' },
        { icon: '🦗', title: 'Động vật kêu rất sáng tạo', text: 'Châu chấu cọ gai chân sau vào cánh; cá voi đập nước; chim ruồi vỗ cánh siêu nhanh bay lơ lửng tạo tiếng vo ve.' }
      ],
      points: [
        {
          label: 'Dao động (Vibrations) tạo ra âm thanh (tr. 66)',
          body: 'Âm thanh sinh ra khi vật <strong>dao động (<span class="sci-term">vibrates</span></strong> — chuyển động qua lại rất nhanh). Thấy rõ trên dây thun (<span class="sci-term">elastic band</span>), thước kẻ bật ở mép bàn, dây đàn guitar; cảm nhận được khi đặt tay lên cổ họng lúc nói.'
        },
        {
          label: 'Bằng chứng màng loa (Loudspeaker) đang rung',
          body: '<span class="sci-term">Loudspeaker</span> chuyển điện năng (<span class="sci-term">electricity</span>) thành âm thanh. Mắt thường không thấy màng loa rung, nhưng rắc <strong>hạt cát (<span class="sci-term">sand</span>)</strong> lên mặt loa sẽ thấy cát nhảy tưng tưng!'
        },
        {
          label: 'Thanh quản (Larynx) & Dây thanh âm (Vocal cords — tr. 67)',
          body: 'Người (cùng chó, bò, cá voi) có <strong><span class="sci-term">larynx</span></strong> (đọc <em>lar-inks</em>, nhấp nhô khi nuốt) nằm ở ống dẫn khí tới phổi. Bên trong có dải <strong><span class="sci-term">vocal cords</span></strong> rung lên khi ta nói hoặc hát.'
        },
        {
          label: 'Âm thanh đặc biệt của động vật (Animal sounds)',
          body: '<strong>Châu chấu (<span class="sci-term">grasshopper</span>):</strong> cọ các gai nhỏ (<span class="sci-term">little pegs</span>) ở chân sau vào cánh để gọi bạn tình/xua đối thủ. <strong>Cá voi (<span class="sci-term">whale</span>):</strong> nhảy lên đập mặt biển vang xa vài km (giao tiếp hoặc làm choáng cá). <strong>Chim ruồi (<span class="sci-term">hummingbird</span>):</strong> vỗ cánh siêu nhanh để bay lơ lửng tạo tiếng vo ve ngoài chủ ý.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Chứng minh vật đang rung (Câu 2–4 tr. 66)',
          problem: 'What are vibrations? A loudspeaker vibrates when it makes a sound, even though we cannot see it moving. How can you show this?',
          hint: 'Nhớ định nghĩa ngắn gọn của vibrations và thí nghiệm rắc hạt nhỏ lên màng loa.',
          steps: [
            '<strong>Bước 1 (Định nghĩa):</strong> <span class="sci-term">Vibrations</span> là các chuyển động qua lại rất nhanh (<em>quick backwards and forwards movements</em>).',
            '<strong>Bước 2 (Cách chứng minh):</strong> Rắc một ít <strong>cát (<span class="sci-term">sand</span>)</strong> hoặc hạt gạo nhẹ lên màng loa — khi loa phát âm, các hạt cát sẽ <strong>bật nhảy (<span class="sci-term">jump about</span>)</strong>.',
            '<strong>Bước 3 (Câu trả lời EN chuẩn):</strong> <em>Vibrations are quick backwards and forwards movements. You can show a loudspeaker vibrates by putting sand on it and watching the sand jump about.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Cơ chế phát âm ở động vật (Câu 1–4 tr. 67)',
          problem: 'Compare how a human sings, how a grasshopper makes sound, and why a hummingbird makes a humming noise.',
          hint: 'Phân biệt rõ: dùng vocal cords (người) · cọ chân có pegs (châu chấu) · tiếng ngoài chủ ý khi vỗ cánh (chim ruồi).',
          steps: [
            '<strong>Bước 1 (Human):</strong> Không khí đi qua <strong><span class="sci-term">larynx</span></strong> làm các <strong><span class="sci-term">vocal cords</span></strong> rung lên.',
            '<strong>Bước 2 (Grasshopper):</strong> Không có dây thanh âm; cọ các mấu nhỏ (<span class="sci-term">pegs</span>) trên chân sau vào cánh hoặc thân để tạo rung động (có chủ ý giao tiếp).',
            '<strong>Bước 3 (Hummingbird):</strong> Chim ruồi không cố kêu để giao tiếp — cánh nó phải vỗ cực nhanh để bay lơ lửng hút mật nên tạo ra tiếng vo ve (<span class="sci-term">humming noise</span>).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nghĩ loa phát nhạc không rung vì mắt không thấy',
          wrong: 'Cho rằng chỉ có dây đàn hoặc trống mới rung, còn loa điện tử đứng yên mà vẫn ra tiếng.',
          right: '<strong>Mọi nguồn âm đều rung!</strong> Màng loa rung rất nhanh với biên độ nhỏ; đặt tay nhẹ hoặc rắc cát lên mặt loa sẽ thấy rung động rõ rệt.'
        },
        {
          title: 'Nhầm châu chấu kêu bằng miệng / dây thanh âm',
          wrong: 'Viết rằng châu chấu (<span class="sci-term">grasshopper</span>) dùng <span class="sci-term">vocal cords</span> như người và chó.',
          right: 'Châu chấu <strong>không có dây thanh âm</strong> — chúng cọ các gai nhỏ (<span class="sci-term">little pegs</span>) ở cặp chân sau vào cánh hoặc thân.'
        }
      ],
      quickCheck: [
        {
          q: 'How can you prove that a loudspeaker is vibrating when it plays music?',
          opts: ['Turn off the electricity', 'Put sand on the loudspeaker and watch it jump about', 'Put it in a dark room', 'Paint the loudspeaker blue'],
          ans: 1,
          exp: 'Rắc <strong>cát (<span class="sci-term">sand</span>)</strong> lên mặt loa: dao động của màng loa làm hạt cát bật nảy rõ ràng.'
        },
        {
          q: 'Which bands inside the human larynx vibrate when we talk or sing?',
          opts: ['Ear bones', 'Semi-circular canals', 'Vocal cords', 'Little pegs'],
          ans: 2,
          exp: 'Bên trong thanh quản (<span class="sci-term">larynx</span>) có các dải <strong>dây thanh âm (<span class="sci-term">vocal cords</span>)</strong> rung khi nói/hát.'
        },
        {
          q: 'Which animal makes a sound unintentionally simply by flapping its wings very fast to hover?',
          opts: ['Whale', 'Grasshopper', 'Dog', 'Hummingbird'],
          ans: 3,
          exp: '<strong>Chim ruồi (<span class="sci-term">hummingbird</span>)</strong> vỗ cánh rất nhanh để bay đứng hút mật hoa, vô tình tạo tiếng vo ve.'
        }
      ],
      rewardItem: {
        id: 'sci-u5f-l1',
        icon: '🔊',
        name: 'Loa Rung Sóng Âm',
        rarity: 'common',
        desc: 'Mọi âm thanh đều sinh ra từ vật đang rung (vibrates).'
      }
    },

    /* ================= LESSON 2: 5Fb ================= */
    {
      num: 'Lesson 2',
      name: '5Fb: Moving sounds (Truyền âm qua Rắn, Lỏng, Khí & Chân không)',
      pages: 'tr. 68–69',
      thumbImg: 'assets/img/u5f-l2-moving-sounds.jpg',
      heroImg: 'assets/img/u5f-l2-moving-sounds.jpg',
      teaser: 'Trong phim tàu vũ trụ nổ ầm ầm ngoài không gian, nhưng ngoài đời thật thì sao? Xem cuộc đua tốc độ âm thanh!',
      core: 'Ta nghe thấy âm khi rung động truyền tới tai. Âm thanh <strong>cần vật chất (<span class="sci-term">material</span>)</strong> để truyền đi: truyền được qua <strong>rắn (<span class="sci-term">solids</span>)</strong>, <strong>lỏng (<span class="sci-term">liquids</span>)</strong> và <strong>khí (<span class="sci-term">gases</span>)</strong>, nhanh nhất trong chất rắn và <strong>KHÔNG truyền trong vũ trụ (<span class="sci-term">space</span>)</strong> vì không có không khí.',
      example: 'Tốc độ truyền âm chuẩn SGK: <strong>Metal 6000 m/s</strong> · <strong>Brick 3000 m/s</strong> · <strong>Water 1500 m/s</strong> · <strong>Air 330 m/s</strong> · <strong>Space 0 m/s</strong>. Súng lệnh đường chạy <strong>100 m</strong> mất <strong>1/3 giây</strong> để tới đích!',
      hook: 'Vật chất càng đặc khít, âm truyền càng nhanh — trong kim loại âm phóng nhanh gấp <strong>18 lần</strong> trong không khí, còn ngoài vũ trụ chân không thì im phăng phắc <strong>0 m/s</strong>!',
      hookEn: 'Sound needs a material to travel through: it moves fastest through solids (metal 6000 m/s), slower through liquids (water 1500 m/s), slowest through gases (air 330 m/s), and cannot travel through space.',
      funFact: 'Nghệ sĩ khiếm thính Evelyn Glennie thường đi chân trần trên sân khấu để cảm nhận trọn vẹn rung động âm nhạc truyền qua sàn gỗ lên cơ thể!',
      historyFact: 'Nhà khoa học Francis Hauksbee (1666–1713) lần đầu chứng minh âm thanh cần có vật chất: khi hút hết không khí khỏi bình chuông, tiếng chuông tắt lịm.',
      whenUsed: 'Khi giải thích điện thoại dây (<span class="sci-term">string telephone</span>), tiếng hát cá voi dưới biển (160 km), nghệ sĩ Evelyn Glennie, phi hành gia ngoài vũ trụ, hoặc đọc bảng/biểu đồ cột tốc độ âm thanh.',
      tts: 'Bài 5Fb: Sự lan truyền âm thanh. Ta nghe được âm thanh khi rung động truyền từ nguồn âm đến tai. Âm thanh bắt buộc phải có vật chất để truyền qua, điều này lần đầu được nhà khoa học Francis Hauksbee chứng minh. Âm truyền được qua chất khí như không khí, qua chất lỏng như nước nơi tiếng hát cá voi truyền xa 160 kilômét, và qua chất rắn như cửa gỗ, tường gạch hay điện thoại dây căng. Nghệ sĩ Evelyn Glennie bị điếc nhưng chơi nhạc xuất sắc nhờ cảm nhận rung động qua cơ thể. Ngoài vũ trụ không có không khí nên ta không nghe được phi hành gia nói chuyện. Tốc độ âm thanh nhanh nhất trong chất rắn: kim loại 6000 mét mỗi giây, gạch 3000, nước 1500 và không khí chỉ 330 mét mỗi giây, nên tiếng súng lệnh mất một phần ba giây để đi hết đường chạy 100 mét.',
      ttsEn: 'We hear sounds when vibrations travel through a material to our ears. Francis Hauksbee first proved sound needs a material to travel through. Sound travels through solids such as wood, brick and string telephones, through liquids such as water where whale songs reach 160 km, and through gases like air. In space there is no air, so sound cannot travel. Sound travels fastest in solids: metal at 6000 metres per second, brick at 3000, water at 1500, and air at 330 metres per second, taking one-third of a second to travel 100 metres.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Biểu đồ tốc độ truyền âm qua kim loại gạch nước không khí và chân không"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><text x="160" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Speed of Sound (m/s · SGK tr. 69)</text><text x="20" y="54" font-size="12" font-weight="700" fill="var(--ink)">Metal (Solid)</text><rect x="116" y="42" width="142" height="16" rx="5" fill="var(--sci-part2)"/><text x="264" y="54" font-size="12" font-weight="800" fill="var(--sci-part2)">6000</text><text x="20" y="80" font-size="12" font-weight="700" fill="var(--ink)">Brick (Solid)</text><rect x="116" y="68" width="76" height="16" rx="5" fill="var(--sci-part2)" opacity="0.72"/><text x="198" y="80" font-size="12" font-weight="800" fill="var(--sci-part2)">3000</text><text x="20" y="106" font-size="12" font-weight="700" fill="var(--ink)">Water (Liquid)</text><rect x="116" y="94" width="44" height="16" rx="5" fill="var(--sci-part1)"/><text x="166" y="106" font-size="12" font-weight="800" fill="var(--sci-part1)">1500</text><text x="20" y="132" font-size="12" font-weight="700" fill="var(--ink)">Air (Gas)</text><rect x="116" y="120" width="18" height="16" rx="5" fill="var(--sci-lab)"/><text x="140" y="132" font-size="12" font-weight="800" fill="var(--sci-lab)">330</text><text x="20" y="158" font-size="12" font-weight="700" fill="#DC2626">Space (No air)</text><rect x="116" y="146" width="4" height="16" rx="2" fill="#DC2626"/><text x="128" y="158" font-size="12" font-weight="800" fill="#DC2626">0 m/s (Silent!)</text></svg>',
      hotspots: [
        {
          x: 50,
          y: 14,
          label: 'Chất rắn nhanh nhất (Metal 6000 m/s)',
          text: 'Trong kim loại (6000 m/s) và gạch (3000 m/s), rung động truyền vèo qua <span class="sci-term">solids</span> nhanh gấp nhiều lần không khí.',
          ttsEn: 'Sound travels fastest through solids, reaching 6000 metres per second in metal.'
        },
        {
          x: 50,
          y: 37,
          label: 'Chất lỏng: Nước 1500 m/s',
          text: 'Âm thanh đi trong nước nhanh gần gấp 5 lần không khí, giúp tiếng hát cá voi dưới đại dương vang xa 160 km.',
          ttsEn: 'Sound travels through water at 1500 metres per second, so whale songs reach up to 160 kilometres.'
        },
        {
          x: 50,
          y: 62,
          label: 'Chất khí: Không khí 330 m/s',
          text: 'Trong <span class="sci-term">air</span> âm chỉ đi 330 m/s nên tiếng súng xuất phát chạy hết đường đua 100 m mất khoảng 1/3 giây.',
          ttsEn: 'In air, sound moves at 330 metres per second, taking one-third of a second to travel 100 metres.'
        },
        {
          x: 50,
          y: 87,
          label: 'Vũ trụ chân không: 0 m/s',
          text: 'Ngoài <span class="sci-term">space</span> không có không khí hay vật chất để truyền rung động, nên phi hành gia không nghe trực tiếp tiếng nhau.',
          ttsEn: 'There is no air in space, so sound vibrations cannot travel there at all.'
        }
      ],
      quickPoints: [
        { icon: '🧱', title: 'Rắn dẫn âm nhanh nhất', text: 'Thứ tự tốc độ chuẩn SGK: Metal 6000 > Brick 3000 > Water 1500 > Air 330 m/s. Càng đặc khít, âm đi càng nhanh!' },
        { icon: '🐋', title: 'Đường chạy 100 m & Cá voi', text: 'Trong nước tiếng cá voi vang xa 160 km. Trong không khí, tiếng súng lệnh đi hết đường chạy 100 m mất 1/3 giây.' },
        { icon: '🚀', title: 'Vũ trụ hoàn toàn im lặng', text: 'Âm thanh cần vật chất (<span class="sci-term">material</span>) để truyền đi. Ngoài không gian không có không khí nên tốc độ bằng 0 m/s.' }
      ],
      points: [
        {
          label: 'Truyền qua 3 thể: Gas · Solid · Liquid (tr. 68)',
          body: '<strong>Gases:</strong> nói chuyện qua không khí (<span class="sci-term">air</span>). <strong>Solids:</strong> nghe tiếng ồn ngoài lớp xuyên qua cửa gỗ (<span class="sci-term">wood</span>), kính (<span class="sci-term">glass</span>), gạch (<span class="sci-term">bricks</span>) hoặc điện thoại dây (<span class="sci-term">string telephone</span>). <strong>Liquids:</strong> nghe dưới nước khi bơi; tiếng hát cá voi truyền xa tới <strong>160 km</strong>.'
        },
        {
          label: 'Nghệ sĩ Evelyn Glennie & Francis Hauksbee',
          body: '<strong>Evelyn Glennie</strong> là nhạc công khiếm thính biểu diễn xuất sắc nhờ <strong>cảm nhận rung động</strong> qua cơ thể và quan sát nhạc cụ rung. <strong>Francis Hauksbee (1666–1713)</strong> là người đầu tiên chứng minh âm thanh cần có vật chất để truyền đi.'
        },
        {
          label: 'Vì sao ngoài vũ trụ (Space) hoàn toàn im lặng? (tr. 69)',
          body: 'Âm thanh bắt buộc phải có vật chất (<span class="sci-term">material</span>) để truyền rung động. Ngoài vũ trụ <strong>không có không khí (<span class="sci-term">no air / vacuum</span>)</strong> nên ta không thể nghe phi hành gia (<span class="sci-term">astronaut</span>) nói trực tiếp.'
        },
        {
          label: 'Bảng tốc độ truyền âm & Đường chạy 100 m',
          body: 'Rắn nhanh nhất → Lỏng → Khí chậm nhất: <strong>Metal 6000 m/s</strong> &gt; <strong>Brick 3000 m/s</strong> &gt; <strong>Water 1500 m/s</strong> &gt; <strong>Air 330 m/s</strong>. Vì âm truyền 330 m/giây trong không khí, tiếng súng lệnh mất khoảng <strong>1/3 giây</strong> để truyền hết đường chạy <strong>100 m</strong>!'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân tích bảng tốc độ âm (Câu 4 tr. 69)',
          problem: 'From the table (metal 6000, brick 3000, water 1500, air 330 m/s), name two solids, one gas, and state whether sound travels fastest in solids, liquids or gases.',
          hint: 'Nhớ đối chiếu 3 thể từ Unit 5C: metal &amp; brick là solids; water là liquid; air là gas.',
          steps: [
            '<strong>Bước 1 (Two solids):</strong> <span class="sci-term">Metal</span> (6000 m/s) và <span class="sci-term">brick</span> (3000 m/s).',
            '<strong>Bước 2 (One gas):</strong> <span class="sci-term">Air</span> (330 m/s).',
            '<strong>Bước 3 (Fastest state):</strong> Âm thanh truyền <strong>nhanh nhất trong chất rắn</strong> (<em>Sound travels fastest in solids</em>).'
          ]
        },
        {
          type: 'Dạng 2 · Giải thích phi hành gia & Đường chạy 100 m (Câu 3 tr. 69)',
          problem: 'Why can you not hear an astronaut talking in space? And why does the timekeeper at the finish line of a 100 m race see smoke from the starting gun before hearing the bang?',
          hint: 'Dùng đúng từ khóa "no air / material" cho vũ trụ và tốc độ 330 m/s (mất 1/3 giây) cho đường chạy 100 m.',
          steps: [
            '<strong>Bước 1 (Vũ trụ):</strong> Âm thanh cần vật chất để truyền rung động, nhưng ngoài vũ trụ <strong>không có không khí</strong> (<em>there is no air in space</em>).',
            '<strong>Bước 2 (Đường chạy 100 m):</strong> Ánh sáng truyền gần như tức thì, còn âm thanh chỉ đi được 330 m mỗi giây trong không khí nên mất khoảng <strong>1/3 giây</strong> để chạy hết 100 m từ súng lệnh tới vạch đích.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng âm thanh truyền nhanh nhất trong không khí',
          wrong: 'Vì hằng ngày ta nghe âm qua không khí nên nghĩ <span class="sci-term">air</span> truyền âm nhanh nhất.',
          right: 'Sai! Không khí (330 m/s) là môi trường truyền âm <strong>chậm nhất</strong> trong 3 thể — chậm hơn nước (1500 m/s) gần 5 lần và chậm hơn kim loại (6000 m/s) hơn 18 lần!'
        },
        {
          title: 'Nghĩ âm thanh truyền được ngoài vũ trụ như trong phim khoa học viễn tưởng',
          wrong: 'Cho rằng tiếng tàu vũ trụ nổ vang ầm ầm trong không gian chân không.',
          right: 'Ngoài vũ trụ là chân không (<strong>no air, no material</strong>) nên rung động không có hạt vật chất nào để truyền đi → hoàn toàn im lặng!'
        }
      ],
      quickCheck: [
        {
          q: 'In which material from the textbook table does sound travel FASTEST?',
          opts: ['Air (330 m/s)', 'Water (1500 m/s)', 'Brick (3000 m/s)', 'Metal (6000 m/s)'],
          ans: 3,
          exp: '<strong>Metal</strong> (chất rắn) dẫn âm nhanh nhất trong bảng với tốc độ <strong>6000 m/s</strong>.'
        },
        {
          q: 'About how long does the sound of a starting gun take to travel along a 100 m running track in air?',
          opts: ['0 seconds (instantly)', 'One-third of a second (1/3 s)', '330 seconds', '100 seconds'],
          ans: 1,
          exp: 'Âm đi được 330 m trong 1 giây → đi 100 m mất xấp xỉ <strong>1/3 giây</strong> (100 ÷ 330 ≈ 1/3 s).'
        },
        {
          q: 'Why can an astronaut on a spacewalk NOT hear another astronaut shouting nearby without a radio?',
          opts: ['Sound travels too fast in space', 'Space is too cold for vocal cords', 'There is no air (material) in space for vibrations to travel through', 'Helmets absorb all light'],
          ans: 2,
          exp: 'Âm thanh bắt buộc cần vật chất để truyền rung động; ngoài vũ trụ không có không khí (<span class="sci-term">no air</span>).'
        }
      ],
      rewardItem: {
        id: 'sci-u5f-l2',
        icon: '🚀',
        name: 'Khiên Chân Không Vũ Trụ',
        rarity: 'common',
        desc: 'Âm truyền nhanh nhất trong rắn và tắt hẳn ở chân không.'
      }
    },

    /* ================= LESSON 3: 5Fc ================= */
    {
      num: 'Lesson 3',
      name: '5Fc: Controlling noise, Soundproofing & Ears (Chống ồn & Cấu tạo tai)',
      pages: 'tr. 70–73',
      thumbImg: 'assets/img/u5f-l3-ears-soundproofing.jpg',
      heroImg: 'assets/img/u5f-l3-ears-soundproofing.jpg',
      teaser: 'Vì sao phòng chiếu phim trải đầy thảm dày và rèm vải? Cùng theo chân sóng âm đi xuyên qua 6 chặng bên trong tai!',
      core: 'Vật liệu mềm (<span class="sci-term">soft materials</span> như thảm, rèm, xốp, lông) <strong>hấp thụ (<span class="sci-term">absorb</span>)</strong> rung động giúp giảm ồn; ở nơi ồn cần đeo <span class="sci-term">ear plugs</span> hoặc <span class="sci-term">ear defenders</span>. Tai người nhận âm theo đúng chuỗi <strong>6 chặng</strong> từ <span class="sci-term">pinna</span> đến <span class="sci-term">auditory nerve</span>.',
      example: 'Chuỗi 6 chặng tai người: <strong>1. Pinna → 2. Ear canal → 3. Eardrum → 4. Ear bones → 5. Cochlea (tạo impulses) → 6. Auditory nerve → Brain</strong>. Ngoài ra có <strong>semi-circular canals</strong> giữ thăng bằng!',
      hook: 'Càng xa nguồn âm, rung động càng lan tỏa nên âm nhỏ dần; vật mềm <strong>hấp thụ (<span class="sci-term">absorb</span>)</strong> rung động, còn tiếng ồn quá lớn sẽ phá hỏng <strong>eardrum</strong> (đột ngột) hoặc <strong>cochlea</strong> (kéo dài)!',
      hookEn: 'Soft materials absorb vibrations to reduce noise, and ear plugs or ear defenders protect hearing. Sound passes through 6 ear stages: pinna, ear canal, eardrum, ear bones, cochlea (impulses) and auditory nerve.',
      funFact: 'Bên trong tai Khải không chỉ để nghe nhạc đâu! Ba ống vòng cung semi-circular canals còn làm cảm biến giúp Khải đi xe đạp giữ thăng bằng không bị ngã.',
      historyFact: 'Từ Thế chiến II, phi công chiến đấu đã dùng micro áp cổ họng (throat microphone) lấy rung động trực tiếp từ cổ để nói rõ dù động cơ máy bay gầm rú.',
      whenUsed: 'Khi thiết kế <span class="sci-term">fair test</span> cách âm (<span class="sci-term">soundproofing</span>), giải thích <span class="sci-term">throat microphone</span>, điền bảng 6 bộ phận của tai (tr. 73) hoặc phân biệt tác hại tiếng ồn đột ngột vs kéo dài.',
      tts: 'Bài 5Fc: Kiểm soát tiếng ồn, cách âm và cấu tạo tai. Tiếng ồn quá lớn có thể làm hỏng tai. Các vật liệu mềm như thảm, rèm cửa, lớp lót cửa xe hơi, mút xốp hay vải lông có thể hấp thụ bớt rung động làm âm nhỏ đi. Công nhân nhà máy và nhân viên sân bay cần đeo nút tai hoặc chụp tai chống ồn. Càng xa nguồn âm, rung động càng lan rộng nên nghe nhỏ hơn. Micro áp cổ họng nhận rung động trực tiếp qua chất rắn là cổ họng nên dùng rất tốt ở nơi ồn ào. Cấu tạo tai gồm 6 chặng: 1 vành tai pinna hứng âm, 2 ống tai ear canal dẫn rung động trong không khí, 3 màng nhĩ eardrum rung lên, 4 chuỗi xương tai ear bones truyền rung động, 5 ốc tai cochlea có lông nhỏ tạo tín hiệu điện gọi là impulses, và 6 dây thần kinh thính giác auditory nerve đưa tín hiệu lên não. Các ống bán khuyên giúp giữ thăng bằng. Tiếng nổ lớn đột ngột làm hại màng nhĩ, còn tiếng ồn lớn kéo dài làm hỏng vĩnh viễn ốc tai.',
      ttsEn: 'Very loud noises can damage your ears. Soft materials such as carpets, curtains, foam and fur absorb vibrations to soundproof rooms or car doors. Workers near noisy machines wear ear plugs or ear defenders. Inside the ear, sound follows six stages: the pinna funnels sound down the ear canal to vibrate the eardrum, ear bones pass vibrations to the cochlea which creates electrical impulses, and the auditory nerve carries impulses to the brain. Sudden loud noises can damage the eardrum, while constant loud noise permanently damages the cochlea.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Sơ đồ 6 chặng đường đi của âm thanh trong tai người"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><text x="160" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">6 Stages Inside the Ear (SGK tr. 73)</text><rect x="14" y="42" width="88" height="36" rx="8" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/><text x="58" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part2)">1. Pinna</text><text x="58" y="71" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">Funnels sound</text><path d="M104 60 L114 60" stroke="var(--ink)" stroke-width="2"/><rect x="116" y="42" width="88" height="36" rx="8" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.5"/><text x="160" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part1)">2. Ear canal</text><text x="160" y="71" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">Air tube</text><path d="M206 60 L216 60" stroke="var(--ink)" stroke-width="2"/><rect x="218" y="42" width="88" height="36" rx="8" fill="var(--sci-exam-soft)" stroke="var(--sci-exam)" stroke-width="1.5"/><text x="262" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">3. Eardrum</text><text x="262" y="71" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">Vibrates</text><path d="M262 80 L262 94" stroke="var(--ink)" stroke-width="2"/><rect x="218" y="96" width="88" height="38" rx="8" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><text x="262" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-lab)">4. Ear bones</text><text x="262" y="126" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">Pass vibration</text><path d="M216 115 L206 115" stroke="var(--ink)" stroke-width="2"/><rect x="116" y="96" width="88" height="38" rx="8" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><text x="160" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-lab)">5. Cochlea</text><text x="160" y="126" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">Makes impulses</text><path d="M114 115 L104 115" stroke="var(--ink)" stroke-width="2"/><rect x="14" y="96" width="88" height="38" rx="8" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/><text x="58" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part2)">6. Aud. nerve</text><text x="58" y="126" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">To the brain</text><text x="160" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Sudden loud → Eardrum · Constant loud → Cochlea!</text></svg>',
      hotspots: [
        {
          x: 26,
          y: 49,
          label: '1–2. Vành tai (Pinna) & Ống tai',
          text: 'Vành tai <span class="sci-term">pinna</span> giống chiếc phễu gom sóng âm từ không khí dẫn dọc qua ống tai vào trong.',
          ttsEn: 'The pinna funnels sound vibrations from the air down the ear canal.'
        },
        {
          x: 49,
          y: 49,
          label: '3. Màng nhĩ (Eardrum)',
          text: 'Sóng âm đập vào màng da mỏng <span class="sci-term">eardrum</span> làm nó rung lên. Tiếng nổ lớn đột ngột rất dễ làm hại màng nhĩ!',
          ttsEn: 'Vibrations hit the eardrum and make it vibrate; sudden loud noises can damage the eardrum.'
        },
        {
          x: 62,
          y: 50,
          label: '4–5. Xương tai & Ốc tai (Cochlea)',
          text: 'Chuỗi xương tai truyền rung vào <span class="sci-term">cochlea</span> để đổi thành xung điện. Tiếng ồn lớn kéo dài sẽ làm hỏng vĩnh viễn ốc tai!',
          ttsEn: 'Ear bones pass vibrations to the cochlea to create electrical impulses; constant loud noise damages the cochlea.'
        },
        {
          x: 77,
          y: 52,
          label: '6. Dây thần kinh thính giác',
          text: 'Dây <span class="sci-term">auditory nerve</span> mang các xung điện <span class="sci-term">impulses</span> lên não để mình nhận ra giọng nói và tiếng nhạc.',
          ttsEn: 'The auditory nerve carries electrical impulses from the cochlea to the brain.'
        }
      ],
      quickPoints: [
        { icon: '🛋️', title: 'Vật mềm hút tiếng ồn', text: 'Thảm, rèm, mút xốp và lông mềm <span class="sci-term">absorb</span> rung động giúp cách âm. Ở nơi quá ồn cần đeo ear defenders.' },
        { icon: '👂', title: 'Thuộc chuỗi 6 chặng tai', text: '<span class="sci-term">Pinna</span> → ear canal → eardrum → ear bones → <span class="sci-term">cochlea</span> (tạo impulses) → auditory nerve lên não.' },
        { icon: '⚠️', title: '2 kiểu hỏng tai khác nhau', text: 'Tiếng nổ đột ngột hại <span class="sci-term">eardrum</span>. Nghe nhạc quá to liên tục làm hỏng vĩnh viễn ốc tai <span class="sci-term">cochlea</span>.' }
      ],
      points: [
        {
          label: 'Hấp thụ âm (Absorb) & Thiết bị bảo vệ tai (tr. 70–71)',
          body: 'Vật liệu mềm (<span class="sci-term">carpets, curtains</span>, lớp lót cửa &amp; trần ô tô, xốp <span class="sci-term">foam</span>, lông <span class="sci-term">fur</span>) <strong>hấp thụ (<span class="sci-term">absorb</span>)</strong> rung động giúp giảm ồn. Công nhân nhà máy, nhân viên sân bay đeo <strong><span class="sci-term">ear plugs</span></strong> (nút nhét tai) hoặc <strong><span class="sci-term">ear defenders</span></strong> (chụp tai).'
        },
        {
          label: 'Khoảng cách & Micro áp cổ họng (Throat microphone — tr. 71)',
          body: 'Rung động lan tỏa (<span class="sci-term">spread out</span>) nên càng xa nguồn âm càng nhỏ (máy bay bay cao khó nghe thấy). Micro thường nhận rung động qua <strong>không khí</strong> (lẫn tạp âm); <strong><span class="sci-term">throat microphone</span></strong> áp sát cổ nhận rung động trực tiếp qua <strong>chất rắn (cổ họng)</strong> nên rõ nét giữa nơi siêu ồn!'
        },
        {
          label: 'Thí nghiệm cách âm (Soundproofing fair test — tr. 72)',
          body: 'Kiểm tra vật liệu hấp thụ âm tốt nhất (foam, fur, bubble wrap, bìa): đặt cùng một đồng hồ báo thức trong hộp, bọc <strong>cùng độ dày / số lớp</strong> bằng từng vật liệu và đo độ to âm thanh ở <strong>cùng khoảng cách</strong> để đảm bảo <span class="sci-term">fair test</span>.'
        },
        {
          label: 'Cấu tạo 6 chặng của tai & 2 kiểu tổn thương (tr. 73)',
          body: '<strong>1. Pinna</strong> (hứng âm) → <strong>2. Ear canal</strong> (ống dẫn) → <strong>3. Eardrum</strong> (màng da rung) → <strong>4. Ear bones</strong> (truyền rung) → <strong>5. Cochlea</strong> (lông nhỏ tạo xung điện <span class="sci-term">impulses</span>) → <strong>6. Auditory nerve</strong> (lên não). <strong>Semi-circular canals</strong> giữ thăng bằng. Tiếng ồn <strong>đột ngột</strong> làm hại <span class="sci-term">eardrum</span>; tiếng ồn <strong>kéo dài</strong> làm hỏng vĩnh viễn <span class="sci-term">cochlea</span>!'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải thích Micro áp cổ họng (Câu 6 tr. 71)',
          problem: 'Compare what vibrations travel through to reach a normal headset microphone versus a throat microphone, and explain why a throat microphone is best in very noisy places.',
          hint: 'Đối chiếu 2 môi trường truyền âm: không khí (air — có lẫn tiếng ồn máy móc) vs cổ họng (solid — chỉ có giọng nói).',
          steps: [
            '<strong>Bước 1 (Normal microphone):</strong> Rung động truyền từ miệng tới micro qua <strong>không khí (<span class="sci-term">air</span>)</strong> — nên tiếng ồn xung quanh trong không khí cũng lọt vào.',
            '<strong>Bước 2 (Throat microphone):</strong> Áp sát cổ nên rung động truyền trực tiếp từ dây thanh âm qua <strong>chất rắn — cổ họng/da (<span class="sci-term">solid / throat</span>)</strong>.',
            '<strong>Bước 3 (Kết luận EN):</strong> <em>A throat microphone is best in noisy places because it picks up vibrations directly from the solid throat, ignoring loud background noise in the air.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Đường truyền âm trong tai & Bảo vệ thính giác (Câu 1–3 tr. 73)',
          problem: 'Put these ear parts in the correct order for hearing: cochlea, pinna, eardrum, auditory nerve, ear bones, ear canal. What do the semi-circular canals do?',
          hint: 'Đi từ ngoài vào trong não (1 → 6), và nhớ chức năng riêng của 3 ống vòng cung (semi-circular canals).',
          steps: [
            '<strong>Bước 1 (Thứ tự 1 → 6):</strong> <strong>pinna → ear canal → eardrum → ear bones → cochlea → auditory nerve</strong> (tới não).',
            '<strong>Bước 2 (Chức năng Semi-circular canals):</strong> Giúp cơ thể cảm nhận chuyển động và <strong>giữ thăng bằng (<span class="sci-term">keep balance</span>)</strong>.',
            '<strong>Bước 3 (Bảo vệ tai):</strong> Tránh tiếng nổ đột ngột (hại <span class="sci-term">eardrum</span>) và không nghe nhạc quá to liên tục (hại vĩnh viễn <span class="sci-term">cochlea</span>).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Đảo ngược thứ tự Eardrum và Ear bones hoặc nhầm Cochlea',
          wrong: 'Viết rằng rung động đi qua <span class="sci-term">ear bones</span> trước rồi mới tới <span class="sci-term">eardrum</span>, hoặc nói <span class="sci-term">eardrum</span> tạo xung điện.',
          right: 'Màng nhĩ (<strong>eardrum</strong>) nằm cuối ống tai nên rung TRƯỚC, rồi mới truyền qua chuỗi xương tai (<strong>ear bones</strong>) vào ốc tai (<strong>cochlea</strong>) để biến thành xung điện (<strong>impulses</strong>).'
        },
        {
          title: 'Nhầm tác hại của Sudden loud noise vs Constant loud noise',
          wrong: 'Nghĩ cả hai loại tiếng ồn đều gây cùng một tổn thương như nhau.',
          right: '<strong>Sudden loud sounds</strong> (đột ngột) làm hại <strong><span class="sci-term">eardrum</span></strong>; <strong>Constant loud noise</strong> (kéo dài như đeo tai nghe quá to) làm hỏng vĩnh viễn <strong><span class="sci-term">cochlea</span></strong>!'
        }
      ],
      quickCheck: [
        {
          q: 'Which part of the ear has tiny hairs that turn vibrations into electrical signals called impulses?',
          opts: ['Pinna', 'Eardrum', 'Cochlea', 'Ear canal'],
          ans: 2,
          exp: '<strong>Ốc tai (<span class="sci-term">cochlea</span>)</strong> chứa các sợi lông nhỏ cảm nhận rung động và chuyển thành xung điện (<span class="sci-term">impulses</span>).'
        },
        {
          q: 'Why do car makers line the doors and roof of a car with soft materials?',
          opts: ['To reflect engine sound louder', 'To absorb sound vibrations and make the inside quieter', 'To increase the pitch of the engine', 'To help sound travel faster'],
          ans: 1,
          exp: 'Vật liệu mềm <strong>hấp thụ (<span class="sci-term">absorb</span>)</strong> một phần rung động từ động cơ và xe bên ngoài giúp khoang xe yên tĩnh hơn.'
        },
        {
          q: 'Which part of the ear can be PERMANENTLY damaged by constant loud noise (such as playing a personal stereo too loudly)?',
          opts: ['Pinna', 'Cochlea', 'Ear canal', 'Throat'],
          ans: 1,
          exp: 'Tiếng ồn lớn kéo dài (<span class="sci-term">constant loud noise</span>) làm hỏng vĩnh viễn <strong><span class="sci-term">cochlea</span></strong> (còn tiếng nổ đột ngột hại <span class="sci-term">eardrum</span>).'
        }
      ],
      rewardItem: {
        id: 'sci-u5f-l3',
        icon: '🎧',
        name: 'Tai Nghe Chống Ồn',
        rarity: 'common',
        desc: 'Thuộc đường đi âm thanh trong tai và vật liệu tiêu âm.'
      }
    },

    /* ================= LESSON 4: 5Fd ================= */
    {
      num: 'Lesson 4',
      name: '5Fd: Changing sounds (Độ cao Pitch vs Độ to Loudness trên dây & trống)',
      pages: 'tr. 74–75',
      thumbImg: 'assets/img/u5f-l4-changing-sounds.jpg',
      heroImg: 'assets/img/u5f-l4-changing-sounds.jpg',
      teaser: 'Gảy dây guitar mạnh hơn liệu nốt nhạc có cao hơn không? Bóc tách rạch ròi độ cao Pitch với độ to Loudness!',
      core: '<strong>Độ cao (<span class="sci-term">pitch</span>)</strong> là âm cao hay trầm; <strong>độ to (<span class="sci-term">loudness</span>)</strong> là âm to hay nhỏ. Gõ/gảy mạnh làm tăng <strong>loudness</strong> (KHÔNG đổi pitch). Trên nhạc cụ gõ và dây: <strong>Ngắn hơn · Căng hơn · Mảnh hơn · Nhỏ hơn → Pitch CAO hơn</strong>!',
      example: 'Đàn phiến (<span class="sci-term">xylophone</span>) &amp; chuông ống (<span class="sci-term">tubular bells</span>): thanh ngắn <span class="sci-term">Y</span> cao hơn thanh dài <span class="sci-term">X</span>. Trống định âm (<span class="sci-term">kettledrum</span>): vặn ốc căng mặt trống → âm cao. Guitar: bấm ngón tay làm ngắn dây, vặn khóa <span class="sci-term">pegs</span> căng dây, chọn dây mảnh → âm cao!',
      hook: 'Khẩu quyết 3 chữ vàng cho <strong>Pitch cao</strong>: <strong>Ngắn – Căng – Mảnh</strong> (<em>Short – Tight – Thin</em>)! Còn muốn âm <strong>to hơn (Louder)</strong> chỉ cần gõ/gảy <strong>mạnh hơn (Harder)</strong>!',
      hookEn: 'Pitch means how high or low a sound is; loudness depends on how hard you hit or pluck. Shorter bars, smaller or tighter drum skins, and shorter, tighter or thinner guitar strings all make higher-pitched sounds.',
      funFact: 'Một cây đàn guitar có 6 dây dài bằng nhau, nhưng dây dưới mảnh và căng cho nốt cao vút, còn dây trên dày cho tiếng bass trầm ấm!',
      historyFact: 'Từ thế kỉ 17, các dàn nhạc giao hưởng châu Âu đã dùng trống định âm kettledrum gắn ốc vít quanh vành để xoay chỉnh độ căng mặt trống theo đúng nốt nhạc.',
      whenUsed: 'Khi phân biệt <span class="sci-term">pitch</span> vs <span class="sci-term">loudness</span>, chọn chuông ống X/Y cao nhất, chỉnh trống <span class="sci-term">kettledrum</span>, hoặc nêu 2 cách làm dây guitar kêu cao hơn mà không chỉnh độ căng.',
      tts: 'Bài 5Fd: Thay đổi âm thanh trên nhạc cụ gõ và dây. Độ cao pitch cho biết âm cao hay trầm, còn độ to loudness cho biết âm to hay nhỏ. Muốn âm to hơn ta gõ hoặc gảy mạnh hơn, còn muốn âm nhỏ thì gõ nhẹ hơn. Trên đàn phiến xylophone và chuông ống tubular bells, thanh ngắn cho âm cao và thanh dài cho âm trầm. Với trống, trống nhỏ phát âm cao hơn trống lớn; trên trống định âm kettledrum, vặn ốc vít làm căng mặt trống sẽ cho âm cao hơn. Với đàn guitar, độ cao dây đàn phụ thuộc vào 3 yếu tố: độ dài, độ căng và độ dày. Dây càng ngắn, càng căng hoặc càng mảnh thì âm càng cao; dây càng dài, càng chùng hoặc càng dày thì âm càng trầm. Khi bấm ngón tay lên cần đàn, chỉ đoạn dây ngắn hơn rung động nên tạo âm cao hơn.',
      ttsEn: 'Pitch describes whether a sound is high or low. To make a louder sound, you hit a drum or pluck a string harder. On xylophones and tubular bells, shorter bars or tubes make higher-pitched sounds. Small drums and tighter drum skins give higher pitches. On a guitar, pitch depends on three things: string thickness, length and tightness. Shorter, tighter and thinner strings make higher-pitched sounds, while longer, looser and thicker strings make lower-pitched sounds.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="3 yếu tố tăng Pitch ngắn căng mảnh và lực gảy tăng Loudness"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><text x="160" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">Pitch (Cao–Trầm) vs Loudness (To–Nhỏ)</text><rect x="16" y="38" width="184" height="96" rx="10" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/><text x="108" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-part2)">HIGH PITCH = 3 Chữ Vàng</text><line x1="30" y1="74" x2="102" y2="74" stroke="var(--sci-lab)" stroke-width="2"/><text x="112" y="78" font-size="11" font-weight="700" fill="var(--ink)">1. Short (Ngắn)</text><line x1="30" y1="98" x2="102" y2="98" stroke="var(--sci-part2)" stroke-width="2.5"/><text x="112" y="102" font-size="11" font-weight="700" fill="var(--ink)">2. Tight (Căng)</text><line x1="30" y1="122" x2="102" y2="122" stroke="var(--sci-part1)" stroke-width="1.3"/><text x="112" y="126" font-size="11" font-weight="700" fill="var(--ink)">3. Thin (Mảnh)</text><rect x="208" y="38" width="96" height="96" rx="10" fill="var(--sci-exam-soft)" stroke="var(--sci-exam)" stroke-width="1.5"/><text x="256" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-exam)">LOUDNESS</text><path d="M222 86 Q239 66 256 86 T290 86" fill="none" stroke="var(--sci-exam)" stroke-width="2.5"/><text x="256" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Hit / Pluck</text><text x="256" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">HARDER!</text><text x="160" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">Small drum &amp; short bar (Y) = High pitch</text></svg>',
      hotspots: [
        {
          x: 29,
          y: 36,
          label: '1. Ngắn hơn (Short) → Pitch cao',
          text: 'Bấm ngón tay làm ngắn dây đàn, hoặc gõ thanh xylophone và chuông ống Y ngắn nhất đều cho <span class="sci-term">pitch</span> cao hơn.',
          ttsEn: 'Shorter strings, xylophone bars and tubular bells make higher-pitched sounds.'
        },
        {
          x: 24,
          y: 49,
          label: '2. Căng hơn (Tight) → Pitch cao',
          text: 'Vặn khóa <span class="sci-term">pegs</span> trên guitar hay siết ốc trống <span class="sci-term">kettledrum</span> cho căng hơn sẽ nâng cao độ âm thanh.',
          ttsEn: 'Tightening a guitar string or a kettledrum skin makes the pitch higher.'
        },
        {
          x: 19,
          y: 61,
          label: '3. Mảnh hơn (Thin) → Pitch cao',
          text: 'Dây mảnh rung nhanh hơn dây dày nên tạo nốt cao hơn; còn trống kích thước nhỏ cũng cao hơn trống lớn.',
          ttsEn: 'Thinner strings and smaller drums produce higher-pitched notes.'
        },
        {
          x: 76,
          y: 56,
          label: 'Độ to (Loudness) = Đánh mạnh hơn',
          text: 'Gõ trống hay gảy dây mạnh hơn chỉ làm âm to hơn (<span class="sci-term">louder</span>), hoàn toàn không đổi độ cao nốt nhạc!',
          ttsEn: 'Hitting or plucking harder increases loudness without changing the pitch.'
        }
      ],
      quickPoints: [
        { icon: '🔊', title: 'Độ to Loudness chỉ do lực', text: 'Muốn âm to hơn thì gõ hoặc gảy mạnh hơn. Lực đánh không làm đổi <span class="sci-term">pitch</span> cao hay trầm.' },
        { icon: '🎸', title: '3 chữ vàng: Ngắn – Căng – Mảnh', text: 'Dây đàn hoặc thanh đàn càng ngắn, càng căng hay càng mảnh thì rung càng nhanh và cho <span class="sci-term">pitch</span> càng cao.' },
        { icon: '🥁', title: 'Chỉnh độ cao trên trống', text: 'Trống nhỏ kêu cao hơn trống lớn. Trên trống <span class="sci-term">kettledrum</span>, vặn ốc căng mặt trống cho âm cao, nới lỏng cho âm trầm.' }
      ],
      points: [
        {
          label: 'Phân biệt Pitch vs Loudness (tr. 74)',
          body: '<strong><span class="sci-term">Pitch</span> (Độ cao):</strong> âm cao (<span class="sci-term">high</span>) hay trầm (<span class="sci-term">low</span>). <strong>Loudness (Độ to):</strong> âm to (<span class="sci-term">loud</span>) hay nhỏ (<span class="sci-term">quiet</span>) — muốn to hơn chỉ cần gõ/gảy mạnh hơn (<span class="sci-term">hit/pluck harder</span>), không làm đổi pitch!'
        },
        {
          label: 'Đàn phiến (Xylophone) & Chuông ống (Tubular bells)',
          body: 'Các thanh hoặc ống càng <strong>ngắn (<span class="sci-term">short</span>)</strong> phát ra âm càng <strong>cao (<span class="sci-term">high pitch</span>)</strong> (ống <span class="sci-term">Y</span> ngắn nhất → cao nhất); thanh/ống càng <strong>dài (<span class="sci-term">long</span>)</strong> phát âm càng <strong>trầm (<span class="sci-term">low pitch</span>)</strong> (ống <span class="sci-term">X</span>).'
        },
        {
          label: 'Trống (Drums) & Trống định âm (Kettledrum — tr. 74–75)',
          body: 'Độ cao của trống phụ thuộc 2 yếu tố: <strong>kích thước</strong> (trống nhỏ → cao, trống lớn → trầm) và <strong>độ căng mặt trống</strong> (vặn ốc vít quanh vành <span class="sci-term">kettledrum</span> cho căng hơn → âm cao hơn; nới lỏng → âm trầm hơn).'
        },
        {
          label: '3 yếu tố chỉnh Pitch trên đàn Guitar (tr. 75)',
          body: 'Độ cao dây đàn phụ thuộc: <strong>1. Thickness</strong> (dây mảnh → cao, dây dày → trầm); <strong>2. Tightness</strong> (vặn khóa <span class="sci-term">pegs</span> căng → cao, chùng → trầm); <strong>3. Length</strong> (bấm ngón tay để chỉ đoạn ngắn hơn rung → cao, dây dài → trầm).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Chỉnh Trống định âm (Câu 3 tr. 75)',
          problem: 'Look at a kettledrum with screws around the edge. (a) How could you make it give a loud sound? (b) How could you make it give a lower-pitched sound?',
          hint: 'Câu (a) hỏi Loudness (lực gõ); câu (b) hỏi Pitch trầm hơn (độ căng mặt trống).',
          steps: [
            '<strong>Bước 1 (Câu a — Loud sound):</strong> Gõ mặt trống <strong>mạnh hơn</strong> (<em>Hit the drum skin harder</em>).',
            '<strong>Bước 2 (Câu b — Lower pitch):</strong> Vặn ốc vít quanh vành để <strong>nới lỏng mặt trống</strong> (<em>Use the screws to loosen the drum skin</em>).'
          ]
        },
        {
          type: 'Dạng 2 · Nâng cao Pitch đàn Guitar không chỉnh độ căng (Câu 5 tr. 75)',
          problem: 'Write down TWO ways a guitar player could play a higher-pitched sound WITHOUT changing the tightness of the strings.',
          hint: 'Dây guitar có 3 yếu tố (tightness, length, thickness) — bỏ tightness đi còn lại đúng 2 cách!',
          steps: [
            '<strong>Bước 1 (Cách 1 — Length):</strong> Bấm ngón tay xuống cần đàn để <strong>rút ngắn đoạn dây dao động</strong> (<em>Put a finger on the string to make the vibrating part shorter</em>).',
            '<strong>Bước 2 (Cách 2 — Thickness):</strong> Chuyển sang gảy một <strong>sợi dây mảnh hơn</strong> (<em>Pluck a thinner string</em>).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm gảy/gõ mạnh sẽ làm âm cao hơn (Pitch)',
          wrong: 'Trả lời muốn làm đàn kêu <em>higher pitch</em> thì gảy dây thật mạnh.',
          right: 'Gảy mạnh chỉ làm âm <strong>TO hơn (louder)</strong>! Muốn đổi <strong>pitch</strong> phải đổi độ dài, độ căng hoặc độ dày của dây.'
        },
        {
          title: 'Ngược chiều giữa độ dài thanh/dây và độ cao âm',
          wrong: 'Thấy thanh xylophone hoặc dây đàn dài hơn thì đoán phát ra âm cao hơn.',
          right: 'Luôn nhớ quy luật ngược: <strong>Càng NGẮN → rung càng nhanh → Pitch càng CAO</strong>; càng dài → pitch càng trầm!'
        }
      ],
      quickCheck: [
        {
          q: 'Which guitar string will make the LOWEST pitched sound?',
          opts: ['Short, tight and thin', 'Long, loose and thick', 'Short, loose and thin', 'Long, tight and thin'],
          ans: 1,
          exp: 'Ngược với "Ngắn–Căng–Mảnh" (cao), dây <strong>dài, chùng và dày (<span class="sci-term">long, loose and thick</span>)</strong> tạo âm trầm nhất!'
        },
        {
          q: 'On a set of tubular bells where tube X is the longest and tube Y is the shortest, which tube makes the highest pitch?',
          opts: ['Tube X (longest)', 'Tube Y (shortest)', 'Both make the same pitch', 'Whichever is hit harder'],
          ans: 1,
          exp: 'Ống ngắn nhất (<strong>Tube Y</strong>) phát âm có <span class="sci-term">pitch</span> cao nhất; gõ mạnh hơn chỉ làm âm to hơn.'
        },
        {
          q: 'What happens to the sound of a kettledrum when you tighten its skin using the screws?',
          opts: ['The pitch gets higher', 'The pitch gets lower', 'It stops vibrating', 'It becomes quieter automatically'],
          ans: 0,
          exp: 'Mặt trống căng hơn (<span class="sci-term">tighter skin</span>) rung nhanh hơn nên tạo ra <strong>pitch cao hơn</strong>.'
        }
      ],
      rewardItem: {
        id: 'sci-u5f-l4',
        icon: '🎸',
        name: 'Phím Đàn Đổi Cao Độ',
        rarity: 'common',
        desc: 'Phân biệt Pitch với Loudness trên dây ngắn–căng–mảnh.'
      }
    },

    /* ================= LESSON 5: 5Fe ================= */
    {
      num: 'Lesson 5',
      name: '5Fe: Air sounds & Wind instruments (Cột không khí & Nhạc cụ hơi)',
      pages: 'tr. 76–77',
      thumbImg: 'assets/img/u5f-l5-wind-instruments.jpg',
      heroImg: 'assets/img/u5f-l5-wind-instruments.jpg',
      teaser: 'Xếp 5 chai nước đầy vơi khác nhau rồi thổi ngang miệng chai: chai nào hát nốt cao nhất? Cẩn thận kẻo dính bẫy!',
      core: '<strong>Nhạc cụ hơi (<span class="sci-term">wind instruments</span>)</strong> tạo âm bằng cách làm rung <strong>cột không khí (<span class="sci-term">air column</span>)</strong> bên trong ống. Quy luật bất biến: <strong>Cột không khí NGẮN → Pitch CAO; Cột không khí DÀI → Pitch TRẦM</strong>.',
      example: 'Thổi ngang miệng <strong>5 chai nước</strong>: chai <strong>nhiều nước nhất</strong> có <span class="sci-term">air column</span> ngắn nhất → âm <strong>CAO nhất</strong>! Sáo <span class="sci-term">recorder</span> bịt kín mọi lỗ → cột khí dài nhất → âm trầm nhất. Kèn <span class="sci-term">trombone</span> kéo <span class="sci-term">slide</span> ra → âm trầm. Sáo <span class="sci-term">piccolo</span> nhỏ hơn <span class="sci-term">flute</span> → âm cao hơn.',
      hook: 'Bẫy đề số 1 của Unit 5F: Khi <strong>THỔI ngang miệng chai</strong>, thứ rung là <strong>CỘT KHÔNG KHÍ phía trên mặt nước</strong> — nên chai càng NHIỀU nước, cột khí càng NGẮN và tiếng thổi càng CAO!',
      hookEn: 'Wind instruments use a vibrating air column to make sounds. A shorter air column makes a higher pitch (like a bottle with more water when blown, a piccolo, or a trombone with the slide pushed in).',
      funFact: 'Sáo piccolo chỉ dài bằng khoảng một nửa cây sáo flute thường, nhờ cột khí ngắn tũn mà nó thổi được những nốt cao vút vang khắp khán phòng!',
      historyFact: 'Các nhà khảo cổ đã tìm thấy tại Trung Quốc những chiếc sáo hoàn chỉnh cổ nhất thế giới có niên đại tới 9000 năm — và chúng vẫn còn thổi ra nhạc được!',
      whenUsed: 'Khi dự đoán âm cao nhất trong 5 chai nước (tr. 76), giải thích sáo bè <span class="sci-term">pan pipes</span>, ống trượt <span class="sci-term">trombone slide</span>, bịt lỗ sáo <span class="sci-term">recorder</span>, hay so sánh <span class="sci-term">piccolo</span> với <span class="sci-term">flute</span>.',
      tts: 'Bài 5Fe: Âm thanh từ không khí và nhạc cụ hơi. Nhạc cụ hơi tạo âm bằng cách làm rung cột không khí gọi là air column bên trong ống. Cột không khí càng ngắn thì âm càng cao, cột không khí càng dài thì âm càng trầm. Trên sáo bè pan pipes, ống ngắn cho âm cao và ống dài cho âm trầm. Với 5 chai thủy tinh đựng lượng nước khác nhau, khi thổi ngang miệng chai làm rung cột không khí phía trên mặt nước: chai nhiều nước nhất có cột không khí ngắn nhất nên phát âm cao nhất. Người thổi kèn trombone làm rung môi để tạo dao động, thổi mạnh hơn sẽ kêu to hơn, đẩy ống trượt slide vào trong làm cột khí ngắn đi để tạo âm cao hơn. Trên sáo recorder, khi bịt kín tất cả các lỗ thì cột không khí dài nhất nên tạo âm trầm nhất. Sáo piccolo nhỏ ngắn hơn sáo flute nên thổi được âm cao hơn. Những chiếc sáo hoàn chỉnh cổ nhất có tuổi 9000 năm tìm thấy ở Trung Quốc.',
      ttsEn: 'Wind instruments make sounds using a vibrating column of air called the air column. Shorter air columns produce higher-pitched sounds, and longer air columns produce lower-pitched sounds. When blowing across bottles with water, the bottle with the most water has the shortest air column and makes the highest pitch. On a trombone, the player’s buzzing lips start the vibrations, blowing harder makes it louder, and pushing the slide in shortens the air column for a higher pitch. Covering all holes on a recorder makes the air column longest for the lowest note, and a small piccolo plays higher notes than a larger flute.',
      visualSvg: '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="5 chai nước minh họa cột không khí ngắn cho âm cao khi thổi"><rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><text x="160" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Blow Across Bottles → Air Column Vibrates!</text><rect x="28" y="34" width="36" height="82" rx="6" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.8"/><rect x="30" y="102" width="32" height="12" rx="3" fill="var(--sci-part1)"/><text x="46" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Long air</text><rect x="82" y="34" width="36" height="82" rx="6" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><rect x="84" y="90" width="32" height="24" rx="3" fill="var(--sci-part1)"/><rect x="136" y="34" width="36" height="82" rx="6" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><rect x="138" y="76" width="32" height="38" rx="3" fill="var(--sci-part1)"/><rect x="190" y="34" width="36" height="82" rx="6" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/><rect x="192" y="62" width="32" height="52" rx="3" fill="var(--sci-part1)"/><rect x="244" y="34" width="36" height="82" rx="6" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="2.2"/><rect x="246" y="48" width="32" height="66" rx="3" fill="var(--sci-part1)"/><text x="262" y="132" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sci-part2)">Short = HIGH!</text><path d="M58 148 L256 148" stroke="var(--sci-part2)" stroke-width="2"/><polygon points="256,143 266,148 256,153" fill="var(--sci-part2)"/><text x="160" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Higher Pitch (khi THỔI ngang miệng)</text></svg>',
      hotspots: [
        {
          x: 11,
          y: 36,
          label: 'Chai ít nước: Cột khí dài → Trầm nhất',
          text: 'Chai gần rỗng có cột không khí phía trên mặt nước dài nhất nên khi thổi ngang miệng phát ra âm trầm nhất.',
          ttsEn: 'The bottle with the least water has the longest air column and makes the lowest pitch when blown.'
        },
        {
          x: 50,
          y: 28,
          label: 'Thứ rung là Cột không khí (Air column)',
          text: 'Khi thổi ngang miệng chai hoặc thổi sáo, phần dao động tạo nhạc chính là <span class="sci-term">air column</span> bên trong.',
          ttsEn: 'In wind instruments and blown bottles, the vibrating air column makes the sound.'
        },
        {
          x: 89,
          y: 26,
          label: 'Chai nhiều nước nhất: Cột khí ngắn → CAO nhất',
          text: 'Nước càng nhiều thì khoảng khí ở trên càng ngắn lại, giúp cột khí rung nhanh và phát ra <span class="sci-term">pitch</span> cao nhất!',
          ttsEn: 'The bottle with the most water leaves the shortest air column, producing the highest pitch when blown.'
        },
        {
          x: 52,
          y: 81,
          label: 'Sáo Recorder, Trombone & Piccolo',
          text: 'Bịt kín mọi lỗ sáo <span class="sci-term">recorder</span> làm cột khí dài nhất (trầm nhất); đẩy ống trượt <span class="sci-term">trombone</span> vào giúp cột khí ngắn (cao hơn).',
          ttsEn: 'Covering all recorder holes makes the longest air column, while pushing a trombone slide in shortens it for higher notes.'
        }
      ],
      quickPoints: [
        { icon: '🪈', title: 'Cột khí ngắn → Pitch cao', text: 'Nhạc cụ hơi làm rung <span class="sci-term">air column</span> bên trong ống. Cột khí càng ngắn cho âm càng cao, dài cho âm trầm.' },
        { icon: '🍾', title: 'Bẫy 5 chai nước khi THỔI', text: 'Khi thổi ngang miệng chai, chai nhiều nước nhất có cột khí ngắn nhất nên phát âm cao nhất (ngược với lúc gõ!).' },
        { icon: '🎺', title: 'Bí quyết Trombone & Recorder', text: 'Kèn <span class="sci-term">trombone</span> rung bằng môi và đẩy slide vào để lên cao. Sáo <span class="sci-term">recorder</span> bịt kín mọi lỗ cho nốt trầm nhất.' }
      ],
      points: [
        {
          label: 'Cột không khí (Air column) & Sáo bè (Pan pipes — tr. 76)',
          body: '<strong><span class="sci-term">Air column</span></strong> (đọc <em>kol-um</em>) là chiều dài khối không khí rung bên trong nhạc cụ hơi (<span class="sci-term">wind instrument</span>). Trên <strong>sáo bè (<span class="sci-term">pan pipes</span>)</strong>, thổi ngang miệng ống: ống ngắn (cột khí ngắn) → <strong>pitch cao</strong>; ống dài → <strong>pitch trầm</strong>.'
        },
        {
          label: 'Bẫy 5 chai nước (Blowing vs Tapping)',
          body: 'Khi <strong>THỔI ngang miệng chai</strong>, phần rung là <strong>cột khí phía trên mặt nước</strong> → chai <strong>nhiều nước nhất</strong> có cột khí <strong>ngắn nhất</strong> → phát <strong>pitch CAO nhất</strong>! (Ngược lại, nếu gõ vào thân chai thì nước + thủy tinh rung, chai nhiều nước lại trầm nhất).'
        },
        {
          label: 'Kèn Trombone & Sáo Recorder (tr. 76–77)',
          body: '<strong>Trombone:</strong> môi người thổi rung (<span class="sci-term">buzzing lips</span>); thổi mạnh → âm to hơn; đẩy ống trượt <strong><span class="sci-term">slide</span></strong> vào (cột khí ngắn) → âm cao, kéo ra (dài) → âm trầm. <strong>Recorder:</strong> bịt kín mọi lỗ → cột khí dài nhất → <strong>âm trầm nhất</strong>.'
        },
        {
          label: 'Piccolo vs Flute & Lịch sử sáo cổ 9000 năm (tr. 77)',
          body: '<strong><span class="sci-term">Piccolo</span></strong> nhỏ ngắn hơn nhiều so với <strong><span class="sci-term">flute</span></strong> → có <span class="sci-term">air column</span> ngắn hơn → thổi được âm cao hơn hẳn. Những chiếc sáo hoàn chỉnh cổ nhất thế giới có niên đại <strong>9000 năm</strong>, tìm thấy tại Trung Quốc.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Dự đoán 5 chai nước khi thổi (Planning tr. 76)',
          problem: 'Five identical bottles contain different amounts of water. Which bottle will make the HIGHEST pitched sound when you blow across the top? Explain.',
          hint: 'Chỉ thẳng thứ đang rung là cột không khí (air column) phía trên mặt nước!',
          steps: [
            '<strong>Bước 1 (Dự đoán):</strong> Chai chứa <strong>nhiều nước nhất</strong> (<em>the bottle with the most water</em>) sẽ phát ra âm cao nhất.',
            '<strong>Bước 2 (Giải thích):</strong> Khi thổi ngang miệng chai, <strong>cột không khí (<span class="sci-term">air column</span>)</strong> phía trên nước rung lên. Nhiều nước nhất nghĩa là cột không khí <strong>ngắn nhất</strong> → phát <strong>pitch cao nhất</strong>.',
            '<strong>Bước 3 (Câu trả lời EN mẫu):</strong> <em>The bottle with the most water will make the highest pitch because it has the shortest vibrating air column above the water.</em>'
          ]
        },
        {
          type: 'Dạng 2 · Sáo Recorder, Trombone & Piccolo (Câu 2–5 tr. 76–77)',
          problem: '(a) Why do you get the lowest sound from a recorder when all holes are covered? (b) Can a flute or a piccolo play higher sounds? Explain.',
          hint: 'Gắn đúng cặp: dài nhất = trầm nhất; nhỏ/ngắn hơn = cao hơn.',
          steps: [
            '<strong>Bước 1 (Recorder):</strong> Khi bịt kín tất cả các lỗ, không khí phải rung dọc suốt toàn thân sáo nên <strong><span class="sci-term">air column</span> dài nhất</strong> → phát ra <strong>âm trầm nhất (<span class="sci-term">lowest pitch</span>)</strong>.',
            '<strong>Bước 2 (Piccolo vs Flute):</strong> <strong><span class="sci-term">Piccolo</span></strong> chơi được âm cao hơn vì nó nhỏ và ngắn hơn <span class="sci-term">flute</span> nên có cột không khí ngắn hơn.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm lẫn giữa THỔI ngang miệng chai và GÕ thân chai',
          wrong: 'Thấy chai có nhiều nước thì đoán khi thổi ngang miệng chai nó sẽ phát âm trầm nhất.',
          right: 'Phải đọc kỹ động từ trong đề: <strong>Blow across the top</strong> (thổi) = rung cột khí → nhiều nước = cột khí NGẮN = <strong>pitch CAO nhất</strong>! Chỉ khi <strong>Tap / Hit</strong> (gõ) thì nhiều nước mới trầm hơn.'
        },
        {
          title: 'Nghĩ sáo Recorder bịt nhiều lỗ thì ống ngắn lại',
          wrong: 'Đoán rằng bịt hết lỗ trên sáo <span class="sci-term">recorder</span> sẽ cho âm cao nhất.',
          right: 'Mở lỗ cho không khí thoát sớm (cột khí ngắn → cao); <strong>bịt kín mọi lỗ</strong> ép rung động đi suốt hết chiều dài ống → <strong>air column dài nhất → âm TRẦM nhất</strong>!'
        }
      ],
      quickCheck: [
        {
          q: 'You blow across the top of two identical bottles: Bottle A is nearly full of water, Bottle B is nearly empty. Which makes the HIGHER pitch?',
          opts: ['Bottle A (nearly full of water — shortest air column)', 'Bottle B (nearly empty — longest air column)', 'Both make the exact same pitch', 'Neither makes a sound'],
          ans: 0,
          exp: 'Chai A gần đầy nước nên có <strong><span class="sci-term">air column</span> ngắn nhất</strong> phía trên mặt nước → phát <strong>pitch cao hơn</strong> khi thổi!'
        },
        {
          q: 'What makes the vibrations start when someone plays a trombone?',
          opts: ['Plucking a metal string', 'The player’s buzzing lips', 'Hitting a stretched skin', 'Rubbing wooden pegs'],
          ans: 1,
          exp: 'Người chơi kèn <span class="sci-term">trombone</span> tạo dao động ban đầu bằng cách làm rung môi (<strong>buzzing lips</strong>), sau đó kéo/đẩy <span class="sci-term">slide</span> để đổi chiều dài cột khí.'
        },
        {
          q: 'Why does a recorder produce its LOWEST sound when all the holes are covered up?',
          opts: ['No air can enter the recorder', 'The air column inside is at its longest', 'The recorder becomes heavier', 'You have to blow more gently'],
          ans: 1,
          exp: 'Bịt kín mọi lỗ tạo ra <strong>cột không khí (<span class="sci-term">air column</span>) dài nhất</strong> → tạo âm trầm nhất (<span class="sci-term">lowest pitch</span>).'
        }
      ],
      rewardItem: {
        id: 'sci-u5f-l5',
        icon: '🪈',
        name: 'Sáo Cột Không Khí',
        rarity: 'common',
        desc: 'Cột khí càng ngắn rung càng nhanh → âm càng cao!'
      }
    }
  ];

  /* ================= UNIT 5F METADATA ================= */
  window.SCIENCE6_UNIT_META['p2-u03'] = {
    code: 'Part 2 · Unit 5F',
    title: 'Changing sounds (Âm thanh & Dao động)',
    principleTitle: 'Mọi âm đều từ dao động · Ngắn–Căng–Mảnh tạo Pitch cao · Mạnh tạo Loudness to',
    principle: 'Mọi âm thanh đều sinh ra từ <strong>dao động (<span class="sci-term">vibrations</span>)</strong> và bắt buộc cần vật chất (<span class="sci-term">solid, liquid, gas</span>) để truyền tới tai — nhanh nhất trong <strong>chất rắn</strong> (6000 m/s) và bằng <strong>0 trong chân không vũ trụ</strong>. Vật mềm <strong>hấp thụ (<span class="sci-term">absorb</span>)</strong> âm để bảo vệ 6 chặng tai người. Độ to (<strong>loudness</strong>) phụ thuộc lực tác động; độ cao (<strong><span class="sci-term">pitch</span></strong>) phụ thuộc kích thước/độ dài (dây, thanh hay <strong><span class="sci-term">air column</span></strong>): càng <strong>Ngắn – Căng – Mảnh</strong> âm càng cao!',
    principleEn: 'All sounds come from vibrations and need a material to travel (fastest in solids, zero in space). Soft materials absorb noise to protect the 6-stage ear. Harder force makes louder sounds, while shorter, tighter or thinner vibrating objects—or shorter air columns—produce higher pitch.',
    ttsSummary: 'Unit 5F: Âm thanh và Dao động. Nguyên lý gốc: Mọi âm đều từ dao động; Ngắn, Căng, Mảnh tạo độ cao pitch cao; tác động Mạnh tạo độ to loudness to. Âm thanh cần vật chất để truyền qua: nhanh nhất trong chất rắn như kim loại 6000 mét mỗi giây, tiếp đến nước 1500, không khí 330 và hoàn toàn không truyền ngoài vũ trụ. Vật mềm hấp thụ rung động giúp bảo vệ 6 bộ phận của tai từ vành tai pinna đến màng nhĩ eardrum, xương tai, ốc tai cochlea và dây thần kinh thính giác. Trên nhạc cụ hơi, cột không khí càng ngắn thì âm càng cao.',
    ttsEnSummary: 'Unit 5F: Changing sounds. Core principle: Every sound is caused by vibrations and needs a material to travel through—fastest in solids and impossible in space. Soft materials absorb vibrations to protect the ear. Hitting or plucking harder increases loudness, while shorter, tighter or thinner strings and shorter air columns create a higher pitch.',
    unitRewardItem: {
      id: 'sci-u5f-badge',
      icon: '🎼',
      name: 'Huy Chương Nhạc Sĩ Vật Lí 5F',
      rarity: 'epic',
      desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5F.'
    },
    bridge: {
      prev: { label: 'Unit 5E · Earth, Sun and Moon', href: 'p2-unit-02-earth-sun-moon.html' },
      why: 'Từ khoảng không vũ trụ im lặng tuyệt đối của Unit 5E, ta khám phá vì sao trên Trái Đất âm thanh lại truyền sống động qua rắn–lỏng–khí, đi vào tai người và tạo nên bản giao hưởng cao–trầm!',
      next: { label: '🏆 Đấu trường Tổng ôn Song ngữ 10đ', href: 'science-tong-quan-on-thi.html' }
    },
    formulaHeading: '🙈 Bảng Thuật ngữ Anh–Việt Unit 5F — Chế độ Che ô',
    formulaCols: ['Thuật ngữ (English) & Phát âm', 'Phiên âm / Loại từ', 'Nghĩa & Bản chất tiếng Việt'],
    formulaTable: [
      ['<strong>vibrations</strong>', '(v-eye-bray-shuns) · Danh từ', 'Các dao động: chuyển động qua lại rất nhanh tạo ra mọi âm thanh.', 'vibrations'],
      ['<strong>loudspeaker</strong>', 'Danh từ', 'Cái loa: thiết bị chuyển điện năng thành âm thanh (rắc cát lên thấy cát nhảy).', 'loudspeaker'],
      ['<strong>larynx &amp; vocal cords</strong>', '(larr-inks) · Danh từ', 'Thanh quản &amp; dây thanh âm: các dải mô trong cổ họng rung khi người nói hoặc hát.', 'larynx and vocal cords'],
      ['<strong>absorb</strong>', 'Động từ', 'Hấp thụ: vật mềm (thảm, rèm, xốp) hút rung động âm thanh, không cho truyền qua.', 'absorb'],
      ['<strong>ear defenders / ear plugs</strong>', 'Cụm danh từ', 'Chụp tai chống ồn / nút tai xốp dùng bảo vệ tai khỏi tiếng ồn lớn.', 'ear defenders and ear plugs'],
      ['<strong>pinna &amp; ear canal</strong>', 'Cụm danh từ', 'Vành tai ngoài (hứng âm) &amp; ống tai (dẫn rung động không khí đi vào màng nhĩ).', 'pinna and ear canal'],
      ['<strong>eardrum &amp; ear bones</strong>', 'Cụm danh từ', 'Màng nhĩ căng ngang ống tai rung lên, truyền sang chuỗi xương con tai giữa.', 'eardrum and ear bones'],
      ['<strong>cochlea &amp; impulses</strong>', '(cok-lee-a) · Danh từ', 'Ốc tai chứa lông nhỏ phát hiện rung động và tạo tín hiệu điện (impulses).', 'cochlea and impulses'],
      ['<strong>auditory nerve</strong>', 'Cụm danh từ', 'Dây thần kinh thính giác đưa các xung điện (impulses) từ ốc tai lên não.', 'auditory nerve'],
      ['<strong>pitch</strong>', 'Danh từ', 'Độ cao của âm (cao hay trầm) — phụ thuộc độ dài, độ căng, độ dày hay cột khí.', 'pitch'],
      ['<strong>air column</strong>', '(kol-um) · Cụm danh từ', 'Cột không khí dao động bên trong nhạc cụ hơi (cột khí càng ngắn → pitch càng cao).', 'air column'],
      ['<strong>wind instrument</strong>', 'Cụm danh từ', 'Nhạc cụ hơi chơi bằng cách thổi làm rung không khí (pan pipes, trombone, recorder, flute, piccolo).', 'wind instrument']
    ],
    trapsHeading: '⚠️ Bẫy đề hay mất điểm ở Unit 5F',
    traps: [
      {
        title: 'Bẫy 1: Nhầm Pitch (Độ cao) với Loudness (Độ to)',
        wrong: 'Nghĩ rằng gõ trống thật mạnh hoặc gảy dây guitar thật mạnh sẽ tạo ra <em>higher pitch</em>.',
        right: 'Lực gõ/gảy chỉ đổi <strong>Loudness</strong> (to–nhỏ)! Muốn đổi <strong><span class="sci-term">Pitch</span></strong> (cao–trầm) phải đổi độ dài, độ căng, độ dày dây/mặt trống hoặc chiều dài <span class="sci-term">air column</span>.'
      },
      {
        title: 'Bẫy 2: Thổi ngang miệng 5 chai nước vs Gõ thân chai',
        wrong: 'Thấy chai có nhiều nước nhất thì chọn ngay nó phát âm trầm nhất khi thổi ngang miệng chai.',
        right: 'Khi <strong>THỔI ngang miệng chai</strong>, vật rung là <strong>cột khí (<span class="sci-term">air column</span>)</strong> phía trên mặt nước → chai <strong>NHIỀU nước nhất</strong> có cột khí <strong>NGẮN nhất</strong> → <strong>pitch CAO nhất</strong>!'
      },
      {
        title: 'Bẫy 3: Đoán âm thanh truyền nhanh nhất trong không khí hoặc truyền được ngoài vũ trụ',
        wrong: 'Xếp thứ tự tốc độ âm là Air &gt; Water &gt; Metal, hoặc nghĩ phi hành gia hét to thì nghe được ngoài vũ trụ.',
        right: 'Chuẩn SGK tr. 69: <strong>Metal 6000 &gt; Brick 3000 &gt; Water 1500 &gt; Air 330 &gt; Space 0 m/s</strong> — nhanh nhất trong <strong>chất rắn</strong> và hoàn toàn không truyền trong chân không!'
      }
    ],
    essaysHeading: '✍️ Giải thích Khoa học Song ngữ Mở Từng Bước',
    essays: [
      {
        id: 'u5f-es-1',
        badge: 'Chuẩn đề 5Fb · Truyền âm trong 3 thể & Vũ trụ',
        title: 'Question: Explain why sound travels fastest in solids like metal (6000 m/s), takes 1/3 second to travel a 100 m track in air, and cannot be heard in space.',
        hint: 'Gắn 3 ý chuẩn SGK: cần vật chất (material) → thứ tự rắn/lỏng/khí (6000 > 1500 > 330 m/s) → chân không không có không khí (no air).',
        steps: [
          '<strong>Bước 1 (Ý tiếng Việt):</strong> Âm thanh truyền đi nhờ rung động lan qua vật chất (nhanh nhất trong chất rắn như kim loại 6000 m/s, chậm hơn trong nước 1500 m/s và không khí 330 m/s). Vì đi 330 m/giây trong không khí nên tiếng súng lệnh mất 1/3 giây qua đường chạy 100 m. Ngoài vũ trụ không có không khí (chân không) nên âm không thể truyền đi.',
          '<strong>Bước 2 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>Sound needs a material to travel through and travels fastest in solids such as metal (6000 m/s). In air it travels at 330 m/s, so it takes about one-third of a second to cover 100 m. In space there is no air or material, so sound vibrations cannot travel at all.</em>'
        ]
      },
      {
        id: 'u5f-es-2',
        badge: 'Chuẩn đề 5Fc · 6 Chặng Tai Người & Bảo vệ thính giác',
        title: 'Question: Describe how vibrations in the air are turned into signals for the brain inside the human ear, and compare how sudden loud sounds and constant loud noise damage ears.',
        hint: 'Đi đủ 6 mốc 1→6 (pinna → ear canal → eardrum → ear bones → cochlea → impulses → auditory nerve) + phân tách rõ eardrum vs cochlea.',
        steps: [
          '<strong>Bước 1 (Chuỗi 6 chặng — VI):</strong> Vành tai (<span class="sci-term">pinna</span>) hứng âm xuống ống tai (<span class="sci-term">ear canal</span>) làm rung màng nhĩ (<span class="sci-term">eardrum</span>); chuỗi xương tai (<span class="sci-term">ear bones</span>) truyền rung tới ốc tai (<span class="sci-term">cochlea</span>) nơi lông nhỏ tạo xung điện (<span class="sci-term">impulses</span>), rồi dây thần kinh thính giác (<span class="sci-term">auditory nerve</span>) đưa lên não.',
          '<strong>Bước 2 (2 dạng tổn thương — VI):</strong> Tiếng nổ lớn đột ngột hại <strong>eardrum</strong>; tiếng ồn lớn kéo dài làm hỏng vĩnh viễn <strong>cochlea</strong>, nên cần đeo <span class="sci-term">ear defenders</span> hoặc dùng vật mềm hấp thụ âm.',
          '<strong>Bước 3 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>The pinna funnels vibrations down the ear canal to vibrate the eardrum. Ear bones pass the vibrations to the cochlea, where tiny hairs produce electrical impulses carried by the auditory nerve to the brain. Sudden loud sounds can damage the eardrum, whereas constant loud noise can permanently damage the cochlea.</em>'
        ]
      },
      {
        id: 'u5f-es-3',
        badge: 'Chuẩn đề 5Fd–5Fe · Pitch vs Loudness & Cột khí 5 Chai nước',
        title: 'Question: On a guitar, how do you change loudness versus pitch? And when you blow across five bottles with different water levels, why does the fullest bottle give the highest pitch?',
        hint: 'Tách rạch ròi lực gảy (loudness) khỏi 3 biến số Ngắn–Căng–Mảnh (pitch), rồi áp dụng quy luật cột khí ngắn cho chai nhiều nước nhất.',
        steps: [
          '<strong>Bước 1 (Guitar — VI):</strong> Đổi <strong>loudness</strong> bằng cách gảy mạnh hơn (to) hoặc nhẹ hơn (nhỏ). Đổi <strong>pitch</strong> cao hơn bằng cách rút ngắn dây (bấm ngón tay), vặn khóa <span class="sci-term">pegs</span> căng hơn, hoặc gảy dây mảnh hơn.',
          '<strong>Bước 2 (5 chai nước — VI):</strong> Khi thổi ngang miệng chai, cột không khí (<span class="sci-term">air column</span>) phía trên mặt nước dao động. Chai nhiều nước nhất có cột khí ngắn nhất nên phát âm cao nhất.',
          '<strong>Bước 3 (Câu trả lời mẫu tiếng Anh — Exam-ready):</strong> <em>On a guitar, plucking harder increases loudness, while making a string shorter, tighter or thinner makes a higher pitch. When blowing across bottles, the air column above the water vibrates; the fullest bottle has the shortest air column, so it produces the highest pitch.</em>'
        ]
      }
    ],
    quiz: [
      {
        tag: 'Transfer Check · 5Fa Vibrations & Animals',
        q: 'Bạn An đặt hạt đậu nhỏ lên mặt trống và gõ nhẹ rồi gõ mạnh. Thấy hạt đậu nhảy thấp khi gõ nhẹ và nhảy rất cao khi gõ mạnh. Điều này chứng minh điều gì?',
        opts: [
          'Mặt trống chỉ rung khi gõ mạnh, gõ nhẹ không rung',
          'Âm thanh sinh ra từ dao động (vibrations), gõ mạnh hơn tạo dao động lớn hơn nên âm to hơn (louder)',
          'Hạt đậu tự biết nhảy theo nhạc mà không cần dao động',
          'Gõ mạnh hơn làm mặt trống ngắn đi nên tạo pitch cao hơn'
        ],
        ans: 1,
        exp: 'Hạt đậu bật nhảy chứng minh mặt trống đang <strong>dao động (<span class="sci-term">vibrates</span>)</strong> (như cát trên màng loa); gõ mạnh hơn làm biên độ rung lớn hơn → âm to hơn!'
      },
      {
        tag: 'Transfer Check · 5Fb Speed of Sound',
        q: 'Hai bạn áp tai xuống thanh ray sắt dài (metal) và đồng thời nghe trong không khí (air) khi đầu kia gõ búa. Khải sẽ nghe thấy tiếng gõ qua đường nào TRƯỚC và vì sao?',
        opts: [
          'Qua không khí trước vì khí nhẹ hơn kim loại',
          'Nghe cả hai cùng một lúc vì tốc độ âm luôn là 330 m/s',
          'Qua thanh ray kim loại trước vì âm truyền nhanh nhất trong chất rắn (metal 6000 m/s vs air 330 m/s)',
          'Không nghe được qua thanh ray vì kim loại là chất rắn chặn hết âm'
        ],
        ans: 2,
        exp: 'Chuẩn bảng SGK tr. 69: <strong>Metal = 6000 m/s</strong> nhanh hơn <strong>Air = 330 m/s</strong> tới 18 lần → tiếng gõ chạy qua thanh sắt tới tai trước!'
      },
      {
        tag: 'Transfer Check · 5Fc Ear Anatomy & Soundproofing',
        q: 'Trình tự ĐÚNG của đường truyền âm thanh trong tai người từ ngoài vào tới não là phương án nào?',
        opts: [
          'Pinna → Ear bones → Ear canal → Eardrum → Cochlea → Auditory nerve',
          'Pinna → Ear canal → Eardrum → Ear bones → Cochlea (impulses) → Auditory nerve',
          'Ear canal → Pinna → Cochlea → Eardrum → Ear bones → Auditory nerve',
          'Pinna → Semi-circular canals → Eardrum → Auditory nerve → Cochlea'
        ],
        ans: 1,
        exp: 'Đúng 6 chặng SGK tr. 73: <strong>1. Pinna → 2. Ear canal → 3. Eardrum → 4. Ear bones → 5. Cochlea → 6. Auditory nerve</strong>.'
      },
      {
        tag: 'Transfer Check · 5Fd Guitar Pitch vs Loudness',
        q: 'Minh đang chơi một nốt trên dây guitar. Bạn muốn âm phát ra CAO hơn (higher pitch) nhưng NHỎ đi (quieter). Minh cần làm gì?',
        opts: [
          'Bấm ngón tay làm ngắn đoạn dây rung và gảy nhẹ tay hơn',
          'Nới lỏng khóa dây và gảy thật mạnh tay',
          'Chuyển sang dây dày hơn và gảy thật mạnh tay',
          'Giữ nguyên chiều dài dây và gảy mạnh hơn'
        ],
        ans: 0,
        exp: '<strong>Ngắn hơn → Pitch cao hơn</strong>; <strong>gảy nhẹ hơn → Loudness nhỏ đi</strong>! Tách rạch ròi 2 đại lượng là ghi trọn điểm!'
      },
      {
        tag: 'Transfer Check · 5Fe Wind Instruments & Air Column',
        q: 'Một nghệ sĩ kèn trombone muốn chuyển từ nốt TRẦM sang nốt CAO hơn và TO hơn. Nghệ sĩ cần thao tác thế nào?',
        opts: [
          'Kéo ống trượt (slide) dài ra ngoài và thổi nhẹ hơn',
          'Đẩy ống trượt (slide) vào trong để rút ngắn air column và thổi mạnh hơn',
          'Kéo ống trượt dài ra ngoài và thổi mạnh hơn',
          'Đẩy ống trượt vào trong và bịt kín đầu loa kèn'
        ],
        ans: 1,
        exp: 'Đẩy <span class="sci-term">slide</span> vào trong làm <strong><span class="sci-term">air column</span> ngắn hơn → pitch CAO hơn</strong>; thổi mạnh hơn → âm <strong>TO hơn (louder)</strong>!'
      }
    ]
  };

  /* ================= INTERACTIVE SVG + WEB AUDIO LAB RENDERERS (UNIT 5F) ================= */
  var audioCtx = null;

  function ensureAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function freqToNote(hz) {
    var notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    var midi = Math.round(69 + 12 * (Math.log(hz / 440) / Math.LN2));
    var idx = ((midi % 12) + 12) % 12;
    var oct = Math.floor(midi / 12) - 1;
    return notes[idx] + oct;
  }

  function calcGuitar(st) {
    var len = Math.max(30, Math.min(100, st.length));
    var tight = Math.max(0, Math.min(100, st.tightness));
    var thick = Math.max(1, Math.min(5, st.thickness));
    var force = Math.max(10, Math.min(100, st.force));
    /* Pitch depends ONLY on length, tightness, thickness — NEVER on pluck force! */
    var lenFactor = 100 / len;
    var tightFactor = 0.72 + (tight / 100) * 0.66;
    var thickFactor = 1.32 - (thick - 1) * 0.155;
    var hz = Math.round(Math.max(95, Math.min(880, 175 * lenFactor * tightFactor * thickFactor)));
    var pitchBand = hz < 185 ? 'Rất trầm (Very low)' : hz < 310 ? 'Trầm (Low)' : hz < 480 ? 'Trung bình (Medium)' : hz < 660 ? 'Cao (High)' : 'Rất cao (Very high)';
    var db = Math.round(35 + (force / 100) * 55);
    var loudBand = force < 35 ? 'Nhỏ (Quiet)' : force < 70 ? 'Vừa (Medium)' : 'To (Loud)';
    return { hz: hz, note: freqToNote(hz), pitchBand: pitchBand, db: db, loudBand: loudBand, force: force };
  }

  var BOTTLE_WATER = [12, 30, 50, 70, 86];
  var BOTTLE_BLOW_HZ = [262, 311, 392, 494, 659];
  var BOTTLE_TAP_HZ = [659, 523, 440, 349, 262];

  function calcBottle(idx, action) {
    var i = Math.max(0, Math.min(4, idx));
    var waterPct = BOTTLE_WATER[i];
    var airPct = 100 - waterPct;
    var isBlow = action === 'blow';
    var hz = isBlow ? BOTTLE_BLOW_HZ[i] : BOTTLE_TAP_HZ[i];
    var rankText = isBlow
      ? (i === 4 ? 'CAO NHẤT (Air column ngắn nhất!)' : i === 0 ? 'TRẦM NHẤT (Air column dài nhất)' : 'Tăng dần độ cao theo cột khí ngắn')
      : (i === 0 ? 'CAO NHẤT (Ít nước nhất → rung nhanh)' : i === 4 ? 'TRẦM NHẤT (Nhiều nước nhất → nặng rung chậm)' : 'Giảm dần độ cao khi thêm nước');
    return { idx: i, waterPct: waterPct, airPct: airPct, hz: hz, note: freqToNote(hz), rankText: rankText, isBlow: isBlow };
  }

  window.SCIENCE6_U5F_LAB = {
    calcGuitar: calcGuitar,
    calcBottle: calcBottle,

    playTone: function (hz, forcePct, kind, enabled) {
      if (!enabled) return;
      var ctx = ensureAudio();
      if (!ctx) return;
      try {
        var now = ctx.currentTime;
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        var peak = Math.max(0.03, Math.min(0.32, (forcePct / 100) * 0.28));
        osc.frequency.setValueAtTime(hz, now);
        if (kind === 'blow') {
          osc.type = 'sine';
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(peak, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.58);
        } else if (kind === 'tap') {
          osc.type = 'sine';
          gain.gain.setValueAtTime(peak * 1.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.36);
        } else {
          osc.type = 'triangle';
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(peak, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.68);
        }
      } catch (e) {}
    },

    renderModeA: function (svgEl, st) {
      if (!svgEl) return;
      var info = calcGuitar(st);
      var nutX = 56;
      var bridgeX = 436;
      var fullSpan = bridgeX - nutX;
      var activeSpan = Math.round(fullSpan * (st.length / 100));
      var fingerX = bridgeX - activeSpan;
      var strW = 1.4 + (st.thickness - 1) * 1.1;
      var vibAmp = 4 + (st.force / 100) * 16;
      var midX = (fingerX + bridgeX) / 2;
      var pegAngle = Math.round((st.tightness / 100) * 150 - 30);

      /* Oscilloscope wave path: cycles scale with frequency (Pitch), peak scales with force (Loudness) */
      var waveX0 = 26;
      var waveW = 420;
      var waveCy = 186;
      var cycles = 2.2 + ((info.hz - 95) / 785) * 10.5;
      var waveAmp = 5 + (st.force / 100) * 24;
      var pts = [];
      for (var k = 0; k <= 120; k++) {
        var t = k / 120;
        var wx = waveX0 + t * waveW;
        var wy = waveCy - Math.sin(t * cycles * Math.PI * 2) * waveAmp;
        pts.push((k === 0 ? 'M' : 'L') + wx.toFixed(1) + ' ' + wy.toFixed(1));
      }
      var waveD = pts.join(' ');

      /* Fret markers on guitar neck */
      var frets = '';
      for (var fi = 1; fi <= 7; fi++) {
        var fx = nutX + fi * 48;
        frets += '<line x1="' + fx + '" y1="44" x2="' + fx + '" y2="96" stroke="var(--border)" stroke-width="1.5"/>';
      }

      svgEl.innerHTML =
        '<rect x="4" y="4" width="464" height="236" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        /* Header badges */
        '<text x="20" y="26" font-size="13" font-weight="800" fill="var(--sci-part2)">🎸 Guitar Pitch: ' + info.hz + ' Hz (' + info.note + ')</text>' +
        '<text x="452" y="26" text-anchor="end" font-size="13" font-weight="800" fill="var(--sci-lab)">Loudness: ~' + info.db + ' dB (' + info.force + '%)</text>' +
        /* Guitar neck + peg + bridge */
        '<rect x="52" y="42" width="388" height="56" rx="8" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
        frets +
        /* Tuning peg rotating with tightness */
        '<g transform="translate(28,70) rotate(' + pegAngle + ')">' +
          '<rect x="-12" y="-5" width="24" height="10" rx="4" fill="var(--sci-part2)"/>' +
          '<circle cx="0" cy="0" r="6" fill="var(--ink)"/>' +
        '</g>' +
        '<rect x="52" y="42" width="7" height="56" rx="2" fill="var(--ink)"/>' +
        '<rect x="434" y="40" width="9" height="60" rx="3" fill="var(--sci-part2)"/>' +
        /* Inactive left string segment */
        '<line x1="' + nutX + '" y1="70" x2="' + fingerX + '" y2="70" stroke="var(--muted)" stroke-width="' + strW.toFixed(1) + '" stroke-dasharray="4 3" opacity="0.55"/>' +
        /* Active vibrating string envelope (upper & lower arcs + center line) */
        '<path d="M' + fingerX + ' 70 Q' + midX.toFixed(1) + ' ' + (70 - vibAmp).toFixed(1) + ' ' + bridgeX + ' 70" fill="none" stroke="var(--sci-lab)" stroke-width="' + strW.toFixed(1) + '" opacity="0.55"/>' +
        '<path d="M' + fingerX + ' 70 Q' + midX.toFixed(1) + ' ' + (70 + vibAmp).toFixed(1) + ' ' + bridgeX + ' 70" fill="none" stroke="var(--sci-lab)" stroke-width="' + strW.toFixed(1) + '" opacity="0.55"/>' +
        '<line x1="' + fingerX + '" y1="70" x2="' + bridgeX + '" y2="70" stroke="var(--sci-part2)" stroke-width="' + (strW + 0.5).toFixed(1) + '"/>' +
        /* Finger pressing string */
        (st.length < 98
          ? '<circle cx="' + fingerX + '" cy="70" r="9" fill="var(--sci-exam)" stroke="var(--surface)" stroke-width="2"/>' +
            '<text x="' + fingerX + '" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-exam)">Ngón tay bấm</text>'
          : '<text x="64" y="114" font-size="11" font-weight="700" fill="var(--muted)">Dây buông 100%</text>') +
        '<text x="' + Math.min(390, Math.max(150, midX)).toFixed(0) + '" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part2)">← Đoạn dây rung (' + st.length + '%) →</text>' +
        /* Oscilloscope Panel */
        '<rect x="18" y="128" width="436" height="102" rx="10" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<line x1="26" y1="186" x2="446" y2="186" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 4"/>' +
        '<text x="28" y="146" font-size="11.5" font-weight="800" fill="var(--ink)">Sóng dao động (Oscilloscope)</text>' +
        '<text x="444" y="146" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">Dày = Pitch · Cao = Loudness</text>' +
        '<path d="' + waveD + '" fill="none" stroke="var(--sci-lab)" stroke-width="2.6" stroke-linecap="round"/>';
    },

    renderModeB: function (svgEl, st) {
      if (!svgEl) return;
      var info = calcBottle(st.bottleIdx, st.action);
      var isBlow = info.isBlow;
      var bottlesSvg = '';

      for (var i = 0; i < 5; i++) {
        var bx = 30 + i * 86;
        var wPct = BOTTLE_WATER[i];
        var aPct = 100 - wPct;
        var bodyTop = 44;
        var bodyH = 92;
        var waterH = Math.round(bodyH * (wPct / 100));
        var waterY = bodyTop + bodyH - waterH;
        var airH = bodyH - waterH;
        var sel = i === st.bottleIdx;
        var borderCol = sel ? (isBlow ? 'var(--sci-part2)' : 'var(--sci-exam)') : 'var(--border)';

        bottlesSvg += '<g data-bottle-idx="' + i + '" style="cursor:pointer;">';
        /* Selection halo */
        if (sel) {
          bottlesSvg += '<rect x="' + (bx - 8) + '" y="24" width="76" height="128" rx="10" fill="' + (isBlow ? 'var(--sci-part2-soft)' : 'var(--sci-exam-soft)') + '" stroke="' + borderCol + '" stroke-width="2"/>';
        }
        /* Bottle neck */
        bottlesSvg += '<rect x="' + (bx + 18) + '" y="30" width="24" height="16" rx="3" fill="var(--surface)" stroke="' + borderCol + '" stroke-width="1.8"/>';
        /* Bottle body */
        bottlesSvg += '<rect x="' + bx + '" y="' + bodyTop + '" width="60" height="' + bodyH + '" rx="8" fill="var(--surface)" stroke="' + borderCol + '" stroke-width="2"/>';
        /* Vibrating Air Column highlight when BLOW selected */
        if (sel && isBlow) {
          bottlesSvg += '<rect x="' + (bx + 3) + '" y="' + (bodyTop + 2) + '" width="54" height="' + Math.max(8, airH - 2) + '" rx="5" fill="var(--sci-lab)" opacity="0.26"/>';
          bottlesSvg += '<path d="M' + (bx + 12) + ' 26 Q' + (bx + 30) + ' 18 ' + (bx + 48) + ' 26" fill="none" stroke="var(--sci-part2)" stroke-width="2.2"/>';
        }
        /* Water inside bottle */
        bottlesSvg += '<rect x="' + (bx + 2) + '" y="' + waterY + '" width="56" height="' + waterH + '" rx="5" fill="var(--sci-part1)" opacity="' + (sel && !isBlow ? '0.92' : '0.68') + '"/>';
        /* Tapping spoon ripple when TAP selected */
        if (sel && !isBlow) {
          bottlesSvg += '<path d="M' + (bx - 4) + ' ' + (waterY + 10) + ' Q' + (bx - 10) + ' ' + (waterY + 20) + ' ' + (bx - 4) + ' ' + (waterY + 30) + '" fill="none" stroke="var(--sci-exam)" stroke-width="2.4"/>';
          bottlesSvg += '<path d="M' + (bx + 64) + ' ' + (waterY + 10) + ' Q' + (bx + 70) + ' ' + (waterY + 20) + ' ' + (bx + 64) + ' ' + (waterY + 30) + '" fill="none" stroke="var(--sci-exam)" stroke-width="2.4"/>';
        }
        /* Labels */
        bottlesSvg += '<text x="' + (bx + 30) + '" y="' + (aPct < 25 ? (bodyTop - 16) : (bodyTop + 14)) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (sel && isBlow ? 'var(--sci-lab)' : 'var(--muted)') + '">' + aPct + '% khí</text>';
        bottlesSvg += '<text x="' + (bx + 30) + '" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="' + (sel ? borderCol : 'var(--ink)') + '">Chai ' + (i + 1) + '</text>';
        bottlesSvg += '</g>';
      }

      /* Speed of sound comparison bars (SGK tr. 69) */
      var speeds = [
        { name: 'Metal (Solid)', v: 6000, w: 264, col: 'var(--sci-part2)' },
        { name: 'Brick (Solid)', v: 3000, w: 162, col: 'var(--sci-part2)' },
        { name: 'Water (Liquid)', v: 1500, w: 102, col: 'var(--sci-part1)' },
        { name: 'Air (Gas)', v: 330, w: 42, col: 'var(--sci-lab)' },
        { name: 'Space (No air)', v: 0, w: 4, col: '#DC2626' }
      ];
      var speedSvg = '';
      speeds.forEach(function (sp, idx) {
        var sy = 180 + idx * 14.5;
        speedSvg +=
          '<text x="20" y="' + (sy + 9) + '" font-size="11" font-weight="700" fill="var(--ink)">' + sp.name + '</text>' +
          '<rect x="122" y="' + sy + '" width="' + sp.w + '" height="10" rx="4" fill="' + sp.col + '" opacity="' + (idx === 1 ? '0.72' : '0.92') + '"/>' +
          '<text x="' + (128 + sp.w) + '" y="' + (sy + 9) + '" font-size="11" font-weight="800" fill="' + sp.col + '">' + sp.v + ' m/s</text>';
      });

      svgEl.innerHTML =
        '<rect x="4" y="4" width="464" height="252" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="18" y="20" font-size="12" font-weight="800" fill="' + (isBlow ? 'var(--sci-part2)' : 'var(--sci-exam)') + '">' + (isBlow ? '💨 THỔI ngang miệng (Air column rung)' : '🥄 GÕ thân chai (Thủy tinh + Nước rung)') + ' · ' + info.hz + ' Hz (' + info.note + ')</text>' +
        bottlesSvg +
        '<line x1="18" y1="160" x2="454" y2="160" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<text x="20" y="174" font-size="11" font-weight="800" fill="var(--muted)">Tốc độ truyền âm (SGK tr. 69): Rắn nhanh nhất &gt; Lỏng &gt; Khí &gt; Vũ trụ (0 m/s)</text>' +
        speedSvg;
    }
  };
})();
