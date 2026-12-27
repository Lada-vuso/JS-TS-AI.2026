"use strict";
const EUR_RATE = 50;
const USD_RATE = 43;
function convertCurrency() {
    let summaUah = document.getElementById("uah");
    let uah = Number(summaUah.value);
    if (summaUah.value === "" || uah <= 0) {
        alert("Введіть дійсну суму в грн. для конвертації");
        return;
    }
    let eur = uah / EUR_RATE;
    let usd = uah / USD_RATE;
    let resultEur = document.getElementById("eur");
    resultEur.value = eur.toFixed(2);
    let resultUsd = document.getElementById("usd");
    resultUsd.value = usd.toFixed(2);
}
