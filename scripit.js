
let ismlar = [
    "Salim",
    "Nurmuhhammat",
    "Behruz",
    "sherzot",
    "Musatafo",
    "otabek",
    "Hayrulla",
    "javohir",
    "xurshid"
];

function qidir() {
    let soz = document
        .getElementById("qidiruv")
        .value.toLowerCase().trim();

    let natija = document.getElementById("natija");

    natija.innerHTML = "";

    let topilgan = ismlar.filter(ism =>
        ism.toLowerCase().includes(soz)
    );

    if (topilgan.length === 0) {
        natija.innerHTML = `
            <p class="text-center text-red-500">
                Ism topilmadi!
            </p>
        `;
    } else {
        topilgan.forEach(ism => {
            natija.innerHTML += `
                <div class="bg-blue-100 text-blue-700
                p-3 rounded-xl font-semibold text-center">
                    ${ism}
                </div>
            `;
        });
    }
}

qidir();


document.getElementById("qidiruv")
    .addEventListener("input", qidir);
