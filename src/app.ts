import 'dotenv/config';
import express from 'express';
import corsMiddleware from './config/cors.js';
import studentRoutes from './routes/student.routes.js';
import connectRoutes from './routes/connect.js';
import taskRoutes from './routes/task.routes.js';

const app = express();

app.use(corsMiddleware);
app.use(express.json());


// API routes
app.use('/api/students', studentRoutes);
app.use('/api/student/add', studentRoutes);
app.use('/api/student/update', studentRoutes);
app.use('/api/student/delete', studentRoutes);
app.use('/api/student/generate-code', studentRoutes);
app.use('/api/student/search', studentRoutes);

app.use('/api/tasks', taskRoutes);
app.use('/api/tasks/total', taskRoutes);
app.use('/api/tasks/add', taskRoutes);
app.use('/api/tasks/delete/', taskRoutes);
app.use('/api/connect', connectRoutes);


app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'OCS Study API is running!'
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found`
    });
});

export default app;