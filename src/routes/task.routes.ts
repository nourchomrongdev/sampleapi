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

export default router;

