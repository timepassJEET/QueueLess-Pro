const users = require("../data/users");

// Register
const register = (req, res) => {
  const { name, email, password } = req.body;

  // Check if email already exists
  const userExists = users.find(user => user.email === email);

  if (userExists) {
    return res.json({
      success: false,
      message: "Email already registered",
    });
  }

  users.push({
    id: users.length + 1,
    name,
    email,
    password,
  });

  res.json({
    success: true,
    message: "Registration Successful",
  });
};

// Login
const login = (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    user => user.email === email && user.password === password
  );

  if (!user) {
    return res.json({
      success: false,
      message: "Invalid Email or Password",
    });
  }

  res.json({
    success: true,
    message: "Login Successful",
    user,
  });
};

module.exports = {
  register,
  login,
};