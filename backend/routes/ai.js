const router = require("express").Router();

const { getInsights } = require("../controllers/ai");

router.post("/ai-insights", getInsights);

module.exports = router;