//Задача 2. Розробити функцію, у яку передають об’єкт (день, місяць, рік). Визначити, який буде рік через N місяців.

let date = {
    day: 3,
    month: 12,
    year: 2026
}

function getYearAfterMonths (date: { day: number; month: number; year: number },
                            monthsToAdd: number) {
    let totalMonths = date.month - 1 + monthsToAdd
    date.year += Math.floor(totalMonths/12)
    date.month = totalMonths % 12 + 1
    return date
}
console.log(getYearAfterMonths({ day: 15, month: 12, year: 2026 }, 3))