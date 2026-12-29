//Задача 1 Виводити на екран скільки хвилин користувач вже на сайті
let startTime = new Date()
function showMinutesOnSite()  {
    let currentTime = new Date()
    let elapsedTime = currentTime.getTime() - startTime.getTime()
    /* let minutes = Math.floor(elapsedTime / 60000) */          // для цілих хвилин
    let minutes = (elapsedTime / 60000).toFixed(2)               // для наглядності

    let minutesOnSite = document.getElementById("minutesOnSite") as HTMLSpanElement
    minutesOnSite.textContent = String(minutes)
}
setInterval(showMinutesOnSite, 100)



//Задача 2. Вводимо час початку процедури (процедура триває 30хв). Визначити, чи процедура ще триває. 
function checkProcedure(){
    let procedureDuration = 30
    let procedureStart = document.getElementById("procedureStart") as HTMLInputElement
    let procedureStartValue = procedureStart.value

    if (procedureStart.value === "") {
        alert("Введіть час")
        return
    }

    let timeParts = procedureStartValue.split(":")
    let startHours = Number(timeParts[0])
    let startMinutes = Number(timeParts[1])
    let startTotalMinutes = startHours * 60 + startMinutes

    let now = new Date()
    let currentTotalMinutes = now.getHours() * 60 + now.getMinutes()

    let procedureResult = document.getElementById("procedureResult") as HTMLParagraphElement

    if (currentTotalMinutes >= startTotalMinutes && 
        currentTotalMinutes < startTotalMinutes + procedureDuration) {
        procedureResult.textContent = "Процедура ще триває"
        return
    } else if (currentTotalMinutes < startTotalMinutes){
        procedureResult.textContent = "Процедура ще не почалася"
        return
    } else {
        procedureResult.textContent = "Процедура вже закінчилася((("
        return
    }

}



//Задача 3 Визначити скільки залишилось до кінця робочого дня (до 17.00)
function showTimeUntilEnd() {
    let now = new Date()
    let hours = now.getHours()
    let minutes = now.getMinutes()

    let minutesUntilEnd = 17 * 60 - (hours * 60 + minutes)

    let timeUntilEnd = document.getElementById("timeUntilEnd") as HTMLParagraphElement

    if (minutesUntilEnd <= 0) {        
        timeUntilEnd.textContent = "Робочий день завершено"
        return
    }

    let hoursUntilEnd = Math.floor (minutesUntilEnd / 60)
    
    let remainingMinutes = minutesUntilEnd % 60

    let resultTime = `${hoursUntilEnd} : ${remainingMinutes}`

    timeUntilEnd.textContent = resultTime
}



//Задача 4. Створити функцію, яка дозволяє визначити, 
// чи знаходиться вказана дата і час у межах поточного тижня 
// (від понеділка 0 год, 0хв, до неділі 23год.59хв)

function checkCurrentWeek() {
    let checkDate = document.getElementById("checkDate") as HTMLInputElement
    let checkDateValue = checkDate.value

    if (checkDate.value === "") {
        alert("Введіть дату")
        return
    }

    let checkDateInDate = new Date(checkDateValue)
    let today = new Date()
    let dayOfWeekToday = today.getDay()

    let daysSinceMonday = dayOfWeekToday - 1

    if (daysSinceMonday === -1) {
        daysSinceMonday = 6
    }

    let monday = new Date(today)
    monday.setDate(monday.getDate() - daysSinceMonday)
    monday.setHours(0, 0, 0, 0)

    let sunday = new Date(monday)
    sunday.setDate(sunday.getDate() +6)
    sunday.setHours(23, 59, 59, 999)

    let weekResult = document.getElementById("weekResult") as HTMLParagraphElement

    if (checkDateInDate >= monday && checkDateInDate <= sunday) {
        weekResult.textContent = "Вказана дата і час в межах поточного тижня"
        return
    } else if (checkDateInDate < monday) {
        weekResult.textContent = "Вказана дата раніше поточного тижня"
        return
    } else {
        weekResult.textContent = "Вказана дата пізніше поточного тижня"
        return
    }    
}



//Задача 5. При заході на сайт вітати користувача або відображати повідомлення про те,  
// скільки хвилин залишилось до початку робочого дня (початок о 8.00).

function showTimeUntilBegin() {
    let now = new Date()
    let hours = now.getHours()
    let minutes = now.getMinutes()

    let minutesUntilBegin = 8 * 60 - (hours * 60 + minutes)

    let endWorkDay = new Date()
    endWorkDay.setHours(18, 0, 0, 0)

    let timeUntilBegin = document.getElementById("timeUntilBegin") as HTMLParagraphElement

    if (now.getTime() >= endWorkDay.getTime()) {
        timeUntilBegin.textContent = "Робочий день уже закінчився"
    } else if (minutesUntilBegin <= 0) {
        timeUntilBegin.textContent = "Вітаємо! Робочий день уже розпочався"
    } else {
        timeUntilBegin.textContent = `До початку робочого дня залишилося ${minutesUntilBegin} хв.`
    }
}

showTimeUntilBegin()




//Задача 6. Вивести скільки зараз годин у Лондоні, Парижі, Сіднеї.

function showWorldTime() {
    let now = new Date()

    let timeFormatterLondon = new Intl.DateTimeFormat("uk-UA", {
        timeZone: "Europe/London",
        hour: "2-digit",
        minute: "2-digit"
    })
    let londonTime = timeFormatterLondon.format(now)

    let londonTimeText = document.getElementById("londonTime") as HTMLSpanElement
    londonTimeText.textContent = londonTime

    let timeFormatterParis = new Intl.DateTimeFormat("uk-UA", {
        timeZone: "Europe/Paris",
        hour: "2-digit",
        minute: "2-digit"
    })
    let parisTime = timeFormatterParis.format(now)

    let parisTimeText = document.getElementById("parisTime") as HTMLSpanElement
    parisTimeText.textContent = parisTime


    let timeFormatterSydney = new Intl.DateTimeFormat("uk-UA", {
        timeZone: "Australia/Sydney",
        hour: "2-digit",
        minute: "2-digit"
    })
    let sydneyTime = timeFormatterSydney.format(now)

    let sydneyTimeText = document.getElementById("sydneyTime") as HTMLSpanElement
    sydneyTimeText.textContent = sydneyTime  
}




//Задача 7. Дано список студентів (ім’я і дата народження: у формі тексту (день.місяць.рік). 
// Знайти найстаршого студента

function findOldestStudent() {
    let students = [
        { name: "Іван", birthDate: "12.03.2005" },
        { name: "Олена", birthDate: "24.09.2004" },
        { name: "Марія", birthDate: "17.07.2003" },
        { name: "Петро", birthDate: "03.01.2006" }        
    ]

    let oldestStudent = students[0]
    let oldestTime = Infinity

    for (let i = 0; i < students.length; i++) {
        let dateParts = students[i].birthDate.split(".")
        let dateInDate = new Date(Number(dateParts[2]), Number(dateParts[1])-1, Number(dateParts[0]))

        let milliseconds = dateInDate.getTime()

        if (milliseconds < oldestTime) {
            oldestTime = milliseconds
            oldestStudent = students[i]
        }
    }
    let oldestStudentResult = document.getElementById("oldestStudentResult") as HTMLParagraphElement
    oldestStudentResult.textContent = `Найстарший студент - це ${oldestStudent.name}`
}



//Задача 8. Визначити скільки пройшло секунд після заходу на сайт перш ніж користувач зробив рух мишкою.

let mouseStartTime = new Date()

function showFirstMouseMoveTime() {
    let firstMoveTime = new Date()
    let elapsedTime = firstMoveTime.getTime() - mouseStartTime.getTime()
    let seconds = Math.floor(elapsedTime / 1000)

    let mouseMoveResult = document.getElementById("mouseMoveResult") as HTMLParagraphElement
    mouseMoveResult.textContent = `До першого руху мишкою минуло ${seconds} секунд`
}

document.addEventListener("mousemove", showFirstMouseMoveTime, { once: true })
    


//Задача  9. Користувачка планувала оформила дектретну відпустку на 200 днів 
// (дата початку відпустки вводиться). Визначити чи відпустка вже триває і чи не закінчилась.
function checkLeave() {
    let leaveStart = document.getElementById("leaveStart") as HTMLInputElement
    let leaveStartValue = leaveStart.value

    if (leaveStart.value === "") {
        alert("Введіть дату")
        return
    }

    let startDate = new Date(leaveStartValue)

    let endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + 200)

    let today = new Date()

    let leaveResult = document.getElementById("leaveResult") as HTMLParagraphElement


    if (today >= startDate && today < endDate) {
        leaveResult.textContent = "Відпустка ще триває"
        return
    } else if (today < startDate) {
        leaveResult.textContent = "Відпустка ще не почалася"
        return
    } else {
        leaveResult.textContent = "Відпустка вже закінчилася"
        return
    }
}




//Задача 10 . Дано дата виробництва йогурта (вводимо рік, місяць, день) та кількість днів придатності. 
// Визначити чи є він придатним на даний момент.
function checkYogurt() {
    let productionDate = document.getElementById("productionDate") as HTMLInputElement
    let productionDateValue = productionDate.value

    let shelfLife = document.getElementById("shelfLife") as HTMLInputElement
    let shelfLifeValue = Number(shelfLife.value)

    if (productionDate.value === "" || shelfLife.value === "") {
        alert("Введіть обидві дати")
        return
    }

    if (!Number.isInteger(shelfLifeValue) || shelfLifeValue <= 0) {
        alert("Введіть додатну цілу кількість днів")
        return
    }

    let startDate = new Date(productionDateValue + "T00:00:00")
    let endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + shelfLifeValue)

    let today = new Date()
    today.setHours(0, 0, 0, 0)

    let yogurtResult = document.getElementById("yogurtResult") as HTMLParagraphElement

    if (today >= startDate && today < endDate) {
        yogurtResult.textContent = "Йогурт можна вживати"
        return
    } else if (today < startDate) {
        yogurtResult.textContent = "Перевір дати. Йогурт ще не випущено?"
        return
    } else {
        yogurtResult.textContent = "Термін придатності вичерпано"
        return
    } 
}



//Задача 12. Сформувати масив з 1000 елементів від 1 до 800. Порівняти час сортування бульбашкою і  вставкою.
function compareSorting() {
    let numbers: number[] = []
    for (let i = 0; i < 1000; i++) {
        numbers.push(Math.floor (Math.random()*800 + 1))
    }

    let numbersBubble = [...numbers]
    let numbersInsertion = [...numbers]

    let startBubble = new Date().getTime()
    bubbleSort(numbersBubble)
    let endBubble = new Date().getTime()
    let bubbleTime = endBubble - startBubble

    let startInsertion = new Date().getTime()
    insertionSort(numbersInsertion)
    let endInsertion = new Date().getTime()
    let insertionTime = endInsertion - startInsertion

    let sortingResult = document.getElementById("sortingResult") as HTMLParagraphElement
    sortingResult.textContent = `сортування бульбашкою зайняло ${bubbleTime}мс., тоді як сортування вставкою зайняло ${insertionTime}мс.`

    console.log(numbersBubble)
    console.log(numbersInsertion)

}

    function bubbleSort(numbers: number[]): void {
        for (let i = 0; i < numbers.length - 1; i++) {
            for (let j = 0; j < numbers.length - 1 - i; j++) {
                if (numbers[j] > numbers[j + 1]) {
                    let x = numbers[j + 1]
                    numbers[j + 1] = numbers[j]
                    numbers[j] = x
                    }
                }
            }
    }

    function insertionSort(numbers: number[]): void {
        for (let i = 1; i < numbers.length; i++) {
            let current = numbers[i]
            let j = i - 1
            while (j >= 0 && numbers[j] > current) {
                numbers[j + 1] = numbers[j]
                j--
            }
            numbers[j + 1] = current
        }
    }







