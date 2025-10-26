const fs = require("fs");
const path = require("path");

const overviewHTML = fs.readFileSync(
  path.join(__dirname, "../", "templates", "overview.html"),
  "utf-8"
);

exports.getOverview = (req, res) => {
  res.status(200).send(overviewHTML);
};