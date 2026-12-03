
const mahsulotlar = [
    {
        id: 1,
        nomi: "Osh",
        kategoriya: "milliy taomlar",
        narx: 30000,
        mavjud: true,
        rasm: "rasmlar/Без названия.jpg",
        teglar: ["osh", "guruch", "milliy"]
    },
    {
        id: 2,
        nomi: "Somsa",
        kategoriya: "pishiriqlar",
        narx: 8000,
        mavjud: true,
        rasm: "rasmlar/Без названия (1).jpg",
        teglar: ["somsa", "go'sht", "xamir"]
    },
    {
        id: 3,
        nomi: "Mastava",
        kategoriya: "sho'rvalar",
        narx: 25000,
        mavjud: true,
        rasm: "rasmlar/Без названия (2).jpg",
        teglar: ["mastava", "sho'rva"]
    },
    {
        id: 4,
        nomi: "Shivit oshi",
        kategoriya: "milliy taomlar",
        narx: 28000,
        mavjud: true,
        rasm: "rasmlar/Без названия (3).jpg",
        teglar: ["xorazm", "shivit", "milliy"]
    },
    {
        id: 5,
        nomi: "Ko'k choy",
        kategoriya: "ichimliklar",
        narx: 5000,
        mavjud: true,
        rasm: "rasmlar/images.jpg",
        teglar: ["choy", "ichimlik"]
    },
    {
        id: 6,
        nomi: "Chuchvara",
        kategoriya: "milliy taomlar",
        narx: 30000,
        mavjud: true,
        rasm: "rasmlar/Без названия (2).jpg",
        teglar: ["chuchvara", "xamir"]
    },
    {
        id: 7,
        nomi: "Mol go'shti kabobi",
        kategoriya: "kaboblar",
        narx: 25000,
        mavjud: true,
        rasm: "rasmlar/Без названия.jpg",
        teglar: ["kabob", "mol go'shti"]
    },
    {
        id: 8,
        nomi: "Tovuq kabobi",
        kategoriya: "kaboblar",
        narx: 22000,
        mavjud: true,
        rasm: "rasmlar/Без названия.jpg",
        teglar: ["kabob", "tovuq"]
    },
    {
        id: 9,
        nomi: "Lag'mon",
        kategoriya: "milliy taomlar",
        narx: 30000,
        mavjud: true,
        rasm: "rasmlar/Без названия (3).jpg",
        teglar: ["lag'mon", "xamir"]
    },
    {
        id: 10,
        nomi: "Norin",
        kategoriya: "milliy taomlar",
        narx: 32000,
        mavjud: false,
        rasm: "rasmlar/Без названия.jpg",
        teglar: ["norin", "milliy"]
    }
];

const taomNomlari = mahsulotlar.map(taom => taom.nomi);


const mavjudTaomlar = mahsulotlar.filter(
    taom => taom.mavjud === true
);


const jamiNarx = mahsulotlar.reduce(
    (sum, taom) => sum + taom.narx, 0
);


const narxBoyicha = [...mahsulotlar].sort(
    (a, b) => a.narx - b.narx
);

const engQimmatNarx = Math.max(...mahsulotlar.map(taom => taom.narx));

const engQimmat = mahsulotlar.find(
    taom => taom.narx === engQimmatNarx
);

const engArzon = mahsulotlar.find(
    taom => taom.narx === Math.min(...mahsulotlar.map(taom => taom.narx))
);

const jamiTaomlar = mahsulotlar.length;

const ortachaNarx = jamiNarx / jamiTaomlar;

