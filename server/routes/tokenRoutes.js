const express = require("express");
const router = express.Router();

const {
  generateToken,
  getLatestToken,
  getAllTokens,
  getQueueStatus,
} = require("../controllers/tokenController");

router.post("/generate", generateToken);
router.get("/latest", getLatestToken);
router.get("/all", getAllTokens);
router.get("/status", getQueueStatus);

module.exports = router;