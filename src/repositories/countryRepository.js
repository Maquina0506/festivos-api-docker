const Country = require('../models/Country');

class CountryRepository {
    async findById(id) {
        return await Country.findByPk(id);
    }

    async findOrCreate(data) {
        return await Country.findOrCreate(data);
    }
}

module.exports = new CountryRepository();
