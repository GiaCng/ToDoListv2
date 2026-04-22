import taskModel from "../models/taskModel.js";

async function getTask(req, res) {
    try {
        // console.log("user_id:", req.query.user_id);
        const tasks = await taskModel.getAllByUser();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });

    }
}



// hàm tạo task

async function createTask(req, res) {
    // console.log(req.body.user_id, req.body.title, req.body.priority);
    try {
        const result = await taskModel.createTask(req.body.title);
        res.json(result)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

//hàm update task done
async function updateTaskDone(req, res) {
    try {
        const result = await taskModel.updateTaskDone(req.query.id);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });

    }
}

//hàm xóa task

async function deleteTask(req, res) {
    try {
        console.log(req.body.id);
        const message = await taskModel.deleteTask(req.body.id);
        res.json(message);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }

}

const taskController = {
    getTask,
    createTask,
    deleteTask,
    updateTaskDone
}

export default taskController