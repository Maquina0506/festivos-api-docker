const Holiday = require('../models/Holiday');
const HolidayType = require('../models/HolidayType');

class HolidayRepository {
    async findByCountry(countryId) {
        return await Holiday.findAll({
            where: { country_id: countryId },
            include: [{ model: HolidayType, as: 'HolidayType' }]
        });
    }

    async count() {
        return await Holiday.count();
    }

    async bulkCreate(data) {
        return await Holiday.bulkCreate(data);
    }
}

module.exports = new HolidayRepository();
