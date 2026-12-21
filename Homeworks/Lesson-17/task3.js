"use strict";
class ServiceCar {
    constructor(driver, brand, plateNumber) {
        this.driver = driver;
        this.brand = brand;
        this.plateNumber = plateNumber;
    }
    static getInstance(driver, brand, plateNumber) {
        if (ServiceCar.instance === null) {
            ServiceCar.instance = new ServiceCar(driver, brand, plateNumber);
        }
        return ServiceCar.instance;
    }
}
ServiceCar.instance = null;
function runTask3() {
    let car1 = ServiceCar.getInstance("Іван", "Toyota", "AB1234");
    let car2 = ServiceCar.getInstance("Петро", "BMW", "CD5678");
    alert(`Це один і той самий автомобіль? ${car1 === car2}
            Марка першого: ${car1.brand}
            Марка другого: ${car2.brand}`);
}
