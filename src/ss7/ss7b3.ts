abstract class Animal {
    name: string;
    constructor(name: string){
        this.name=name
    }
    abstract makeNoise(): void;
    printName(){
        console.log(`Name: ${this.name}`);
    }
}

class Cat extends Animal {
    constructor (name: string){
        super(name)
    }
    makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    constructor (name: string){
        super(name)
    }
    makeNoise(): void {
        console.log("gau gau");
    }
}

const dog = new Dog("husky");
dog.printName();
dog.makeNoise();

const cat = new Cat("mun");
cat.printName();
cat.makeNoise();