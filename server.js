const express = require("express");

const app = express();

app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({
    name: "DZC Coin",
    status: "Running"
  });
});

app.listen(3000, () => {
  console.log("🚀 DZC Server Running on http://localhost:3000");
});
