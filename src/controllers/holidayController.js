const HolidayService = require('../services/HolidayService');

class HolidayController {
    async validate(req, res) {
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
    }

    async list(req, res) {
        try {
            const { countryId, year } = req.params;
            const result = await HolidayService.listHolidays(countryId, parseInt(year));
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async generate(req, res) {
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
    }

    async getCalendar(req, res) {
        try {
            const { countryId, year } = req.params;
            const result = await HolidayService.getYearCalendar(countryId, parseInt(year));
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // ---- Helpers ----
    parseCountryId(paisParam) {
        // Accepts numeric id, country code (CO), or name (colombia)
        if (!paisParam) return null;
        const raw = String(paisParam).trim();
        if (/^\d+$/.test(raw)) return raw;
        const key = raw.toLowerCase();
        const map = {
            'co': '1',
            'col': '1',
            'colombia': '1'
        };
        return map[key] || null;
    }

    // ===== Alias methods (formato del enunciado) =====
    async validatePath(req, res) {
        try {
            const { pais, anio, mes, dia } = req.params;
            const countryId = this.parseCountryId(pais);
            if (!countryId) return res.status(400).json({ error: 'Pais inválido (use id numérico o CO/Colombia)' });
            const date = `${anio}-${String(mes).padStart(2,'0')}-${String(dia).padStart(2,'0')}`;
            const result = await HolidayService.validate(countryId, date);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async listPath(req, res) {
        try {
            const { pais, anio } = req.params;
            const countryId = this.parseCountryId(pais);
            if (!countryId) return res.status(400).json({ error: 'Pais inválido (use id numérico o CO/Colombia)' });
            const result = await HolidayService.listHolidays(countryId, parseInt(anio));
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async generatePath(req, res) {
        try {
            const { pais, anio } = req.params;
            const countryId = this.parseCountryId(pais);
            if (!countryId) return res.status(400).json({ error: 'Pais inválido (use id numérico o CO/Colombia)' });
            const ok = await HolidayService.generateYearCalendar(countryId, parseInt(anio));
            res.json({ success: ok });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getCalendarPath(req, res) {
        try {
            const { pais, anio } = req.params;
            const countryId = this.parseCountryId(pais);
            if (!countryId) return res.status(400).json({ error: 'Pais inválido (use id numérico o CO/Colombia)' });
            const result = await HolidayService.getYearCalendar(countryId, parseInt(anio));
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

}

module.exports = new HolidayController();
