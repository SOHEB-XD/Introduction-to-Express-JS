const express = require('express');

const app = express();


app.get('/', (req, res) => {
    res.send('Hello, World!');
});
// Set view engine
app.set('view engine', 'hbs');
app.set('views', './views');

// Middleware
app.use(express.static('public'));

// Weather App Routes
app.get('/weather', (req, res) => {
    res.render('weather');
});

app.get('/weather-data', async (req, res) => {
    try {
        const { city } = req.query;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});

// World Clock Routes
app.get('/clock', (req, res) => {
    res.render('clock');
});

app.get('/time/:timezone', (req, res) => {
    try {
        const { timezone } = req.params;
        const time = new Date().toLocaleString('en-US', { timeZone: timezone });
        res.json({ timezone, time });
    } catch (error) {
        res.status(400).json({ error: 'Invalid timezone' });
    }
});


module.exports = app

