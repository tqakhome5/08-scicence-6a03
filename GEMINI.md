# GEMINI.md — Quy Tắc Fast-Path & Song Ngữ Dự Án Science 6 (Lớp 6A03)

Dự án xây dựng học liệu web tương tác môn **Science 6 Song ngữ (Anh – Việt)** — giáo trình **Science 6 NSHM (Part 1 & Part 2, gốc *Exploring Science 5*, Pearson Longman)** cho **Đức Khải (11 tuổi, Lớp 6A03, Trường Ngôi Sao Hoàng Mai)** và bạn bè cùng lớp. Mọi agent làm việc trên workspace này **BẮT BUỘC** tuân thủ các quy tắc dưới đây:

---

## Quy tắc 1: CẤM Quét Thư Mục Mù & CẤM Đọc File PDF Gốc
- **2 file PDF gốc nằm tại gốc workspace (giữ nguyên tên có số `0` đầu):**
  - `09.Science-6-NSHM-P1.pdf` (`42` trang PDF → ảnh tại `pages/part-1/page-001.jpg`..`page-042.jpg`, công thức `Trang PDF = Trang sách + 1`)
  - `09.Science-6-NSHM-P2.pdf` (`42` trang PDF → ảnh tại `pages/part-2/page-001.jpg`..`page-042.jpg`, công thức `Trang PDF = Trang sách - 40`)
- **CẤM** chạy `Get-ChildItem -Recurse` (hoặc tương đương) vào thư mục ảnh `pages/`.
- **CẤM** mở hoặc đọc trực tiếp 2 file PDF gốc sau khi đã tách ảnh sang `pages/part-1/` và `pages/part-2/`.

## Quy tắc 2: Định Tuyến Đầu Vào (SGK) Trong 1 Bước Qua `INDEX.md`
- Mọi tra cứu nội dung sách phải đi từ [INDEX.md](INDEX.md) → mở thẳng file `.md` tương ứng trong `00-mo-dau/`, `part-1/`, `part-2/`, hoặc `phu-luc/`.
- Chỉ mở ảnh trang gốc (`pages/part-1/page-XXX.jpg` hoặc `pages/part-2/page-XXX.jpg`) khi **thật sự cần** quan sát chi tiết hình vẽ/thí nghiệm/sơ đồ để dựng lại SVG tương tác.
- **Nhãn cấu trúc sách:** Luôn gắn nhãn gọn **`Part 1`** và **`Part 2`** (theo đúng cấu trúc vật lý 2 cuốn sách), **KHÔNG** nhồi chữ `Học kì I / Học kì II` lên khung sách; tên kỳ thi chỉ dùng ở Nhánh B (Đợt Ôn thi `on-tap-<dot>.html`).

## Quy tắc 3: Định Tuyến Đầu Ra Qua Sổ Cái Trong `INDEX.md`
- Trước khi sửa hoặc mở rộng sản phẩm HTML/JS, luôn tra bảng **DANH MỤC SẢN PHẨM ĐẦU RA & CODE MAP** ngay đầu [INDEX.md](INDEX.md) để đi thẳng tới file và đúng vùng dòng cần sửa.

## Quy tắc 4: CẤM Đọc Tuần Tự File HTML Lớn (>500 Dòng)
- Với các file `.html` dài hơn 500 dòng, **CẤM** đọc từ đầu đến cuối.
- Bắt buộc tra **Code Map** trong `INDEX.md` hoặc dùng `Select-String` tìm số dòng chính xác rồi gọi `read_file(StartLine, EndLine)`.

## Quy tắc 5: Quy Ước Song Ngữ Anh – Việt & Bảng Màu Science 6 (Chuẩn `sgk-to-web` v4.3)
- **Song ngữ tự nhiên chuẩn lớp 6A03 (English Core + Vietnamese Scaffolding):**
  - **Thuật ngữ khoa học (Key Terms):** Giữ chính xác nguyên bản tiếng Anh theo sách & Glossary (`balanced diet`, `germination`, `evaporation`, `condensation`, `orbit`, `pitch`, `vibration`...), luôn kèm **nghĩa tiếng Việt dễ hiểu** (và gợi ý phát âm ngắn khi cần, tận dụng phát âm trực tiếp trong *Glossary* trang 78–80).
  - **Giải thích bản chất / Nguyên lý gốc / Mẹo nhớ / Bẫy đề:** Viết bằng tiếng Việt đồng hành thân thiện lớp 6, đan xen thuật ngữ tiếng Anh in đậm để Khải vừa hiểu sâu bản chất khoa học vừa quen làm bài kiểm tra bằng tiếng Anh tại trường.
  - **Phát âm TTS 2 ngôn ngữ (`assets/common.js`):** Dùng `startTTS(id, title, text, 'en-US')` cho câu/định nghĩa/thuật ngữ tiếng Anh và `'vi-VN'` cho lời giảng tiếng Việt.
  - **Câu hỏi Quiz & Tự luận:** Hỗ trợ đề song ngữ (câu hỏi tiếng Anh chuẩn đề trường NSHM + nút/dòng gợi ý giải thích bản chất bằng tiếng Việt khi chấm).
- **Bảng màu thống nhất Science 6 trên nền Warm Interactive Lab v4.3 (WCAG AA):**
  - **Khung nền & Sidebar Atlas (bắt buộc cố định):**
    - Light Mode: Nền trang `#F8FAFC` · Sidebar liền mạch `#EAEFF4` (viền `#CFD9E3`, chân cột `#E2E8F0`) · Active Path Beacon `#C83E2B`.
    - Dark Mode: Nền trang `#0E151E` · Sidebar liền mạch `#0A0F16` (viền `#223040`, chân cột `#070B11`) · Active Path Beacon `#F87171`.
  - **Màu nhấn 3 Phân môn Science 6 (chỉ dùng làm viền mảnh `2px`, thanh active `2.5px`, tag & dây trục cây — không tô banner gradient chói):**
    - **Màu chủ đạo môn Science 6 (Brand Accent):** Deep Teal — Light `#0F766E` / Dark `#2DD4BF`
    - **Biology (Sinh học — Units `5A`, `5B`):** Emerald Green — Light `#15803D` / Dark `#4ADE80`
    - **Chemistry (Hóa học — Units `5C`, `5D`):** Royal Indigo — Light `#4338CA` / Dark `#818CF8`
    - **Physics (Vật lí & Thiên văn — Units `5E`, `5F`):** Warm Amber-Bronze — Light `#B45309` / Dark `#FBBF24`

## Quy tắc 6: Chuẩn Hoá Sản Phẩm Với Global Skill `sgk-to-web` v4.3, `Adaptive Dual-Axis` & 9 Luật Thép
- Bắt buộc áp dụng Global Skill `sgk-to-web` v4.3 (Hiến chương **9 Luật Thép Nghiệm Thu**: Luật #0 Atlas v4.3 Điều hướng Dọc 1 trục duy nhất + Sân khấu Nội dung `Adaptive Dual-Axis` [Đọc sâu = Dọc `≤ 65ch`; Thí nghiệm/Mô phỏng SVG = Ngang 2 cột `.khtn-lab-split`; **CẤM** `<nav class="sticky ...">` tab ngang trùng lặp]; Luật #1 Nguyên lý gốc đi đầu; Luật #2 Typography `16px` thân bài đọc chính & sàn `≥ 14px` ở cả HTML tĩnh lẫn JS động; Luật #3 `≤ 45 chữ/thẻ` & Visual-First; Luật #4 1 màn hình = 1 nhiệm vụ; Luật #5 Kiểm chứng đổi bối cảnh + **3 Lớp Gây Hứng Thú Tuổi 11 [Cấp bậc · Phản xạ 60s Combo Streak · Flashcard Tự luận song song Danh sách chi tiết]**; Luật #6 `SubjectProgress` v3.2 bền vững; Luật #7 `0` lỗi thô/Base64/`transition-all`; Luật #8 giọng đồng hành lớp 6).
- Bắt buộc nhúng `<link rel="stylesheet" href="assets/theme-warm-lab.css" />`, `<script src="assets/common.js"></script>`, `<script src="assets/atlas-data.js"></script>`, `<script src="assets/atlas-nav.js"></script>` (và `<script src="assets/chapter-engine.js"></script>` cho các trang Unit) cùng `<meta name="subject-theme-key" content="science_6_theme" />`.
- **CẤM** viết lặp lại logic Dark Mode, TTS (`#ttsBar`), `copyShareLink`, `SubjectProgress`, Sidebar Atlas hay động cơ Chương trong từng file HTML.
- **CẤM** nhúng ảnh Base64 (`data:image/...`), **CẤM** `transition-all`; ưu tiên vẽ **SVG tương tác gọn nhẹ** (thích ứng Light/Dark bằng biến CSS).
- Chỉ coi là "Hoàn thành" sau khi chạy kiểm định tự động `audit_pedagogy.ps1` đạt 100% (`EXIT=0`) và kiểm thử trình duyệt thật Desktop (`1280×800`) & Mobile (`390×844`) ở cả Light/Dark Mode.
- Sau khi tạo hoặc cập nhật sản phẩm mới, **LUÔN** cập nhật đồng bộ `INDEX.md`, `assets/atlas-data.js` và `index.html`.

## Quy tắc 7: Quy Trình GitHub Pages & GitHub Issues (Bắt Buộc)
- **Kho GitHub (Public — GIỮ CHÍNH XÁC CHÍNH TẢ `scicence`):** `tqakhome5/08-scicence-6a03` (https://github.com/tqakhome5/08-scicence-6a03)
- **Link Web GitHub Pages:** `https://tqakhome5.github.io/08-scicence-6a03/`
- **BẢO VỆ BẢN QUYỀN & QUYỀN RIÊNG TƯ:** Không bao giờ bỏ qua `.gitignore` hay đẩy file `.pdf`, thư mục `pages/`, các thư mục `.md` trích xuất SGK (`00-mo-dau/`, `part-*/`, `chuong-*/`, `chu-de-*/`, `unit-*/`, `phu-luc/`), kho đề cương trường & vở viết tay cá nhân (`*-on-tap-de-cuong/`, `on-tap-de-cuong/`) hay `.agent-state/` lên kho Public.
- Khi nhận nhiệm vụ xuất bản mới, thực hiện trọn gói 4 bước:
  1. **Tạo Issue:** `gh issue create --repo tqakhome5/08-scicence-6a03 --title "<Tiêu đề>" --body "<Mô tả>"`
  2. **Thực hiện công việc**, đồng thời cập nhật `index.html` và `INDEX.md`.
  3. **Kiểm tra bản quyền (`git status --short`), Commit & đẩy lên GitHub:** `git add .` → `git commit -m "<Mô tả> (closes #<số>)"` → `git push`.
  4. **Bình luận link web đầu ra** (`https://tqakhome5.github.io/08-scicence-6a03/<file>.html`) vào Issue bằng `gh issue comment` và gửi link đó cho người dùng.
