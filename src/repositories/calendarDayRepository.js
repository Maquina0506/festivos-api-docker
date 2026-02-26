const CalendarDay = require('../models/CalendarDay');
const { Op } = require('sequelize');

class CalendarDayRepository {
    async existsByCountryAndDate(countryId, date) {
        const count = await CalendarDay.count({
            where: { country_id: countryId, date: date }
        });
        return count > 0;
    }

    async create(data) {
        return await CalendarDay.create(data);
    }

    async findByCountryAndDateBetween(countryId, start, end) {
        return await CalendarDay.findAll({
            where: {
                country_id: countryId,
                date: {
                    [Op.between]: [start, end]
                }
            },
            order: [['date', 'ASC']]
        });
    }
}

module.exports = new CalendarDayRepository();
