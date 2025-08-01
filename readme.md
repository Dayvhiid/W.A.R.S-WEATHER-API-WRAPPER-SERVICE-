# Weather API Wrapper Service

A Node.js Express API wrapper service that provides weather information for cities using the OpenWeather API with Redis caching for improved performance.

## Features

- 🌤️ Get current weather data for any city
- 🚀 Redis caching for faster response times
- 🔒 Environment variable configuration for security
- ⚡ 3-minute cache expiry for fresh data
- 🌍 Geocoding to get city coordinates
- 📡 RESTful API endpoints

## Prerequisites

- Node.js (v18 or higher)
- Redis server (local or cloud)
- OpenWeather API key

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd WeatherApiWrapperService
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
WEATHER_API_KEY=your_openweather_api_key_here
REDIS_PASSWORD=your_redis_password_here
```

4. Start the server:
```bash
npm start
```

## API Endpoints

### Get Weather by City

**Endpoint:** `GET /api/weather/:city`

**Parameters:**
- `city` (string, required) - Name of the city

**Example Request:**
```
GET http://localhost:3000/api/weather/lagos
```

**Example Response:**
```json
{
  "coord": {
    "lon": 3.3941,
    "lat": 6.4551
  },
  "weather": [
    {
      "id": 803,
      "main": "Clouds",
      "description": "broken clouds",
      "icon": "04d"
    }
  ],
  "main": {
    "temp": 299.15,
    "feels_like": 299.65,
    "temp_min": 299.15,
    "temp_max": 299.15,
    "pressure": 1013,
    "humidity": 78
  },
  "name": "Lagos"
}
```

## Project Structure

```
WeatherApiWrapperService/
├── controllers/
│   └── weather.js          # Weather API logic and Redis caching
├── routes/
│   └── weatherRoutes.js    # API route definitions
├── index.js                # Express server setup
├── package.json            # Dependencies and scripts
├── .env                    # Environment variables (create this)
└── README.md              # Project documentation
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `WEATHER_API_KEY` | Your OpenWeather API key | Yes |
| `REDIS_PASSWORD` | Redis server password | Yes (if using Redis Cloud) |

## Getting API Keys

### OpenWeather API Key
1. Visit [OpenWeather API](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key
4. Add it to your `.env` file

### Redis Setup

**Option 1: Local Redis**
```bash
# Install Redis locally
# Windows: Download from https://github.com/microsoftarchive/redis/releases
# macOS: brew install redis
# Linux: sudo apt-get install redis-server

# Start Redis server
redis-server
```

**Option 2: Docker**
```bash
docker run -d --name redis-server -p 6379:6379 redis:alpine
```

**Option 3: Redis Cloud**
1. Sign up at [Redis Cloud](https://redis.com/try-free/)
2. Create a free database
3. Update the Redis configuration in `controllers/weather.js` with your connection details

## Caching Strategy

- **Cache Key:** City name (lowercase)
- **Cache Duration:** 3 minutes (180 seconds)
- **Cache Content:** Complete weather data
- **Cache Hit:** Returns cached data immediately
- **Cache Miss:** Fetches from OpenWeather API and stores in cache

## Error Handling

The API handles various error scenarios:

- **404:** City not found
- **500:** Internal server error
- **API Errors:** OpenWeather API failures
- **Cache Errors:** Redis connection issues

## Development

### Start in Development Mode
```bash
npm run dev
```

### Running Tests
```bash
npm test
```

## Dependencies

- **express**: Web framework for Node.js
- **redis**: Redis client for Node.js
- **dotenv**: Environment variable loader
- **nodemon**: Development server with auto-restart

## API Flow

1. Client makes request to `/api/weather/:city`
2. Server checks Redis cache for existing data
3. If cache hit: Returns cached weather data
4. If cache miss:
   - Calls OpenWeather Geocoding API to get coordinates
   - Calls OpenWeather Current Weather API
   - Stores result in Redis with 3-minute expiry
   - Returns weather data to client

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open

## Future Improvements
Adding Forcast and Air Quality Module