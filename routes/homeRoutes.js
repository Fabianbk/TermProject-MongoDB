const express = require("express");
const homeControllers = require("../controllers/homeControllers");

const tourRoute = express.Router();

tourRoute.get("/", homeControllers.getOverview);
tourRoute.get("/tour/:id", homeControllers.getTour);

module.exports = tourRoute;