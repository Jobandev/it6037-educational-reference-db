const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    role: {
      type: String,
      enum: ["student", "tutor", "admin"],
      default: "student",
      required: [true, "Role is required"],
    },
  },
  {
    timestamps: true,
  }
);

const removePassword = (doc, ret) => {
  delete ret.password;
  return ret;
};

userSchema.set("toJSON", {
  transform: removePassword,
});

userSchema.set("toObject", {
  transform: removePassword,
});

module.exports = mongoose.model("User", userSchema);
