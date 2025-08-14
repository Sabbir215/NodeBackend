import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

// Importing Routes
app.use('api/v1', (await import('./routes/index.api.js')).router);
