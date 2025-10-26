const fs = require("fs");
const path = require("path");
const Tour = require("../models/tourModel");

const tourCardHTML = fs.readFileSync(
  path.join(__dirname, "../", "templates", "tourCard.html"),
  "utf-8"
);

const overviewHTML = fs.readFileSync(
  path.join(__dirname, "../", "templates", "overview.html"),
  "utf-8"
);

const tourHTML = fs.readFileSync(
  path.join(__dirname, "../", "templates", "tour.html"),
  "utf-8"
);

const formatDate = (date) => {
  const [datePart, timePart] = date.split(",");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  const newDate = new Date(year, month - 1, day, hour, minute);

  const options = { year: "numeric", month: "long" };
  return new Intl.DateTimeFormat("en-US", options).format(newDate);
};

const replaceTemplate = (temp, tour) => {
  // replace template placeholders with actual data
  let output = temp.replace(/{%name%}/g, tour.name);
  output = output.replace(/{%imageCover%}/g, tour.imageCover);
  output = output.replace(/{%price%}/g, tour.price);
  output = output.replace(/{%difficulty%}/g, tour.difficulty);
  output = output.replace(/{%duration%}/g, tour.duration);
  output = output.replace(/{%summary%}/g, tour.summary);
  output = output.replace(/{%ratingsAverage%}/g, tour.ratingsAverage);
  output = output.replace(/{%ratingsQuantity%}/g, tour.ratingsQuantity);
  output = output.replace(/{%description%}/g, tour.description);
  output = output.replace(/{%maxGroupSize%}/g, tour.maxGroupSize);
  output = output.replace(
    /{%startDates%}/g,
    tour.startDates[0] ? formatDate(tour.startDates[0]) : "N/A"
  );
  output = output.replace(/{%id%}/g, tour.id);
  return output;
};

exports.getOverview = async (req, res) => {
  try {
    const tours = await Tour.find();
    const cardsHtml = tours
      .map((tour) => replaceTemplate(tourCardHTML, tour))
      .join("");
    const outputHtml = overviewHTML.replace("{%CARDS%}", cardsHtml);
    res.status(200).send(outputHtml);
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error",
    });
  }
};

exports.getTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) {
      return res.status(404).json({
        status: "fail",
        message: "Tour not found",
      });
    }
    const outputHtml = replaceTemplate(tourHTML, tour);
    res.status(200).send(outputHtml);
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error",
    });
  }
};