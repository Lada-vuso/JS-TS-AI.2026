class Person {
    name: string
    age: number
    address: string

    constructor(name: string, age: number, address: string) {
        this.name = name
        this.age = age
        this.address = address
    }

    toString(): string {
        return this.name + ", " + this.age + ", " + this.address
    }

    getBirthYear(): number {
        let date = new Date()        
        let yearOfBirth = date.getFullYear() - this.age
        return yearOfBirth
    }
}

class Worker1 extends Person {
    position: string
    salary: number
    taxPercent: number

    constructor(name: string, age: number,address: string,
                position: string, salary: number, taxPercent: number) {
        super(name, age, address)
        this.position = position
        this.salary = salary
        this.taxPercent = taxPercent
        }
        
    getAnnualSalary(): number {
        return this.salary * 12
    }

    getAnnualTax(): number {
        return this.getAnnualSalary() * this.taxPercent / 100
    }

    toString(): string {
        return super.toString() + ", " + this.position +
        ", " + this.salary + ", " + this.taxPercent + "%"
    }
}


function runTask0() {
    let worker = new Worker1("Іван", 30, "Київ", "Менеджер", 30000, 20)

    console.log(worker.toString())
    console.log(worker.getBirthYear())
    console.log(worker.getAnnualSalary())
    console.log(worker.getAnnualTax())
}
