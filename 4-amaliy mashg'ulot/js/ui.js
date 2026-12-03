
const modal = document.getElementById("modal");
const modalYopish = document.getElementById("modal-yopish");

function modalOchish(taom) {
    if (!modal) return;

    document.getElementById("modal-rasm").src = taom.rasm;
    document.getElementById("modal-rasm").alt = taom.nomi;
    document.getElementById("modal-nom").textContent = taom.nomi;
    document.getElementById("modal-kategoriya").textContent = "Kategoriya: " + taom.kategoriya;
    document.getElementById("modal-narx").textContent = "Narx: " + taom.narx.toLocaleString("uz-UZ") + " so'm";
    document.getElementById("modal-holat").textContent = taom.mavjud ? "Mavjud" : "Mavjud emas";
    document.getElementById("modal-teglar").textContent = "Teglar: " + taom.teglar.join(", ");

    modal.classList.add("active");
}

function modalniYopish() {
    if (modal) {
        modal.classList.remove("active");
    }
}

if (modal && modalYopish) {
    modalYopish.addEventListener("click", modalniYopish);

    modal.addEventListener("click", function(e) {
        if (e.target === modal) {
            modalniYopish();
        }
    });

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") {
            modalniYopish();
        }
    });
}

const forma = document.getElementById("aloqa-formasi");

if (forma) {
    forma.addEventListener("submit", function(e) {
        e.preventDefault();

        const ism = document.getElementById("ism");
        const email = document.getElementById("email");
        const telefon = document.getElementById("telefon");
        const sana = document.getElementById("sana");
        const vaqt = document.getElementById("vaqt");
        const mehmon = document.getElementById("mehmon");
        const joy = document.getElementById("joy");
        const buyurtma = forma.querySelector('input[name="buyurtma"]:checked');
        const rozilik = document.getElementById("rozilik");

        const bugun = new Date();
        const yil = bugun.getFullYear();
        const oy = String(bugun.getMonth() + 1).padStart(2, "0");
        const kun = String(bugun.getDate()).padStart(2, "0");
        const bugungiSana = `${yil}-${oy}-${kun}`;
        sana.min = bugungiSana;

        const maydonlar = [
            "ism", "email", "telefon",
            "sana", "vaqt", "mehmon",
            "joy", "buyurtma", "rozilik"
        ];

        maydonlar.forEach(id => {
            document.getElementById(id + "-xato").textContent = "";
        });

        document.getElementById("muvaffaqiyat").textContent = "";

        let xatolik = false;

        if (ism.value.trim().length < 3) {
            document.getElementById("ism-xato").textContent =
                "Ism va familiyani to'liq kiriting.";
            xatolik = true;
        }

        const emailTekshir = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailTekshir.test(email.value.trim())) {
            document.getElementById("email-xato").textContent =
                "Email formatini to'g'ri kiriting.";
            xatolik = true;
        }

        const telefonTekshir = /^\+998\d{9}$/;

        if (!telefonTekshir.test(telefon.value.trim())) {
            document.getElementById("telefon-xato").textContent =
                "Telefon +998XXXXXXXXX formatida bo'lishi kerak.";
            xatolik = true;
        }

        if (!sana.value) {
            document.getElementById("sana-xato").textContent =
                "Sanani tanlang.";
            xatolik = true;
        } else if (sana.value < bugungiSana) {
            document.getElementById("sana-xato").textContent =
                "O'tgan sana uchun band qilish mumkin emas.";
            xatolik = true;
        }

        if (!vaqt.value) {
            document.getElementById("vaqt-xato").textContent =
                "Vaqtni tanlang.";
            xatolik = true;
        }

        if (Number(mehmon.value) < 1 || Number(mehmon.value) > 30 || !mehmon.value) {
            document.getElementById("mehmon-xato").textContent =
                "Mehmonlar soni 1 dan 30 gacha bo'lishi kerak.";
            xatolik = true;
        }

        if (!joy.value) {
            document.getElementById("joy-xato").textContent =
                "Joy turini tanlang.";
            xatolik = true;
        }

        if (!buyurtma) {
            document.getElementById("buyurtma-xato").textContent =
                "Buyurtma turini tanlang.";
            xatolik = true;
        }

        if (!rozilik.checked) {
            document.getElementById("rozilik-xato").textContent =
                "Ma'lumotlar to'g'riligini tasdiqlang.";
            xatolik = true;
        }

        if (xatolik) return;

        document.getElementById("muvaffaqiyat").textContent =
            "So'rovingiz muvaffaqiyatli qabul qilindi!";

        forma.reset();
    });
}

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    const saqlanganRejim = localStorage.getItem("theme");

    if (saqlanganRejim === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "Kunduzgi rejim";
    }

    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        const tungiRejim = document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", tungiRejim ? "dark" : "light");

        themeToggle.textContent = tungiRejim
            ? "Kunduzgi rejim"
            : "Tungi rejim";
    });
}
