const apiClient = require('./apiClient');
const { getEasterSunday, nextMonday } = require('./EasterService');

class HolidayService {
    async listHolidays(countryId, year) {
        // Fetch from internal 'springboot' microservice
        const response = await apiClient.get(`/api/data/holidays/${countryId}`);
        const holidaysDefs = response.data;

        const easter = getEasterSunday(year);
        const result = [];

        for (const h of holidaysDefs) {
            let date;
            const mode = h.HolidayType.mode;

            switch (mode) {
                case 1: date = new Date(year, h.month - 1, h.day); break;
                case 2: date = nextMonday(new Date(year, h.month - 1, h.day)); break;
                case 3:
                    date = new Date(easter);
                    date.setDate(date.getDate() + h.easterOffset);
                    break;
                case 4:
                    const baseDate = new Date(easter);
                    baseDate.setDate(baseDate.getDate() + h.easterOffset);
                    date = nextMonday(baseDate);
                    break;
                default: continue;
            }
            result.push(date.toISOString().split('T')[0]);
        }
        return [...new Set(result)].sort();
    }

    async validate(countryId, dateStr) {
        const date = new Date(dateStr + 'T00:00:00');
        const holidays = await this.listHolidays(countryId, date.getFullYear());
        const formattedDate = date.toISOString().split('T')[0];
        const isHoliday = holidays.includes(formattedDate);

        return {
            holiday: isHoliday,
            name: isHoliday ? "Festivo" : null,
            date: formattedDate,
            message: isHoliday ? "Es festivo" : "No es festivo"
        };
    }

    async generateYearCalendar(countryId, year) {
        // Clean existing calendar for that year to avoid duplicates
        await apiClient.delete(`/api/data/calendar/${countryId}/${year}`);

        const holidays = await this.listHolidays(countryId, year);
        const start = new Date(year, 0, 1);
        const end = new Date(year, 11, 31);

        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
            const dateStr = d.toISOString().split('T')[0];
            const isHoliday = holidays.includes(dateStr);
            const dayOfWeek = d.getDay();

            let kind = 'WORKDAY';
            if (isHoliday) kind = 'HOLIDAY';
            else if (dayOfWeek === 0 || dayOfWeek === 6) kind = 'WEEKEND';

            await apiClient.post('/api/data/calendar', {
                country_id: countryId,
                date: dateStr,
                kind: kind
            });
        }
        return true;
    }

    async getYearCalendar(countryId, year) {
        const response = await apiClient.get(`/api/data/calendar/${countryId}/${year}`);
        return response.data;
    }
}

module.exports = new HolidayService();
