//HAMBURGER MENÜ
let buton = document.querySelector(".hamburger");
let menu = document.querySelector("header nav");

buton.addEventListener("click", function () {
    menu.classList.toggle("acik");
});

//DUYURU EKLEME-SİLME
let form = document.querySelector("#duyuru-formu");
let duyuruListesi = JSON.parse(localStorage.getItem("kayitliDuyurular")) || [];
let kategoriAdi = { hatirlatma: "Hatırlatma", topluluk: "Topluluk", etkinlik: "Etkinlik", ssp: "SSP" };

function duyurulariGoster() {
    document.querySelectorAll(".eklenen-kart").forEach(function (kart) {
        kart.remove();
    });

    duyuruListesi.forEach(function (duyuru, sira) {
        let kart = document.createElement("article");
        kart.className = "eklenen-kart";
        kart.dataset.kategori = duyuru.kategori;
            kart.innerHTML ="<p> <button class=\"sil-buton\">Sil</button>" + duyuru.tarih + 
                " · " + kategoriAdi[duyuru.kategori] + "</p>" +
                "<h3>" + duyuru.baslik + "</h3>" +
                "<p>" + duyuru.metin + "</p>";
        document.querySelector("#ssp-katilim").after(kart);

        kart.querySelector(".sil-buton").addEventListener("click", function () {
            duyuruListesi.splice(sira, 1);
            localStorage.setItem("kayitliDuyurular", JSON.stringify(duyuruListesi));
            duyurulariGoster();
        });
    });

    document.querySelector("#duyuru-button .secili").click();
}

if (form) {
    duyurulariGoster();

    form.addEventListener("submit", function (olay) {
        olay.preventDefault();

        let duyuru = {
            baslik: document.querySelector("#duyuru-baslik").value,
            kategori: document.querySelector("#duyuru-kategori").value,
            metin: document.querySelector("#duyuru-metin").value,
            tarih: new Date().toLocaleDateString("tr-TR")
        };
        
        let hatalar = [];
        if (duyuru.baslik.trim() === "") hatalar.push("Başlık boş olamaz.");
        if (duyuru.kategori === "") hatalar.push("Kategori seçin.");
        if (duyuru.metin.trim() === "") hatalar.push("Metin boş olamaz.");

        if (hatalar.length > 0) {
            alert(hatalar.join("\n"));
            return;
        }

        duyuruListesi.push(duyuru);
        localStorage.setItem("kayitliDuyurular", JSON.stringify(duyuruListesi));

        form.reset();
        duyurulariGoster();
    });
}

//DUYURU FİLTRESİ
let filtreButonlari = document.querySelectorAll("#duyuru-button button");

filtreButonlari.forEach(function (filtreButonu) {
    filtreButonu.addEventListener("click", function () {
        let secilen = filtreButonu.dataset.kategori;

        filtreButonlari.forEach(function (digerButon) {
            digerButon.classList.remove("secili");
        });
        filtreButonu.classList.add("secili");

        document.querySelectorAll("#duyurular article").forEach(function (duyuru) {
            if (secilen === "tumu" || duyuru.dataset.kategori === secilen) {
                duyuru.style.display = "";
            } else {
                duyuru.style.display = "none";
            }
        });
    });
});

//İLETİŞİM FORMU DOĞRULAMA
let iletisimFormu = document.querySelector("#iletisim-formu");

if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();

        let ad = document.querySelector("#name-surname").value.trim();
        let eposta = document.querySelector("#e-posta").value.trim();
        let konu = document.querySelector("#mesaj-turu").value;
        let mesaj = document.querySelector("#mesaj").value.trim();

        let hatalar = [];
        if (ad === "") hatalar.push("Ad - Soyad boş olamaz.");
        if (!eposta.includes("@") || !eposta.includes(".")) hatalar.push("Geçerli bir e-posta adresi girin.");
        if (konu === "") hatalar.push("Konu başlığı seçin.");
        if (mesaj.length < 10) hatalar.push("Mesaj en az 10 karakter olmalı.");

        if (hatalar.length > 0) {
            alert(hatalar.join("\n"));
            return;
        }

        alert("Mesajınız alındı, teşekkürler!");
        iletisimFormu.reset();
    });
}