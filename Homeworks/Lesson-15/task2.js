"use strict";
class Car {
    brand = "Toyota";
    tankCapacity = 50;
    fuel = 21;
    seats = 4;
    passengers = 1;
    refuel(liters) {
        this.fuel = this.fuel + liters;
        if (this.fuel > this.tankCapacity) {
            alert(`Бак повний, зайві ${this.fuel - this.tankCapacity} л.`);
            this.fuel = this.tankCapacity;
        }
        return this.fuel;
    }
    getPassengerCount() {
        alert(`Зараз в машині ${this.passengers} пассажира/-ів`);
        return this.passengers;
    }
    addPassengers(count) {
        this.passengers = this.passengers + count;
        if (this.passengers > this.seats) {
            alert(`Місця зайняті, зайві ${this.passengers - this.seats} пасажира/-рів`);
            this.passengers = this.seats;
        }
        return this.passengers;
    }
    removePassengers(count) {
        let previousPassengers = this.passengers;
        this.passengers = this.passengers - count;
        if (this.passengers < 0) {
            alert(`В машині було всього ${previousPassengers} пасажира/-рів, ${count} вийти не може, нікого не залишилося`);
            this.passengers = 0;
        }
        else {
            alert(`В машині залишилося ${this.passengers} пасажира/-рів`);
        }
        return this.passengers;
    }
}
let myCar = new Car();
