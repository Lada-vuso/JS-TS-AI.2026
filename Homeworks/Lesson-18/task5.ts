function createRandomTable() {
    let rowCount = document.getElementById("rowCount") as HTMLInputElement
    let row = Number(rowCount.value)

    let columnCount = document.getElementById("columnCount") as HTMLInputElement
    let column = Number(columnCount.value)

    if (rowCount.value === "" || columnCount.value === "") {
        alert("Введіть обидва числа")
        return
    }

    if (row <= 0 || column <= 0) {
        alert("Введіть числа більше 0")
        return
    }

    if (!Number.isInteger(row) || !Number.isInteger(column)) {
        alert("Введіть цілі числа")
        return
    }

    if (row > 50 || column > 50) {
        alert("Скромніше трохи з розміром, до 50 включно")
        return
    }



    let table = document.createElement("table")

    let container = document.getElementById("tableContainer") as HTMLDivElement
    container.replaceChildren()

    for (let i = 0; i < row; i++) {
        let tr = document.createElement("tr")
        for (let j = 0; j < column; j++) {
            let td = document.createElement("td")
            let randomNumber = Math.floor (Math.random()*100) + 1
            td.textContent = String(randomNumber)
            tr.appendChild(td)         
        }
        table.appendChild(tr)
    }
    container.appendChild(table)
}