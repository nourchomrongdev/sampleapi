import { Router } from 'express';
import pool from '../config/database.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                id,
                public_id,
                student_code,
                english_name,
                khmer_name,
                gender
            FROM students
            ORDER BY id ASC
        `);

        res.json({
            success: true,
            total: result.rowCount,
            data: result.rows
        });

    } catch (error) {
        console.error('Fetch students error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch students'
        });
    }
});
router.post('/add', async (req, res) => {
    try {
        if (!req.body.student_code || !req.body.english_name || !req.body.khmer_name || !req.body.gender) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: student_code, english_name, khmer_name, or gender'
            });
        }
        const {
            student_code,
            english_name,
            khmer_name,
            gender
        } = req.body;

        const result = await pool.query(
            `INSERT INTO public.students
                (student_code, english_name, khmer_name, gender)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                student_code,
                english_name,
                khmer_name || null,
                gender
            ]
        );

        return res.status(201).json({
            success: true,
            message: 'Student added successfully',
            data: result.rows[0]
        });

    } catch (error: unknown) {
        console.error('ADD STUDENT ERROR:', error);

        const message = error instanceof Error
            ? error.message
            : 'Unknown database error';

        return res.status(500).json({
            success: false,
            message: 'Failed to add student',
            error: message
        });
    }
});
router.patch('/update/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { student_code, english_name, khmer_name, gender } = req.body;

        const result = await pool.query(
            `UPDATE public.students
             SET student_code = $1, english_name = $2, khmer_name = $3, gender = $4
             WHERE id = $5
             RETURNING *`,
            [
                student_code,
                english_name,
                khmer_name || null,
                gender,
                id
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        return res.json({
            success: true,
            message: 'Student updated successfully',
            data: result.rows[0]
        });
    } catch (error: unknown) {
        console.error('UPDATE STUDENT ERROR:', error);

        const message = error instanceof Error
            ? error.message
            : 'Unknown database error';

        return res.status(500).json({
            success: false,
            message: 'Failed to update student',
            error: message
        });
    }
});
router.get('/search=:q', async (req, res) => {
    try {
        const { q } = req.params;

        const result = await pool.query(
            `SELECT * FROM public.students
             WHERE english_name ILIKE $1 OR khmer_name ILIKE $1 OR student_code ILIKE $1`,
            [`%${q}%`]
        );

        res.json({
            success: true,
            data: result.rows
        });
    } catch (error: unknown) {
        console.error('SEARCH STUDENT ERROR:', error);

        const message = error instanceof Error
            ? error.message
            : 'Unknown database error';

        return res.status(500).json({
            success: false,
            message: 'Failed to search students',
            error: message
        });
    }
});
router.delete('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM public.students
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        return res.json({
            success: true,
            message: 'Student deleted successfully',
            data: result.rows[0]
        });
    } catch (error: unknown) {
        console.error('DELETE STUDENT ERROR:', error);

        const message = error instanceof Error
            ? error.message
            : 'Unknown database error';

        return res.status(500).json({
            success: false,
            message: 'Failed to delete student',
            error: message
        });
    }
});

router.get('/generate-code', async (_req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                'STU-' || LPAD(
                    nextval('public.student_code_seq')::TEXT,
                    6,
                    '0'
                ) AS student_code
        `)

        res.status(200).json({
            success: true,
            data: result.rows[0]
        })

    } catch (error) {
        console.error('Generate Student Code Error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to generate student code'
        })
    }
})

router.get('/total', async (req, res) => {
    try {
        const result = await pool.query('SELECT COUNT(*) AS total_students FROM students');
        const totalStudents = parseInt(result.rows[0].total_students, 10);



        res.json({
            success: true,
            total: totalStudents
        });
    }
    catch (error) {
        console.error('Fetch total students error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch total students'
        });
    }
});


export default router;