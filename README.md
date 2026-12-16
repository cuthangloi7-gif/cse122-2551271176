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
| ex20 | Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter |
| ex22 | Chuyển đổi giao diện Sáng/Tối với CSS Variables |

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

## Cấu trúc repository

```
cse122-2551271176/
├── README.md
├── package.json
├── .gitignore
├── ex01/ ... ex12/       # Các bài 01-12 (thơ, tour, bảng, form, hiệu ứng ảnh...)
├── ex13/                 # Đồng hồ số điện tử setInterval
├── ex14/                 # 6 kỳ quan thiên nhiên Việt Nam (CSS Grid + JS render)
└── ex18/ ... ex24/       # Các bài 18-24
```

Mỗi thư mục `exNN/` gồm `index.html`, `css/style.css`, `js/script.js`, `images/`
và `screenshots/` (khi có). Tên tệp/thư mục viết thường, tiếng Anh, nối bằng dấu gạch ngang.

## License

Bài tập cá nhân phục vụ mục đích học tập môn CSE122. Mã nguồn trong repository
được cấp phép [MIT](https://opensource.org/licenses/MIT) — tự do sử dụng, tham khảo
với ghi credit tác giả (Cù Thắng Lợi, MSSV 2551271176).

## Author / Contact (Tác giả)

- Họ tên: **Cù Thắng Lợi**
- MSSV: **2551271176**
- GitHub: [cuthangloi7-gif](https://github.com/cuthangloi7-gif)
