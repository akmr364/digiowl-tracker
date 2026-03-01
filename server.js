const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("DigiOWL Tracker Live 🚀");
});

app.listen(process.env.PORT, () => {
  console.log("Server started");
});
