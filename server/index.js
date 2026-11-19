import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dbCon from "./config/dbCon.js";
import { router } from "./routers/route.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const app = express();
const { PORT = 5000, DB, CLIENT_URL = "http://localhost:5173" } = process.env;

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.status(200).json({ success: true, message: "Server is healthy." });
});

app.use("/career-guidance", router);
app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async () => {
  if (!DB) throw new Error("DB is missing. Set DB in the server .env file.");
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing. Set JWT_SECRET in the server .env file.");

  await dbCon(DB);
  app.listen(Number(PORT), () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Server startup failed:", error.message);
  process.exit(1);
});
