'use strict';

const express = require('express');
const tourRoute = require('./routes/tourRoutes');
const homeRoute = require("./routes/homeRoutes");


const app = express();

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

app.use(express.json());
app.use('/api/v1/tours', tourRoute);
app.use(express.static(`${__dirname}/public`));
app.use("/", homeRoute);

module.exports = app;