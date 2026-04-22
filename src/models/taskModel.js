import db from "../config/db.js";

async function getAllByUser() {
    const [rows] = await db.query(
        "SELECT * FROM tasks WHERE user_id =1"
    );
    return rows;
}

async function createTask( title) {
    try {
        const [result] = await db.query(
            "INSERT INTO tasks (user_id, title, priority) VALUES (1,?,'high')", title
        );

        return {
            id: result.insertId,
            title,
        };
    } catch (error) {
        console.log("Create task error", error);
        throw error;
    }


}

async function updateTaskDone(id) {
    try {
        const [result] = await db.query(
            "UPDATE tasks set is_done = 1 where id = ?", [id]
        );
        return "update thành công";
    } catch (error) {
        console.log("Update task error",error);
        throw error;
    }
}

async function deleteTask(id) {
    // cần thêm kiểm tra id
    try {
        const [rows] = await db.query(
            "DELETE FROM tasks WHERE id = ?", [id]
        );

        return "Xóa thành công"
    } catch (error) {
         console.log("Create task error", error);
        throw error;
    }

}

const taskModel = {
    getAllByUser,
    deleteTask,
    createTask,
    updateTaskDone
}

export default taskModel;