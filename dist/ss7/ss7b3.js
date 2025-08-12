"use strict";
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Name: ${this.name}`);
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        console.log("meo meo");
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        console.log("gau gau");
    }
}
const dog = new Dog("husky");
dog.printName();
dog.makeNoise();
const cat = new Cat("mun");
cat.printName();
cat.makeNoise();
