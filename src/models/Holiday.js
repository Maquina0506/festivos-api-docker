const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Country = require('./Country');
const HolidayType = require('./HolidayType');

const Holiday = sequelize.define('Holiday', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    month: DataTypes.INTEGER,
    day: DataTypes.INTEGER,
    easterOffset: {
        type: DataTypes.INTEGER,
        field: 'easter_offset'
    }
}, {
    tableName: 'holiday'
});

Holiday.belongsTo(Country, { foreignKey: 'country_id', as: 'country' });
Holiday.belongsTo(HolidayType, { foreignKey: 'type_id', as: 'HolidayType' });

module.exports = Holiday;
