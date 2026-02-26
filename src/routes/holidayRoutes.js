const express = require('express');
const router = express.Router();
const HolidayController = require('../controllers/holidayController');

// 1) Validate if a date is a holiday
router.get('/holidays/validate', (req, res) => HolidayController.validate(req, res));

// 2) List holidays for a year
router.get('/holidays/:countryId/:year', (req, res) => HolidayController.list(req, res));

// 3) Generate calendar for a year
router.post('/calendar/generate', (req, res) => HolidayController.generate(req, res));

// 4) Get classified calendar
router.get('/calendar/:countryId/:year', (req, res) => HolidayController.getCalendar(req, res));


// ===== Rutas en formato del enunciado del profe (alias) =====
// /api/calendario/verificar/{pais}/{anio}/{mes}/{dia}
router.get('/calendario/verificar/:pais/:anio/:mes/:dia', (req, res) => HolidayController.validatePath(req, res));

// /api/calendario/festivos/{pais}/{anio}
router.get('/calendario/festivos/:pais/:anio', (req, res) => HolidayController.listPath(req, res));

// /api/calendario/generar/{pais}/{anio}
router.post('/calendario/generar/:pais/:anio', (req, res) => HolidayController.generatePath(req, res));

// /api/calendario/listar/{pais}/{anio}
router.get('/calendario/listar/:pais/:anio', (req, res) => HolidayController.getCalendarPath(req, res));

module.exports = router;
