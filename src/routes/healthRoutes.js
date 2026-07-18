const router = require("express").Router();
const connect = require("../database/connect");

router.get("/", (req, res) => {
  return res.status(200).json({
    status: "ok",
    service: "api",
    uptime_seconds: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;