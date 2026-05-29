const Task = require("../models/Task");

const getTasks = async () => {
    return await Task.find();
};

const createTask = async (data) => {
    return await Task.create(data);
};

const updateTask = async (id, data) => {
    return await Task.findByIdAndUpdate(id, data, { new: true });
};

const deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id);
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};