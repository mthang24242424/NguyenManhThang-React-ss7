"use strict";
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    speedUp(velocity) {
        this.speed += velocity;
    }
    slowDown(velocity) {
        this.speed -= velocity;
        if (this.speed < 0)
            this.speed = 0;
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại ${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Name: ${this.name}, Tốc độ: ${this.speed}, ID: ${this.id}, Số bánh: ${this.gear}`);
    }
}
const bicycle = new Bicycle("Xe máy", 60, 1, 2);
bicycle.speedUp(20);
bicycle.slowDown(5);
bicycle.showSpeed();
bicycle.showInfo();
