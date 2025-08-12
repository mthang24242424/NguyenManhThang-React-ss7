abstract class CAcount {
    constructor (
        public accountNumber: string,
        protected balance: number,
        protected history: string[],
        protected status: string
    ){}
    abstract deposit(money: number): void;
    abstract withdraw(money: number): void;
    showHistory():void{
        this.history.forEach(h => console.log(h));
    }
}
class SavingAccount extends CAcount {
    protected interestRate: number;
    constructor (accountNumber: string,
        balance: number,
        history: string[],
        status: string,
        interestRate: number
    ){
        super(accountNumber,balance,history,status);
        this.interestRate = interestRate;
    }
    deposit(money: number): void {
        this.balance += money;
        console.log(`Nạp thành công ${money} vào tài khoản`);
        this.history.push(`+${money}`);
    }
    withdraw(money: number): void {
        if (this.balance > 0 && money <= this.balance) {
            this.balance -= money;
            console.log(`Rút thành công ${money} từ tài khoản`);
            this.history.push(`-${money}`);
        }else{
            console.log("Số dư ko đủ");
        }
    }
}

class CheckingAccount extends CAcount {
    protected overdraftLimit: number;
    constructor (accountNumber: string,
        balance: number,
        history: string[],
        status: string,
        overdraftLimit: number
    ){
        super(accountNumber,balance,history,status);
        this.overdraftLimit = overdraftLimit;
    }
    deposit(money: number): void {
        this.balance += money;
        console.log(`Nạp thành công ${money} vào tài khoản`);
        this.history.push(`+${money}`);
    }
    withdraw(money: number): void {
        if (this.balance > (0 - this.overdraftLimit) && money <= (this.balance + this.overdraftLimit)) {
            this.balance -= money;
            console.log(`Rút thành công ${money} từ tài khoản`);
            this.history.push(`-${money}`);
        }else{
            console.log("Số dư ko đủ");
        }
    }
}
const bank1 = new SavingAccount("bank1",850,[],"active",0.1);
bank1.deposit(400);
bank1.withdraw(720);
bank1.withdraw(600);
bank1.showHistory();

const bank2 = new CheckingAccount("bank2",300,[],"active",500);
bank2.withdraw(799)
bank2.withdraw(2)
bank2.showHistory();