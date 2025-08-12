class Vehicle {
    constructor (
        protected name: string,
        protected speed: number,
        protected id: number
    ) {}
    speedUp(velocity: number): void {
        this.speed += velocity;
    }
    slowDown(velocity: number): void {
        this.speed -= velocity;
        if (this.speed < 0) this.speed = 0;
    }
    showSpeed(): void {
        console.log(`Tốc độ hiện tại ${this.speed}`);
    }
}

class Bicycle extends Vehicle {
    private gear: number;
    constructor(name: string,speed: number,id: number, gear: number){
        super(name, speed, id)
        this.gear = gear
    }
    showInfo():void{
        console.log(`Name: ${this.name}, Tốc độ: ${this.speed}, ID: ${this.id}, Số bánh: ${this.gear}`);
        
    }
}

const bicycle = new Bicycle("Xe máy", 60, 1, 2);
bicycle.speedUp(20);
bicycle.slowDown(5);
bicycle.showSpeed();
bicycle.showInfo();
