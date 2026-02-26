const axios = require('axios');
const apiClient = axios.create({
    baseURL: process.env.SPRINGBOOT_URL || 'http://localhost:8081',
    timeout: 5000
});
module.exports = apiClient;
