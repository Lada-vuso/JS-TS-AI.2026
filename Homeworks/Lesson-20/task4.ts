let buttonClickCount = 0
let inputClickCount = 0

function countButtonClick() {
    buttonClickCount++
    let buttonClicks = document.getElementById("buttonClicks") as HTMLSpanElement
    buttonClicks.textContent = String(buttonClickCount)
}

function countInputClick() {
    inputClickCount++
    let inputClicks = document.getElementById("inputClicks") as HTMLSpanElement
    inputClicks.textContent = String(inputClickCount)
}
