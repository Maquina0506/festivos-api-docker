const express = require('express');
const cors = require('cors');
const holidayRoutes = require('./routes/holidayRoutes');

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Main Routes
app.use('/api', holidayRoutes);

app.listen(port, () => {
    console.log(`Express Gateway Server running on port ${port}`);
});
