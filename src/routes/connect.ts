import express from 'express'
import pool from '../config/database.js'

const router = express.Router()

router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()')

        return res.status(200).json({
            success: true,
            message: 'Database connected successfully!',
            time: result.rows[0].now
        })

    } catch (error: unknown) {
        console.error('Database Error:', error)

        const message = error instanceof Error
            ? error.message
            : 'Unknown database error'

        return res.status(500).json({
            success: false,
            message
        })
    }
})

export default router