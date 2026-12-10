/* Наплічник<br>
                Клас із полями #weight і #items. Дозвольте додавати предмети, якщо вага не перевищує 10 кг. */

class Backpack {
    #weight: number = 0
    #items: { name: string, weight: number }[] = []

    addItem(name: string, weight: number) {
        if (weight <= 0) {
            alert (`Щось пішло не так і речі поніс хтось інший`)
            return 
        }
        if (this.#weight + weight <= 10) {
            this.#items.push({name, weight})
            this.#weight += weight
        } else {
            alert (`Предмет ${name} не поміститься`)
        }            
    }

    toString(): string {
        let itemsText = this.#items.map (item => `${item.name} - ${item.weight} кг.`).join('\n')
        return `${itemsText} 
                Загальна вага: ${this.#weight}`
    }
}

let myBackpack = new Backpack()