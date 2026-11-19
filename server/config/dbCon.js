import { connect } from "mongoose";

const dbCon = async (url) => {
  if (!url || typeof url !== "string") {
    throw new Error("A valid MongoDB connection string is required.");
  }

  try {
    await connect(url, { serverSelectionTimeoutMS: 10000 });
    console.log("Database connected.");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    throw error;
  }
};

export default dbCon;
