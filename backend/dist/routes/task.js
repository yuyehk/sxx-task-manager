"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Task_1 = __importDefault(require("../models/Task"));
const router = express_1.default.Router();
// Helper to broadcast to connected clients
const broadcastUpdate = (req, data) => {
    const wss = req.app.get('wss');
    if (wss) {
        wss.clients.forEach(client => {
            if (client.readyState === 1) { // OPEN
                client.send(JSON.stringify(data));
            }
        });
    }
};
// Add Task
router.post('/add', async (req, res) => {
    try {
        const { feishu_open_id, team_id, title, quadrant, due_date } = req.body;
        // In a real app, verify feishu_open_id & team permissions here
        const sync_version = Date.now();
        const newTask = new Task_1.default({
            team_id,
            creator_id: feishu_open_id, // Simplified for demo
            title,
            quadrant: quadrant || 4,
            due_date: due_date || null,
            sync_version
        });
        await newTask.save();
        // Broadcast via WS
        broadcastUpdate(req, { action: 'add', task: newTask });
        res.json({
            code: 200,
            msg: 'success',
            data: { task_id: newTask._id, sync_version }
        });
    }
    catch (error) {
        res.status(500).json({ code: 500, msg: 'Internal server error', error });
    }
});
// Complete Task
router.post('/complete', async (req, res) => {
    try {
        const { feishu_open_id, task_id } = req.body;
        const sync_version = Date.now();
        const task = await Task_1.default.findByIdAndUpdate(task_id, { status: 2, sync_version }, { new: true });
        if (!task)
            return res.status(404).json({ code: 404, msg: 'Task not found' });
        broadcastUpdate(req, { action: 'update', task });
        res.json({
            code: 200,
            msg: 'task completed',
            data: { task_id: task._id, status: 2, sync_version }
        });
    }
    catch (error) {
        res.status(500).json({ code: 500, msg: 'Internal server error', error });
    }
});
// Update Task
router.post('/update', async (req, res) => {
    try {
        const { feishu_open_id, task_id, update_fields } = req.body;
        const sync_version = Date.now();
        const task = await Task_1.default.findByIdAndUpdate(task_id, { ...update_fields, sync_version }, { new: true });
        if (!task)
            return res.status(404).json({ code: 404, msg: 'Task not found' });
        broadcastUpdate(req, { action: 'update', task });
        res.json({
            code: 200,
            msg: 'success',
            data: { sync_version }
        });
    }
    catch (error) {
        res.status(500).json({ code: 500, msg: 'Internal server error', error });
    }
});
// List Tasks
router.post('/list', async (req, res) => {
    try {
        const { feishu_open_id, team_id, filter } = req.body;
        const query = { team_id, is_deleted: false };
        if (filter) {
            if (filter.status !== undefined)
                query.status = filter.status;
            if (filter.quadrant !== undefined)
                query.quadrant = filter.quadrant;
        }
        const tasks = await Task_1.default.find(query);
        res.json({
            code: 200,
            data: {
                total: tasks.length,
                tasks
            }
        });
    }
    catch (error) {
        res.status(500).json({ code: 500, msg: 'Internal server error', error });
    }
});
exports.default = router;
