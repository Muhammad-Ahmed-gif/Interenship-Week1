const express = require("express");
const router = express.Router();
const { success } = require("../utils/response");

router.get("/", (req, res) => {
  return success(res, { server: "online" }, "Backend is healthy");
});

module.exports = router;
