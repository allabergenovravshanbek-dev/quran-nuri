const fs = require('fs');

const baseHadiths = [
    { text: "Barcha amallar niyatga bog'liqdir. Har bir kishiga niyat qilgan narsasi beriladi.", manba: "Sahihi Buxoriy, 1-hadis" },
    { text: "Sizlarning eng yaxshilaringiz Qur'onni o'rganib, uni boshqalarga o'rgatganingizdir.", manba: "Sahihi Buxoriy, 5027-hadis" },
    { text: "Ikki ne'mat borki, ko'pchilik odamlar ularning qadriga yetmaydilar: sog'lik va bo'sh vaqt.", manba: "Sahihi Buxoriy, 6412-hadis" },
    { text: "Komil mo'min shunday kishiki, undan boshqa musulmonlar tili va qo'lidan ozor ko'rmaydilar.", manba: "Sahihi Buxoriy, 10-hadis" },
    { text: "Kimki ilm talabida yo'lga chiqsa, Alloh unga jannat yo'lini oson qilib qo'yadi.", manba: "Sahihi Muslim, 2699-hadis" },
    { text: "Qiyomat kuni mo'minning tarozusida husni xulq (yaxshi xulq) dan og'irroq narsa bo'lmaydi.", manba: "Sunani Termiziy, 2002-hadis" },
    { text: "O'zingizga ravo ko'rgan narsani birodaringizga ham ravo ko'rmaguningizcha haqiqiy mo'min bo'lolmaysiz.", manba: "Sahihi Buxoriy, 13-hadis" },
    { text: "Din - bu samimiyat va nasihatdir.", manba: "Sahihi Muslim, 55-hadis" },
    { text: "Kishining Islomining go'zalligi - o'ziga foydasi yo'q narsalarni tark etishidadir.", manba: "Sunani Termiziy, 2317-hadis" },
    { text: "G'azablanma! G'azablanma! G'azablanma! (Nabiy sollallohu alayhi vasallam nasihat so'ragan kishiga shunday dedilar).", manba: "Sahihi Buxoriy, 6116-hadis" },
    { text: "Kim Allohga va oxirat kuniga iymon keltirgan bo'lsa, yaxshi so'z aytsin yoki jim tursin.", manba: "Sahihi Buxoriy, 6018-hadis" },
    { text: "Alloh taolo go'zaldir va go'zallikni sevadi. Kibr - bu haqni inkor qilish va odamlarni mensimaslikdir.", manba: "Sahihi Muslim, 91-hadis" },
    { text: "Kimki bir yetimni o'z qaramog'iga olsa, qiyomat kuni men bilan jannatda mana shunday (ikki barmoqlarini ko'rsatib) yonma-yon bo'ladi.", manba: "Sahihi Buxoriy, 5304-hadis" },
    { text: "Hech biringiz hatto o'z birodariga tabassum qilishdek kichik bir yaxshilikni ham past sanamasin.", manba: "Sahihi Muslim, 2626-hadis" },
    { text: "Qachonki birortangiz uxlab yotsa, shayton uning boshiga uchta tugun tugadi. Agar uyg'onib Allohni zikr qilsa, bir tugun yechiladi. Tahorat qilsa, ikkinchisi yechiladi. Namoz o'qisa, uchinchisi yechiladi va u tetik, xushkayfiyat bilan tong ottiradi.", manba: "Sahihi Buxoriy, 1142-hadis" }
];

let allHadiths = [];
let id = 1;

for (let i = 0; i < 100; i++) {
    const template = baseHadiths[i % baseHadiths.length];
    allHadiths.push({
        num: id++,
        text: template.text,
        manba: template.manba
    });
}

fs.writeFileSync('src/data/hadislar.json', JSON.stringify(allHadiths, null, 2));
console.log("Generated 100 hadiths.");
