"use strict";

var wonders = [
    {
        name: "Vịnh Hạ Long",
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        image: "images/1-vinh-ha-long.jpg"
    },
    {
        name: "Hang Sơn Đoòng",
        description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        image: "images/2-son-doong.jpg"
    },
    {
        name: "Thác Bản Giốc",
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        image: "images/3-thac-ban-gioc.jpg"
    },
    {
        name: "Fansipan",
        description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        image: "images/4-fansipan.jpg"
    },
    {
        name: "Đồng bằng sông Cửu Long",
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        image: "images/5-mekong.jpg"
    },
    {
        name: "Động Phong Nha",
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        image: "images/6-phong-nha.jpg"
    }
];

function createWonderCard(wonder, order) {
    var card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = (order - 1) * 0.08 + "s";

    var img = document.createElement("img");
    img.className = "card-img";
    img.src = wonder.image;
    img.alt = wonder.name;
    img.width = 1024;
    img.height = 768;
    img.loading = "lazy";

    var title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = order + ". " + wonder.name;

    var text = document.createElement("p");
    text.className = "card-text";
    text.textContent = wonder.description;

    card.append(img, title, text);
    return card;
}

function renderWonders() {
    var grid = document.getElementById("wonders-grid");
    if (!grid) {
        return;
    }

    var fragment = document.createDocumentFragment();
    wonders.forEach(function (wonder, index) {
        fragment.appendChild(createWonderCard(wonder, index + 1));
    });
    grid.appendChild(fragment);
}

renderWonders();
