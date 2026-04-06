const express = require('express');
require('dotenv').config();

const morgan = require('morgan');

require("./config/db.config");

const app = express();

const PORT = process.env.PORT;

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', require('./routes/index'));

app.listen(PORT, (err) => {
    if (err) {
        console.error("Server Not Started...!", err);
    }
    console.log(`🚀 Server Started..`);
});