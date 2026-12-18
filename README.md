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
(341px cả ba thẻ) nhờ `h-100`; ở 420px mỗi thẻ nằm một hàng nên chiều cao khác nhau theo nội dung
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
└── ex25/                 # Trang du lịch Bootstrap 6 (navbar drawer + lưới 12 cột)
```

Mỗi thư mục `exNN/` gồm `index.html`, `css/style.css`, `js/script.js`, `images/`
và `screenshots/` (khi có). Riêng `ex25/` không có `js/` vì toàn bộ JavaScript là
Bootstrap bundle nạp từ CDN theo đúng yêu cầu đề bài. Tên tệp/thư mục viết thường, tiếng Anh, nối bằng dấu gạch ngang.

## License

Bài tập cá nhân phục vụ mục đích học tập môn CSE122. Mã nguồn trong repository
được cấp phép [MIT](https://opensource.org/licenses/MIT) — tự do sử dụng, tham khảo
với ghi credit tác giả (Cù Thắng Lợi, MSSV 2551271176).

## Author / Contact (Tác giả)

- Họ tên: **Cù Thắng Lợi**
- MSSV: **2551271176**
- GitHub: [cuthangloi7-gif](https://github.com/cuthangloi7-gif)
