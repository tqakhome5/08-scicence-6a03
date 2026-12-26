/**
 * assets/data/p1-u02-data.js — Dữ liệu Song ngữ Part 1 · Unit 5B: Life cycles (Biology, tr. 18–29)
 * Giáo trình Science 6 NSHM (Exploring Science 5) · Chuẩn sgk-to-web v5.1 Pro + edtech-humanizer-6a03
 * Gồm: 5 Lessons (Ôn nhanh 5 phút 5 mảnh + SVG Light/Dark) · Unit Meta · 12 Thuật ngữ Che ô ·
 *      3 Bẫy đề · 3 Tự luận mở từng bước · 5 Transfer Quiz · Cấu hình Lab SVG (Hoa & Nảy mầm)
 */
(function () {
  'use strict';

  window.SCIENCE6_CHAPTER_LESSONS = window.SCIENCE6_CHAPTER_LESSONS || {};
  window.SCIENCE6_UNIT_META = window.SCIENCE6_UNIT_META || {};

  /* =========================================================================
   * 1. NĂM BÀI HỌC ÔN NHANH 5 PHÚT (5Ba – 5Be · ?bai=1..5#ly-thuyet)
   * ========================================================================= */
  window.SCIENCE6_CHAPTER_LESSONS['p1-u02'] = [
    /* ---------- LESSON 1: 5Ba ---------- */
    {
      num: 'Lesson 1',
      name: '5Ba: Mixed fruits & Seed dispersal (Quả & 5 cách phát tán hạt)',
      pages: 'tr. 18–19',
      thumbImg: 'assets/img/u5b-l1-seed-dispersal.jpg',
      heroImg: 'assets/img/u5b-l1-seed-dispersal.jpg',
      teaser: 'Đố Khải: Quả bồ công anh bay bằng dù còn quả ngưu bàng biến thành khóa dán Velcro™ bằng cách nào?',
      core: 'Cây có hoa (<span class="sci-term">flowering plants</span>) tạo ra <span class="sci-term">fruits</span> (quả) chứa <span class="sci-term">seeds</span> (hạt) để sinh sản (<span class="sci-term">reproduce</span>). <span class="sci-term">Seed dispersal</span> (phát tán hạt) đưa hạt ra xa cây mẹ bằng 5 cách: gió, nước, động vật ăn, tự nổ và móc bám.',
      example: 'Bồ công anh (<span class="sci-term">dandelion</span>) có chùm lông như chiếc dù giúp hạt bay xa theo gió; quả ngưu bàng (<span class="sci-term">burdock</span>) có móc gai bám lông thú, truyền cảm hứng phát minh khóa dán Velcro™.',
      hook: 'Quả không chỉ để ăn ngon: nhiệm vụ số 1 của quả là chở hạt đi thật xa cây mẹ để cây con không phải tranh nước và ánh sáng!',
      hookEn: 'Fruits contain seeds and help with seed dispersal, moving young plants away from the parent plant so they get enough water and light.',
      funFact: 'Quả ca cao dùng làm sô-cô-la không mọc trên cành nhỏ mà mọc thẳng trên thân cây gỗ lớn. Cỏ và lúa mì cũng là cây có hoa đấy!',
      historyFact: 'Năm 1941, kỹ sư Thụy Sĩ George De Mestral (1907–1990) gỡ quả ngưu bàng bám lông chó, soi kính hiển vi thấy móc nhỏ rồi phát minh khóa dán Velcro™!',
      whenUsed: 'Khi đề hỏi vì sao cà chua/lúa mì vẫn là quả, tại sao hạt phải phát tán xa, hoặc phân loại 5 cách phát tán hạt & thí nghiệm công bằng thả dù giấy.',
      tts: 'Bài 1: Quả và sự phát tán hạt. Cây có hoa tạo ra quả chứa hạt để sinh sản. Không phải cây có hoa nào cũng rực rỡ, cỏ và lúa mì cũng là cây có hoa. Quả có loại mọng nước như cam, cà chua và loại khô như lúa mì, cỏ. Hạt cần phát tán ra xa cây mẹ để cây con đủ nước và ánh sáng, qua 5 cách: nhờ gió như bồ công anh, nhờ nước như dừa, nhờ động vật ăn như quả cây xúc xích và phân chim, tự nổ như đậu lupin, và bám móc vào lông thú như ngưu bàng.',
      ttsEn: 'Flowering plants produce fruits which contain seeds for reproduction. Seed dispersal moves seeds away from the parent plant so new plants get enough water and light. Seeds can be dispersed by wind, water, animals eating fruits, explosions, or hooks attaching to animal fur.',
      hotspots: [
        {
          x: 24,
          y: 28,
          label: 'Wind · Dù bay Bồ công anh',
          text: 'Quả bồ công anh (<span class="sci-term">dandelion</span>) có chùm lông như chiếc dù mini. Tán dù càng rộng, hạt càng lơ lửng lâu để gió thổi bay thật xa.',
          ttsEn: 'Dandelion fruits act like tiny parachutes so the wind carries their seeds far away from the parent plant.'
        },
        {
          x: 74,
          y: 31,
          label: 'Water · Quả dừa vượt biển',
          text: 'Quả dừa (<span class="sci-term">coconut</span>) nổi dễ dàng trên mặt biển, trôi theo dòng nước sang hòn đảo mới rồi nảy mầm.',
          ttsEn: 'Coconuts float on sea water and are carried by water currents to new beaches.'
        },
        {
          x: 35,
          y: 74,
          label: 'Animals · Chim ăn & Móc bám',
          text: 'Chim ăn quả mọng rồi thải hạt theo phân, còn quả ngưu bàng (<span class="sci-term">burdock</span>) dùng móc nhỏ bám lông thú để đi xa cây mẹ.',
          ttsEn: 'Animals disperse seeds either by eating juicy fruits and dropping seeds in waste, or when hooked fruits like burdock catch on fur.'
        },
        {
          x: 74,
          y: 73,
          label: 'Explosion · Vỏ đậu tự nổ',
          text: 'Khi vỏ đậu khô lại như <span class="sci-term">lupin</span> hay đậu Hà Lan, vỏ đột ngột tách nổ bắn hạt văng ra xa cây mẹ.',
          ttsEn: 'Some dry fruits, such as pea pods and lupin pods, burst open in an explosion to shoot seeds away.'
        }
      ],
      quickPoints: [
        { icon: '🍅', title: 'Cây có hoa tạo quả chứa hạt', text: 'Mọi <span class="sci-term">flowering plants</span> đều tạo quả chứa hạt để sinh sản, gồm quả mọng như cà chua và quả khô như lúa mì.' },
        { icon: '☀️', title: 'Vì sao hạt phải đi xa?', text: 'Mọc dưới gốc cây mẹ sẽ thiếu <span class="sci-term">water</span> và <span class="sci-term">light</span> vì cây mẹ hút hết nước còn tán lá che mất ánh nắng.' },
        { icon: '🌬️', title: '5 cách phát tán thông minh', text: 'Cây phát tán hạt qua 5 đường: gió, nước, động vật ăn quả, vỏ khô tự nổ và móc gai bám lông thú.' }
      ],
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="5 cách phát tán hạt trong tự nhiên">' +
        '<rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="160" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-part1)">5 SEED DISPERSAL MODES (5 CÁCH PHÁT TÁN)</text>' +
        '<g transform="translate(16,40)">' +
          '<rect x="0" y="0" width="90" height="58" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.2"/>' +
          '<text x="45" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Wind (Gió)</text>' +
          '<text x="45" y="38" text-anchor="middle" font-size="10" fill="var(--muted)">Dandelion</text>' +
          '<text x="45" y="51" text-anchor="middle" font-size="10" fill="var(--muted)">Parachute dù</text>' +
        '</g>' +
        '<g transform="translate(115,40)">' +
          '<rect x="0" y="0" width="90" height="58" rx="10" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.2"/>' +
          '<text x="45" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Water (Nước)</text>' +
          '<text x="45" y="38" text-anchor="middle" font-size="10" fill="var(--muted)">Coconut</text>' +
          '<text x="45" y="51" text-anchor="middle" font-size="10" fill="var(--muted)">Nổi trên biển</text>' +
        '</g>' +
        '<g transform="translate(214,40)">' +
          '<rect x="0" y="0" width="90" height="58" rx="10" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.2"/>' +
          '<text x="45" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Eaten (Ăn)</text>' +
          '<text x="45" y="38" text-anchor="middle" font-size="10" fill="var(--muted)">Bird / Hippo</text>' +
          '<text x="45" y="51" text-anchor="middle" font-size="10" fill="var(--muted)">Qua phân thú</text>' +
        '</g>' +
        '<g transform="translate(54,108)">' +
          '<rect x="0" y="0" width="100" height="54" rx="10" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.2"/>' +
          '<text x="50" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Explosion (Nổ)</text>' +
          '<text x="50" y="36" text-anchor="middle" font-size="10" fill="var(--muted)">Lupin / Pea pod</text>' +
          '<text x="50" y="48" text-anchor="middle" font-size="10" fill="var(--muted)">Vỏ khô tự bật</text>' +
        '</g>' +
        '<g transform="translate(166,108)">' +
          '<rect x="0" y="0" width="100" height="54" rx="10" fill="var(--sci-exam-soft)" stroke="var(--sci-exam)" stroke-width="1.2"/>' +
          '<text x="50" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Hooks (Móc)</text>' +
          '<text x="50" y="36" text-anchor="middle" font-size="10" fill="var(--muted)">Burdock → Velcro</text>' +
          '<text x="50" y="48" text-anchor="middle" font-size="10" fill="var(--muted)">Bám lông thú</text>' +
        '</g>' +
        '</svg>',
      points: [
        {
          label: 'Flowering plants & Fruits (Cây có hoa & Quả)',
          body: 'Hoa tạo ra <span class="sci-term">fruits</span> chứa <span class="sci-term">seeds</span>. Cà chua là quả; quả cây <span class="sci-term">Cacao</span> (làm sô-cô-la) mọc trực tiếp trên thân và cành gỗ lớn! Cỏ (<span class="sci-term">grass</span>) và lúa mì (<span class="sci-term">wheat</span>) cũng là cây có hoa dù hoa nhỏ không sặc sỡ.'
        },
        {
          label: 'Juicy fruits vs Dry fruits (Quả mọng nước & Quả khô)',
          body: 'Quả mọng nước (<span class="sci-term">juicy</span>): cam, cà chua. Quả khô (<span class="sci-term">dry</span>): quả cỏ, quả lúa mì, vỏ đậu (<span class="sci-term">pea pod</span>). Dù mọng hay khô, mọi quả đều chứa hạt để giúp cây <span class="sci-term">reproduce</span> (sinh sản).'
        },
        {
          label: 'Vì sao phải phát tán hạt (Why seed dispersal matters)',
          body: 'Nếu hạt mọc ngay dưới gốc cây mẹ, cây con sẽ thiếu <strong>nước (<span class="sci-term">water</span>)</strong> và <strong>ánh sáng (<span class="sci-term">light</span>)</strong> vì cây mẹ hút hết nước còn tán lá cây mẹ che mất ánh sáng.'
        },
        {
          label: '5 cách phát tán & Fact lịch sử Velcro™',
          body: '① <strong>Water:</strong> dừa (<span class="sci-term">coconut</span>) nổi trên biển. ② <strong>Wind:</strong> bồ công anh (<span class="sci-term">dandelion</span>) có dù bay (tán dù càng rộng càng lơ lửng lâu). ③ <strong>Animals eating:</strong> chim ăn quả thải hạt theo phân; hà mã ăn quả cây xúc xích (<span class="sci-term">sausage tree</span>). ④ <strong>Explosions:</strong> quả đậu <span class="sci-term">lupin</span> nổ bắn hạt. ⑤ <strong>Hooks:</strong> quả <span class="sci-term">burdock</span> bám lông thú — nhà khoa học Thụy Sĩ <strong>George De Mestral (1907–1990)</strong> phát minh khóa dán <strong>Velcro™</strong> từ chính cơ chế này!'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải thích phát tán theo đặc điểm quả (SGK tr. 19)',
          problem: 'Quả cây xúc xích châu Phi (<em>sausage tree</em>) là món khoái khẩu của hà mã (<em>hippopotamuses</em>). Explain how this tree disperses its seeds.',
          hint: 'Nghĩ xem hạt đi vào cơ thể hà mã rồi sẽ ra ngoài ở đâu khi hà mã di chuyển sang vùng mới?',
          steps: [
            '<strong>Bước 1 (Gọi tên cách phát tán):</strong> This tree disperses its seeds by <strong>animals eating the fruit</strong> (nhờ động vật ăn quả).',
            '<strong>Bước 2 (Mô tả cơ chế):</strong> Hippopotamuses eat the fruit and walk to a new area. The seeds pass through their bodies and come out in their <strong>droppings</strong> (phân) in a new place.',
            '<strong>Bước 3 (Chốt lợi ích):</strong> The young plants can then grow away from the parent tree with enough water and light.'
          ]
        },
        {
          type: 'Dạng 2 · Thiết kế thí nghiệm công bằng thả dù (Fair Test)',
          problem: 'Có 2 chiếc dù giấy buộc vật nặng giống nhau: chiếc A tán nhỏ, chiếc B tán lớn. Chiếc nào ở trên không lâu hơn? Làm sao kiểm tra công bằng?',
          hint: 'Diện tích tán lớn cản không khí mạnh hơn; thí nghiệm công bằng chỉ đổi 1 yếu tố duy nhất.',
          steps: [
            '<strong>Bước 1 (Dự đoán):</strong> The parachute with the <strong>larger canopy (tán lớn)</strong> stays in the air longer because it catches more air, so wind can carry the seed further.',
            '<strong>Bước 2 (Cách kiểm tra công bằng — Fair test):</strong> Drop both parachutes from the <strong>same height</strong>, with the <strong>same weight</strong> attached, at the same time in a room with no draughts, and time them with a stopwatch.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng cỏ và lúa mì không có hoa hay cà chua là rau',
          wrong: 'Nghĩ chỉ cây có hoa sặc sỡ mới là flowering plants, còn cà chua chỉ là rau củ.',
          right: 'Về khoa học, cà chua chứa hạt nên là <strong>fruit</strong>! Cỏ và lúa mì đều là <strong>flowering plants</strong> có hoa nhỏ thụ phấn nhờ gió và tạo <strong>dry fruits</strong>.'
        },
        {
          title: 'Quên nêu 2 yếu tố cạnh tranh dưới gốc cây mẹ',
          wrong: 'Chỉ viết chung chung "cây con mọc dưới cây mẹ sẽ chật chội".',
          right: 'Phải nêu đúng 2 từ khóa chuẩn barem: cây mẹ hút hết <strong>water</strong> (nước) và lá cây mẹ che mất <strong>light</strong> (ánh sáng).'
        }
      ],
      quickCheck: [
        {
          q: 'Which statement about <em>grass</em> and <em>wheat</em> is TRUE according to Unit 5Ba?',
          opts: [
            'They are flowering plants that make dry fruits.',
            'They do not have flowers because they are green.',
            'They make juicy fruits dispersed by birds.',
            'They only reproduce using runners.'
          ],
          ans: 0,
          exp: 'Grass and wheat ARE flowering plants! Their flowers are small and not brightly coloured, and they produce dry fruits containing seeds.'
        },
        {
          q: 'George De Mestral invented Velcro™ after studying which seed dispersal method?',
          opts: [
            'Wind parachutes on dandelion fruits',
            'Exploding lupin pods',
            'Hooks on burdock fruits catching on animal fur',
            'Coconuts floating on ocean water'
          ],
          ans: 2,
          exp: 'Quả ngưu bàng (burdock fruits) có móc nhỏ bám chặt vào quần áo và lông động vật, truyền cảm hứng tạo ra khóa dán Velcro™.'
        },
        {
          q: 'Why is it difficult for a new plant to grow right underneath its parent plant?',
          opts: [
            'There is too much wind under the tree.',
            'The parent plant uses up the water and its leaves block out the light.',
            'Seeds cannot germinate in soil under a tree.',
            'Insects eat all the roots underneath the parent plant.'
          ],
          ans: 1,
          exp: 'Cây mẹ lớn hơn hút hết nước (water) và tán lá rậm che khuất ánh sáng (light), khiến cây non khó sống sót.'
        }
      ],
      rewardItem: {
        id: 'sci-u5b-l1',
        icon: '🍃',
        name: 'Hạt Bồ Công Anh Bay Gió',
        rarity: 'common',
        desc: 'Làm chủ 5 cách phát tán hạt thông minh của cây.'
      }
    },

    /* ---------- LESSON 2: 5Bb ---------- */
    {
      num: 'Lesson 2',
      name: '5Bb: Investigating germination & Growing from seed (Sự nảy mầm)',
      pages: 'tr. 20–21',
      thumbImg: 'assets/img/u5b-l2-germination.jpg',
      heroImg: 'assets/img/u5b-l2-germination.jpg',
      teaser: 'Hạt đậu vùi sâu dưới đất tối om có nảy mầm được không Khải? Kiểm tra 2 điều kiện vàng của sự nảy mầm ngay!',
      core: '<span class="sci-term">Germination</span> (sự nảy mầm) là khi hạt bắt đầu mọc rễ và chồi non. Hạt <strong>CHỈ cần</strong> <span class="sci-term">water</span> (nước) và <span class="sci-term">warmth</span> (độ ấm) để nảy mầm — <strong>KHÔNG cần</strong> <span class="sci-term">light</span> (ánh sáng) hay <span class="sci-term">soil</span> (đất)!',
      example: 'Hạt trong gói giống khô không nảy mầm vì thiếu <strong>water</strong>; hạt sồi (<span class="sci-term">acorns</span>) mùa đông không nảy mầm vì thiếu <strong>warmth</strong>; hạt đậu vùi sâu dưới đất tối vẫn nảy mầm bình thường.',
      hook: 'Hạt giống như em bé mang sẵn hộp cơm dự trữ: để thức dậy (germinate), hạt CHỈ cần Nước + Ấm — chưa hề cần Ánh sáng hay Đất!',
      hookEn: 'Germination is when a seed starts to grow. Seeds need water and warmth to germinate — they do NOT need light or soil.',
      funFact: 'Hạt của bụi cây Protea ở châu Phi cứng đầu đến mức nằm ngủ suốt nhiều năm, chỉ chịu thức dậy nảy mầm sau khi gặp lửa cháy rừng!',
      historyFact: 'Hạt giống trong sa mạc khô cằn có thể ngủ yên hàng năm trời, chỉ chờ đúng một cơn mưa rơi xuống là cả sa mạc nở hoa rực rỡ!',
      whenUsed: 'Khi phân tích 5 giả thuyết học sinh, lập thí nghiệm công bằng (fair test) với hạt giống, hoặc giải thích tình huống sa mạc sau mưa / hạt trong gói / hạt đậu X–Y–Z.',
      tts: 'Bài 2: Thí nghiệm sự nảy mầm. Germination là khi hạt bắt đầu phát triển thành mầm. Qua thí nghiệm công bằng từ 5 giả thuyết của học sinh về đất, phân trộn, nhiệt độ, ánh sáng và nước, ta rút ra quy luật vàng: hạt chỉ cần nước và độ ấm để nảy mầm, hoàn toàn không cần ánh sáng hay đất. Vì vậy hạt trong gói không nảy mầm do khô thiếu nước, hạt sồi mùa đông chưa nảy mầm do quá lạnh, còn hạt đậu vùi sâu dưới đất tối có đủ ẩm và ấm vẫn nảy mầm tốt.',
      ttsEn: 'Germination is when a seed starts to grow. To test one factor fairly, keep all other factors the same and use many seeds. Seeds need water and warmth to germinate, but they do not need light or soil.',
      hotspots: [
        {
          x: 23,
          y: 58,
          label: 'Water + Warmth · Đủ 2 điều kiện vàng!',
          text: 'Hũ bông ẩm đặt chỗ ấm: có đủ <span class="sci-term">water</span> và <span class="sci-term">warmth</span> nên hạt lập tức nảy mầm mọc rễ trắng!',
          ttsEn: 'Seeds need water and warmth to germinate. On damp cotton wool in a warm place, roots and shoots sprout quickly.'
        },
        {
          x: 50,
          y: 60,
          label: 'Dry · Thiếu Water (Hạt ngủ yên)',
          text: 'Hũ bông khô giống gói hạt ở cửa hàng: thiếu <span class="sci-term">water</span> nên hạt ngủ yên không nảy mầm.',
          ttsEn: 'Without water, dry seeds inside a packet will not germinate.'
        },
        {
          x: 77,
          y: 60,
          label: 'Too Cold · Thiếu Warmth (Băng giá)',
          text: 'Hũ đặt chỗ lạnh băng như mùa đông: thiếu <span class="sci-term">warmth</span> nên hạt sồi ngủ yên chờ xuân ấm.',
          ttsEn: 'In freezing winter temperatures, seeds lack warmth so they stay dormant until spring.'
        },
        {
          x: 23,
          y: 26,
          label: 'Light & Soil · CHƯA cần khi nảy mầm!',
          text: 'Bẫy hay sai nhất bài: hạt chưa có lá nên chưa cần <span class="sci-term">light</span> hay <span class="sci-term">soil</span>. Hạt đậu Z vùi đất tối vẫn mọc!',
          ttsEn: 'Seeds do not need light or soil to germinate. A pea buried in dark damp soil will still germinate.'
        }
      ],
      quickPoints: [
        { icon: '💧', title: 'Chỉ cần Nước + Độ ấm', text: 'Để <span class="sci-term">germination</span> xảy ra, hạt chỉ cần đủ <span class="sci-term">water</span> và <span class="sci-term">warmth</span>, hoàn toàn chưa cần ánh nắng hay đất trồng.' },
        { icon: '🧪', title: 'Làm Fair Test chuẩn xác', text: 'Muốn thử 1 yếu tố như nhiệt độ, Khải chỉ đổi đúng nhiệt độ và gieo nhiều hạt để kết quả thật đáng tin.' },
        { icon: '🫘', title: 'Đọc vị 3 hạt đậu X–Y–Z', text: 'Hạt X trên đất ẩm và hạt Z dưới đất tối đều nảy mầm, còn hạt Y trên bê tông khô sẽ đứng yên.' }
      ],
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Điều kiện cần và không cần cho sự nảy mầm">' +
        '<rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="160" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sci-part1)">GERMINATION CHECKLIST (NẢY MẦM)</text>' +
        '<rect x="16" y="38" width="138" height="122" rx="12" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/>' +
        '<text x="85" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sci-part2)">NEEDED (BẮT BUỘC)</text>' +
        '<text x="85" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">1. Water (Nước)</text>' +
        '<text x="85" y="102" text-anchor="middle" font-size="10" fill="var(--muted)">Sa mạc nảy mầm sau mưa</text>' +
        '<text x="85" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">2. Warmth (Độ ấm)</text>' +
        '<text x="85" y="146" text-anchor="middle" font-size="10" fill="var(--muted)">Đợi mùa xuân ấm áp</text>' +
        '<rect x="166" y="38" width="138" height="122" rx="12" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.5"/>' +
        '<text x="235" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sci-lab)">NOT NEEDED (KHÔNG CẦN)</text>' +
        '<text x="235" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Light (Ánh sáng)</text>' +
        '<text x="235" y="102" text-anchor="middle" font-size="10" fill="var(--muted)">Hạt vùi trong đất tối OK!</text>' +
        '<text x="235" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Soil (Đất / Compost)</text>' +
        '<text x="235" y="146" text-anchor="middle" font-size="10" fill="var(--muted)">Nảy trên bông ẩm OK!</text>' +
        '</svg>',
      points: [
        {
          label: '5 giả thuyết học sinh (tr. 20) & Sự thật khoa học',
          body: '5 bạn đoán: cần <em>soil</em> (sai), cần <em>compost</em> (sai), cần <em>warmth / not too cold</em> (<strong>ĐÚNG</strong>), cần <em>light</em> (sai), cần <em>water</em> (<strong>ĐÚNG</strong>). Chỉ 2 giả thuyết <strong>Water &amp; Warmth</strong> đúng!'
        },
        {
          label: 'Quy tắc Thí nghiệm công bằng (Fair Test)',
          body: 'Muốn kiểm tra 1 yếu tố (VD nhiệt độ), <strong>chỉ thay đổi đúng yếu tố đó</strong> (1 đĩa đặt chỗ ấm, 1 đĩa đặt tủ lạnh), giữ giống hệt lượng nước, loại hạt và số hạt. Dùng <strong>nhiều hạt</strong> (VD 10 hạt/đĩa) để kết quả tin cậy phòng khi có hạt lép/hỏng.'
        },
        {
          label: 'Bằng chứng đời thực: Sa mạc, Gói hạt & Mùa đông',
          body: '• Sa mạc khô cằn phủ kín hoa sau mưa → cần <strong>water</strong>.<br/>• Hạt bán trong gói khô không mọc → thiếu <strong>water</strong>.<br/>• Hạt sồi (<span class="sci-term">oak acorns</span>) ngủ qua mùa đông đến mùa xuân mới nảy → thiếu <strong>warmth</strong>.<br/>• Ngoại lệ thú vị: hạt bụi <span class="sci-term">Protea</span> chỉ nảy mầm sau khi gặp lửa cháy!'
        },
        {
          label: 'Bài tập 3 hạt đậu X – Y – Z (tr. 21)',
          body: 'Vỏ đậu (<span class="sci-term">pod</span>) là một loại <span class="sci-term">fruit</span> tự bật nổ: hạt <strong>X</strong> rơi trên đất ẩm có cỏ → nảy mầm; hạt <strong>Z</strong> bị vùi sâu dưới đất tối (<span class="sci-term">buried pea</span>) → <strong>vẫn nảy mầm</strong> (vì đủ nước &amp; ấm, không cần ánh sáng); hạt <strong>Y</strong> rơi trên mặt đường đá/bê tông khô cứng → <strong>không nảy mầm</strong>.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân tích 3 hạt đậu X, Y, Z (SGK tr. 21)',
          problem: 'Pea X lands on damp soil, Pea Y lands on dry concrete, and Pea Z is buried deep underground in damp soil. Which peas will germinate? Explain why.',
          hint: 'Kiểm tra từng hạt xem có đủ 2 điều kiện Water + Warmth không; nhớ hạt không cần ánh sáng!',
          steps: [
            '<strong>Bước 1 (Kết luận):</strong> Peas <strong>X and Z</strong> will germinate. Pea <strong>Y</strong> will not germinate.',
            '<strong>Bước 2 (Giải thích X &amp; Z):</strong> Both X and Z have <strong>water</strong> (from the damp soil) and <strong>warmth</strong>. Even though Z is buried in the dark, seeds do <strong>not</strong> need light to germinate.',
            '<strong>Bước 3 (Giải thích Y):</strong> Pea Y is on hard dry concrete so it does not get enough <strong>water</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Giải thích câu hỏi thực tế về gói hạt & mùa đông',
          problem: 'a) Why do seeds not germinate inside packets at the shop? b) Why do oak acorns not germinate in winter?',
          hint: 'Mỗi trường hợp đang thiếu 1 trong 2 điều kiện vàng của germination.',
          steps: [
            '<strong>a) Gói hạt (Packets):</strong> The seeds in packets are kept dry, so they have <strong>no water</strong> to germinate.',
            '<strong>b) Hạt sồi mùa đông (Winter acorns):</strong> In winter it is too cold, so the acorns do not have enough <strong>warmth</strong> to germinate until spring.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Bẫy hạt đậu vùi sâu dưới đất (Pea Z)',
          wrong: 'Chọn hạt Z không nảy mầm vì bị vùi trong bóng tối không có ánh sáng mặt trời.',
          right: 'Hạt <strong>không cần light</strong> để nảy mầm! Hạt Z nằm trong đất ẩm và ấm nên <strong>nảy mầm bình thường</strong>.'
        },
        {
          title: 'Chỉ gieo 1 hạt duy nhất khi làm thí nghiệm',
          wrong: 'Đặt 1 hạt ở tủ lạnh và 1 hạt ở chỗ ấm rồi kết luận ngay.',
          right: 'Phải dùng <strong>nhiều hạt (many seeds)</strong> ở mỗi đĩa vì một vài hạt có thể bị hỏng hoặc lép; dùng nhiều hạt giúp kết quả đáng tin cậy (<span class="sci-term">reliable</span>).'
        }
      ],
      quickCheck: [
        {
          q: 'Which TWO things are needed for a seed to germinate?',
          opts: [
            'Light and soil',
            'Water and warmth',
            'Compost and sunlight',
            'Water and bright petals'
          ],
          ans: 1,
          exp: 'Germination chỉ cần 2 yếu tố: Water (nước) và Warmth (độ ấm). Ánh sáng và đất chưa cần ở bước nảy mầm.'
        },
        {
          q: 'A student puts 10 cress seeds on wet cotton wool inside a dark warm cupboard. What will happen?',
          opts: [
            'They will germinate because they have water and warmth.',
            'They will not germinate because there is no soil.',
            'They will not germinate because it is dark.',
            'They will turn into fruits immediately.'
          ],
          ans: 0,
          exp: 'Bông ẩm trong tủ ấm tối có đủ Water + Warmth nên hạt vẫn nảy mầm tốt mà không cần đất hay ánh sáng.'
        },
        {
          q: 'Why do plants usually produce very large numbers of fruits and seeds?',
          opts: [
            'Because seeds need to be stacked together to stay warm.',
            'Because many seeds will be eaten or land where they cannot germinate.',
            'Because only one seed in a million has water inside.',
            'Because flowers cannot close without heavy seeds.'
          ],
          ans: 1,
          exp: 'Nhiều hạt bị động vật ăn hoặc rơi vào nơi khô cằn không thể nảy mầm, nên cây tạo thật nhiều hạt để đảm bảo duy trì nòi giống.'
        }
      ],
      rewardItem: {
        id: 'sci-u5b-l2',
        icon: '🌱',
        name: 'Mầm Đậu Thần Kỳ',
        rarity: 'common',
        desc: 'Nắm trọn điều kiện nước + ấm để hạt nảy mầm.'
      }
    },

    /* ---------- LESSON 3: 5Bc ---------- */
    {
      num: 'Lesson 3',
      name: '5Bc: Making seeds — Flower, Pollination & Fertilisation (Hoa, Thụ phấn & Thụ tinh)',
      pages: 'tr. 22–23',
      thumbImg: 'assets/img/u5b-l3-flower-parts.jpg',
      heroImg: 'assets/img/u5b-l3-flower-parts.jpg',
      teaser: 'Ong đậu xuống bông hoa là đã tạo thành hạt ngay chưa? Cùng Khải tách rạch ròi Thụ phấn và Thụ tinh nhé!',
      core: 'Khi cây non có lá gọi là <span class="sci-term">seedling</span> (lúc này cần thêm <span class="sci-term">light</span> và <span class="sci-term">nutrients</span>). Hoa có nhị đực (<span class="sci-term">stamen</span>) và nhụy cái (<span class="sci-term">carpel</span>): hạt phấn bay tới đầu nhụy là <span class="sci-term">pollination</span>, mọc ống phấn nối với noãn là <span class="sci-term">fertilisation</span>.',
      example: 'Hạt phấn hoa nhờ côn trùng (X) to, có <strong>gai (<span class="sci-term">spikes</span>)</strong> để bám lông ong; hạt phấn nhờ gió (Y) nhỏ mịn, nhẹ để bay xa và có thể gây dị ứng phấn hoa (<span class="sci-term">hay fever</span>).',
      hook: 'Thụ phấn mới chỉ là “hạt phấn đáp xuống sân bay Stigma”; phải đợi ống phấn chở nhân xuống gặp noãn Ovum mới thật sự là Thụ tinh tạo hạt!',
      hookEn: 'Pollination moves pollen from the anther to the stigma; fertilisation happens when a pollen tube grows down the style and the pollen joins with an ovum.',
      funFact: 'Hạt phấn nhờ gió của hoa cỏ nhỏ mịn đến mức bay ngập trời đầu xuân, khiến nhiều người bị hắt hơi dị ứng phấn hoa (hay fever)!',
      historyFact: 'Hơn 400 năm trước, nhà thực vật học người Ý Prospero Alpino (1553–1616) là người đầu tiên phát hiện cây chà là có hoa đực và hoa cái riêng!',
      whenUsed: 'Khi ghi chú sơ đồ cắt dọc bông hoa, phân biệt hoa thụ phấn nhờ côn trùng vs gió, và phân biệt Pollination với Fertilisation.',
      tts: 'Bài 3: Tạo hạt, cấu tạo hoa, thụ phấn và thụ tinh. Khi mầm có lá non gọi là seedling, lúc này cây cần thêm ánh sáng và chất dinh dưỡng từ đất bên cạnh nước và độ ấm. Hoa có cơ quan đực là stamen gồm bao phấn anther tạo hạt phấn và chỉ nhị filament; cơ quan cái là carpel gồm đầu nhụy stigma, vòi nhụy style, bầu nhụy ovary và noãn ovum. Ngoài ra còn có cánh hoa petal thu hút côn trùng và lá đài sepal bảo vệ nụ hoa. Khi hạt phấn chuyển tới đầu nhụy là thụ phấn pollination; khi hạt phấn mọc ống phấn pollen tube đi qua vòi nhụy xuống bầu nhụy kết hợp với noãn là thụ tinh fertilisation.',
      ttsEn: 'A flower has male organs called stamens, made of anthers and filaments, and female organs called carpels, made of stigma, style, ovary, and ovum. In pollination, insects or wind carry pollen grains to a stigma. In fertilisation, a pollen tube grows down the style so part of the pollen joins with an ovum to form a seed.',
      hotspots: [
        {
          x: 50,
          y: 24,
          label: 'Carpel · Stigma & Style',
          text: 'Đầu nhụy (<span class="sci-term">stigma</span>) đón hạt phấn đáp xuống, còn vòi nhụy (<span class="sci-term">style</span>) là đường ống dẫn ống phấn xuống bầu nhụy.',
          ttsEn: 'Pollen lands on the sticky stigma and grows a pollen tube down the style.'
        },
        {
          x: 50,
          y: 62,
          label: 'Ovary & Ovum · Nơi thụ tinh',
          text: 'Trong bầu nhụy (<span class="sci-term">ovary</span>) có các noãn (<span class="sci-term">ovum</span>). Khi ống phấn mang nhân gặp noãn là <span class="sci-term">fertilisation</span> xảy ra.',
          ttsEn: 'Inside the ovary are ova. Fertilisation happens when part of the pollen joins with an ovum.'
        },
        {
          x: 65,
          y: 23,
          label: 'Stamen · Anther & Bee Pollination',
          text: 'Cơ quan đực (<span class="sci-term">stamen</span>) gồm bao phấn (<span class="sci-term">anther</span>) tạo hạt phấn bám vào lông ong. Mẹo nhớ: StaMEN có chữ MEN!',
          ttsEn: 'The stamen is the male organ made of the anther, which produces pollen grains carried by bees, and the filament.'
        },
        {
          x: 34,
          y: 52,
          label: 'Petal & Sepal · Cánh & Đài',
          text: 'Cánh hoa (<span class="sci-term">petal</span>) sặc sỡ dụ ong bướm, còn lá đài xanh (<span class="sci-term">sepal</span>) làm áo giáp che chở nụ hoa trước khi nở.',
          ttsEn: 'Bright petals attract insects, while green sepals protect the flower bud before it opens.'
        }
      ],
      quickPoints: [
        { icon: '🌱', title: 'Cây non có lá cần thêm chất', text: 'Khi nhú lá xanh thành <span class="sci-term">seedling</span>, cây cần thêm <span class="sci-term">light</span> để tự tạo thức ăn và dưỡng chất từ đất.' },
        { icon: '🐝', title: 'Phấn gai nhờ ong · Phấn mịn nhờ gió', text: 'Hoa nhờ côn trùng có cánh rực rỡ, mật ngọt và phấn gai; hoa cỏ nhờ gió có phấn siêu nhỏ nhẹ.' },
        { icon: '🎯', title: 'Tách rõ Pollination & Fertilisation', text: '<span class="sci-term">Pollination</span> là hạt phấn đáp lên đầu nhụy; <span class="sci-term">fertilisation</span> là lúc ống phấn nối xuống kết hợp với noãn.' }
      ],
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Sơ đồ cấu tạo hoa Stamen và Carpel">' +
        '<rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="160" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sci-lab)">FLOWER ORGANS (CẤU TẠO HOA)</text>' +
        '<path d="M120 135 Q98 92 125 48 Q152 62 150 135 Z" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.3"/>' +
        '<path d="M200 135 Q222 92 195 48 Q168 62 170 135 Z" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.3"/>' +
        '<path d="M142 140 Q122 152 108 142 Q128 134 146 135 Z" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.3"/>' +
        '<path d="M178 140 Q198 152 212 142 Q192 134 174 135 Z" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.3"/>' +
        '<ellipse cx="160" cy="122" rx="17" ry="20" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.6"/>' +
        '<rect x="155" y="68" width="10" height="36" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.4"/>' +
        '<ellipse cx="160" cy="66" rx="13" ry="6" fill="var(--sci-part1)" stroke="var(--sci-part1)"/>' +
        '<circle cx="155" cy="118" r="3.5" fill="var(--sci-exam)"/>' +
        '<circle cx="165" cy="126" r="3.5" fill="var(--sci-exam)"/>' +
        '<line x1="138" y1="122" x2="132" y2="78" stroke="var(--sci-exam)" stroke-width="2"/>' +
        '<ellipse cx="132" cy="75" rx="6" ry="4" fill="var(--sci-exam)"/>' +
        '<line x1="182" y1="122" x2="188" y2="78" stroke="var(--sci-exam)" stroke-width="2"/>' +
        '<ellipse cx="188" cy="75" rx="6" ry="4" fill="var(--sci-exam)"/>' +
        '<text x="18" y="62" font-size="10.5" font-weight="800" fill="var(--sci-part1)">Carpel (Female)</text>' +
        '<text x="18" y="77" font-size="9.5" fill="var(--muted)">Stigma · Style</text>' +
        '<text x="18" y="90" font-size="9.5" fill="var(--muted)">Ovary · Ovum</text>' +
        '<text x="218" y="62" font-size="10.5" font-weight="800" fill="var(--sci-exam)">Stamen (Male)</text>' +
        '<text x="218" y="77" font-size="9.5" fill="var(--muted)">Anther (pollen)</text>' +
        '<text x="218" y="90" font-size="9.5" fill="var(--muted)">Filament</text>' +
        '<text x="22" y="156" font-size="10" font-weight="700" fill="var(--sci-lab)">Petal: attract insects</text>' +
        '<text x="186" y="156" font-size="10" font-weight="700" fill="var(--sci-part2)">Sepal: protect bud</text>' +
        '</svg>',
      points: [
        {
          label: 'Từ Hạt → Cây non (Seedling) → Cây có hoa',
          body: 'Hạt nảy mầm mọc rễ và chồi; khi có lá xanh gọi là <span class="sci-term">seedling</span>. Từ giai đoạn <span class="sci-term">seedling</span> trở đi, cây cần thêm <strong>ánh sáng (<span class="sci-term">light</span>)</strong> và <strong>chất dinh dưỡng (<span class="sci-term">nutrients</span>)</strong> từ đất, cùng với nước và độ ấm.'
        },
        {
          label: '4 nhóm bộ phận của hoa (Prospero Alpino, 1553–1616)',
          body: '• <strong>Stamen (Male organ):</strong> <span class="sci-term">Anther</span> (tạo hạt phấn) + <span class="sci-term">Filament</span> (nâng đỡ bao phấn).<br/>• <strong>Carpel (Female organ):</strong> <span class="sci-term">Stigma</span> (đầu nhụy) + <span class="sci-term">Style</span> (vòi nhụy) + <span class="sci-term">Ovary</span> (bầu nhụy) + <span class="sci-term">Ovum</span> (noãn/trứng).<br/>• <strong>Petal:</strong> thu hút côn trùng. • <strong>Sepal:</strong> bảo vệ nụ hoa trước khi nở.'
        },
        {
          label: 'Pollination: Côn trùng vs Gió (Insect vs Wind)',
          body: '• <strong>Nhờ côn trùng:</strong> thu hút bằng cánh hoa rực rỡ (<span class="sci-term">brightly coloured petals</span>), mùi thơm (<span class="sci-term">nice smell</span>) và mật hoa dính (<span class="sci-term">sticky nectar</span>). Hạt phấn to có <strong>gai (<span class="sci-term">spikes</span>)</strong> để bám vào thân bọ/ong.<br/>• <strong>Nhờ gió</strong> (VD cỏ, hoa nở đầu xuân ít côn trùng): không cần cánh sặc sỡ; hạt phấn siêu nhỏ, nhẵn, nhẹ để bay theo gió (gây <span class="sci-term">hay fever</span>).'
        },
        {
          label: 'Fertilisation (Thụ tinh) & Tính đặc hiệu của hạt phấn',
          body: 'Hạt phấn đậu trên <span class="sci-term">stigma</span> mọc ra <span class="sci-term">pollen tube</span> đi dọc <span class="sci-term">style</span> vào <span class="sci-term">ovary</span> để kết hợp với <span class="sci-term">ovum</span> → gọi là <span class="sci-term">fertilisation</span>. Hạt phấn các loài khác hình dạng–kích thước để: (1) hợp kiểu phát tán gió/côn trùng và (2) chỉ đúng loài mới thụ tinh được.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân tích ảnh hiển vi 2 hạt phấn X & Y (SGK tr. 23)',
          problem: 'Pollen X is large with spikes. Pollen Y is tiny, smooth and light. a) Which one is carried by wind? b) Why does pollen X have spikes?',
          hint: 'Nhớ đặc điểm thích nghi: bay theo gió phải nhẹ–nhỏ; đi nhờ côn trùng phải bám chặt.',
          steps: [
            '<strong>a) Wind-pollinated:</strong> <strong>Pollen Y</strong> is carried by the wind because it is very <strong>fine, small and light</strong> so it can float easily on the wind.',
            '<strong>b) Why spikes on X:</strong> Pollen X has <strong>spikes</strong> so it can <strong>stick onto the bodies/hairs of insects</strong> and be carried to another flower.'
          ]
        },
        {
          type: 'Dạng 2 · Phân biệt ngắn gọn Pollination vs Fertilisation',
          problem: 'What happens in: (a) pollination, and (b) fertilisation?',
          hint: 'Dùng đúng động từ khóa: taken/moved to stigma vs pollen tube + joins with ovum.',
          steps: [
            '<strong>(a) Pollination:</strong> Pollen grains from the male part (anther) are taken to the <strong>stigma</strong> of another flower (by insects or wind).',
            '<strong>(b) Fertilisation:</strong> A pollen grain grows a <strong>pollen tube</strong> down the style into the ovary, and part of the pollen grain <strong>joins with an ovum</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Đánh đồng Pollination với Fertilisation',
          wrong: 'Viết rằng khi con ong mang phấn tới đầu nhụy thì cây đã thụ tinh xong.',
          right: 'Phấn tới đầu nhụy mới là <strong>pollination</strong>. Phải mọc <strong>pollen tube</strong> xuống bầu nhụy để kết hợp với <strong>ovum</strong> mới là <strong>fertilisation</strong>!'
        },
        {
          title: 'Nhầm lẫn tên bộ phận Stamen (đực) và Carpel (cái)',
          wrong: 'Ghi nhầm Stigma thuộc Stamen hoặc Anther thuộc Carpel.',
          right: 'Mẹo nhớ cực nhanh: Sta<strong>MEN</strong> có chữ <strong>MEN</strong> (đàn ông → cơ quan đực gồm Anther + Filament); <strong>Carpel</strong> là cơ quan cái (4 phần: Stigma, Style, Ovary, Ovum).'
        }
      ],
      quickCheck: [
        {
          q: 'Which part of the flower makes pollen grains?',
          opts: ['Sepal', 'Stigma', 'Anther', 'Ovary'],
          ans: 2,
          exp: 'Anther (bao phấn — thuộc cơ quan đực Stamen) là nơi tạo ra các hạt phấn (pollen grains).'
        },
        {
          q: 'Why are grass flowers NOT brightly coloured?',
          opts: [
            'Because grass is pollinated by the wind, so it does not need to attract insects.',
            'Because grass does not have stamens or carpels.',
            'Because grass grows only in the dark.',
            'Because bright petals stop seeds from germinating.'
          ],
          ans: 0,
          exp: 'Cỏ thụ phấn nhờ gió (wind-pollinated) nên không cần cánh hoa sặc sỡ hay mật ngọt để dụ côn trùng.'
        },
        {
          q: 'Once a young plant grows its first green leaves, it is called a seedling. What TWO extra things does it now need besides water and warmth?',
          opts: [
            'Insects and nectar',
            'Light and nutrients (from soil)',
            'Wind and hay fever',
            'Petals and sepals'
          ],
          ans: 1,
          exp: 'Hạt nảy mầm chỉ cần nước + ấm, nhưng khi đã thành seedling có lá, cây cần thêm ánh sáng (light) và chất dinh dưỡng trong đất (nutrients).'
        }
      ],
      rewardItem: {
        id: 'sci-u5b-l3',
        icon: '🐝',
        name: 'Ong Thụ Phấn Vàng',
        rarity: 'common',
        desc: 'Phân biệt rạch ròi Thụ phấn (Pollination) và Thụ tinh.'
      }
    },

    /* ---------- LESSON 4: 5Bd ---------- */
    {
      num: 'Lesson 4',
      name: '5Bd: Plant life cycles & Seedless reproduction (Vòng đời thực vật & Sinh sản không hạt)',
      pages: 'tr. 24–25',
      thumbImg: 'assets/img/u5b-l4-plant-cycle.jpg',
      heroImg: 'assets/img/u5b-l4-plant-cycle.jpg',
      teaser: 'Bầu nhụy phình thành quả cam, còn dâu tây mọc cây con chẳng cần hạt! Khải xem bí mật vòng đời thực vật nhé!',
      core: 'Sau thụ tinh, <span class="sci-term">ovary</span> thành <strong>quả</strong> còn mỗi <span class="sci-term">fertilised ovum</span> thành <strong>hạt</strong> (số nhiều: <span class="sci-term">ova</span>). Vòng đời khép kín 6 bước lặp lại thành <span class="sci-term">life cycle</span>; ngoài ra nhiều cây sinh sản <strong>không cần hạt</strong> chỉ với 1 cây mẹ (nhanh hơn!).',
      example: 'Dâu tây tạo thân bò <span class="sci-term">runners</span>, dương xỉ <span class="sci-term">walking fern</span> mọc cây mới ở chóp lá chạm đất, khoai tây mọc từ củ ngầm (và làm vườn còn dùng củ hành <span class="sci-term">bulbs</span> hoặc giâm cành <span class="sci-term">cuttings</span>).',
      hook: 'Bầu nhụy phình thành quả, noãn biến thành hạt — khép kín vòng lặp 6 chặng; còn sinh sản không hạt chỉ cần 1 cây mẹ nên cực nhanh!',
      hookEn: 'After fertilisation, the ovary becomes the fruit and fertilised ova become seeds. Some plants also reproduce without seeds using only one parent, which is quicker.',
      funFact: 'Lần tới ăn cam, Khải thử bóc núm cứng trên đầu quả ra đếm nhé: số chấm nhỏ dưới núm thường bằng đúng số múi cam bên trong!',
      historyFact: 'Loài dương xỉ Walking Fern nổi tiếng trong tự nhiên vì chóp lá vươn cong chạm đất là tự mọc rễ thành cây mới như biết đi dạo!',
      whenUsed: 'Khi điền sơ đồ 6 chặng vòng đời thực vật, gọi tên các phần trên mặt cắt quả táo/cà chua, hoặc so sánh sinh sản bằng hạt (2 cây) với sinh sản không hạt (1 cây).',
      tts: 'Bài 4: Vòng đời thực vật và sinh sản không hạt. Sau thụ tinh, bầu nhụy ovary lớn lên thành quả, còn mỗi noãn đã thụ tinh fertilised ovum phát triển thành hạt. Phần khô nhỏ ở đầu quả cà chua hay đáy quả táo là tàn tích của đầu nhụy và vòi nhụy. Vòng đời thực vật gồm 6 giai đoạn khép kín: seed, germination, growth, makes flowers, pollination, fertilisation rồi quay lại seed. Ngoài sinh sản bằng hạt cần cả đực và cái, một số cây sinh sản không hạt chỉ cần 1 cây mẹ nên nhanh hơn, như dâu tây mọc thân bò runners, dương xỉ walking fern đâm rễ ở đầu lá, khoai tây mọc từ củ, cùng các cách làm vườn như bulbs và cuttings.',
      ttsEn: 'After fertilisation, the ovary grows into a fruit and each fertilised ovum turns into a seed. A plant life cycle repeats through seed, germination, growth, making flowers, pollination, and fertilisation. Plants like strawberries with runners, walking ferns, and potatoes can reproduce without seeds using only one parent.',
      hotspots: [
        {
          x: 13,
          y: 29,
          label: 'Seed & Germination · Khởi đầu vòng đời',
          text: 'Sau thụ tinh, <span class="sci-term">ovary</span> thành quả còn <span class="sci-term">fertilised ovum</span> thành hạt. Hạt gặp nước và ấm sẽ bắt đầu nảy mầm.',
          ttsEn: 'After fertilisation, the ovary becomes the fruit and each fertilised ovum becomes a seed ready to germinate.'
        },
        {
          x: 37,
          y: 68,
          label: 'Growth → Flowers → Fertilisation',
          text: 'Cây con lớn lên thành cây ra hoa, thụ phấn và thụ tinh để khép kín vòng đời 6 chặng lặp mãi.',
          ttsEn: 'The seedling grows into a flowering plant, is pollinated and fertilised to complete the six-stage life cycle.'
        },
        {
          x: 75,
          y: 34,
          label: 'Strawberry Runners · Thân bò không hạt',
          text: 'Dâu tây mọc thân bò <span class="sci-term">runners</span> chạy sát mặt đất sinh cây con mới — chỉ cần 1 cây mẹ nên cực nhanh!',
          ttsEn: 'Strawberries grow horizontal runners that root into new plants using only one parent, which is quicker than making seeds.'
        },
        {
          x: 75,
          y: 78,
          label: 'Bulbs & Tubers · Củ ngầm nhân giống',
          text: 'Củ hành (<span class="sci-term">bulbs</span>), củ khoai tây và giâm cành (<span class="sci-term">cuttings</span>) giúp cây sinh sản không hạt mà chẳng cần thụ phấn.',
          ttsEn: 'Bulbs, potato tubers and cuttings let plants reproduce without seeds using only one parent.'
        }
      ],
      quickPoints: [
        { icon: '🍎', title: 'Bầu nhụy → Quả · Noãn → Hạt', text: 'Sau thụ tinh, bầu ngoài <span class="sci-term">ovary</span> lớn thành quả, còn nhân <span class="sci-term">fertilised ovum</span> bên trong biến thành hạt.' },
        { icon: '🔄', title: 'Chu trình 6 chặng khép kín', text: 'Vòng đời lặp mãi không dừng: hạt → nảy mầm → lớn lên → ra hoa → thụ phấn → thụ tinh → hạt mới.' },
        { icon: '🍓', title: 'Sinh sản không hạt siêu tốc', text: 'Dâu tây (<span class="sci-term">runners</span>), dương xỉ, khoai tây, củ hành hay giâm cành chỉ cần 1 cây mẹ nên nhanh hơn gieo hạt.' }
      ],
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Chu trình vòng đời thực vật 6 giai đoạn">' +
        '<rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="160" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sci-part2)">PLANT LIFE CYCLE (6 STAGES)</text>' +
        '<circle cx="160" cy="100" r="56" fill="none" stroke="var(--border)" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<rect x="114" y="34" width="92" height="24" rx="8" fill="var(--sci-lab-soft)" stroke="var(--sci-lab)" stroke-width="1.3"/>' +
        '<text x="160" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">Makes flowers</text>' +
        '<rect x="218" y="64" width="84" height="24" rx="8" fill="var(--sci-exam-soft)" stroke="var(--sci-exam)" stroke-width="1.3"/>' +
        '<text x="260" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">Pollination</text>' +
        '<rect x="214" y="114" width="88" height="24" rx="8" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.3"/>' +
        '<text x="258" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">Fertilisation</text>' +
        '<rect x="126" y="144" width="68" height="24" rx="8" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.5"/>' +
        '<text x="160" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">Seed</text>' +
        '<rect x="18" y="114" width="88" height="24" rx="8" fill="var(--sci-part2-soft)" stroke="var(--sci-part2)" stroke-width="1.3"/>' +
        '<text x="62" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">Germination</text>' +
        '<rect x="22" y="64" width="80" height="24" rx="8" fill="var(--sci-part1-soft)" stroke="var(--sci-part1)" stroke-width="1.3"/>' +
        '<text x="62" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">Growth</text>' +
        '<text x="160" y="98" text-anchor="middle" font-size="10" font-weight="800" fill="var(--muted)">Repeats</text>' +
        '<text x="160" y="112" text-anchor="middle" font-size="9.5" fill="var(--muted)">vòng lặp kín</text>' +
        '</svg>',
      points: [
        {
          label: 'Hoa biến thành Quả như thế nào? (tr. 24)',
          body: '• <span class="sci-term">Ovary</span> → phát triển thành <strong>fruit</strong> (thịt quả).<br/>• Mỗi <span class="sci-term">fertilised ovum</span> (số nhiều: <span class="sci-term">ova</span>) → thành 1 <strong>seed</strong> (hạt).<br/>• Phần khô ở đỉnh quả cà chua / đáy quả táo → <span class="sci-term">remains of stigma and style</span>. Mẹo thú vị: các chấm nhỏ dưới cuống cứng quả cam đúng bằng số múi cam bên trong (tàn tích ống dẫn nước)!'
        },
        {
          label: 'Chu trình 6 bước của Plant Life Cycle',
          body: '<strong>Seed → Germination → Growth → Makes flowers → Pollination → Fertilisation → Seed</strong>. Gọi là <em>cycle</em> (chu trình/vòng) vì nó lặp đi lặp lại hết thế hệ này sang thế hệ khác không có điểm dừng.'
        },
        {
          label: 'Sinh sản không hạt trong SGK (Seedless reproduction · tr. 25)',
          body: '• <strong>Strawberry (Dâu tây):</strong> mọc thân bò <span class="sci-term">runners</span> chạy sát mặt đất sinh cây con mới.<br/>• <strong>Walking fern (Dương xỉ biết đi):</strong> chóp lá vươn cong chạm đất là đâm rễ mọc thành cây mới.<br/>• <strong>Potato (Khoai tây):</strong> vừa có hoa tạo hạt, vừa tạo củ ngầm mọc thành cây mới vào năm sau.'
        },
        {
          label: 'Mở rộng 1 cây mẹ (Bulbs & Cuttings) & Ưu điểm tốc độ',
          body: 'Tạo hạt cần cả phần đực (<span class="sci-term">pollen</span>) và phần cái (<span class="sci-term">ovum</span>, thường từ 2 cây). Sinh sản không hạt (như <span class="sci-term">runners</span>, củ <span class="sci-term">bulbs</span>, giâm cành <span class="sci-term">cuttings</span>) <strong>chỉ cần 1 cây mẹ</strong> nên <strong>nhanh hơn</strong> — không phải chờ ra hoa, thụ phấn, thụ tinh hay phát tán hạt!'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Nhận diện bộ phận trên mặt cắt quả táo (SGK tr. 24)',
          problem: 'Look at a cut apple: label A points to the dry withered bit at the bottom; label B points to the pips inside the core. What are A and B, and where did the fleshy apple come from?',
          hint: 'Đối chiếu 3 phần của hoa sau thụ tinh: ovary, fertilised ovum, stigma & style.',
          steps: [
            '<strong>Phần A:</strong> Remains of the <strong>stigma and style</strong> (and dried sepals/flower parts).',
            '<strong>Phần B:</strong> <strong>Seeds</strong> — each one grew from a <strong>fertilised ovum</strong>.',
            '<strong>Phần thịt quả táo (flesh):</strong> Grew from the swollen <strong>ovary</strong> of the flower.'
          ]
        },
        {
          type: 'Dạng 2 · So sánh tốc độ sinh sản có hạt vs không hạt (SGK tr. 25)',
          problem: 'Reproducing without seeds (using only one parent, like strawberry runners) is quicker than making seeds. Why?',
          hint: 'Đếm số công đoạn mà sinh sản không hạt "bỏ qua" được!',
          steps: [
            '<strong>Bước 1:</strong> Making seeds requires <strong>two parents</strong> (male pollen and female ovum) and many slow steps: growing flowers, pollination, fertilisation, fruit growth, dispersal and germination.',
            '<strong>Bước 2:</strong> Seedless reproduction needs <strong>only one parent</strong> — the new plant grows directly from a runner, leaf tip, tuber, bulb or cutting, skipping pollination and germination!'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm Ovary thành Seed, Ovum thành Fruit',
          wrong: 'Viết "ovary turns into seeds" và "ovum turns into fruit".',
          right: 'Nhớ mẹo bao bọc: <strong>Ovary</strong> (bầu ngoài) → <strong>Fruit</strong> (vỏ/thịt quả bên ngoài); <strong>Fertilised ovum</strong> (nhân bên trong) → <strong>Seed</strong> (hạt bên trong)!'
        },
        {
          title: 'Tưởng cây dâu tây hoặc khoai tây KHÔNG có hoa',
          wrong: 'Nghĩ đã sinh sản bằng runners hay củ thì không tạo hoa và hạt nữa.',
          right: 'Cả dâu tây và khoai tây <strong>đều có hoa và hạt</strong>, nhưng chúng có <em>thêm</em> cách sinh sản không hạt để nhân giống nhanh hơn!'
        }
      ],
      quickCheck: [
        {
          q: 'After fertilisation, what do the ovary and fertilised ova grow into?',
          opts: [
            'Ovary → seed; fertilised ova → petals',
            'Ovary → fruit; fertilised ova → seeds',
            'Ovary → runner; fertilised ova → pollen',
            'Ovary → sepal; fertilised ova → fruit'
          ],
          ans: 1,
          exp: 'Bầu nhụy (ovary) phình lớn thành quả (fruit), còn mỗi noãn đã thụ tinh (fertilised ovum) phát triển thành hạt (seed).'
        },
        {
          q: 'What is a strawberry runner?',
          opts: [
            'An insect that carries strawberry pollen quickly',
            'A little shoot that grows along the soil to form new plants',
            'A type of wind-dispersed seed',
            'The dry remains of the stigma on a strawberry'
          ],
          ans: 1,
          exp: 'Runners là các chồi thân bò nhỏ mọc từ cây dâu tây mẹ bò dọc mặt đất rồi mọc ra cây dâu tây con mới.'
        },
        {
          q: 'Put the middle stages of a plant life cycle in the RIGHT order after Seed:',
          opts: [
            'Pollination → Germination → Growth → Makes flowers → Fertilisation',
            'Germination → Growth → Makes flowers → Pollination → Fertilisation',
            'Germination → Fertilisation → Makes flowers → Growth → Pollination',
            'Growth → Germination → Makes flowers → Fertilisation → Pollination'
          ],
          ans: 1,
          exp: 'Đúng trình tự tự nhiên: Seed → Germination (nảy mầm) → Growth (lớn lên) → Makes flowers (ra hoa) → Pollination (thụ phấn) → Fertilisation (thụ tinh) → Seed.'
        }
      ],
      rewardItem: {
        id: 'sci-u5b-l4',
        icon: '🍓',
        name: 'Nhánh Dâu Sinh Sôi',
        rarity: 'common',
        desc: 'Hiểu vòng đời thực vật và cách nhân giống không hạt.'
      }
    },

    /* ---------- LESSON 5: 5Be ---------- */
    {
      num: 'Lesson 5',
      name: '5Be: Animal life cycles, Gestation & Extinction (Động vật, Mang thai & Tuyệt chủng)',
      pages: 'tr. 26–29',
      thumbImg: 'assets/img/u5b-l5-animal-cycles.jpg',
      heroImg: 'assets/img/u5b-l5-animal-cycles.jpg',
      teaser: 'Ngựa vằn mới sinh 45 phút đã chạy được, còn voi mang bầu tận 22 tháng! Cùng Khải soi bí mật vòng đời động vật.',
      core: 'Động vật trải qua các giai đoạn lớn lên rồi sinh sản. Thời gian mang thai/ấp nở là <span class="sci-term">gestation time</span> (ở người là <span class="sci-term">pregnancy</span>). Nếu không sinh sản hoặc bị săn bắn, mất rừng, loài sẽ tuyệt chủng (<span class="sci-term">extinct</span>).',
      example: 'Ngựa vằn đứng sau 6 phút, chạy sau 45 phút; sư tử con nhắm mắt 2 tuần; thời gian mang thai hà mã <strong>18 tháng = 2 × người (9 tháng)</strong>; voi châu Á lâu nhất <strong>22 tháng</strong>!',
      hook: 'Đọc bảng số liệu như nhà khoa học: thú càng lớn thường mang thai càng lâu, nhưng tuổi sinh sản KHÔNG hẳn tỷ lệ với kích thước (rắn 9 năm > sư tử 5 năm)!',
      hookEn: 'Animals grow, reproduce and care for their young for different times. Gestation time is the time before birth or hatching; protecting habitats and zoo breeding stop extinction.',
      funFact: 'Sinh vật sống lâu nhất hành tinh không phải rùa hay voi mà là cây thông Bristlecone Pine ở California, đã sống hơn 4700 năm tuổi!',
      historyFact: 'Chim Moa khổng lồ ở New Zealand tuyệt chủng khoảng 1000 năm trước; chú sư tử Barbary hoang dã cuối cùng cũng bị săn bắn mất năm 1920.',
      whenUsed: 'Khi sắp xếp 5 giai đoạn đời người, đọc bảng dữ liệu tuổi sinh sản / gestation time / tuổi thọ để bác bỏ nhận định sai, hoặc nêu nguyên nhân & cách chống tuyệt chủng.',
      tts: 'Bài 5: Vòng đời động vật, thời gian mang thai và tuyệt chủng. Vòng đời con người gồm 5 giai đoạn: babyhood, childhood, adolescence, adulthood và old age. Thời gian đạt tuổi sinh sản không hoàn toàn theo kích thước cơ thể: chuột đồng 45 ngày, cá hồi 2 năm, ngựa vằn 4 năm, sư tử 5 năm nhưng rắn đen nhỏ hơn lại mất tới 9 năm. Con non cần mức chăm sóc khác nhau: ngựa vằn chạy được sau 45 phút để trốn thú dữ, sư tử con mở mắt sau 2 tuần, cú lợn chăm con 8 tuần, còn con người chăm con trên 18 năm. Thời gian mang thai hay ấp nở là gestation time, dài nhất là voi châu Á 22 tháng. Để ngăn tuyệt chủng như chim moa hay bảo vệ gấu trúc đỏ, con người nhân giống trong vườn thú và bảo vệ môi trường sống.',
      ttsEn: 'Humans grow through babyhood, childhood, adolescence, adulthood and old age. Gestation time is how long an animal takes to be ready to be born or hatch, from 19 days in a harvest mouse to 22 months in an Asian elephant. Hunting and habitat destruction cause extinction, which people try to stop through zoo breeding programmes and protecting habitats.',
      hotspots: [
        {
          x: 28,
          y: 36,
          label: 'Asian Elephant · Kỷ lục 22 tháng!',
          text: 'Thú càng to thường có <span class="sci-term">gestation time</span> càng dài: người 9 tháng, hà mã 18 tháng, còn voi châu Á giữ kỷ lục 22 tháng!',
          ttsEn: 'Larger mammals usually have longer gestation times: humans take 9 months, hippos 18 months, and Asian elephants hold the record at 22 months.'
        },
        {
          x: 28,
          y: 74,
          label: 'Harvest Mouse · Siêu nhanh 19 ngày',
          text: 'Chuột đồng nhỏ xíu nên <span class="sci-term">gestation time</span> chỉ 19 ngày, đạt tuổi sinh sản sau 45 ngày và sống khoảng 18 tháng.',
          ttsEn: 'A harvest mouse has a short gestation time of just 19 days and can reproduce at 45 days.'
        },
        {
          x: 74,
          y: 28,
          label: 'Egg → Larva → Adult · Vòng đời đẻ trứng',
          text: 'Ngoài thú (<span class="sci-term">mammals</span>) sinh con, nhiều loài đẻ trứng rồi nở (<span class="sci-term">hatch</span>) và biến thái qua nhiều giai đoạn.',
          ttsEn: 'While mammals grow young inside the mother, other animals lay eggs that hatch and grow through life stages.'
        },
        {
          x: 74,
          y: 72,
          label: 'Conservation · Chống tuyệt chủng (Extinct)',
          text: 'Săn bắn và phá rừng đẩy động vật quý tới nguy cơ <span class="sci-term">extinct</span>; ta bảo vệ bằng giữ rừng và nhân giống trong vườn thú.',
          ttsEn: 'Hunting and habitat destruction threaten wildlife with extinction; zoo breeding programmes and protecting habitats help save species.'
        }
      ],
      quickPoints: [
        { icon: '👶', title: '5 chặng đời người & Chăm con', text: 'Đời người đi qua 5 chặng từ bé tới già. Thú ăn cỏ như ngựa vằn biết chạy rất sớm để tránh thú dữ.' },
        { icon: '🐘', title: 'Đọc bảng Gestation & Phản ví dụ', text: 'Thú càng to thường mang thai càng lâu, nhưng tuổi sinh sản có ngoại lệ: rắn đen 9 năm lâu hơn sư tử 5 năm.' },
        { icon: '🐼', title: 'Ngăn loài vật tuyệt chủng', text: 'Săn bắn và phá rừng đẩy gấu trúc đỏ tới nguy cơ <span class="sci-term">extinct</span>; ta cứu loài bằng bảo vệ rừng và nhân giống.' }
      ],
      visualSvg:
        '<svg viewBox="0 0 320 180" class="w-full h-auto" role="img" aria-label="Biểu đồ so sánh Gestation time của các loài thú">' +
        '<rect x="6" y="6" width="308" height="168" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="160" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sci-part1)">MAMMAL GESTATION TIME (THÁNG MANG THAI)</text>' +
        '<text x="18" y="50" font-size="10" font-weight="700" fill="var(--ink)">Harvest mouse</text>' +
        '<rect x="108" y="40" width="8" height="14" rx="4" fill="var(--sci-part2)"/>' +
        '<text x="122" y="51" font-size="10" font-weight="700" fill="var(--muted)">19 days</text>' +
        '<text x="18" y="74" font-size="10" font-weight="700" fill="var(--ink)">Lion</text>' +
        '<rect x="108" y="64" width="24" height="14" rx="4" fill="var(--sci-exam)"/>' +
        '<text x="138" y="75" font-size="10" font-weight="700" fill="var(--muted)">3 months</text>' +
        '<text x="18" y="98" font-size="10" font-weight="700" fill="var(--ink)">Human</text>' +
        '<rect x="108" y="88" width="72" height="14" rx="4" fill="var(--sci-part1)"/>' +
        '<text x="186" y="99" font-size="10" font-weight="700" fill="var(--muted)">9 months</text>' +
        '<text x="18" y="122" font-size="10" font-weight="700" fill="var(--ink)">Zebra</text>' +
        '<rect x="108" y="112" width="96" height="14" rx="4" fill="var(--sci-part1)"/>' +
        '<text x="210" y="123" font-size="10" font-weight="700" fill="var(--muted)">12 months (1 yr)</text>' +
        '<text x="18" y="146" font-size="10" font-weight="700" fill="var(--ink)">Hippo (2×Human)</text>' +
        '<rect x="108" y="136" width="144" height="14" rx="4" fill="var(--sci-lab)"/>' +
        '<text x="258" y="147" font-size="10" font-weight="700" fill="var(--muted)">18 mo</text>' +
        '<text x="18" y="168" font-size="9.5" font-weight="700" fill="var(--sci-lab)">Record: Asian elephant = 22 months · Bristlecone pine > 4700 yrs!</text>' +
        '</svg>',
      points: [
        {
          label: '5 giai đoạn đời người & Thời gian đạt tuổi sinh sản (tr. 26)',
          body: 'Đời người: <strong>babyhood → childhood → adolescence (teenage) → adulthood → old age</strong>.<br/>Tuổi sinh sản: chuột đồng (<span class="sci-term">harvest mouse</span>) <strong>45 ngày</strong> · cá hồi <strong>2 năm</strong> · ngựa vằn <strong>4 năm</strong> · sư tử <strong>5 năm</strong> · rắn <span class="sci-term">black rat snake</span> <strong>9 năm</strong> (phản ví dụ bác bỏ ý "càng to càng lâu sinh sản"!).'
        },
        {
          label: 'Mức độ chăm sóc con non (Looking after young · tr. 27)',
          body: '• <strong>Zebra foal:</strong> đứng sau <strong>6 phút</strong>, chạy sau <strong>45 phút</strong> (để trốn thú săn mồi), ở với mẹ <strong>3 năm</strong>.<br/>• <strong>Lion cub:</strong> nhắm mắt suốt <strong>2 tuần</strong>, ở với mẹ <strong>3 năm</strong> học săn mồi.<br/>• <strong>Barn owl:</strong> chăm ~<strong>8 tuần</strong> tới khi biết bay. • <strong>Human:</strong> chăm <strong>trên 18 năm</strong>!'
        },
        {
          label: 'Gestation time (Mang thai / Ấp nở · tr. 28)',
          body: '<span class="sci-term">Mammals</span> (động vật có lông/tóc) nuôi con trong bụng mẹ; loài khác đẻ trứng (<span class="sci-term">lay eggs</span>) rồi nở (<span class="sci-term">hatch</span>). Bảng chuẩn: harvest mouse <strong>19 ngày</strong> · barn owl <strong>33 ngày</strong> · salmon <strong>2 tháng</strong> · lion <strong>3 tháng</strong> · human <strong>9 tháng</strong> · zebra <strong>1 năm</strong> · hippopotamus <strong>18 tháng</strong> (= 2 × người) · kỷ lục <strong>Asian elephant 22 tháng</strong>. Quy luật nhóm thú: thú càng lớn thường mang thai càng lâu.'
        },
        {
          label: 'Tuổi thọ, Tuyệt chủng (Extinction) & Bảo tồn (tr. 29)',
          body: 'Tuổi thọ: harvest mouse <strong>18 tháng</strong> · zebra <strong>20 năm</strong> · black rat snake &amp; lion <strong>30 năm</strong> · human <strong>70–100 năm</strong> (già nhất hành tinh: cây thông <span class="sci-term">bristlecone pine</span> ở California > <strong>4700 tuổi</strong>).<br/>Tuyệt chủng: chim <span class="sci-term">moa</span> (New Zealand, 1000 năm trước); sư tử <span class="sci-term">barbary lion</span> hoang dã cuối cùng bị bắn năm 1920. Hổ và gấu trúc đỏ (<span class="sci-term">red panda</span>, Himalaya) nguy cấp vì <strong>săn bắn (hunting)</strong> và <strong>phá rừng mất nơi ở (habitat destruction)</strong> → Giải pháp: <strong>breeding programmes in zoos</strong> &amp; <strong>protecting habitats</strong>.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc bảng phản biện nhận định khoa học (SGK tr. 26)',
          problem: 'Katie says: "The larger the animal, the longer it takes before it can have young." Use the table (harvest mouse 45 days, salmon 2 yrs, zebra 4 yrs, lion 5 yrs, black rat snake 9 yrs) to judge if she is right.',
          hint: 'Tìm ngay 1 loài nhỏ hơn nhưng mất nhiều năm hơn để làm phản ví dụ!',
          steps: [
            '<strong>Bước 1 (Kết luận):</strong> <strong>No, Katie is NOT right.</strong>',
            '<strong>Bước 2 (Bằng chứng từ bảng):</strong> A <strong>black rat snake</strong> is much smaller than a lion or a zebra, yet it takes <strong>9 years</strong> to be able to reproduce — longer than a lion (5 years) and a zebra (4 years).'
          ]
        },
        {
          type: 'Dạng 2 · So sánh Gestation time & Bảo tồn động vật (SGK tr. 28–29)',
          problem: 'a) Which animal has a gestation time twice that of a human? b) Give two ways people can help stop red pandas becoming extinct.',
          hint: 'Nhân đôi 9 tháng của người; nhớ 2 giải pháp bảo tồn chuẩn sách trang 29.',
          steps: [
            '<strong>a) Gấp đôi con người:</strong> A human has a gestation time of 9 months. Twice 9 months is 18 months → the <strong>hippopotamus</strong> (18 months).',
            '<strong>b) 2 cách ngăn tuyệt chủng:</strong> (1) <strong>Breed them in zoos</strong> (nhân giống trong vườn thú rồi thả lại tự nhiên) and (2) <strong>protect the areas / forests where they live</strong> (bảo vệ rừng và môi trường sống).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Trộn lẫn quy luật Gestation time với Tuổi sinh sản',
          wrong: 'Thấy thú lớn mang thai lâu nên kết luận loài lớn nào cũng mất thời gian lâu hơn mới sinh sản được.',
          right: 'Quy luật "càng lớn càng lâu" đúng khá tốt cho <strong>mammal gestation time</strong>, nhưng <strong>SAI</strong> cho tuổi sinh sản vì <em>black rat snake</em> (nhỏ) mất tới <strong>9 năm</strong> > lion (5 năm)!'
        },
        {
          title: 'Đổi sai đơn vị ngày / tháng / năm khi đọc bảng',
          wrong: 'Nhìn số "45" ở chuột đồng tưởng lâu hơn "9" ở rắn, hoặc quên 1 year = 12 months.',
          right: 'Luôn kiểm tra đơn vị sau con số: <strong>45 days</strong> &lt; 2 years; <strong>19 days</strong> &lt; 33 days &lt; 2 months &lt; 1 year (12 months) &lt; 18 months!'
        }
      ],
      quickCheck: [
        {
          q: 'Why is it helpful that a newly-born zebra foal can run after only 45 minutes?',
          opts: [
            'So it can hunt lions immediately.',
            'So it can escape from predators like lions.',
            'Because zebra mothers leave their young after 1 hour.',
            'Because zebras hatch from eggs.'
          ],
          ans: 1,
          exp: 'Ngựa vằn sống trên đồng cỏ có nhiều thú săn mồi, nên con non đứng sau 6 phút và chạy sau 45 phút giúp chạy trốn kẻ thù kịp thời!'
        },
        {
          q: 'Which animal in Unit 5Be has the LONGEST gestation time?',
          opts: ['Hippopotamus (18 months)', 'Zebra (1 year)', 'Human (9 months)', 'Asian elephant (22 months)'],
          ans: 3,
          exp: 'Voi châu Á (Asian elephant) giữ kỷ lục thời gian mang thai dài nhất: 22 tháng (tiếp theo trong bảng là hà mã 18 tháng).'
        },
        {
          q: 'Red pandas in the Himalayas are facing extinction mainly because of:',
          opts: [
            'wind pollination and hay fever',
            'hunting and cutting down the forests where they live',
            'too much water in the desert',
            'having a gestation time of 19 days'
          ],
          ans: 1,
          exp: 'Hai nguyên nhân chính đe dọa gấu trúc đỏ và hổ là săn bắn (hunting) và chặt phá rừng làm mất nơi ở (habitat destruction).'
        }
      ],
      rewardItem: {
        id: 'sci-u5b-l5',
        icon: '🐼',
        name: 'Huy Hiệu Bảo Tồn Loài',
        rarity: 'common',
        desc: 'So sánh thời gian mang thai và bảo vệ loài sắp tuyệt chủng.'
      }
    }
  ];

  /* =========================================================================
   * 2. UNIT META (Nguyên lý gốc · 12 Thuật ngữ Che ô · 3 Bẫy · 3 Tự luận · 5 Quiz)
   * ========================================================================= */
  window.SCIENCE6_UNIT_META['p1-u02'] = {
    code: 'Part 1 · Unit 5B',
    title: 'Life cycles (Vòng đời sinh vật)',
    principleTitle: 'Lớn lên · Sinh sản · Duy trì nòi giống',
    principle: 'Mọi sinh vật từ thực vật đến động vật đều lớn lên, sinh sản theo một vòng đời khép kín (<span class="sci-term">life cycle</span>) và tiến hóa những cấu tạo đặc biệt (từ phát tán hạt, thụ phấn, nảy mầm đến chăm sóc con non) để thế hệ mới sống sót và không bị tuyệt chủng.',
    principleEn: 'All plants and animals grow and reproduce in repeating life cycles, using specialised adaptations — from seed dispersal and pollination to gestation and parental care — to help their species survive.',
    ttsSummary: 'Unit 5B: Life cycles, Vòng đời sinh vật. Nguyên lý gốc: Mọi sinh vật đều lớn lên, sinh sản theo vòng đời khép kín để duy trì nòi giống. Ở thực vật, hoa thụ phấn và thụ tinh để bầu nhụy thành quả, noãn thành hạt, rồi quả phát tán hạt ra xa bằng 5 cách; hạt chỉ cần nước và độ ấm để nảy mầm thành cây non. Ở động vật, mỗi loài có thời gian mang thai, chăm con và tuổi thọ khác nhau; bảo vệ môi trường sống và nhân giống giúp ngăn tuyệt chủng.',
    ttsEnSummary: 'Unit 5B: Life cycles. Flowering plants make seeds through pollination and fertilisation, disperse seeds away from parent plants, and germinate with water and warmth. Animals grow through life stages with different gestation times and parental care, and must reproduce to avoid extinction.',
    unitRewardItem: {
      id: 'sci-u5b-badge',
      icon: '🌿',
      name: 'Huy Chương Nhà Thực Vật 5B',
      rarity: 'epic',
      desc: 'Chinh phục xuất sắc Thử thách cuối Unit 5B.'
    },
    bridge: {
      prev: { label: 'Unit 5A · Keeping healthy', href: 'p1-unit-01-keeping-healthy.html' },
      why: 'Sau khi hiểu cách giữ 1 cơ thể khỏe mạnh (5A), ta mở rộng góc nhìn sang trọn vòng đời sinh trưởng và sinh sản của thực vật & động vật (5B) trước khi khám phá thế giới vật chất & chất khí quanh ta (5C).',
      next: { label: 'Unit 5C · Gases around us', href: 'p1-unit-03-gases-around-us.html' }
    },
    formulaHeading: '🙈 Bảng Thuật ngữ Anh–Việt Unit 5B — Chế độ Che ô',
    formulaCols: ['Thuật ngữ (English) & Phát âm', 'Phiên âm / Loại từ', 'Nghĩa & Bản chất tiếng Việt'],
    formulaTable: [
      ['<span class="sci-term">seed dispersal</span>', '/siːd dɪˈspɜː.səl/ · noun', 'Sự phát tán hạt: đưa hạt ra xa cây mẹ (5 cách: gió, nước, động vật ăn, nổ, móc bám) để đủ nước &amp; ánh sáng.', 'seed dispersal'],
      ['<span class="sci-term">germination</span>', '/ˌdʒɜː.mɪˈneɪ.ʃən/ · noun', 'Sự nảy mầm: hạt bắt đầu mọc rễ và chồi non; CHỈ cần <strong>water + warmth</strong> (không cần light, soil).', 'germination'],
      ['<span class="sci-term">seedling</span>', '/ˈsiːd.lɪŋ/ · noun', 'Cây non đã có lá xanh: từ lúc này cần thêm <strong>light</strong> và <strong>nutrients</strong> từ đất.', 'seedling'],
      ['<span class="sci-term">stamen</span> (anther + filament)', '/ˈsteɪ.mən/ · noun', 'Nhị (cơ quan sinh sản đực của hoa): gồm bao phấn <strong>anther</strong> tạo hạt phấn và chỉ nhị <strong>filament</strong>.', 'stamen, anther and filament'],
      ['<span class="sci-term">carpel</span> (stigma, style, ovary, ovum)', '/ˈkɑː.pəl/ · noun', 'Nhụy (cơ quan sinh sản cái): đầu nhụy <strong>stigma</strong>, vòi nhụy <strong>style</strong>, bầu nhụy <strong>ovary</strong> chứa noãn <strong>ovum</strong>.', 'carpel, stigma, style, ovary and ovum'],
      ['<span class="sci-term">pollination</span>', '/ˌpɒl.ɪˈneɪ.ʃən/ · noun', 'Sự thụ phấn: hạt phấn từ bao phấn chuyển tới đầu nhụy (<strong>stigma</strong>) nhờ côn trùng hoặc gió.', 'pollination'],
      ['<span class="sci-term">pollen tube</span>', '/ˈpɒl.ən tjuːb/ · noun', 'Ống phấn: ống nhỏ mọc từ hạt phấn trên đầu nhụy xuyên dọc vòi nhụy xuống bầu nhụy.', 'pollen tube'],
      ['<span class="sci-term">fertilisation</span>', '/ˌfɜː.tɪ.laɪˈzeɪ.ʃən/ · noun', 'Sự thụ tinh: phần hạt phấn kết hợp với noãn (<strong>ovum</strong>) → noãn thành <strong>seed</strong>, bầu nhụy thành <strong>fruit</strong>.', 'fertilisation'],
      ['<span class="sci-term">life cycle</span>', '/ˈlaɪf ˌsaɪ.kəl/ · noun', 'Vòng đời: chuỗi giai đoạn từ lúc sinh ra/nảy mầm, lớn lên, sinh sản rồi lặp lại sang thế hệ mới.', 'life cycle'],
      ['<span class="sci-term">runner</span>', '/ˈrʌn.ər/ · noun', 'Thân bò (như ở dâu tây): chồi mọc ngang dọc mặt đất tạo cây con mới không cần hạt (1 cây mẹ).', 'strawberry runner'],
      ['<span class="sci-term">gestation time</span> (pregnancy)', '/dʒesˈteɪ.ʃən taɪm/ · noun', 'Thời gian mang thai / ấp nở để con non sẵn sàng chào đời hoặc nở khỏi trứng (ở người gọi là <strong>pregnancy</strong>).', 'gestation time and pregnancy'],
      ['<span class="sci-term">extinct</span> (extinction)', '/ɪkˈstɪŋkt/ · adj / noun', 'Tuyệt chủng: toàn bộ loài chết sạch không còn cá thể nào (VD chim moa); chống tuyệt chủng bằng <strong>breeding</strong> &amp; bảo vệ rừng.', 'extinct and extinction']
    ],
    trapsHeading: '⚠️ Bẫy đề hay mất điểm ở Unit 5B',
    traps: [
      {
        title: 'Bẫy #1: Nhầm điều kiện Nảy mầm (Germination) với Cây non (Seedling)',
        wrong: 'Viết rằng hạt muốn nảy mầm (germinate) phải đặt ngoài nắng (light) và trồng trong đất (soil).',
        right: 'Tách rõ 2 chặng! <strong>Germination</strong> CHỈ cần <strong>water + warmth</strong> (nảy mầm trong tối trên bông ẩm vẫn tốt). Khi đã có lá thành <strong>seedling</strong> mới cần thêm <strong>light + nutrients</strong> từ đất!'
      },
      {
        title: 'Bẫy #2: Trộn lẫn Pollination / Fertilisation và Ovary / Ovum',
        wrong: 'Nói hạt phấn rơi lên đầu nhụy là thụ tinh, hoặc nói ovary biến thành seed.',
        right: '<strong>Pollination</strong> = hạt phấn đáp lên stigma. <strong>Fertilisation</strong> = ống phấn đưa nhân xuống nhập với ovum. Sau đó <strong>ovary → fruit</strong>, còn <strong>fertilised ovum → seed</strong>!'
      },
      {
        title: 'Bẫy #3: Suy diễn sai "Động vật càng lớn thì tuổi sinh sản càng lâu"',
        wrong: 'Thấy voi/hà mã mang thai lâu nên đồng ý với Katie rằng động vật to hơn luôn mất nhiều năm hơn để sinh sản.',
        right: 'Cẩn thận bẫy bảng tr. 26! <strong>Black rat snake</strong> nhỏ hơn lion &amp; zebra nhưng mất <strong>9 năm</strong> mới sinh sản được (lion 5 năm, zebra 4 năm). Quy luật "càng to càng lâu" chỉ phù hợp cho <strong>mammal gestation time</strong>!'
      }
    ],
    essaysHeading: '✍️ Giải thích Khoa học Song ngữ Mở Từng Bước',
    essays: [
      {
        id: 'u5b-es1',
        badge: '5Ba + 5Bc · Adaptations & Dispersal',
        title: 'Why must plants disperse their seeds, and how is a dandelion fruit adapted for wind dispersal (and grass pollen for wind pollination)?',
        hint: 'Gồm 2 ý chuẩn barem: (1) tránh cạnh tranh water & light với cây mẹ; (2) mô tả hình dạng nhẹ/tán dù của hạt và hạt phấn.',
        steps: [
          '<strong>Bước 1 — Why seed dispersal matters (EN + VI):</strong> <em>Seeds must be dispersed away from the parent plant so young plants get enough <strong>water</strong> and <strong>light</strong> (the parent plant uses up water and its leaves block out light).</em> — Phát tán xa giúp cây con không bị cây mẹ hút hết nước và che ánh sáng.',
          '<strong>Bước 2 — Dandelion adaptation:</strong> <em>Dandelion fruits act like tiny <strong>parachutes</strong> that stay in the air longer, so the wind carries them far away.</em> — Chùm lông dù giúp hạt lơ lửng lâu hơn trong gió.',
          '<strong>Bước 3 — Grass pollen adaptation:</strong> <em>Grass is wind-pollinated, so its flowers are not brightly coloured and its pollen grains are <strong>very fine, smooth and light</strong> to float on the wind.</em> — Hoa cỏ không cần màu sặc sỡ; hạt phấn mịn nhẹ bay xa theo gió.'
        ]
      },
      {
        id: 'u5b-es2',
        badge: '5Bb · Germination Fair Test',
        title: 'Design a fair test to check if seeds need warmth to germinate, and explain why a pea buried underground in spring still germinates.',
        hint: 'Xác định 1 biến thay đổi (temperature), các biến giữ nguyên (water, seed type, number of seeds), và lý do hạt không cần ánh sáng.',
        steps: [
          '<strong>Bước 1 — Fair Test setup (EN):</strong> <em>Put 10 identical seeds on damp cotton wool in two identical dishes. Place one dish in a <strong>warm place</strong> and the other in a <strong>cold fridge</strong>. Keep water and number of seeds the same.</em> — Chỉ đổi duy nhất nhiệt độ (ấm vs lạnh), giữ nguyên loại hạt, số lượng nhiều hạt và độ ẩm.',
          '<strong>Bước 2 — Observation:</strong> <em>Only the seeds in the warm place germinate, proving seeds need <strong>warmth</strong>.</em> — Chỉ đĩa ấm nảy mầm.',
          '<strong>Bước 3 — Buried pea explanation:</strong> <em>A pea buried underground in spring has both <strong>water</strong> (from damp soil) and <strong>warmth</strong>. Seeds do <strong>not</strong> need light to germinate, so it still germinates!</em> — Dưới đất mùa xuân có đủ nước và ấm, còn ánh sáng chưa cần khi nảy mầm.'
        ]
      },
      {
        id: 'u5b-es3',
        badge: '5Bc + 5Bd + 5Be · Fertilisation & Conservation',
        title: '(a) Explain how a flower turns into a fruit with seeds after pollination. (b) State two causes of animal extinction and two ways humans can prevent it.',
        hint: 'Đi theo đúng chuỗi 4 mắt xích: pollen tube → joins ovum → fertilised ovum/seed & ovary/fruit; rồi nêu 2 nguyên nhân + 2 giải pháp bảo tồn.',
        steps: [
          '<strong>Bước 1 — Fertilisation (EN):</strong> <em>After pollination, the pollen grain grows a <strong>pollen tube</strong> down the style into the ovary. Part of the pollen grain joins with an <strong>ovum</strong> (fertilisation).</em> — Ống phấn đi qua vòi nhụy xuống bầu nhụy để kết hợp với noãn.',
          '<strong>Bước 2 — Fruit &amp; Seed formation (EN):</strong> <em>Each <strong>fertilised ovum</strong> grows into a <strong>seed</strong>, and the <strong>ovary</strong> grows into a <strong>fruit</strong>.</em> — Noãn đã thụ tinh thành hạt, bầu nhụy thành quả.',
          '<strong>Bước 3 — Extinction causes &amp; solutions (EN + VI):</strong> <em>Animals like red pandas and tigers face extinction due to <strong>hunting</strong> and <strong>habitat destruction</strong> (cutting down forests). Humans can stop this by running <strong>zoo breeding programmes</strong> and <strong>protecting habitats</strong>.</em> — Hai nguyên nhân: săn bắn &amp; phá rừng; hai giải pháp: nhân giống tại vườn thú &amp; bảo vệ môi trường sống.'
        ]
      }
    ],
    quiz: [
      {
        tag: 'Transfer · 5Ba',
        q: 'A newly discovered island tree drops hollow, waterproof fruits that float easily on salt water. How are its seeds most likely dispersed?',
        opts: [
          'By explosions when the pod dries',
          'By water currents carrying the fruits to other beaches',
          'By hooks catching onto passing birds',
          'By wind parachutes floating up into the sky'
        ],
        ans: 1,
        exp: 'Quả rỗng, không thấm nước và nổi dễ dàng trên nước biển (giống quả dừa coconut) là đặc trưng thích nghi phát tán nhờ nước (water dispersal)!'
      },
      {
        tag: 'Transfer · 5Bb',
        q: 'Khai sets up 4 dishes of 10 bean seeds: Dish 1 (dry, warm, sunny), Dish 2 (wet, cold fridge, dark), Dish 3 (wet, warm, dark cupboard), Dish 4 (dry, cold, soil). In which dish will the seeds germinate?',
        opts: [
          'Dish 1 only (because it has sunlight and warmth)',
          'Dish 2 only (because it is wet)',
          'Dish 3 only (because it has both water and warmth)',
          'Dish 4 only (because it has soil)'
        ],
        ans: 2,
        exp: 'Germination CHỈ cần Water + Warmth! Đĩa 3 có cả nước và độ ấm (dù trong tủ tối, không đất) nên là đĩa duy nhất nảy mầm.'
      },
      {
        tag: 'Transfer · 5Bc',
        q: 'Under a microscope, a scientist finds pollen grains that are tiny, smooth, and produced in huge clouds by dull green flowers with no nectar. How is this plant pollinated?',
        opts: [
          'By bees looking for sweet nectar',
          'By beetles attracted to bright petals',
          'By the wind carrying the light pollen',
          'By exploding fruit pods'
        ],
        ans: 2,
        exp: 'Hoa xanh xỉn, không mật ngọt, hạt phấn nhỏ–nhẵn–nhẹ là dấu hiệu kinh điển của thực vật thụ phấn nhờ gió (wind-pollinated, giống cỏ và lúa mì).'
      },
      {
        tag: 'Transfer · 5Bd',
        q: 'A gardener cuts a healthy stem from a rose bush and plants it to grow a new bush without waiting for flowers or seeds. Which statement is TRUE about this seedless method?',
        opts: [
          'It needs only one parent plant and is quicker than growing from seeds.',
          'It requires insect pollination first.',
          'The ovary of the stem turns into a fruit.',
          'It can only happen in winter.'
        ],
        ans: 0,
        exp: 'Sinh sản không hạt (như runners, củ, giâm cành cuttings) chỉ cần 1 cây mẹ (one parent), bỏ qua bước thụ phấn và nảy mầm nên nhanh hơn tạo hạt!'
      },
      {
        tag: 'Transfer · 5Be',
        q: 'Based on Unit 5Be data: a hippopotamus has a gestation time of 18 months, and a black rat snake takes 9 years to reproduce (longer than a lion at 5 years). Which conclusion is scientifically ACCURATE?',
        opts: [
          'The larger the animal, the longer it ALWAYS takes to reproduce.',
          'A hippopotamus has a gestation time twice as long as a human (9 months), and size alone does not decide age of reproduction.',
          'Snakes are mammals because they take 9 years to reproduce.',
          'Extinct animals like the moa can be bred again in zoos.'
        ],
        ans: 1,
        exp: 'Chính xác tuyệt đối! Hà mã (18 tháng) gấp đôi người (9 tháng), còn rắn đen (9 năm > sư tử 5 năm) chứng minh kích thước không quyết định hoàn toàn tuổi sinh sản. Loài đã tuyệt chủng như moa không còn cá thể để nhân giống.'
      }
    ]
  };

  /* =========================================================================
   * 3. DỮ LIỆU LAB SVG TƯƠNG TÁC (Mode A: Hoa 4 bước · Mode B: Đĩa nảy mầm)
   * ========================================================================= */
  window.SCIENCE6_U5B_LAB = {
    steps: [
      {
        id: 1,
        label: '1. Anatomy',
        title: 'Bước 1 · Flower Anatomy (Cấu tạo hoa đực & cái)',
        en: 'A flower contains male organs (Stamen: anther + filament) and female organs (Carpel: stigma, style, ovary + ovum), protected by sepals and surrounded by petals.',
        vi: 'Bấm trực tiếp vào các bộ phận trên hình vẽ hoa hoặc nút bộ phận bên phải để soi chức năng từng cơ quan nhé!'
      },
      {
        id: 2,
        label: '2. Pollination',
        title: 'Bước 2 · Pollination (Thụ phấn)',
        en: 'Pollen grains from the anther are carried by insects (attracted by petals & nectar) or wind onto the sticky stigma.',
        vi: 'Hạt phấn vàng rời khỏi bao phấn (Anther) đáp xuống đầu nhụy (Stigma). Lưu ý: đây mới là Thụ phấn — chưa tạo thành hạt!'
      },
      {
        id: 3,
        label: '3. Fertilisation',
        title: 'Bước 3 · Pollen Tube & Fertilisation (Ống phấn & Thụ tinh)',
        en: 'The pollen grain grows a pollen tube down the style into the ovary. Part of the pollen grain joins with an ovum — this is fertilisation!',
        vi: 'Ống phấn màu tím mọc xuyên dọc vòi nhụy (Style) chui vào bầu nhụy (Ovary) và kết hợp với noãn (Ovum) → Thụ tinh thành công!'
      },
      {
        id: 4,
        label: '4. Fruit & Seeds',
        title: 'Bước 4 · Fruit & Seeds (Biến đổi thành Quả & Hạt)',
        en: 'Petals fall away. The swollen ovary turns into the fruit, each fertilised ovum turns into a seed, and dry remains of stigma & style stay at the tip.',
        vi: 'Cánh hoa rụng đi; bầu nhụy (Ovary) phình lớn thành quả đỏ mọng (Fruit) bọc lấy các hạt (Seeds từ fertilised ova), đỉnh quả còn vết tích đầu nhụy!'
      }
    ],
    organs: {
      petal: {
        name: 'Petal (Cánh hoa)',
        en: 'Petals are often brightly coloured to attract insects for pollination.',
        vi: 'Cánh hoa rực rỡ (cùng mùi thơm & mật ngọt nectar) giúp thu hút ong, bướm đến thụ phấn. Hoa nhờ gió như cỏ thì cánh không sặc sỡ.'
      },
      sepal: {
        name: 'Sepal (Lá đài)',
        en: 'Sepals are green leaf-like parts that protect the flower bud before it opens.',
        vi: 'Lá đài màu xanh nằm dưới đáy hoa, làm lớp áo giáp bảo vệ nụ hoa trước khi hoa nở và thường vẫn còn ở cuống quả.'
      },
      stamen: {
        name: 'Stamen — Anther & Filament (Nhị đực)',
        en: 'The stamen is the male organ. The anther makes pollen grains; the filament holds the anther up.',
        vi: 'Cơ quan sinh sản ĐỰC (nhớ chữ MEN trong staMEN): Bao phấn (Anther) sản xuất hạt phấn, còn Chỉ nhị (Filament) nâng bao phấn lên cao.'
      },
      carpel: {
        name: 'Carpel — Stigma & Style (Đầu & Vòi nhụy cái)',
        en: 'The carpel is the female organ. Pollen lands on the stigma and grows a pollen tube down the style.',
        vi: 'Phần trên của cơ quan sinh sản CÁI: Đầu nhụy (Stigma) đón hạt phấn, còn Vòi nhụy (Style) là đường ống dẫn ống phấn xuống bầu nhụy.'
      },
      ovary: {
        name: 'Ovary & Ovum (Bầu nhụy & Noãn)',
        en: 'The ovary contains ova (eggs). After fertilisation, each fertilised ovum becomes a seed and the ovary becomes a fruit.',
        vi: 'Bầu nhụy (Ovary) phình to ở đáy chứa các noãn (Ovum / số nhiều Ova). Sau thụ tinh: Ovary → Quả (Fruit), Fertilised ovum → Hạt (Seed)!'
      }
    },
    presets: [
      { id: 'dark-cotton', label: '🧪 Bông ẩm trong tủ tối', water: true, warmth: true, light: false, soil: false },
      { id: 'buried-z', label: '🌑 Hạt đậu Z vùi đất tối', water: true, warmth: true, light: false, soil: true },
      { id: 'desert', label: '🏜️ Sa mạc khô (gói hạt)', water: false, warmth: true, light: true, soil: true },
      { id: 'winter', label: '❄️ Hạt sồi mùa đông lạnh', water: true, warmth: false, light: true, soil: true }
    ],
    buildFlowerSvg: function (st, organ) {
      function hiS(k, fb) { return organ === k ? '#C83E2B' : fb; }
      function hiW(k, b) { return organ === k ? b + 2 : b; }
      var isFruit = st === 4;
      var petalOp = isFruit ? '0.16' : '1';
      var pollenFlow = st >= 2 && !isFruit
        ? '<path d="M138 92 Q174 44 205 68" fill="none" stroke="var(--sci-exam)" stroke-width="2.6" stroke-dasharray="5 4"/>' +
          '<circle cx="204" cy="69" r="5" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>' +
          '<circle cx="215" cy="70" r="4.5" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>'
        : '';
      var tubeHtml = st === 3
        ? '<path d="M210 72 L210 154 Q210 170 202 178" fill="none" stroke="var(--sci-lab)" stroke-width="3.5" stroke-linecap="round"/>' +
          '<circle cx="202" cy="178" r="8" fill="none" stroke="#C83E2B" stroke-width="2.5" stroke-dasharray="3 2"/>' +
          '<text x="294" y="138" font-size="12" font-weight="800" fill="var(--sci-lab)">Pollen tube</text>' +
          '<line x1="214" y1="134" x2="290" y2="134" stroke="var(--sci-lab)" stroke-width="1.5"/>'
        : '';
      var ovaryBody = isFruit
        ? '<g data-organ="ovary" style="cursor:pointer">' +
          '<ellipse cx="210" cy="166" rx="64" ry="52" fill="#EF4444" fill-opacity="0.24" stroke="#DC2626" stroke-width="' + hiW('ovary', 2.8) + '"/>' +
          '<ellipse cx="186" cy="164" rx="10" ry="7" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/>' +
          '<ellipse cx="210" cy="176" rx="10" ry="7" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/>' +
          '<ellipse cx="234" cy="164" rx="10" ry="7" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/>' +
          '<text x="210" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">Swollen Ovary → FRUIT</text>' +
          '<text x="210" y="202" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">3 Fertilised ova → SEEDS</text>' +
          '</g>'
        : '<g data-organ="ovary" style="cursor:pointer">' +
          '<ellipse cx="210" cy="174" rx="34" ry="38" fill="var(--sci-part1-soft)" stroke="' + hiS('ovary', 'var(--sci-part1)') + '" stroke-width="' + hiW('ovary', 2.2) + '"/>' +
          '<ellipse cx="200" cy="176" rx="8" ry="6" fill="var(--sci-exam-soft)" stroke="' + hiS('ovary', 'var(--sci-exam)') + '" stroke-width="1.8"/>' +
          '<ellipse cx="220" cy="168" rx="8" ry="6" fill="var(--sci-exam-soft)" stroke="' + hiS('ovary', 'var(--sci-exam)') + '" stroke-width="1.8"/>' +
          '<ellipse cx="216" cy="188" rx="8" ry="6" fill="var(--sci-exam-soft)" stroke="' + hiS('ovary', 'var(--sci-exam)') + '" stroke-width="1.8"/>' +
          '</g>';
      var stepLabel = window.SCIENCE6_U5B_LAB.steps[st - 1].label.toUpperCase();
      return (
        '<svg viewBox="0 0 420 270" class="w-full h-auto" role="img" aria-label="Sơ đồ hoa, thụ phấn, thụ tinh và tạo quả">' +
        '<rect x="6" y="6" width="408" height="258" rx="16" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="210" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="var(--sci-lab)">STEP ' + st + '/4: ' + stepLabel + '</text>' +
        '<rect x="204" y="216" width="12" height="38" rx="4" fill="var(--sci-part2)"/>' +
        '<g data-organ="petal" opacity="' + petalOp + '" style="cursor:pointer">' +
          '<path d="M174 202 Q92 146 122 58 Q170 74 186 198 Z" fill="var(--sci-lab-soft)" stroke="' + hiS('petal', 'var(--sci-lab)') + '" stroke-width="' + hiW('petal', 2) + '"/>' +
          '<path d="M246 202 Q328 146 298 58 Q250 74 234 198 Z" fill="var(--sci-lab-soft)" stroke="' + hiS('petal', 'var(--sci-lab)') + '" stroke-width="' + hiW('petal', 2) + '"/>' +
        '</g>' +
        '<g data-organ="sepal" style="cursor:pointer">' +
          '<path d="M188 214 Q146 234 118 218 Q154 202 192 206 Z" fill="var(--sci-part2-soft)" stroke="' + hiS('sepal', 'var(--sci-part2)') + '" stroke-width="' + hiW('sepal', 2) + '"/>' +
          '<path d="M232 214 Q274 234 302 218 Q266 202 228 206 Z" fill="var(--sci-part2-soft)" stroke="' + hiS('sepal', 'var(--sci-part2)') + '" stroke-width="' + hiW('sepal', 2) + '"/>' +
        '</g>' +
        '<g data-organ="stamen" opacity="' + (isFruit ? '0.2' : '1') + '" style="cursor:pointer">' +
          '<path d="M172 194 Q148 148 138 102" fill="none" stroke="' + hiS('stamen', 'var(--sci-exam)') + '" stroke-width="' + hiW('stamen', 3) + '"/>' +
          '<ellipse cx="138" cy="98" rx="13" ry="8" fill="#F59E0B" stroke="' + hiS('stamen', '#B45309') + '" stroke-width="' + hiW('stamen', 1.8) + '"/>' +
          '<path d="M248 194 Q272 148 282 102" fill="none" stroke="' + hiS('stamen', 'var(--sci-exam)') + '" stroke-width="' + hiW('stamen', 3) + '"/>' +
          '<ellipse cx="282" cy="98" rx="13" ry="8" fill="#F59E0B" stroke="' + hiS('stamen', '#B45309') + '" stroke-width="' + hiW('stamen', 1.8) + '"/>' +
        '</g>' +
        '<g data-organ="carpel" style="cursor:pointer">' +
          '<rect x="202" y="76" width="16" height="' + (isFruit ? '40' : '64') + '" rx="6" fill="var(--sci-part1-soft)" stroke="' + hiS('carpel', 'var(--sci-part1)') + '" stroke-width="' + hiW('carpel', 2) + '"/>' +
          '<ellipse cx="210" cy="76" rx="' + (isFruit ? '12' : '22') + '" ry="' + (isFruit ? '5' : '9') + '" fill="var(--sci-part1)" stroke="' + hiS('carpel', 'var(--sci-part1)') + '" stroke-width="' + hiW('carpel', 2) + '"/>' +
        '</g>' +
        ovaryBody + pollenFlow + tubeHtml +
        '<text x="12" y="34" font-size="11" font-weight="800" fill="var(--sci-lab)">Petal (Cánh hoa)</text>' +
        '<text x="12" y="138" font-size="11" font-weight="800" fill="var(--sci-exam)">Stamen:</text>' +
        '<text x="12" y="152" font-size="10.5" font-weight="700" fill="var(--sci-exam)">Anther + Filament</text>' +
        '<text x="12" y="246" font-size="11" font-weight="800" fill="var(--sci-part2)">Sepal (Lá đài)</text>' +
        '<text x="408" y="34" text-anchor="end" font-size="11" font-weight="800" fill="var(--sci-part1)">' + (isFruit ? 'Dry stigma &amp; style' : 'Carpel: Stigma + Style') + '</text>' +
        '<text x="408" y="186" text-anchor="end" font-size="11" font-weight="800" fill="var(--sci-part1)">' + (isFruit ? 'Fruit + Seeds' : 'Ovary + Ovum') + '</text>' +
        '</svg>'
      );
    },
    buildGermSvg: function (s) {
      var ok = s.water && s.warmth;
      var baseFill = s.soil ? (s.water ? '#5C4033' : '#A8896C') : (s.water ? '#BAE6FD' : '#E2E8F0');
      var skyFill = s.light ? '#FEF3C7' : '#1E293B';
      var skyText = s.light ? '#92400E' : '#F8FAFC';
      var thermFill = s.warmth ? '#EF4444' : '#38BDF8';
      var thermH = s.warmth ? 46 : 16;
      var drops = s.water
        ? '<g fill="#0284C7" opacity="0.85"><circle cx="152" cy="116" r="4"/><circle cx="208" cy="108" r="4"/><circle cx="264" cy="118" r="4"/></g>'
        : '';
      var seedsHtml = [132, 184, 236, 288].map(function (cx) {
        var sprout = ok
          ? '<path d="M' + cx + ' 172 Q' + (cx - 4) + ' 142 ' + (cx + 2) + ' 126" fill="none" stroke="#16A34A" stroke-width="3.2" stroke-linecap="round"/>' +
            '<ellipse cx="' + (cx - 6) + '" cy="132" rx="7" ry="4" transform="rotate(-25 ' + (cx - 6) + ' 132)" fill="#22C55E"/>' +
            '<ellipse cx="' + (cx + 8) + '" cy="129" rx="7" ry="4" transform="rotate(20 ' + (cx + 8) + ' 129)" fill="#22C55E"/>' +
            '<path d="M' + cx + ' 186 Q' + (cx + 4) + ' 204 ' + (cx - 3) + ' 216" fill="none" stroke="#FEF08A" stroke-width="2.5" stroke-linecap="round"/>'
          : '';
        return sprout + '<ellipse cx="' + cx + '" cy="178" rx="12" ry="9" fill="#84CC16" stroke="#3F6212" stroke-width="1.8"/>';
      }).join('');
      return (
        '<svg viewBox="0 0 420 270" class="w-full h-auto" role="img" aria-label="Đĩa thí nghiệm sự nảy mầm hạt đậu">' +
        '<rect x="6" y="6" width="408" height="258" rx="16" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="20" y="18" width="136" height="44" rx="10" fill="' + skyFill + '" stroke="var(--border)" stroke-width="1.2"/>' +
        '<text x="88" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="' + skyText + '">' + (s.light ? '☀️ Light: ON' : '🌑 Dark: NO Light') + '</text>' +
        '<rect x="276" y="18" width="124" height="72" rx="10" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.2"/>' +
        '<rect x="292" y="28" width="10" height="50" rx="5" fill="var(--border)"/>' +
        '<rect x="292" y="' + (78 - thermH) + '" width="10" height="' + thermH + '" rx="5" fill="' + thermFill + '"/>' +
        '<text x="312" y="48" font-size="12" font-weight="800" fill="var(--ink)">' + (s.warmth ? '22°C Warm' : '4°C Cold') + '</text>' +
        '<text x="312" y="68" font-size="11" font-weight="700" fill="var(--muted)">' + (s.warmth ? 'Warmth: ON' : 'Fridge: OFF') + '</text>' +
        drops +
        '<ellipse cx="210" cy="196" rx="146" ry="42" fill="' + baseFill + '" stroke="var(--sci-part1)" stroke-width="2.2"/>' +
        '<ellipse cx="210" cy="186" rx="146" ry="34" fill="none" stroke="var(--sci-part1)" stroke-width="1.6" stroke-dasharray="6 4"/>' +
        seedsHtml +
        '<text x="24" y="148" font-size="11" font-weight="800" fill="var(--muted)">Đế: ' + (s.soil ? 'Soil (Đất)' : 'Cotton wool') + '</text>' +
        '<text x="210" y="254" text-anchor="middle" font-size="12" font-weight="800" fill="' + (ok ? 'var(--sci-part2)' : '#C83E2B') + '">' +
          (ok ? '✅ GERMINATED! (Water + Warmth = Sprouts!)' : '⏸️ NO GERMINATION — Cần đủ Water + Warmth!') +
        '</text>' +
        '</svg>'
      );
    }
  };
})();
