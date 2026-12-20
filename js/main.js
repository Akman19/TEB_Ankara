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

        duyuruListesi.push(duyuru);
        localStorage.setItem("kayitliDuyurular", JSON.stringify(duyuruListesi));

        form.reset();
        duyurulariGoster();
    });
}
