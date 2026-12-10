/* Банкомат<br>
                Створити клас Bankomat, який моделює роботу банкомата. <br>
                Клас повинен містити поля для зберігання кількості купюр <br>
                кожного із номіналів від 5 до 200 гривень. <br>
                Реалізувати методи знаходження максимальної та мінімальної сум, <br>
                які може видати банкомат, та метод зняття деякої суми.  */ 


class Bankomat {
    #banknotes: {[nominal: string]: number} = {
        5: 10,
        10: 8,
        20: 6,
        50: 4,
        100: 3,
        200: 5
    }

    getMaxAmount(): number {                                    //максимальної
        let sum = 0
        for (let nominal in this.#banknotes) {
            sum += Number(nominal)*this.#banknotes[nominal]
        }
        return sum
    }

    getMinAmount(): number {                                    //мінімальної
        let min = 0

        for (let nominal in this.#banknotes) {
            if (this.#banknotes[nominal] > 0 &&
                (min === 0 || Number(nominal) < min)) {
                    min = Number(nominal)
                }
            }
        return min
    }

    withdraw(amount: number) {                                  //метод зняття деякої суми
        if (amount <= 0) {
            alert("Неправильна сума для зняття грошей")
            return
        }
        if (amount > this.getMaxAmount()) {
            alert("В банкоматі недостатньо грошей")
            return
        }
        let remaining = amount;
        let nominals = [200, 100, 50, 20, 10, 5];

        let selectedNotes: { nominal: number, count: number }[] = []      //зберігаємо підібрані банкноти

        for (let nominal of nominals) {                       
            let neededCount = Math.floor(remaining / nominal)
            let availableCount = this.#banknotes[nominal]
            let count
            if (neededCount >= availableCount) {
                count = availableCount;
            } else {
                count = neededCount;
            }

            if (count > 0) {
                selectedNotes.push({ nominal, count })
            }

            remaining -= count * nominal;                                   
        }

        if (remaining > 0) {
            alert(`Підібрати ${amount} грн. не вдалося`)
            return
        } else {                                                           //remaining === 0
            alert(`Видаємо ${amount} грн.`)
        }

        for (let note of selectedNotes) {                                   //віднімаємо підібрані від вмісту банкомату
            this.#banknotes[note.nominal] -= note.count
        }

        let withdrawText = selectedNotes
            .map(note => `${note.nominal} грн — ${note.count} купюр(а)`)
            .join('\n')
        alert(`Видано ${amount} грн:\n${withdrawText}`)
    }

    toString(): string {
    let banknotesText = ""

    for (let nominal in this.#banknotes) {
        banknotesText += `${nominal} грн — ${this.#banknotes[nominal]} купюр(а) \n`
    }

    return banknotesText + `Усього: ${this.getMaxAmount()} грн`
    } 
}

function withdrawMoney() {
    let amount = Number(prompt("Яку суму хочете зняти?"))
    bankomat.withdraw(amount)
}

let bankomat = new Bankomat()