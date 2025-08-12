class Account {
    constructor(
        public id: number,
        public userName: string,
        public password: string,
        public isLogin: boolean,
        public role: string
    ){}
    login(){
        console.log("login của Account");
        
    }
    logout(): void {
        if (this.isLogin) {
            console.log("Đăng xuất thành công!");
            this.isLogin = false;
        } else {
            console.log("Chưa đăng nhập.");
        }
    }
}

enum UserStatus {
    ACTIVE = "ACTIVE",
    BANNED = "BANNED"
}

class userAcc extends Account {
    public status: string;
    constructor(
        id: number,
        userName: string,
        password: string,
        isLogin: boolean,
        role: string,
        status: string
    ) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login(): void {
        if (this.status === UserStatus.ACTIVE) {
            this.isLogin = true;
            console.log(`Đăng nhập thành công`);
        } else if (this.status === UserStatus.BANNED) {
            console.log("Tài khoản đã bị khóa, không thể đăng nhập!");
        }
    }
}

class adminAcc extends Account {
    constructor (id: number,
        userName: string,
        password: string,
        isLogin: boolean,
        role: string){
            super(id, userName, password, isLogin, role)
        }
    banUser(userId: userAcc): void{
        userId.status = UserStatus.BANNED;
    }
}
const acc1 = new userAcc(1, "thang", "123456", false, "user", UserStatus.ACTIVE);
acc1.login(); 


const acc2 = new Account(2, "hacker", "abc", true, "user");
acc2.login();
acc2.logout();

const admin = new adminAcc (0, "nguyen", "admin123", true, "admin")
admin.banUser(acc1);
acc1.login();
