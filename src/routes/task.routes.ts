import { Router } from 'express';
import pool from '../config/database.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                id,
                title,
                due_date,
                category,
                priority,
                completed
            FROM tasks
            ORDER BY id ASC
        `);

        res.json({ success: true, data: result.rows });
    }
    catch (error) {
        console.error('Fetch tasks error:', error);
        res.status(500).json({ error: 'Failed to fetch tasks' });
    }
});

router.get('/total', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT COUNT(*) as total
            FROM tasks
        `);

        res.json({ success: true, data: { total: parseInt(result.rows[0].total) } });
    }
    catch (error) {
        console.error('Fetch tasks total error:', error);
        res.status(500).json({ error: 'Failed to fetch tasks total' });
    }
});

router.post('/add', async (req, res) => {
    try{
        if (!req.body.title || !req.body.due_date || !req.body.category || !req.body.priority) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: title, due_date, category, or priority'
            });
        }
        const{
            title,
            due_date,
            category,
            priority
        } = req.body;

        const result = await pool.query(`
            INSERT INTO tasks (title, due_date, category, priority)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `, [title, due_date, category, priority]);

        res.status(201).json({ success: true, data: result.rows[0] });

    }catch (error) {
        console.error('Add task error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to add task'
        });
    }
});
router.delete('/delete/:id', async (req, res) => {
    try{
        const taskId = req.params.id;

        const result = await pool.query(`
            DELETE FROM tasks
            WHERE id = $1
            RETURNING *
        `, [taskId]);

        res.status(201).json({ success: true, data: result.rows[0] });


    }catch (error) {
        console.error('Delete task error:', error);
        res.status(500).json({ error: 'Failed to delete task' });
    }
});

export default router;

