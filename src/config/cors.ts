import cors from 'cors';

const allowedOrigins = [
    process.env.CLIENT_URL || 'http://localhost:5173'
];

const corsOptions: cors.CorsOptions = {
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};

export default cors(corsOptions);