class Employee {
    constructor(
        public name: string,
        protected company: string,
        private phone: string,
    ){}
    prinInfo(): void{
        console.log(`Name: ${this.name} - Company: ${this.company} - Phone: ${this.phone}`);
    }
}

class Manager extends Employee {
    public teamSize: string;
    constructor (name: string, company: string, phone: string, teamSize: string){
        super(name, company, phone)
        this.teamSize = teamSize;
    }
}

const emp = new Employee ("Nguyễn Văn A", "Kế toán", "0987654321")
emp.prinInfo();