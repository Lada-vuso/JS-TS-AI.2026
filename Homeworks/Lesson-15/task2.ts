class Car {
    brand: string = "Toyota";
    tankCapacity: number = 50;
    fuel: number = 21;
    seats: number = 4;
    passengers: number = 1;

    refuel(liters: number) {
        this.fuel = this.fuel + liters
        if (this.fuel > this.tankCapacity) {
            alert (`Бак повний, зайві ${this.fuel - this.tankCapacity} л.`)
            this.fuel = this.tankCapacity            
        }
        return this.fuel
    }

    getPassengerCount() {
        alert (`Зараз в машині ${this.passengers} пассажира/-ів`)
        return this.passengers
    }

    addPassengers(count: number) {
        this.passengers = this.passengers + count 
        if (this.passengers > this.seats) {
            alert (`Місця зайняті, зайві ${this.passengers - this.seats} пасажира/-рів`)
            this.passengers = this.seats
        }
        return this.passengers
    }

    removePassengers(count: number) {
        let previousPassengers = this.passengers
        this.passengers = this.passengers - count        
        if (this.passengers < 0) {
            alert (`В машині було всього ${previousPassengers} пасажира/-рів, ${count} вийти не може, нікого не залишилося`)
            this.passengers = 0
        } else {
            alert (`В машині залишилося ${this.passengers} пасажира/-рів`)
        }
        return this.passengers
    }
}

let myCar = new Car()


