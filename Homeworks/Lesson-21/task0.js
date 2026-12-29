"use strict";
class Person {
    constructor(name, age, address) {
        this.name = name;
        this.age = age;
        this.address = address;
    }
    toString() {
        return this.name + ", " + this.age + ", " + this.address;
    }
    getBirthYear() {
        let date = new Date();
        let yearOfBirth = date.getFullYear() - this.age;
        return yearOfBirth;
    }
}
class Worker1 extends Person {
    constructor(name, age, address, position, salary, taxPercent) {
        super(name, age, address);
        this.position = position;
        this.salary = salary;
        this.taxPercent = taxPercent;
    }
    getAnnualSalary() {
        return this.salary * 12;
    }
    getAnnualTax() {
        return this.getAnnualSalary() * this.taxPercent / 100;
    }
    toString() {
        return super.toString() + ", " + this.position +
            ", " + this.salary + ", " + this.taxPercent + "%";
    }
}
function runTask0() {
    let worker = new Worker1("Іван", 30, "Київ", "Менеджер", 30000, 20);
    console.log(worker.toString());
    console.log(worker.getBirthYear());
    console.log(worker.getAnnualSalary());
    console.log(worker.getAnnualTax());
}
