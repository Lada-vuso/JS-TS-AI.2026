function updateValues(changedIndex: number) {
    let changedInput = document.getElementById("value" + changedIndex) as HTMLInputElement
    let changedValue = Number(changedInput.value)

    if (changedInput.value === "") {
        return
    }

    for (let i = 1; i <= 5; i++) {
        let input = document.getElementById("value" + i) as HTMLInputElement   //знайшли значення поля
        let value = changedValue - changedIndex + i                            //порахували значення і-того поля
        input.value = String(value)                                            //записали те значення в і-те поле
    }
}