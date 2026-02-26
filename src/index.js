const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;
const API_URL = process.env.API_URL || 'http://holidays-api:8080/api';

app.use(cors());
app.use(express.json());

// Log requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// 1) Validate if a date is a holiday
app.get('/express/holidays/validate', async (req, res) => {
  try {
    const { countryId, date } = req.query;
    if (!countryId || !date) {
      return res.status(400).json({ error: 'Missing countryId or date' });
    }
    const response = await axios.get(`${API_URL}/holidays/validate`, {
      params: { countryId, date }
    });
    res.json(response.data);
  } catch (error) {
    console.error('Error validating holiday:', error.message);
    res.status(error.response?.status || 500).json({ error: error.message });
  }
});

// 2) List holidays for a year
app.get('/express/holidays/:countryId/:year', async (req, res) => {
  try {
    const { countryId, year } = req.params;
    const response = await axios.get(`${API_URL}/holidays/${countryId}/${year}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error listing holidays:', error.message);
    res.status(error.response?.status || 500).json({ error: error.message });
  }
});

// 3) Generate calendar for a year
app.post('/express/calendar/generate', async (req, res) => {
  try {
    const { countryId, year } = req.query;
    if (!countryId || !year) {
      return res.status(400).json({ error: 'Missing countryId or year' });
    }
    const response = await axios.post(`${API_URL}/calendar/generate`, null, {
      params: { countryId, year }
    });
    res.json(response.data);
  } catch (error) {
    console.error('Error generating calendar:', error.message);
    res.status(error.response?.status || 500).json({ error: error.message });
  }
});

// 4) Get classified calendar
app.get('/express/calendar/:countryId/:year', async (req, res) => {
  try {
    const { countryId, year } = req.params;
    const response = await axios.get(`${API_URL}/calendar/${countryId}/${year}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching calendar:', error.message);
    res.status(error.response?.status || 500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Express server running on port ${port}`);
  console.log(`Forwarding requests to: ${API_URL}`);
});
