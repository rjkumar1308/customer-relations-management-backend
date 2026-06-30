const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ status: "ok", message: "Backend service is healthy" });
});

module.exports = router;
