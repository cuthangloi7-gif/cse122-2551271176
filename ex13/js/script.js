// Bai 13 - Dong ho so dien tu thoi gian thuc (setInterval)
// Ky thuat: tach chu so hang chuc Math.floor(n / 10) va hang don vi (n % 10)
// de anh xa sang anh 00.gif...09.gif, ket hop setInterval(capNhat, 1000).

"use strict";

const anhSo = {
  gChuc: document.getElementById("g-chuc"),
  gDonVi: document.getElementById("g-don-vi"),
  pChuc: document.getElementById("p-chuc"),
  pDonVi: document.getElementById("p-don-vi"),
  sChuc: document.getElementById("s-chuc"),
  sDonVi: document.getElementById("s-don-vi")
};
const vungDongHo = document.getElementById("dong-ho");

// tach mot so co hai chu thanh [hang chuc, hang don vi]
function tachChuSo(n) {
  return [Math.floor(n / 10), n % 10];
}

function doiSangAnh(chuSo) {
  return "images/" + String(chuSo).padStart(2, "0") + ".gif";
}

function capNhat() {
  const bayGio = new Date();

  const [gChuc, gDonVi] = tachChuSo(bayGio.getHours());
  const [pChuc, pDonVi] = tachChuSo(bayGio.getMinutes());
  const [sChuc, sDonVi] = tachChuSo(bayGio.getSeconds());

  anhSo.gChuc.src = doiSangAnh(gChuc);
  anhSo.gDonVi.src = doiSangAnh(gDonVi);
  anhSo.pChuc.src = doiSangAnh(pChuc);
  anhSo.pDonVi.src = doiSangAnh(pDonVi);
  anhSo.sChuc.src = doiSangAnh(sChuc);
  anhSo.sDonVi.src = doiSangAnh(sDonVi);

  // don doc man hinh lam cho chu tro nghe doc duoi dang chu
  const haiSo = (n) => String(n).padStart(2, "0");
  vungDongHo.setAttribute(
    "aria-label",
    "Thời gian hiện tại " + haiSo(bayGio.getHours()) + " giờ " +
    haiSo(bayGio.getMinutes()) + " phút " + haiSo(bayGio.getSeconds()) + " giây"
  );
}

capNhat();
setInterval(capNhat, 1000);

// --- Loi chao theo gio hien tai ---
const elLoiChao = document.getElementById("loi-chao");

function hienLoiChao() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối";
  if (gio < 12) {
    loiChao = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều";
  }
  elLoiChao.textContent = loiChao;
}

hienLoiChao();
