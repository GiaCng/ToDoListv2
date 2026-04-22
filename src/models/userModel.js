import db from "../config/db.js";

async function login(email, password) {
    try {
        const [user] = await db.query(
            "select * from users where email = ? and password = ?", [email, password]
        );
        return user;
    } catch (error) {
        console.log("login error:" ,error);
        throw error;
    }
}

async function register(email,username,password) {
    try {
        const [user] = await db.query(
            "insert into users (email, username, password) values (?,?,?)", [email,username,password]
        );
        return "Đăng ký thành công";
    } catch (error) {
        console.log("register error:" ,error);
        throw error;
    }
}

const userModel={
    login,
    register
}

export default userModel;