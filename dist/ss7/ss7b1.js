"use strict";
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    prinInfo() {
        console.log(`Name: ${this.name} - Company: ${this.company} - Phone: ${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
}
const emp = new Employee("Nguyễn Văn A", "Kế toán", "0987654321");
emp.prinInfo();
