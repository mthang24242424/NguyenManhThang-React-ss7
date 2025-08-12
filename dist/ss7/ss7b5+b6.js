"use strict";
class Account {
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login() {
        console.log("login của Account");
    }
    logout() {
        if (this.isLogin) {
            console.log("Đăng xuất thành công!");
            this.isLogin = false;
        }
        else {
            console.log("Chưa đăng nhập.");
        }
    }
}
var UserStatus;
(function (UserStatus) {
    UserStatus["ACTIVE"] = "ACTIVE";
    UserStatus["BANNED"] = "BANNED";
})(UserStatus || (UserStatus = {}));
class userAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status === UserStatus.ACTIVE) {
            this.isLogin = true;
            console.log(`Đăng nhập thành công`);
        }
        else if (this.status === UserStatus.BANNED) {
            console.log("Tài khoản đã bị khóa, không thể đăng nhập!");
        }
    }
}
class adminAcc extends Account {
    constructor(id, userName, password, isLogin, role) {
        super(id, userName, password, isLogin, role);
    }
    banUser(userId) {
        userId.status = UserStatus.BANNED;
    }
}
const acc1 = new userAcc(1, "thang", "123456", false, "user", UserStatus.ACTIVE);
acc1.login();
const acc2 = new Account(2, "hacker", "abc", true, "user");
acc2.login();
acc2.logout();
const admin = new adminAcc(0, "nguyen", "admin123", true, "admin");
admin.banUser(acc1);
acc1.login();
