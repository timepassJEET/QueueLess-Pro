const express = require("express");
const router = express.Router();

const {
  generateToken,
  getLatestToken,
  getAllTokens,
  getQueueStatus,
  getUserTokens,
  callNextToken,
  completeToken,
  cancelToken,
} = require("../controllers/tokenController");

const protect = require("../middleware/authMiddleware");

// Generate a new token
router.post("/generate", protect, generateToken);

// Get latest token
router.get("/latest", protect, getLatestToken);

// Get all tokens
router.get("/all", protect, getAllTokens);

// Get queue status
router.get("/status", protect, getQueueStatus);

// Get tokens of a specific user
router.get("/user/:name", protect, getUserTokens);

router.put("/call-next", protect, callNextToken);
router.put("/complete/:id", protect, completeToken);
router.put("/cancel/:id", protect,cancelToken);

module.exports = router;