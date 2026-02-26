const express = require('express');
const router = express.Router();
const HolidayService = require('../services/HolidayService');

// 1) Validate if a date is a holiday
router.get('/holidays/validate', async (req, res) => {
    try {
        const { countryId, date } = req.query;
        if (!countryId || !date) {
            return res.status(400).json({ error: 'Missing countryId or date' });
        }
        const result = await HolidayService.validate(countryId, date);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2) List holidays for a year
router.get('/holidays/:countryId/:year', async (req, res) => {
    try {
        const { countryId, year } = req.params;
        const result = await HolidayService.listHolidays(countryId, parseInt(year));
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3) Generate calendar for a year
router.post('/calendar/generate', async (req, res) => {
    try {
        const { countryId, year } = req.query;
        if (!countryId || !year) {
            return res.status(400).json({ error: 'Missing countryId or year' });
        }
        const ok = await HolidayService.generateYearCalendar(countryId, parseInt(year));
        res.json({ success: ok });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4) Get classified calendar
router.get('/calendar/:countryId/:year', async (req, res) => {
    try {
        const { countryId, year } = req.params;
        const result = await HolidayService.getYearCalendar(countryId, parseInt(year));
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
