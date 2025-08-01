import express from 'express';
import weatherRoutes from './routes/weatherRoutes.js';
import redis from 'redis';
import dotenv from 'dotenv';
const app = express();
app.use(express.json());

app.use('/api', weatherRoutes);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});