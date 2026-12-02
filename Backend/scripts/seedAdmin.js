import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import User from "../models/User.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Absolute path to Backend/.env
dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

console.log("ENV PATH LOADED");
console.log("MONGO_URI:", process.env.MONGO_URI);

const seedAdmin = async () => {
  try {

    await mongoose.connect("mongodb://localhost:27017/econLPG");

    console.log("MongoDB Connected");

    const existingAdmin = await User.findOne({
      email: "hk8473525@gmail.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(
      "Admin@123",
      10
    );

    const admin = await User.create({
      fullName: " Admin",

      email: "hk8473525@gmail.com",

      password: hashedPassword,

      role: "admin",

      authProvider: "local",

      isVerified: true,

      isActive: true,
    });

    console.log("Admin Created Successfully");

    process.exit(0);

  } catch (error) {

    console.log(error);

    process.exit(1);
  }
};

seedAdmin();