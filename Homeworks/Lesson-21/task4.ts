function checkGrade() {
    try {
        let monthInput = document.getElementById("month") as HTMLInputElement
        let month = Number(monthInput.value)

        let gradeInput = document.getElementById("grade") as HTMLInputElement
        let grade = Number(gradeInput.value)

        if (monthInput.value === "" || gradeInput.value === "" ||
            Number.isNaN(month) || Number.isNaN(grade)) {
            throw new TypeError("Введіть коректні числові значення")
        }

        if (month < 1 || month > 12 || grade < 1 || grade > 100 ) {
            throw new RangeError("Місяць має бути від 1 до 12, оцінка — від 1 до 100")
        }

        if (!Number.isInteger(month)) {
            throw new RangeError("Місяць має бути цілим числом")
        }

        if (month === 7 || month === 8 ) {
            throw new Error("У липні та серпні канікули")
        }

        let isLastMonth = false

        if (month === 1 || month === 6 ) {
            isLastMonth = true
        }

        let isBadGrade = false

        if (grade <= 30) {
            isBadGrade = true
        }

        if (isBadGrade && isLastMonth) {
            alert("В цьому семестрі виправити оцінку часу немає")
        } else if (isBadGrade && !isLastMonth) {
            alert("Ще є час виправити оцінку")
        } else {
            alert("Оцінка хороша, виправляти не потрібно")
        }

    } catch (error) {
        if (error instanceof Error) {
            alert(error.message)
        }
    }
}
