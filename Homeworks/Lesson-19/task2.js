"use strict";
function updateValues(changedIndex) {
    let changedInput = document.getElementById("value" + changedIndex);
    let changedValue = Number(changedInput.value);
    if (changedInput.value === "") {
        return;
    }
    for (let i = 1; i <= 5; i++) {
        let input = document.getElementById("value" + i); //знайшли значення поля
        let value = changedValue - changedIndex + i; //порахували значення і-того поля
        input.value = String(value); //записали те значення в і-те поле
    }
}
