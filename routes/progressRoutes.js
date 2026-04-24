const express = require("express");
const {
  upsertProgress,
  getProgress
} = require("../controllers/progressController");

const router = express.Router();

router.post("/progress", upsertProgress);
router.get("/progress", getProgress);

module.exports = router;
