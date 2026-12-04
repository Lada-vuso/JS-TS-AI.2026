class MultChecker {
    number: number
    correctAnswers: number = 0
    wrongAnswers: number = 0
    correctAnswer: number = 0

    constructor(number: number) {
        this.number = number
    }

    generateExample() {
        let secondNumber = Math.floor(Math.random() * 10) + 1
        this.correctAnswer = this.number * secondNumber
        alert(`${this.number} × ${secondNumber} = ?`)
    }

    checkAnswer() {
        let userAnswer = Number(prompt("Введіть відповідь"))
        if (userAnswer === this.correctAnswer) {
            alert(`Вірно!`)
            this.correctAnswers++
        } else {
            alert(`Помилився((`)
            this.wrongAnswers++
        }
        this.render()
    }

    render() {
        alert(`Правильних відповідей ${this.correctAnswers}
            Неправильних відповідей ${this.wrongAnswers}`)
    }
}

let checker = new MultChecker(7)

function runTask3() {
    checker.generateExample()
    checker.checkAnswer()
}