const tokens = require("../data/tokens");

const generateToken = (req, res) => {
  const { organization, service } = req.body;

  const prefix = organization.charAt(0).toUpperCase();
  const tokenNumber = `${prefix}${100 + tokens.length}`;

  const token = {
    id: tokens.length + 1,
    organization,
    service,
    tokenNumber,
    status: "Waiting",
  };

  tokens.push(token);

  res.json({
    success: true,
    message: "Token Generated Successfully",
    token,
  });
};

const getLatestToken = (req, res) => {
  if (tokens.length === 0) {
    return res.json({
      tokenNumber: "--",
      peopleWaiting: 0,
      estimatedTime: "0 Minutes",
    });
  }

  const latestToken = tokens[tokens.length - 1];

  res.json({
    tokenNumber: latestToken.tokenNumber,
    peopleWaiting: tokens.length,
    estimatedTime: `${tokens.length * 2} Minutes`,
  });
};
const getAllTokens = (req, res) => {
  res.json(tokens);
};
const getQueueStatus = (req, res) => {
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
};
module.exports = {
  generateToken,
  getLatestToken,
  getAllTokens,
  getQueueStatus,
};