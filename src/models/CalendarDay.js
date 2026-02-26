const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Country = require('./Country');

const CalendarDay = sequelize.define('CalendarDay', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    kind: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'calendar_day'
});

CalendarDay.belongsTo(Country, { foreignKey: 'country_id' });

module.exports = CalendarDay;
