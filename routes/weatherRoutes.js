import express from 'express';
import getCityCoordinates from '../controllers/weather.js';
const router = express.Router();
router.get('/weather/:city', getCityCoordinates);

export default router;