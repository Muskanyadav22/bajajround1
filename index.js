require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bfhlRoutes = require('./routes/bfhlRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Use the routes
app.use('/', bfhlRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});