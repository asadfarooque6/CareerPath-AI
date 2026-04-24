const express = require("express");
const {
  recommendCareers,
  getStats
} = require("../controllers/recommendationController");

const router = express.Router();

router.post("/recommend", recommendCareers);
router.get("/stats", getStats);

module.exports = router;
