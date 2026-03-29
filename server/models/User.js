const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6, // 🔥 basic validation
    },

    role: {
      type: String,
      enum: ["student", "alumni", "admin"],
      default: "student",
    },

    // 🔥 Alumni-specific fields
    company: {
      type: String,
      default: "",
      trim: true,
    },

    jobRole: {
      type: String,
      default: "",
      trim: true,
    },

    linkedin: {
      type: String,
      default: "",
      trim: true,
    },

    // 🔥 Profile Image (future ready)
    avatar: {
      type: String,
      default: "",
    },

    // 🔥 Admin approval (important for alumni credibility)
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.User || mongoose.model("User", userSchema);




