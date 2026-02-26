const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME || 'holidaysdb',
    process.env.DB_USER || 'holidays',
    process.env.DB_PASSWORD || 'holidays',
    {
        host: process.env.DB_HOST || 'dockerbdcalendario',
        dialect: 'postgres',
        logging: false,
        define: {
            timestamps: false,
            underscored: true
        }
    }
);

module.exports = sequelize;
