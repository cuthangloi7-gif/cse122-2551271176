# CSE122 - Lập trình Web (JavaScript)

Repository tổng hợp các bài thực hành môn **CSE122 - Lập trình tương tác với JavaScript**, học kỳ 2551 (2025-2026).

## Description (Mô tả)

Mỗi bài thực hành nằm trong một thư mục `exNN/` với cấu trúc chuẩn:

```
exNN/
├── index.html          # Trang chính của bài
├── css/
│   └── style.css       # Toàn bộ CSS, nạp bằng <link> trong <head>
├── js/
│   └── script.js       # Toàn bộ JavaScript, nạp trước </body>
├── images/             # Tài nguyên ảnh (tên tiếng Anh, chữ thường)
└── screenshots/        # Ảnh chụp màn hình kết quả
```

Bài nổi bật:

| Bài | Nội dung |
|-----|----------|
| ex01 | Trang thơ "Bốn mùa" |
| ex02 | Tour "Hành trình Trung Hoa" |
| ex11 | Thư viện ảnh danh thắng Việt Nam (figure/figcaption) |
| ex12 | Ứng dụng in lịch tờ theo Ngày - Tháng - Năm |
| ex13 | Đồng hồ số điện tử thời gian thực (setInterval + ảnh LED GIF) |
| ex14 | Trang chuyên đề 6 kỳ quan thiên nhiên Việt Nam (lưới CSS Grid + render thẻ từ mảng JS) |
| ex15 | Máy tính bỏ túi (lưới keypad 4 cột + tính biểu thức an toàn bằng shunting-yard) |
| ex16 | Ứng dụng danh sách việc cần làm — To-do List (mảng trạng thái + thêm/xoá/toggle DOM) |
| ex17 | Kiểm tra dữ liệu biểu mẫu đăng ký (regex email, đối chiếu mật khẩu, viền xanh/đỏ) |
| ex20 | Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter |
| ex22 | Chuyển đổi giao diện Sáng/Tối với CSS Variables |
| ex25 | Trang du lịch CSE.TLU Travel dựng bằng Bootstrap 6 (navbar drawer + lưới 12 cột) |
| ex26 | Form đăng ký CLB Lập trình Web bằng Bootstrap 6 (`md:col-6` + `data-bs-validate` + JS `checkValidity`) |
| ex27 | Trang sản phẩm du lịch Bootstrap 6 (lưới Card `sm:col-6 lg:col-4` + Dialog `<dialog>` + Accordion `details[name]`) |
| ex28 | Trình chiếu ảnh Bootstrap 6 (Carousel scroll-snap `carousel-overlay` + `nav-pills` chuyển Tab, không viết thêm JS) |

## Installation (Cài đặt)

Đây là dự án HTML/CSS/JavaScript thuần, không cần cài đặt dependency.

```bash
git clone https://github.com/cuthangloi7-gif/cse122-2551271176.git
cd cse122-2551271176
```

## Usage (Cách chạy)

Mở trực tiếp file `exNN/index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
# Cách 1: mở file trực tiếp
start ex12/index.html          # Windows
open ex12/index.html           # macOS

# Cách 2: dùng Python (nếu đã cài)
python -m http.server 8000
# Truy cập http://localhost:8000/ex12/
```

### Kết quả Bài 12 - Ứng dụng in lịch tờ

Nhập Ngày / Tháng / Năm rồi bấm **In lịch**: tờ lịch cập nhật ngay không tải lại trang,
thứ trong tuần được tính tự động bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`,
lời chào (sáng/chiều/tối) lấy theo giờ thực tế của máy.

![Kết quả Bài 12](ex12/screenshots/ex12-result.png)

### Kết quả Bài 13 - Đồng hồ số điện tử (setInterval)

Đồng hồ chạy realtime trên nền đen, 6 chữ số LED render từ ảnh `images/00.gif` - `images/09.gif`,
dấu hai chấm `haicham.gif` tự nhấp nháy. Mỗi giây `setInterval(capNhat, 1000)` tách chữ số bằng
`Math.floor(n / 10)` và `n % 10` để đổi ảnh; lời chào ("Chào buổi sáng/chiều/tối") lấy theo giờ máy.

### Kết quả Bài 14 - Trang chuyên đề 6 kỳ quan thiên nhiên Việt Nam

Mảng đối tượng `wonders` trong `js/script.js` lưu dữ liệu 6 kỳ quan (tên, mô tả, ảnh);
hàm `createWonderCard()` dùng `document.createElement` kết xuất mỗi thẻ `<article>` động,
còn `renderWonders()` ghép cả sáu thẻ vào lưới bằng `DocumentFragment`.
Lưới CSS Grid 3 cột × 2 hàng (`repeat(3, 1fr)`), ảnh `object-fit: cover` cao 150px,
header nền xanh lá `#2E7D32` chữ vàng `#FFEB3B`. Có dark mode và `@media print`.

![Kết quả Bài 14 - lưới 3 cột trên desktop](ex14/screenshots/ex14-result.png)

Responsive: lưới rút về 2 cột từ 680px và 1 cột từ 420px (kiểm chứng bằng DevTools responsive mode).

![Kết quả Bài 14 - 2 cột @500px và 1 cột @380px](ex14/screenshots/ex14-responsive.png)

### Kết quả Bài 15 - Máy tính bỏ túi đơn giản (Calculator)

Keypad dựng bằng CSS Grid `repeat(4, 1fr)`, nút `0` mở rộng `grid-column: span 2`,
nút `=` chiếm trọn hàng cuối. Màn hình dùng phông monospace, căn phải, hai dòng:
dòng trên là biểu thức đang nhập, dòng dưới là kết quả cỡ lớn `clamp(26px, 9vw, 34px)`.

JavaScript **không dùng `eval`**. Biểu thức được tách token, chuyển sang dạng Ba Lan đảo
(shunting-yard) rồi mới tính, nên có ưu tiên phép nhân/chia trước cộng/trừ, hỗ trợ ngoặc đơn lồng nhau,
dấu trừ một ngôi (`-5 + 3`), nhân ngầm (`2(3+4)` = 14) và báo lỗi thay vì âm thầm trả `NaN`:

| Nhập | Kết quả |
|------|---------|
| `12 + 8 × 3` | `36` |
| `(2 + 3) × 4` | `20` |
| `10 ÷ 4` | `2.5` |
| `5 % 3` | `2` (phép chia lấy dư) |
| `5 ÷ 0` | `Lỗi` — "Không thể chia cho 0" |

Máy tính cập nhật kết quả ngay khi gõ (live preview) và nhận cả bàn phím vật lý:
`số`, `.`, `+ - * / %`, `( )`, `Enter` để tính, `Backspace` xóa một ký tự, `Esc` xóa hết.

![Kết quả Bài 15 - máy tính trên desktop](ex15/screenshots/ex15-result.png)

Responsive: vỏ máy tính dùng `width: 100%` + `max-width: 320px`, keypad gọn lại ở 680px và 420px.

![Kết quả Bài 15 - 620px và 380px](ex15/screenshots/ex15-responsive.png)

#### Đối chiếu tên gọi với đề bài

Đề mô tả các selector bằng tiếng Việt (`.man-hinh`, `.phep-tinh`, `.ket-qua`, `.may-tinh`), nhưng
Quy tắc đặt tên của quy chuẩn nộp bài yêu cầu "không dùng tiếng Việt, kể cả không dấu".
Phần tên tệp/thư mục được áp dụng cho cả định danh trong code, nên bài này dùng tên tiếng Anh
và giữ nguyên toàn bộ mã màu, kích thước mà đề quy định:

| Tên trong đề | Tên dùng trong code |
|--------------|---------------------|
| `.may-tinh` | `.calculator` |
| `.man-hinh` | `.screen` |
| `.phep-tinh` | `.expression` |
| `.ket-qua` | `.result` |

Ngoài ra đề ghi "bàn phím lưới 4 cột × 5 hàng", nhưng danh sách nút của đề gồm 20 nút
(10 nút số, dấu `.`, 5 phép toán `+ − × ÷ %`, 2 dấu ngoặc `( )`, nút `C` và nút `=`)
mà nút `0` lại chiếm 2 ô, tổng cộng cần 21 ô — nhiều hơn lưới 4 × 5 = 20 ô. Bài làm giữ đúng `repeat(4, 1fr)`
và `0 { grid-column: span 2 }` theo trọng tâm kỹ thuật, và thêm một hàng cho nút `=`
để đủ chỗ cho toàn bộ nút mà không bỏ sót yêu cầu nào.

### Kết quả Bài 16 - Ứng dụng Danh sách việc cần làm (To-do List)

Toàn bộ danh sách nằm trong mảng trạng thái `tasks` (`{ id, text, done }`) ở `js/script.js`.
Mỗi thao tác chỉ sửa mảng rồi gọi lại `render()` — hàm này dựng `<li>` bằng `document.createElement`
và ghép cả danh sách vào `<ul>` qua `DocumentFragment`, nên DOM luôn là "hàm" của state.

| Thao tác | Cách hoạt động |
|----------|----------------|
| Thêm việc | `<form>` bắt cả nút **Thêm** lẫn phím **Enter**; ô nhập tự xóa trắng và được focus lại |
| Đổi trạng thái | Bấm vào dòng hoặc ô vuông → class `is-done` (ô vuông tô `#6d28d9`, chữ gạch ngang `#9ca3af`) |
| Xoá việc | Nút **Xoá** (`#fde2e2` / `#b91c1c`) → `tasks.splice()` rồi render lại |
| Bộ đếm | Footer tự cập nhật "Còn X việc chưa hoàn thành" sau mỗi thao tác, có `aria-live="polite"` |

Chuột chỉ cần **một listener duy nhất** đặt trên `<ul>` (event delegation): `event.target.closest(".task-item")`
xác định dòng, `closest(".delete-btn")` phân nhánh xoá hay toggle — thêm/xoá bao nhiêu dòng cũng không gắn thêm listener.
Việc nhập được `trim()` và gộp khoảng trắng, chặn rỗng, giới hạn 120 ký tự. Danh sách rỗng hiển thị dòng
"Danh sách chưa có việc nào." thay vì `<ul>` trống.

![Kết quả Bài 16 - ứng dụng trên desktop](ex16/screenshots/ex16-result.png)

Responsive: khung ứng dụng dùng `width: 100%` + `max-width: 600px` (không khóa cứng 600px),
padding rút gọn ở 680px, hàng nhập liệu xuống dòng và nút "Thêm" chiếm hết chiều ngang ở 420px.
Kèm `@media (prefers-color-scheme: dark)`, `prefers-reduced-motion` và `@media print`.

![Kết quả Bài 16 - 480px và 360px](ex16/screenshots/ex16-responsive.png)

#### Đối chiếu tên gọi với đề bài

Đề mô tả selector bằng tiếng Việt (`.ung-dung`, `.thanh-nhap`, `.o-kiem`, `.ten-viec`, `.nut-xoa`, `.chan-trang`),
nhưng Quy tắc đặt tên của quy chuẩn nộp bài yêu cầu "không dùng tiếng Việt, kể cả không dấu".
Bài này dùng tên tiếng Anh và giữ nguyên toàn bộ mã màu, kích thước mà đề quy định:

| Tên trong đề | Tên dùng trong code |
|--------------|---------------------|
| `<article class="ung-dung">` | `<article class="todo-app">` |
| `<form class="thanh-nhap">` | `<form class="task-form">` |
| `.o-kiem` | `.task-check` |
| `.ten-viec` | `.task-name` |
| `li.done` | `li.is-done` |
| `<button class="nut-xoa">` | `<button class="delete-btn">` |
| `.chan-trang` | `.app-footer` / `.summary` |

### Kết quả Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Biểu mẫu "Đăng ký tài khoản" có 4 trường, mỗi trường gắn một hàm kiểm tra riêng trong `js/script.js`
(`checkFullName`, `checkEmail`, `checkPassword` và hàm đối chiếu xác nhận). Kết quả trả về là **chuỗi rỗng nếu hợp lệ**,
hoặc đúng câu thông báo lỗi cần hiển thị, nên phần tô màu chỉ việc đọc kết quả đó:

| Trường | Quy tắc | Ví dụ thông báo lỗi |
|--------|---------|---------------------|
| Họ và tên | không trống, tối thiểu 2 ký tự | `✗ Họ và tên phải có ít nhất 2 ký tự` |
| Email | regex `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | `✗ Email không hợp lệ (thiếu tên miền)` |
| Mật khẩu | tối thiểu 6 ký tự | `✗ Mật khẩu phải có ít nhất 6 ký tự` |
| Xác nhận mật khẩu | không trống và khớp chính xác ô Mật khẩu | `✗ Mật khẩu nhập lại không khớp` |

Email được tách lỗi theo từng nguyên nhân (thiếu `@`, nhiều `@`, thiếu tên miền, tên miền thiếu dấu chấm)
thay vì chỉ báo "sai định dạng" một cách mơ hồ.

Phản hồi trực quan đúng mã màu đề bài: hợp lệ → viền `#16a34a`, chữ `✓ Hợp lệ` màu `#16a34a`;
không hợp lệ → viền `#dc2626`, nền `#fef2f2`, dòng `✗ [lý do]` màu `#dc2626`.
Kiểm tra chạy **cả khi gõ (`input` event) lẫn khi bấm Đăng ký**; ô chưa từng nhập sẽ không bị báo lỗi sớm,
nhưng sau khi bấm gửi thì toàn bộ đều bị kiểm tra, con trỏ được `focus()` vào trường sai đầu tiên.
Khi cả 4 trường hợp lệ, biểu mẫu hiển thị banner "Đăng ký thành công!" và tự `reset()` — **không dùng `alert()`**.
Mỗi ô có `aria-describedby` trỏ tới dòng thông báo, dòng thông báo mang `role="status"` + `aria-live="polite"`
và input được cập nhật `aria-invalid`, nên trình đọc màn hình cũng đọc được kết quả kiểm tra.

![Kết quả Bài 17 - biểu mẫu trên desktop](ex17/screenshots/ex17-result.png)

Responsive: khung biểu mẫu dùng `width: 100%` + `max-width: 560px` (không khóa cứng 560px),
padding rút gọn ở 680px và cỡ chữ ô nhập tăng lên 16px ở 420px để tránh Safari zoom khi focus.
Kèm `@media (prefers-color-scheme: dark)`, `prefers-reduced-motion` và `@media print`.

![Kết quả Bài 17 - 480px (báo hợp lệ) và 360px (thông báo gửi thành công)](ex17/screenshots/ex17-responsive.png)

#### Đối chiếu tên gọi với đề bài

Đề mô tả selector bằng tiếng Việt (`.the-dk`, `.loi`, `.ok`, `.tb`), nhưng Quy tắc đặt tên của quy chuẩn nộp bài
yêu cầu "không dùng tiếng Việt, kể cả không dấu". Bài này dùng tên tiếng Anh và giữ nguyên toàn bộ mã màu,
kích thước mà đề quy định:

| Tên trong đề | Tên dùng trong code |
|--------------|---------------------|
| `<form class="the-dk">` | `<form class="signup-card">` |
| `input.ok` | `input.is-ok` |
| `input.loi` | `input.is-error` |
| `<div class="tb ok">` | `<p class="field-msg is-ok">` |
| `<div class="tb loi">` | `<p class="field-msg is-error">` |
| Nút `type="submit"` | `<button class="submit-button" type="submit">` |

### Kết quả Bài 25 - Trang du lịch với Navbar & Grid (Bootstrap 6)

Trang chủ **CSE.TLU Travel** dựng hoàn toàn bằng Bootstrap **6.0.0-alpha.2** nạp qua CDN
(`bootstrap.min.css` + `bootstrap.bundle.min.js` nạp dạng `<script type="module">`),
`css/style.css` chỉ là lớp bổ sung nạp sau framework.

Thanh điều hướng `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">`:

- v6 bỏ `.navbar-dark`, thay bằng `data-bs-theme="dark"` — nền xanh dương, chữ trắng.
- Menu là `<dialog class="drawer drawer-end" id="menu">` đóng/mở bằng
  `button.btn-icon.navbar-toggler` với `data-bs-toggle="drawer"`; nút `.btn-close` mang
  `data-bs-dismiss="drawer"` để đóng.
- Dưới 1024px menu rút vào drawer trượt từ cạnh phải (đo ở chiều rộng 420px: toggler `display: flex`
  38×38px, dialog nhận thuộc tính `open`, rộng 400px, cao 1384px, inset 8px nên mép phải cách 8px).
- Từ 1024px drawer tự trải ngang ngay trong navbar và toggler bị ẩn (`display: none`),
  ba liên kết nằm phải ở cùng hàng với thương hiệu.

Lưới 12 cột `.row.g-7` với ba cột `.md:col-4`: từ 768px chia 3 cột đều nhau
(đo được 376px mỗi cột ở chiều rộng 1280px, `gap: 24px`); dưới 768px xếp chồng 1 cột
(mỗi cột 396px ở chiều rộng 420px). Ở desktop ba thẻ `.card.h-100.shadow-sm` cao bằng nhau tuyệt đối
(342px cả ba thẻ) nhờ `h-100`; ở 420px mỗi thẻ nằm một hàng nên chiều cao khác nhau theo nội dung
(đo được 342/342/318px). `.card-img-top { height: 180px; object-fit: cover; }` giữ ba ảnh cùng chiều
cao dù tệp gốc có tỷ lệ khác nhau (800×534, 800×535, 800×514) — ảnh vẫn đúng 180px ở cả hai bản đo.

Ảnh 420px chụp bằng Edge headless trong `<iframe width="420">` rồi cắt lại: Edge giữ chiều rộng cửa
sổ tối thiểu 504px nên `--window-size=420` chỉ cắt khung nhìn chứ không đổi bề rộng layout.

![Kết quả Bài 25 - desktop 1280px](ex25/screenshots/ex25-result.png)

![Kết quả Bài 25 - drawer đang mở ở 420px](ex25/screenshots/ex25-drawer.png)

![Kết quả Bài 25 - mobile 420px, 3 thẻ xếp chồng](ex25/screenshots/ex25-responsive.png)

`css/style.css` bổ sung: `transform` nâng thẻ khi hover/focus-within, `clamp()` cho chữ chân trang,
`@media (max-width: 680px)` và `(max-width: 420px)` để thắt padding khối hero,
`@media (hover: none)` tắt hiệu ứng nâng thẻ trên màn cảm ứng,
`@media (prefers-color-scheme: dark)` tô lại khối trắng và chân trang (Bootstrap 6 tự đổi nền qua
hàm `light-dark()`), `prefers-reduced-motion` và `@media print`.

Về truy cập: `lang="vi"`, `aria-label` cho `<nav>`, `<dialog>` và hai nút, `aria-current="page"`
cho mục đang chọn, `alt` mô tả nội dung cho cả ba ảnh kèm `width`/`height` để tránh nhảy layout,
`<h2 class="visually-hidden">` làm tiêu đề vùng cho lưới thẻ, và `<noscript>` báo trước khi JavaScript tắt.
Tiêu đề drawer viết bằng `<div class="drawer-title h2">` thay cho `<h2>` — đã đo `getComputedStyle`
nên biết hai cách cho ra đúng 28px/500/42px, nhờ vậy không có heading nào đứng trước `<h1>` của trang.

#### Đối chiếu tên gọi với đề bài

Đề bài viết các selector ở dạng rút gọn (bản PDF xuống dòng giữa tên lớp), mã nguồn dùng đúng
tên lớp Bootstrap 6 đã kiểm chứng trong `bootstrap.min.css` / `bootstrap.bundle.min.js`:

| Đề bài ghi | Mã nguồn dùng | Lý do |
|------------|----------------|-------|
| `toggle="drawer"` | `data-bs-toggle="drawer"` | Bootstrap 6 tìm bộ chọn `[data-bs-toggle="drawer"]`; viết tắt `toggle=` không mở được drawer |
| `a.btn-outline.theme` + `primary.btn-sm...` | `a.btn.btn-outline.theme-primary.btn-sm.align-self-start` | v6 bỏ nút theo màu (`btn-outline-primary`); `.theme-primary` nạp lại biến `--bs-theme-*` nên chữ/viền ra đúng màu xanh dương |
| `p.card-text.fg-3` | giữ nguyên `class="card-text fg-3"` | v6 không còn định nghĩa `.card-text`, màu chữ do `fg-3` đảm nhiệm |
| `.bg-white.rounded-5.shadow-sm p-7 mb-7` | giữ nguyên | đúng thứ tự lớp đề yêu cầu |
| `.navbar-toggler-icon` | giữ nguyên | v6 vẫn có `.navbar-toggler` và `.navbar-toggler-icon` |
| `images/1-vinh-ha-long.jpg`, `images/3-thac-ban-gioc.jpg`, `images/4-fansipan.jpg` | giữ nguyên | phần "Tài nguyên hình ảnh" của đề liệt kê đúng ba tên tệp này; quy tắc "không dùng tiếng Việt, kể cả không dấu" áp dụng cho tên lớp/id/tệp do người học tự đặt, còn ở đây tên tệp do đề ấn định và đường dẫn nạp ảnh phải khớp |

### Kết quả Bài 26 - Form đăng ký CLB Lập trình Web (Bootstrap 6)

Biểu mẫu dựng bằng Bootstrap **6.0.0-alpha.2** nạp CDN (`<link>` trong `<head>`,
`bootstrap.bundle.min.js` dạng `<script type="module">` đặt trước `</body>` rồi mới đến
`js/script.js`), không dùng ảnh ngoài — favicon là SVG nhúng theo dạng data URI nên thư mục
vẫn đúng cấu trúc đề yêu cầu: `index.html`, `css/style.css`, `js/script.js`.

Khung form `<section class="card club-card shadow-sm mx-auto">` với `.club-card { max-width: 720px }`:
đo ở chiều rộng 1280px thẻ rộng đúng **720px** và nằm giữa (`left: 280px = right: 280px`);
ở 420px thẻ rộng 396px, thân thẻ dùng `p-7` = 24px rồi thắt xuống `var(--bs-spacer-4)` = 12px.

Tiêu đề `<h1 class="card-header bg-success fg-contrast-success fw-bold fs-lg">` đo được nền
`oklch(0.64 0.22 160)` (xanh lá), chữ trắng 255, `20px/24px w700` cao 41px ở desktop và
`tự co còn 18.625px` ở 420px vì `.fs-lg` của v6 đã là `clamp()`.

Lưới biểu mẫu `<form class="row g-5">` + `.md:col-6` (v6 đặt breakpoint trước tiện ích,
nằm trong `@media (width>=768px)`): `gap: 16px`, mỗi ô **327px** và hai ô cùng hàng có
`top` bằng nhau (90/90 và 176/176) — họ tên ↔ mã sinh viên, email ↔ lớp. Dưới 768px về một cột,
đo ở 420px mỗi ô 370px và `top` lần lượt 64/150/236/322.

Ô kỹ năng dùng `.col-12.form-group` + `.d-flex.flex-wrap.gap-7`; `.radio` đặt thẳng trên
`<input>` không có lớp bọc, nhờ quy tắc `.form-field:has(>.check,>.radio) { grid-template-columns: auto 1fr }`
của v6 (đo được `20px 642px` cho hàng checkbox ở 1280px, `20px 342px` ở 420px) nên nhãn nằm ngay cạnh ô tròn. Nhãn của radio/checkbox **không** mang
`.form-label` vì `.form-label { grid-column: 1/-1 }` sẽ kéo nhãn xuống dòng riêng.
`gap-7` = 24px ở desktop (ba lựa chọn cùng `top: 294px`, rộng 129/98/110px), `@media (max-width: 680px)` thắt về 16px
để cả ba vẫn xếp trong một hàng ở bản 420px (cùng `top: 440px`, 369px nội dung trong ô 370px).

Kiểm tra dữ liệu theo cơ chế mới của v6 — `data-bs-validate` + `:user-invalid`, không có
`.was-validated`; form thêm `novalidate` để `submit` kịp bắn và `checkValidity()` trong script thật sự chạy:

- Bấm "Đăng ký ngay" khi trống: hộp `#ketQua` vẫn `display: none`, tiêu điểm chuyển về `#hoTen`
  (trường sai đầu tiên) do `reportValidity()`, ba ô bắt buộc viền đỏ và vòng `focus-visible` đỏ
  `oklch(0.799997 0.110025 20)`, trình duyệt tự hiện bong bóng giải thích.
- Nhập hợp lệ rồi gửi: `#ketQua` bỏ `d-none` → `display: flex`, in đúng dòng
  `Đăng ký thành công: Cù Thắng Lợi (2551271176 - 64KTPM1) | Kỹ năng: Bootstrap 6`,
  kèm hiệu ứng `club-reveal` (đo `getAnimations()` = `running`). Trang không tải lại.
- Bấm "Nhập lại": sự kiện `reset` ẩn hộp thông báo, xoá chữ và trả các giá trị mặc định
  (`pledge` và `HTML5 / CSS3` được tick lại, ô text trống).
- Text được ghi bằng `textContent`, không nối chuỗi vào `innerHTML` nên dữ liệu người nhập
  không thể chèn thẻ; script cũng không dùng `alert()`.

Về truy cập: mọi ô nhập có `<label for>` khớp `id`, nhóm radio mang `role="radiogroup"` +
`aria-labelledby="skill-label"`, hộp kết quả mang `role="alert"`, có `<noscript>` báo trước khi
JavaScript tắt, và trang chỉ có một heading duy nhất `<h1>` nằm trong `.card-header`.

![Kết quả Bài 26 - desktop 1280px](ex26/screenshots/ex26-result.png)

![Kết quả Bài 26 - gửi hợp lệ, hộp alert hiện thông báo](ex26/screenshots/ex26-success.png)

![Kết quả Bài 26 - gửi khi trống, viền đỏ :user-invalid và không hiện alert](ex26/screenshots/ex26-invalid.png)

![Kết quả Bài 26 - mobile 420px, một cột và nút chiếm hết bề rộng](ex26/screenshots/ex26-mobile.png)

`css/style.css` bổ sung: `.club-card` khoá bề rộng, nhãn radio/checkbox `cursor: pointer` đổi màu
khi hover, `.btn-solid:hover` nâng 1px, `@keyframes club-reveal` cho hộp kết quả, `clamp()`/`text-wrap: balance`
cho tiêu đề và thông báo, `@media (hover: none)`, `(max-width: 680px)`, `(max-width: 420px)`,
`(prefers-color-scheme: dark)`, `(prefers-reduced-motion: reduce)` và `@media print` (ẩn nút, bỏ bóng,
mỗi `.form-field` không bị cắt đôi khi in). Ảnh 420px chụp trong `<iframe width="420">` rồi cắt lại,
lý do ghi ở phần Bài 25.

Riêng khối `prefers-color-scheme: dark` chỉ đặt `--bs-card-bg: var(--bs-bg-2)` cho thẻ: đo bằng
`color-scheme: dark` trên `<html>` thì trang giữ `bg-1` = `oklch(0.18)` và thẻ lên `oklch(0.216)` —
thẻ sáng hơn nền đúng thứ tự như bản sáng. Trước đó từng thêm `body.bg-1 { background-color: var(--bs-bg-3) }`
nhưng đo lại thấy `bg-3` = `oklch(0.312)` làm trang *sáng hơn* thẻ, đảo ngược bậc nền nên đã bỏ.

#### Đối chiếu tên gọi với đề bài

| Đề bài ghi | Mã nguồn dùng | Lý do |
|------------|----------------|-------|
| `id="frmClb"`, `id="hoTen"`, `id="maSv"`, `id="lop"`, `id="ketQua"`, `name="kn"` | giữ nguyên | đề ấn định đúng các định danh này và `js/script.js` phải tra cứu theo chúng; quy tắc "không dùng tiếng Việt, kể cả không dấu" áp cho tên tệp/thư mục (đã là tiếng Anh: `index.html`, `css/style.css`, `js/script.js`) |
| `<select class="form-control">` thay `.form-select` | `<select class="form-control" id="lop">` | đã kiểm tra trong `bootstrap.min.css` 6.0.0-alpha.2: `.form-select` xuất hiện 0 lần |
| `input.radio` / `input.check` không bọc `.form-check` | `<input class="radio" type="radio" name="kn">` | `.form-check` cũng 0 lần trong CSS v6; kiểu ô tick do `.radio`/`.check` đảm nhiệm |
| `button.btn-solid.theme-success` (không có `.btn`) | giữ nguyên | v6 gộp `.btn,.btn-link,.btn-icon,.btn-solid,.btn-outline,.btn-subtle,.btn-text` trong một quy tắc nền nên `.btn-solid` tự có padding/`min-height` (đo nút cao 38px) |
| `data-bs-validate` | `<form id="frmClb" class="row g-5" data-bs-validate novalidate>` | thêm `novalidate` để luồng `preventDefault()` + `checkValidity()` chạy được; `.was-validated` 0 lần trong v6 |
| `<div class="card-header ...">` | `<h1 class="card-header ...">` | trang cần một heading; đã đo `getComputedStyle` nên đổi thẻ không làm đổi nền/chữ/kích thước |
| `<script src="js/script.js">` | `<script src="js/script.js" defer>` | nạp trước `</body>` theo đề; thêm `defer` để script chạy sau khi DOM có sẵn mà không chặn hiển thị |

### Kết quả Bài 27 - Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

Trang dựng bằng Bootstrap **6.0.0-alpha.2** nạp CDN, JavaScript nạp dạng module
(`<script type="module" src=".../bootstrap.bundle.min.js">` đặt trước `</body>`), toàn bộ
`<dialog>` và Accordion dùng thẻ gốc của trình duyệt nên không có `js/script.js` — cấu trúc nộp bài
của Bài 27 chỉ gồm `index.html`, `css/style.css`, `images/`. Đo trong trang: biến toàn cục `bootstrap`
**không tồn tại** (`typeof window.bootstrap === "undefined"`), đúng như đề cảnh báo v6 đã bỏ.

Nền trang `<body class="bg-1 py-7">` đo được `oklch(0.975994 0.00124681 245)`, nội dung trong
`<main class="container">` rộng **1200px** ở 1280px (trái/phải 40px), trang cao 795px desktop /
1144px ở 700px / 1452px ở 420px. Tiêu đề `<h1>` + hai `<h2>` đều mang `.text-center.fg-danger`
chữ `oklch(0.504 0.1848 20)`; cỡ chữ do `clamp()` của v6 nên tự co: **40px → 37.125px → 32px**
tương ứng 1280/700/420px.

Lưới thẻ `<div class="row g-7">` đo `gap: 24px` (= 1.5rem, đúng thang khoảng cách v6 `7 = 1.5rem`).
Cột dùng `sm:col-6 lg:col-4` nên số cột đổi theo chiều rộng — đã đo toạ độ `left` của ba cột:

| Chiều rộng | Cột đang hiển thị | `left` ba cột | Bề rộng cột | Ảnh | Nút "Chi tiết" |
|-----------|-------------------|---------------|-------------|-----|----------------|
| 1280px | `lg:col-4` | 52 / 452 / 852 | 376px | 374×175 | 334px |
| 700px | `sm:col-6` | 85 / 355 / 85 | 246px | 244×175 | 204px |
| 420px | `col-12` | 12 / 12 / 12 | 381px | 379×175 | 347px |

Ở 1280px cả ba thẻ có `bottom` bằng nhau nhờ `.card.h-100.shadow-sm` + `.card-body` là cột Flexbox
của v6 và `mt-auto` đẩy nút xuống đáy. Ảnh `.card-img-top` cao **175px** với `object-fit: cover`
(viết trong `css/style.css`, kèm `width: 100%` để ảnh không tràn khỏi cột), `transform: scale(1.04)`
khi hover/focus-within và `.card { overflow: hidden }` để góc bo không bị vỡ. Nút
`.btn-solid.theme-danger` đo nền `oklch(0.6 0.22 20)` với chữ trắng `rgb(255,255,255)`.

Accordion `div.accordion.theme-primary#ac.mt-7.shadow-sm` gồm hai `details.accordion-item[name="ac"]`
— tính độc quyền do thuộc tính `name` của HTML đảm nhiệm, không cần JavaScript. Đo lần lượt:
`[open, !open]` → bấm mục 2 được `[!open, open]` → bấm lại mục 1 được `[open, !open]`. Mục đang mở
có nền header `oklch(0.919995 0.0480398 240)` chữ `oklch(0.504 0.2016 240)` (bộ token `--bs-theme-*`
của `.theme-primary`), icon `svg.accordion-icon` 16×16 quay `matrix(-1, 0, 0, -1, 0, 0)` = rotate(180deg),
cao khối 114px khi mở và 58px khi đóng (138px/58px ở 420px).

Hộp thoại `<dialog class="dialog" id="md">` mở bằng `data-bs-toggle="dialog" data-bs-target="#md"`:
đo `dialog.matches(":modal") === true`, kích thước **500×235** giữa màn hình, nền mờ + blur phủ toàn
trang (xem ảnh), tiêu điểm tự nhảy vào `.btn-close` và `Esc` đóng vì Bootstrap nghe sự kiện `cancel`
gốc của `<dialog>` (`EVENT_CANCEL = "cancel.bs.dialog"`, `_cancelHandler` gọi `hide()`). Nội dung đổi
theo đúng nút bấm — `show.bs.dialog` đọc `event.relatedTarget` rồi gán `data-title`/`data-info` vào
`#mdTitle`/`#mdBody`: bấm nút 2 in "Đồng bằng sông Cửu Long" + mô tả tour 2 ngày 1 đêm, bấm nút 3 in
"Động Phong Nha". Nút "Đóng" ở `.dialog-footer` (`data-bs-dismiss="dialog"`) và `.btn-close` đều đóng
được hộp thoại (`open: false`, `display: none`). Ghi nội dung bằng `textContent` nên không có đường
chèn HTML. Toàn bộ vòng kiểm tra chạy với **0 lỗi console**.

![Kết quả Bài 27 - desktop 1280px, lưới 3 cột và accordion](ex27/screenshots/ex27-desktop.png)

![Kết quả Bài 27 - Dialog mở từ nút "Chi tiết" thẻ Đồng bằng sông Cửu Long](ex27/screenshots/ex27-dialog.png)

![Kết quả Bài 27 - Accordion độc quyền: bấm mục 2 thì mục 1 tự đóng](ex27/screenshots/ex27-accordion.png)

![Kết quả Bài 27 - mobile 420px, lưới về một cột](ex27/screenshots/ex27-mobile.png)

`css/style.css` bổ sung: `--tour-ease` + `color-scheme: light dark` ở `:root`, cân đối khoảng cách
cho ba heading, typography `.card-title`/`.card-text` (v6 không còn định nghĩa hai lớp này),
`align-self: stretch` cho nút trong `.card-body`, `@media (max-width: 575.98px)` giảm `py-7` về
`var(--bs-spacer-5)` và card spacer về 16px, `(prefers-reduced-motion: reduce)` tắt hiệu ứng ảnh,
`(prefers-color-scheme: dark)` và `@media print`. Ảnh 420px chụp trong `<iframe width="420">` rồi cắt
lại vì Edge headless kẹp viewport tối thiểu 504px (lý do ghi ở phần Bài 25).

Khối `prefers-color-scheme: dark` đo bằng `msedge --force-dark-mode` (bật đúng media query, không phải
ép `color-scheme`): nền trang `bg-1` = `oklch(0.18)`, trong khi `.card`, `#ac` và `#md` được đẩy lên
`var(--bs-bg-2)` = `oklch(0.216)` — nội dung luôn sáng hơn nền một bậc như bản sáng; nếu không đặt,
`--bs-card-bg`/`--bs-dialog-bg` mặc định lấy `--bs-bg-body` = `oklch(0.144)` sẽ làm thẻ **tối hơn** nền.
Header accordion khi mở trong nền tối đo `oklch(0.216 0.0864 240)`, chữ `fg-danger` đổi sang
`oklch(0.679999 0.17601 20)` cho đủ tương phản.

#### Đối chiếu tên gọi với đề bài

| Đề bài ghi | Mã nguồn dùng | Lý do |
|------------|----------------|-------|
| `images/2-son-doong.jpg`, `images/5-mekong.jpg`, `images/6-phong-nha.jpg` | giữ nguyên tên đề | ảnh chụp từ bộ ảnh bài 23 (`2-hang-son-doong.jpg`, `5-dong-bang-song-cuu-long.jpg`, `6-phong-nha.jpg`) được đổi sang đúng tên đề ấn định; đã là tiếng Anh, chữ thường, nối gạch ngang |
| `p.card-text.fg-3` | giữ nguyên + khai báo `.card-text` trong `style.css` | `.card-text` xuất hiện **0 lần** trong `bootstrap.min.css` 6.0.0-alpha.2; lớp vẫn ghi theo đề, phần chữ mờ do `.fg-3` đảm nhiệm |
| `h5.card-title` | giữ nguyên + khai báo `.card-title` trong `style.css` | `.card-title` cũng 0 lần trong v6 (chỉ còn `.card-subtitle`); v6 không đặt font-weight cho heading nên tự thêm `--bs-font-weight-semibold` |
| `col-sm-6 col-lg-4` | `class="sm:col-6 lg:col-4"` | v6 đặt breakpoint *trước* tiện ích; đã đếm `sm\:col-6`, `lg\:col-4` có trong CSS và breakpoint là `@media (width>=576px)` / `(width>=1024px)` — khớp "2 cột từ sm, 3 cột từ lg" |
| `.modal` / `data-bs-toggle="modal"` | `<dialog class="dialog" id="md">` + `data-bs-toggle="dialog"` | v6 bỏ `.modal`; component thay thế là Dialog dựng trên thẻ `<dialog>` gốc |
| Accordion `.collapse` + JS | `details.accordion-item[name="ac"]` | v6 dựng Accordion trên `<details>`; `name` tạo nhóm độc quyền nên không cần JavaScript |
| `button.btn-solid.theme-danger.mt-auto.w-100` | giữ nguyên, thêm `.card-body>button.btn-solid { align-self: stretch }` | v6 có `.card-body>[class*=btn-] { align-self: start }`; đo lại nút rộng 334/204/347px đúng bằng phần content của card-body |
| `show.bs.dialog` + `event.relatedTarget` | giữ nguyên | đã kiểm trong `bootstrap.bundle.min.js`: `eventName("show")` ghép từ `EVENT_KEY = ".bs.dialog"` và `_show(e)`/`toggle(t)` truyền chính xác nút vừa bấm nên `relatedTarget` là nút "Chi tiết" |
| `<script type="module">` inline | đặt cuối `</body>`, không tạo `js/script.js` | đề yêu cầu nạp JS dạng module và cấu trúc nộp bài Bài 27 chỉ liệt kê `index.html`, `css/style.css`, `images/`; module đã defer sẵn nên không cần thêm `defer` |
| "tiêu đề `.text-center.fg-danger`" | thêm `<h1 class="tour-title text-center fg-danger">` | đề chỉ nêu h2 "Danh lam thắng cảnh"; trang cần một heading đứng đầu để đúng thứ tự heading, h2/h5 giữ nguyên theo đề |

### Kết quả Bài 28 - Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Trang dựng bằng Bootstrap **6.0.0-alpha.2** nạp CDN, JavaScript nạp dạng module
(`<script type="module" src=".../bootstrap.bundle.min.js">` đặt trước `</body>`, module đã defer sẵn nên
không cần thêm `defer`). Bài này **không có tệp JS riêng**: Carousel và Tab đều chạy bằng Data API của
bundle, cấu trúc nộp bài chỉ gồm `index.html`, `css/style.css`, `images/`. Đo trong trang: biến toàn cục
`bootstrap` không tồn tại (`typeof window.bootstrap === "undefined"`), và `#trinh` không cần
`data-bs-ride` vì v6 tự khởi tạo carousel từ thuộc tính `data-bs-autoplay`.

Nền trang `<body class="bg-1 py-7">` đo `oklch(0.975994 0.00124681 245)`; nội dung nằm trong
`<main class="container tour-wrap">` với `.tour-wrap { max-width: 900px }` viết ở `css/style.css` nên khối
nội dung rộng đúng **900px** (trái/phải 190px ở 1280px). Chiều cao trang **656px / 565px / 490px** ở
1280/700/420px và không có tràn ngang (`documentElement.scrollWidth - clientWidth = 0` ở cả ba cỡ).
`<h1>` `.text-center.fg-primary.fw-bold` đo chữ `oklch(0.504 0.2016 240)`, `font-weight: 700`, cỡ chữ do
`clamp()` của v6 nên tự co **40px → 37.125px → 32px**.

Bộ trình chiếu `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` đo
`border-radius: 8px`, `overflow: hidden`, `box-shadow: oklch(0 0 0 / 0.04) 0px 2px 4px -1px...`. Carousel của
v6 **không còn dùng `.carousel-item` xếp chồng tuyệt đối**: `.carousel-inner` là một hộp cuộn Flexbox
(`display: flex`, `scroll-snap-type: x mandatory`, `--bs-carousel-items: 1`), mỗi `.carousel-item` rộng đúng
một khung nhìn. Số đo đã kiểm:

| Chiều rộng | `#trinh` (trái, trên, rộng, cao) | Bề rộng `.carousel-item` | Ảnh | Hộp chú thích | Hàng điều khiển |
|-----------|----------------------------------|--------------------------|-----|---------------|-----------------|
| 1280px | 202 / 104 / 876 / 360 | 876px ×3 | 360px, `cover` | 222×58, đáy 400 | 844×38, đỉnh 410 |
| 700px | 12 / 93 / 676 / 280 | 676px ×3 | 280px, `cover` | 222×58, đáy 309 | 644×38, đỉnh 319 |
| 420px | 12 / 78 / 396 / 220 | 396px ×3 | 220px, `cover` | 198×79, đáy 234 | 364×38, đỉnh 244 |

v6 bỏ `.carousel-caption` và `.carousel-control-prev/next` nên hộp chú thích dựng bằng tiện ích như đề yêu
cầu: `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3`
đo nền `oklch(0 0 none / 0.5)`, chữ `rgb(255,255,255)`, `padding-inline: 24px` + `padding-block: 8px`
(`px-7 py-3`), tiêu đề `h5` 16px/600. Ba hộp
đều **không tràn chữ** (`scrollWidth - clientWidth = 0`, bề rộng chữ 174/149/179px). Điều khiển là
`.carousel-overlay-controls` (`position: absolute`, đo `inset-inline: 1rem`) gồm hai nút
`button.btn-icon.btn-subtle.theme-secondary` 38×38px và `.carousel-indicators`; icon `span.carousel-icon-prev/next`
rộng 16px vẽ bằng `mask-image: url("data:image/svg+xml,...")` nên đổi màu theo `currentColor`
(`oklch(0.504 0.0168 245)`). Chấm chỉ mục đo bề rộng **[30, 12, 12]px** — chấm đang chạy dài gấp 2,5 lần và
mang `aria-current="true"`, hai nút còn lại có `aria-label` mô tả ảnh.

Hàng điều khiển cao 38px + `inset-block-end: 16px` (đỉnh 410px) trong khi hộp chú thích theo `.mb-12` có đáy
ở 416px — **lấp 6px lên nhau**, các chấm chỉ mục nằm dưới hộp đen. `css/style.css` vì thế nâng hộp chú thích
lên `bottom: var(--bs-spacer-5)` (giữ nguyên `mb-12` của đề): đo lại còn khe hở **10px** ở cả ba cỡ
(`overlap = -10px`).

Kiểm tra tương tác (mỗi vòng đều đo `scrollLeft`, `.carousel-item.active`, `.active`/`aria-current` của chấm):

- `next`: 0 → 876 → 1752px; `prev` từ 1752 → 876px kèm `active`/`indActive` = 1 và `aria-current` nhảy sang
  chấm thứ hai; bấm chấm thứ 3 → 1752px. v6 thêm một `.carousel-item-clone` để `ends: "loop"` nên từ ảnh cuối
  bấm tiếp quay về ảnh đầu (`scrollLeft` 1752 → 0).
- `data-bs-autoplay="true"`: `scrollLeft` dịch 0 → 876 → 1752 → 0 cách nhau ~5 giây đúng `interval: 5000` mặc
  định của v6 (`Default.autoplay = false`, chỉ bật khi có `data-bs-autoplay="true"` — kiểm trong bundle).
- Tab: bấm "Lịch trình" → `paneClass = ["tab-pane", "tab-pane active show", "tab-pane"]`,
  `paneDisplay = [none, block, none]`, `aria-selected = [false, true, false]`, nội dung hiện đúng
  "Ngày 1: Hà Nội - Hạ Long…"; bấm "Chi phí" tương tự. Dùng bàn phím: focus tab 1 rồi gửi `ArrowRight` thì
  pill hoạt động chuyển sang "Lịch trình" (`activePill = 1`) — v6 dùng chung `data-bs-toggle="tab"` cho cả
  pills lẫn tabs. Toàn bộ vòng kiểm tra chạy với **0 lỗi console**.
- Ghi chú môi trường đo: carousel của v6 chạy hoạt ảnh bằng `requestAnimationFrame` và `.active` do
  `IntersectionObserver` cập nhật, nên trong `msedge --headless --virtual-time-budget` (rAF chỉ ~1 khung/giây)
  và trong bảng Browser của IDE (`document.visibilityState === "hidden"`, rAF không chạy) `scrollLeft` đứng yên.
  Khi thay `requestAnimationFrame` bằng `setTimeout(cb, 16)` — hoặc mở trang thật — carousel chạy đúng như số
  đo ở trên; đây là giới hạn của công cụ đo, không phải lỗi của trang.

![Kết quả Bài 28 - desktop 1280px, ảnh Vịnh Hạ Long và tab Giới thiệu](ex28/screenshots/ex28-desktop.png)

![Kết quả Bài 28 - sau khi bấm "Tiếp" sang ảnh Hang Sơn Đoòng, tab Lịch trình](ex28/screenshots/ex28-slide.png)

![Kết quả Bài 28 - nền tối (force-dark-mode), ảnh Thác Bản Giốc](ex28/screenshots/ex28-dark.png)

![Kết quả Bài 28 - mobile 420px](ex28/screenshots/ex28-mobile.png)

`css/style.css` bổ sung: `--tour-ease` + `color-scheme: light dark` ở `:root`, `.tour-wrap { max-width: 900px }`,
`h1 { margin-block-end: var(--bs-spacer-9) }`, ảnh carousel `height: 360px; object-fit: cover`, cân đối
typography cho `h5.slide-title`/`p` trong hộp chú thích, `bottom: var(--bs-spacer-5)` cho hộp chú thích,
`--bs-nav-pills-bg: var(--bs-bg-2)`, icon nút lùi/tiến trượt 2px khi hover (`transform: translateX()` — cũng là
`transform` của bài), `@media (max-width: 767.98px)` giảm ảnh xuống 280px và `@media (max-width: 575.98px)`
giảm `py-7` về `var(--bs-spacer-5)`, ảnh 220px, `padding-inline` chú thích 16px, `.tab-content` còn 16px;
`@media (prefers-reduced-motion: reduce)` tắt `transform`/`transition` icon, đặt
`.carousel-inner { scroll-behavior: auto }` và đưa ba token thời lượng của v6
(`--bs-tab-pane-transition-duration`, `--bs-carousel-indicator-opacity-duration`,
`--bs-carousel-indicator-width-duration`) về `0s`; `@media print` ẩn hàng điều khiển.

Khối `prefers-color-scheme: dark` đo bằng `msedge --force-dark-mode`: nền trang `bg-1` = `oklch(0.18 0.006 245)`,
`.tab-content` được đẩy lên `var(--bs-bg-2)` = `oklch(0.216 0.0072 245)` (sáng hơn nền một bậc, cùng bậc với
`.nav-pills`), `fg-primary` của h1 tự đổi sang `oklch(0.679999 0.19201 240)` cho đủ tương phản, pill đang chọn
giữ nguyên `oklch(0.6 0.24 240)` với chữ trắng.

#### Đối chiếu tên gọi với đề bài

| Đề bài ghi | Mã nguồn dùng | Lý do |
|------------|----------------|-------|
| `autoplay="true"` | `data-bs-autoplay="true"` | đã mở `bootstrap.bundle.min.js` kiểm: bộ chọn khởi tạo là `SELECTOR_DATA_AUTOPLAY = '[data-bs-autoplay="true"]'`; `autoplay` trần không phải thuộc tính hợp lệ của `<div>` và không khớp bộ chọn nào, viết theo đề thì carousel không tự chạy |
| `.carousel-caption` | không dùng, dựng hộp chú thích bằng `position-absolute bottom-0 start-50 translate-middle-x mb-12 ...` | `.carousel-caption` xuất hiện **0 lần** trong `bootstrap.min.css` 6.0.0-alpha.2; đề cũng ấn định cách dựng bằng tiện ích |
| `.carousel-control-prev/next` | `.carousel-overlay-controls` + `button.btn-icon.btn-subtle.theme-secondary` và `span.carousel-icon-prev/next` | v6 bỏ cả hai lớp điều khiển; hàng điều khiển mới phủ trên ảnh bằng `.carousel-overlay-controls { position: absolute; inset-block-end: 1rem; inset-inline: 1rem }` |
| `.slide` | giữ nguyên theo đề | v6 không còn quy tắc CSS nào cho `.slide` của carousel (hoạt ảnh do `scroll-snap` + `scroll-behavior: smooth`); giữ lớp cho khớp đặc tả, không gây xung đột |
| `div#trinh.carousel` | thêm `data-bs-autoplay="true"`, không thêm `data-bs-ride` | đề ghi "v6 thay cho `data-bs-ride`"; Data API của v6 tự gọi `Carousel.getOrCreateInstance` cho phần tử khớp bộ chọn autoplay |
| `ul.nav.nav-pills` + `button.nav-link` | giữ nguyên, thêm `role="tablist"`/`role="tab"` và `<li class="nav-item">` | `SELECTOR_OUTER = ".nav-item, .list-group-item"`, `SELECTOR_INNER` yêu cầu `[role="tab"]`; thiếu hai thứ này Tab plugin không nhận diện được nhóm |
| `data-bs-toggle="pill"` (cách gọi cũ) | `data-bs-toggle="tab"` | v6 dùng chung một giá trị `tab` cho tabs lẫn pills (`NAME = "tab"`, `SELECTOR_DATA_TOGGLE = '[data-bs-toggle="tab"]'`) |
| `.tab-pane.fade` | `.tab-pane.show.active` | v6 có `.tab-pane { display: none }` + `.tab-content > .active { display: block }` kèm transition opacity nên không cần `.fade`; để `.fade` sẽ thêm quy tắc không dùng |
| hộp chú thích `.bottom-0.mb-12` | giữ nguyên lớp, thêm `.carousel-item .position-absolute { bottom: var(--bs-spacer-5) }` | đo được hộp chú thích đè 6px lên hàng điều khiển; nâng 16px trả lại khe hở 10px mà không sửa markup đề ấn định |
| `images/1-vinh-ha-long.jpg`, `images/2-son-doong.jpg`, `images/3-thac-ban-gioc.jpg` | giữ nguyên tên đề | ảnh lấy từ bộ ảnh Bài 23 (`1-vinh-ha-long.jpg`, `2-hang-son-doong.jpg`, `3-thac-ban-gioc.jpg`) và đổi tên theo đề; đã là chữ thường, nối gạch ngang, không dấu |
| `<h5>` trong hộp chú thích | giữ nguyên + thêm hai `<h2 class="visually-hidden">` cho hai `<section>` | đề không cho heading dẫn trước `h5`; thêm hai h2 ẩn để thứ tự liền mạch h1 → h2 → h5 và `<section>` có nhãn (`aria-labelledby`), `.visually-hidden` absolutely-positioned nên số đo layout không đổi |
| "nội dung trong `.container` giới hạn `max-width: 900px`" | `<main class="container tour-wrap">` + `.tour-wrap { max-width: 900px }` | `.container` của v6 đặt max-width theo bậc — `width>=576px` 540px, `>=768px` 720px, `>=1024px` 960px, `>=1280px` 1200px, `>=1536px` 1440px — nên ở 1280px nó rộng 1200px, không phải 900px; cần lớp riêng ghi trong `css/style.css` đúng như đề yêu cầu |

## Cấu trúc repository

```
cse122-2551271176/
├── README.md
├── package.json
├── .gitignore
├── ex01/ ... ex12/       # Các bài 01-12 (thơ, tour, bảng, form, hiệu ứng ảnh...)
├── ex13/                 # Đồng hồ số điện tử setInterval
├── ex14/                 # 6 kỳ quan thiên nhiên Việt Nam (CSS Grid + JS render)
├── ex15/                 # Máy tính bỏ túi (CSS Grid keypad + shunting-yard)
├── ex16/                 # To-do List (mảng trạng thái + event delegation)
├── ex17/                 # Kiểm tra dữ liệu biểu mẫu (regex email + đối chiếu mật khẩu)
├── ex18/ ... ex24/       # Các bài 18-24
├── ex25/                 # Trang du lịch Bootstrap 6 (navbar drawer + lưới 12 cột)
├── ex26/                 # Form đăng ký CLB Bootstrap 6 (md:col-6 + data-bs-validate)
├── ex27/                 # Trang sản phẩm du lịch Bootstrap 6 (Card + Dialog + Accordion)
└── ex28/                 # Trình chiếu ảnh Bootstrap 6 (Carousel scroll-snap + nav-pills Tab)
```

Mỗi thư mục `exNN/` gồm `index.html`, `css/style.css`, `js/script.js`, `images/`
và `screenshots/` (khi có). Riêng `ex25/` không có `js/` vì toàn bộ JavaScript là
Bootstrap bundle nạp từ CDN theo đúng yêu cầu đề bài; `ex26/` không có `images/` vì đề ghi
"Không sử dụng ảnh ngoài" (favicon nhúng SVG data URI) và giữ `js/` cho phần kiểm tra biểu mẫu.
`ex27/` không có `js/` vì đề ấn định `<script type="module">` đặt trong trang và cấu trúc nộp bài
chỉ liệt kê `index.html`, `css/style.css`, `images/`. `ex28/` cũng không có `js/` vì Carousel và Tab chạy
hoàn toàn bằng Data API của bundle nạp từ CDN.
Tên tệp/thư mục viết thường, tiếng Anh, nối bằng dấu gạch ngang.

## License

Bài tập cá nhân phục vụ mục đích học tập môn CSE122. Mã nguồn trong repository
được cấp phép [MIT](https://opensource.org/licenses/MIT) — tự do sử dụng, tham khảo
với ghi credit tác giả (Cù Thắng Lợi, MSSV 2551271176).

## Author / Contact (Tác giả)

- Họ tên: **Cù Thắng Lợi**
- MSSV: **2551271176**
- GitHub: [cuthangloi7-gif](https://github.com/cuthangloi7-gif)
