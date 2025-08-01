import express from 'express';
import redis from 'redis';
import dotenv from 'dotenv';
dotenv.config();

const client = redis.createClient({
   username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: 'redis-15610.c10.us-east-1-4.ec2.redns.redis-cloud.com',
        port: 15610
    }
});


client.on('error', (err) => { console.log("Cache Eror", err)});
client.on('connect', () => console.log('Redis Client Connected'));

await client.connect();
const getCityCoordinates = async (req, res) => {
  
    try {
        //this block gets the coordinates LAT AND LONG of the city
        const city = req.params.city;
        //cache check
        const cachedData =  await client.get(city);
        if (cachedData) {
            res.json(cachedData);
        }
        const url = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${process.env.WEATHER_API_KEY}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            return res.status(response.status).json({ 
                error: 'Failed to fetch city coordinates' 
            });
        }
        
        const data = await response.json();
        
        if (data.length === 0) {
            return res.status(404).json({ 
                error: 'City not found' 
            });
        }
        

        const lat =  data[0].lat;
        const lon = data[0].lon;
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.WEATHER_API_KEY}`;

        const responseWeather = await fetch(weatherUrl);
        const weatherData = await responseWeather.json();
        await client.set(city, JSON.stringify(weatherData), 'EX', 180); 
        res.json(weatherData);
        
    } catch (error) {
        console.error('Error fetching city coordinates:', error);
        res.status(500).json({ 
            error: 'Internal server error' 
        });
    }
}


export default getCityCoordinates