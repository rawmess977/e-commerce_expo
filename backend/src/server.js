import express from "express";
import path from "path";
import { ENV } from "./config/env.js";
import logger from "./utils/logger.js";
import { connectDB } from "./config/db.js";
import {clerkMiddleware} from "@clerk/express"


const app = express();

const __dirname = path.resolve();

app.use(clerkMiddleware())


app.use("/api/inngest", serve({ client: inngest, functions }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ message: "Success" });
});

// make our app ready for deployment
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../admin/dist")));

  app.get("/{*any}", (req, res) => {
    res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"));
  });
}

connectDB()
  .then(() => {
    const server = app.listen(ENV.PORT, () => {
      logger.info(`✅ Server running on port ${PORT}`);
    });

    process.on('unhandledRejection', (err) => {
      logger.error(`UNHANDLED REJECTION 💥 Shutting down... ${err}`);
      server.close(() => process.exit(1));
    });
  })
  .catch(err => {
    logger.error(`Error in server ${err}`);
    process.exit(1);
  });

process.on('uncaughtException', (err) => {
  logger.error(`UNCAUGHT EXCEPTION 💥 Shutting down... ${err}`);
  process.exit(1);
});