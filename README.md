# CSE122 - Thiết kế Web (`cse122-2551271176`)

## Giới thiệu
Repository lưu trữ các bài tập thực hành môn **CSE122 - Thiết kế Web** của sinh viên **Cù Thắng Lợi**.

Các bài tập được tổ chức theo từng thư mục `exNN` sử dụng HTML5, CSS3, JavaScript (ES Modules) và Bootstrap 6 (`6.0.0-alpha.2`):
- **ex29 — Bảng kết quả học tập & Phân trang**: Giao diện bảng kết quả học tập sinh viên sử dụng Bootstrap 6 (`bg-1`, `py-7`, `p-7`, `mb-5`, `badge-lg`, `theme-primary`, `theme-success`, `theme-warning`, `thead[data-bs-theme="dark"]`, `.table-responsive`, `.pagination`) kết hợp CSS tùy biến hỗ trợ dark mode và truy cập bàn phím (`:focus-visible`).

## Cấu trúc thư mục
```text
cse122-2551271176/
├── .gitignore
├── README.md
└── ex29/
    ├── index.html
    └── css/
        └── style.css
```

## Cách chạy
1. Clone repository về máy hoặc tải mã nguồn:
   ```bash
   git clone https://github.com/cuthangloi7-gif/cse122-2551271176.git
   ```
2. Mở tệp `ex29/index.html` trực tiếp bằng trình duyệt hiện đại (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trong VS Code.
3. Đảm bảo có kết nối Internet để nạp CSS và JS ES Module của Bootstrap `6.0.0-alpha.2` từ CDN jsDelivr.
4. Thu hẹp chiều ngang trình duyệt xuống `375px` để kiểm tra thanh cuộn ngang của `.table-responsive`.

## Demo
- Giao diện hiển thị thẻ kết quả học tập với huy hiệu `Học kỳ 2 - 2026`, bảng dữ liệu 5 sinh viên (`Đạt` / `Thi lại`) và thanh phân trang tương tác (bấm vào trang `1`, `2`, `3` hoặc `Trước` / `Sau` để chuyển trạng thái `.active`).
- Hỗ trợ giao diện tối tự động theo hệ điều hành (`prefers-color-scheme: dark`).
- Ghi chú: Dữ liệu sinh viên và phân trang trong `ex29` là dữ liệu tĩnh minh họa ở phía client, chưa kết nối cơ sở dữ liệu hay API backend.

## Tác giả
- **Họ và tên:** Cù Thắng Lợi
- **Mã sinh viên:** `2551271176`
- **GitHub:** [cuthangloi7-gif](https://github.com/cuthangloi7-gif)
## Bài 30 — Bảng điều khiển quản trị (`ex30/`)
- Giao diện quản trị toàn màn hình **CSE.TLU Admin** xây dựng bằng **Bootstrap `6.0.0-alpha.2`**.
- Cấu trúc:
  - `ex30/index.html` — Trang chính (semantic HTML5, sidebar, 4 thẻ KPI, danh sách tiến độ chương).
  - `ex30/css/style.css` — Chiều rộng sidebar, chiều cao progress bar, `:focus-visible`, responsive và `prefers-reduced-motion`.
- Cách chạy: mở `ex30/index.html` bằng trình duyệt (cần kết nối Internet để tải CDN Bootstrap 6).
