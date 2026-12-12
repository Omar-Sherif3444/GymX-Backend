const mongoose = require("mongoose");
const machines_seeding = require("./machine.seed");
require("dotenv").config();

const connectdb = async () => {
  try {
    const MONGODB_URL = process.env.MONGODB_URL;

    if (!MONGODB_URL) {
      throw new Error("Missing MongoDB connection string");
    }

    await mongoose.connect(MONGODB_URL);

    console.log("DB connected");

    await machines_seeding();
  } catch (error) {
    console.error("Seeding process failed:", error.message);
    throw error;
  } finally {
    await mongoose.disconnect();
  }
};

connectdb();
