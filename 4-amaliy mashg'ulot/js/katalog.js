
const konteyner = document.getElementById("taomlar");
const qidiruv = document.getElementById("qidiruv");
const kategoriya = document.getElementById("kategoriya");
const saralash = document.getElementById("saralash");
const soni = document.getElementById("soni");
const xabar = document.getElementById("xabar");

const jami = document.getElementById("jami");
const ortacha = document.getElementById("ortacha");
const engQimmatElement = document.getElementById("eng-qimmat");

jami.textContent = mahsulotlar.length;

const jamiNarxKatalog = mahsulotlar.reduce(
    (sum, taom) => sum + taom.narx, 0
);

ortacha.textContent = Math.round(jamiNarxKatalog / mahsulotlar.length).toLocaleString("uz-UZ");

const engQimmatTaom = mahsulotlar.reduce(
    (max, taom) => taom.narx > max.narx ? taom : max
);

engQimmatElement.textContent = engQimmatTaom.nomi;

function chiqar(royxat) {
    konteyner.innerHTML = "";

    soni.textContent = royxat.length;

    xabar.textContent = "";

    if (royxat.length === 0) {
        xabar.textContent = "Hech narsa topilmadi";
        return;
    }

    royxat.forEach(taom => {
        const karta = document.createElement("article");
        karta.className = "taom-kartasi";
        karta.dataset.id = taom.id;

        const rasm = document.createElement("img");
        rasm.src = taom.rasm;
        rasm.alt = taom.nomi;

        const nom = document.createElement("h3");
        nom.textContent = taom.nomi;

        const narx = document.createElement("p");
        narx.textContent = taom.narx.toLocaleString("uz-UZ") + " so'm";

        const holat = document.createElement("p");
        holat.textContent = taom.mavjud ? "Mavjud" : "Mavjud emas";

        const tugma = document.createElement("button");
        tugma.textContent = "Batafsil";
        tugma.type = "button";
        tugma.dataset.action = "batafsil";

        karta.append(rasm, nom, narx, holat, tugma);

        konteyner.append(karta);
    });
}

function yangila() {
    let natija = mahsulotlar.filter(taom => {
        return taom.nomi.toLowerCase().includes(
            qidiruv.value.toLowerCase()
        );
    });

    if (kategoriya.value !== "barchasi") {
        natija = natija.filter(
            taom => taom.kategoriya === kategoriya.value
        );
    }

    if (saralash.value === "arzon") {
        natija.sort((a, b) => a.narx - b.narx);
    }

    if (saralash.value === "qimmat") {
        natija.sort((a, b) => b.narx - a.narx);
    }

    if (saralash.value === "nom") {
        natija.sort((a, b) => a.nomi.localeCompare(b.nomi));
    }

    chiqar(natija);
}

qidiruv.addEventListener("input", yangila);
kategoriya.addEventListener("change", yangila);
saralash.addEventListener("change", yangila);

chiqar(mahsulotlar);

konteyner.addEventListener("click", function(e) {
    const tugma = e.target.closest('[data-action="batafsil"]');

    if (!tugma) return;

    const karta = tugma.closest(".taom-kartasi");
    const id = Number(karta.dataset.id);

    const tanlangan = mahsulotlar.find(taom => taom.id === id);

    if (tanlangan) {
        modalOchish(tanlangan);
    }
});
