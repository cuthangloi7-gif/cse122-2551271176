// Bai 12 - Ung dung in lich to theo Ngay - Thang - Nam
// Ky thuat: new Date(year, monthIndex, day), Intl.DateTimeFormat('vi-VN'),
// xu ly su kien submit va chan tai lai trang bang event.preventDefault().

"use strict";

const elNam = document.getElementById("hien-nam");
const elThang = document.getElementById("hien-thang");
const elNgay = document.getElementById("hien-ngay");
const elThu = document.getElementById("hien-thu");
const elChao = document.getElementById("loi-chao");
const formLich = document.getElementById("form-lich");

const inputNgay = document.getElementById("nhap-ngay");
const inputThang = document.getElementById("nhap-thang");
const inputNam = document.getElementById("nhap-nam");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function vietHoaChuDau(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// kiem tra ngay nhap vao co that ton tai (vd 31/2 la khong hop le)
function ngayHopLe(nam, thang, ngay) {
  const doiTuong = new Date(nam, thang - 1, ngay);
  return (
    doiTuong.getFullYear() === nam &&
    doiTuong.getMonth() === thang - 1 &&
    doiTuong.getDate() === ngay
  );
}

function veToLich(nam, thang, ngay) {
  if (!ngayHopLe(nam, thang, ngay)) {
    alert("Ngày " + ngay + "/" + thang + "/" + nam + " không hợp lệ. Vui lòng kiểm tra lại.");
    return;
  }

  const ngayThang = new Date(nam, thang - 1, ngay);

  elNam.textContent = nam;
  elThang.textContent = "Tháng " + thang;
  elNgay.textContent = ngay;
  elThu.textContent = vietHoaChuDau(dinhDangThu.format(ngayThang));
}

function hienLoiChao() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối!";
  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  }
  elChao.textContent = loiChao;
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = parseInt(inputNgay.value, 10);
  const thang = parseInt(inputThang.value, 10);
  const nam = parseInt(inputNam.value, 10);

  if (Number.isNaN(ngay) || Number.isNaN(thang) || Number.isNaN(nam)) {
    alert("Vui lòng nhập đủ Ngày, Tháng, Năm.");
    return;
  }

  veToLich(nam, thang, ngay);
});

// khoi tao: hien loi chao theo gio va to lich cua hom nay
hienLoiChao();

const homNay = new Date();
inputNgay.value = homNay.getDate();
inputThang.value = homNay.getMonth() + 1;
inputNam.value = homNay.getFullYear();
veToLich(homNay.getFullYear(), homNay.getMonth() + 1, homNay.getDate());
