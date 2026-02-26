const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const HolidayType = sequelize.define('HolidayType', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    mode: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'holiday_type'
});

module.exports = HolidayType;
