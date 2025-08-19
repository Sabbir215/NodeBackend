import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import router from './routes/index.api.js';
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

// Importing Routes
app.use('/api/v1', router);

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error("Error from app: ", err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        error: err.message
    });
});



export default app;
