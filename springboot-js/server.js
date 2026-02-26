const express = require('express');
const { Sequelize, DataTypes, Op } = require('sequelize');

const app = express();
app.use(express.json());

const sequelize = new Sequelize(
    process.env.DB_NAME || 'holidaysdb',
    process.env.DB_USER || 'holidays',
    process.env.DB_PASSWORD || 'holidays',
    {
        host: process.env.DB_HOST || 'dockerbdcalendario',
        dialect: 'postgres',
        logging: false
    }
);

// Models
const Country = sequelize.define('Country', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    code: { type: DataTypes.STRING, allowNull: false, unique: true }
}, { tableName: 'country', timestamps: false });

const HolidayType = sequelize.define('HolidayType', {
    id: { type: DataTypes.INTEGER, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    mode: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'holiday_type', timestamps: false });

const Holiday = sequelize.define('Holiday', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    month: DataTypes.INTEGER,
    day: DataTypes.INTEGER,
    easterOffset: { type: DataTypes.INTEGER, field: 'easter_offset' }
}, { tableName: 'holiday', timestamps: false });

const CalendarDay = sequelize.define('CalendarDay', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    kind: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'calendar_day', timestamps: false });

Holiday.belongsTo(Country, { foreignKey: 'country_id' });
Holiday.belongsTo(HolidayType, { foreignKey: 'type_id' });
CalendarDay.belongsTo(Country, { foreignKey: 'country_id' });

// Endpoints
app.get('/api/data/holidays/:countryId', async (req, res) => {
    const holidays = await Holiday.findAll({
        where: { country_id: req.params.countryId },
        include: [HolidayType]
    });
    res.json(holidays);
});

app.post('/api/data/calendar', async (req, res) => {
    const day = await CalendarDay.create(req.body);
    res.json(day);
});


app.delete('/api/data/calendar/:countryId/:year', async (req, res) => {
    const { countryId, year } = req.params;
    const deleted = await CalendarDay.destroy({
        where: {
            country_id: countryId,
            date: { [Op.between]: [`${year}-01-01`, `${year}-12-31`] }
        }
    });
    res.json({ deleted });
});

app.get('/api/data/calendar/:countryId/:year', async (req, res) => {
    const { countryId, year } = req.params;
    const days = await CalendarDay.findAll({
        where: {
            country_id: countryId,
            date: { [Op.between]: [`${year}-01-01`, `${year}-12-31`] }
        }
    });
    res.json(days);
});

// Seeding
async function init() {
    await sequelize.sync({ alter: true });
    if (await Country.count() === 0) {
        await Country.create({ id: 1, name: 'Colombia', code: 'CO' });
        await HolidayType.bulkCreate([
            { id: 1, name: 'Fijo', mode: 1 },
            { id: 2, name: 'Puente festivo', mode: 2 },
            { id: 3, name: 'Basado en Pascua', mode: 3 },
            { id: 4, name: 'Pascua + Puente', mode: 4 }
        ]);
        await Holiday.bulkCreate([
            { country_id: 1, type_id: 1, name: "Año Nuevo", month: 1, day: 1 },
            { country_id: 1, type_id: 2, name: "Reyes Magos", month: 1, day: 6 },
            { country_id: 1, type_id: 2, name: "San José", month: 3, day: 19 },
            { country_id: 1, type_id: 3, name: "Jueves Santo", easterOffset: -3 },
            { country_id: 1, type_id: 3, name: "Viernes Santo", easterOffset: -2 },
            { country_id: 1, type_id: 3, name: "Domingo de Pascua", easterOffset: 0 },
            { country_id: 1, type_id: 4, name: "Ascensión del Señor", easterOffset: 40 },
            { country_id: 1, type_id: 1, name: "Navidad", month: 12, day: 25 }
        ]);
    }
}

app.listen(8081, async () => {
    console.log('Springboot Data Service (JS) running on port 8081');
    await init();
});
