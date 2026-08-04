const Token = require("../models/Token");

// Generate New Token
const generateToken = async (req, res) => {
  try {
    const { name, organization, service } = req.body;

    if (!name || !organization || !service) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    // Find last token
    const lastToken = await Token.findOne().sort({ createdAt: -1 });

    let tokenNumber = "T001";

    if (lastToken) {
      const number = parseInt(lastToken.tokenNumber.substring(1)) + 1;
      tokenNumber = `T${number.toString().padStart(3, "0")}`;
    }

    const token = new Token({
      name,
      organization,
      service,
      tokenNumber,
      status: "Waiting",
    });

    await token.save();

    console.log("✅ TOKEN SAVED");
    console.log(token);

    res.status(201).json({
      success: true,
      message: "Token Generated Successfully",
      token,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Latest Token
const getLatestToken = async (req, res) => {
  try {
    const latestToken = await Token.findOne().sort({ createdAt: -1 });

    const totalTokens = await Token.countDocuments();

    if (!latestToken) {
      return res.json({
        tokenNumber: "--",
        peopleWaiting: 0,
        estimatedTime: "0 Minutes",
      });
    }

    res.json({
      tokenNumber: latestToken.tokenNumber,
      peopleWaiting: totalTokens,
      estimatedTime: `${totalTokens * 2} Minutes`,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// All Tokens
const getAllTokens = async (req, res) => {
  try {
    const tokens = await Token.find().sort({ createdAt: -1 });

    res.json(tokens);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Queue Status
const getQueueStatus = async (req, res) => {
  try {
    const tokens = await Token.find().sort({ createdAt: 1 });

    if (tokens.length === 0) {
      return res.json({
        currentToken: "--",
        yourToken: "--",
        peopleAhead: 0,
        status: "No Tokens",
      });
    }

    const currentToken = tokens[0];
    const yourToken = tokens[tokens.length - 1];

    res.json({
      currentToken: currentToken.tokenNumber,
      yourToken: yourToken.tokenNumber,
      peopleAhead: tokens.length - 1,
      status: yourToken.status,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// User Tokens
const getUserTokens = async (req, res) => {
  try {
    const { name } = req.params;

    const tokens = await Token.find({ name }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      tokens,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Call Next Token
const callNextToken = async (req, res) => {
  try {
    const token = await Token.findOne({ status: "Waiting" }).sort({
      createdAt: 1,
    });

    if (!token) {
      return res.json({
        success: false,
        message: "No Token Found",
      });
    }

    token.status = "Serving";
    await token.save();

    res.json({
      success: true,
      message: "Next Token Called",
      token,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Complete Token
const completeToken = async (req, res) => {
  try {
    const { id } = req.params;

    const token = await Token.findById(id);

    if (!token) {
      return res.json({
        success: false,
        message: "Token Not Found",
      });
    }

    token.status = "Completed";
    await token.save();

    res.json({
      success: true,
      message: "Token Completed",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Cancel Token
const cancelToken = async (req, res) => {
  try {
    const { id } = req.params;

    const token = await Token.findById(id);

    if (!token) {
      return res.json({
        success: false,
        message: "Token Not Found",
      });
    }

    token.status = "Cancelled";
    await token.save();

    res.json({
      success: true,
      message: "Token Cancelled",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  generateToken,
  getLatestToken,
  getAllTokens,
  getQueueStatus,
  getUserTokens,
  callNextToken,
  completeToken,
  cancelToken,
};