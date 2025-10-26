const express = require("express");
const homeControllers = require("../controllers/homeControllers");

const tourRoute = express.Router();

tourRoute.get("/", homeControllers.getOverview);

module.exports = tourRoute;