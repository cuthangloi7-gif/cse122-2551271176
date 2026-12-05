// Bài 22 — Nút gạt đổi theme: thêm/bỏ class .toi trên <body>

const congGat = document.getElementById('cong-gat');
const trangThai = document.getElementById('trang-thai');

function capNhatGiaoDien() {
  const dangToi = document.body.classList.contains('toi');
  congGat.setAttribute('aria-checked', dangToi ? 'true' : 'false');
  trangThai.textContent = dangToi
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang tắt).';
}

congGat.addEventListener('click', function () {
  document.body.classList.toggle('toi');
  capNhatGiaoDien();
});

capNhatGiaoDien();
