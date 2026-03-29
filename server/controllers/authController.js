const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// =======================
// REGISTER
// =======================
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, company, jobRole, linkedin } = req.body;

    // 🔥 Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    // 🔥 Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // 🔥 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔥 Create user object
    const newUserData = {
      name,
      email,
      password: hashedPassword,
      role: role || "student",
    };

    // ✅ Add alumni-specific fields ONLY if role = alumni
    if (role === "alumni") {
      newUserData.company = company || "";
      newUserData.jobRole = jobRole || "";
      newUserData.linkedin = linkedin || "";
    }

    const user = await User.create(newUserData);

    // 🔥 OPTIONAL: Auto-login after register
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      message: "User registered successfully",
      token, // 🔥 enables auto login
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        company: user.company,
        jobRole: user.jobRole,
        linkedin: user.linkedin,
      },
    });

  } catch (err) {
    res.status(500).json({
      message: err.message || "Server error",
    });
  }
};


// =======================
// LOGIN
// =======================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔥 Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // 🔥 Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // 🔥 Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // 🔥 Create JWT token
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        company: user.company,
        jobRole: user.jobRole,
        linkedin: user.linkedin,
      },
    });

  } catch (err) {
    res.status(500).json({
      message: err.message || "Server error",
    });
  }
};

