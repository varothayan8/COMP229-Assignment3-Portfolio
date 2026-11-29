import mongoose from "mongoose";
import config from "./server/config/config.js";
import app from "./server/express.js";
import seed from "./server/seed.js";
try {
  await mongoose.connect(config.mongoUri, {serverSelectionTimeoutMS: 10000});
  await seed();
  console.log("Connected to MongoDB. Portfolio and admin initialized.");
  app.listen(config.port, () => console.log(`API listening on http://localhost:${config.port}`));
} catch (err) {
  console.error("Startup failed:", err.message);
  await mongoose.disconnect();
  process.exit(1);
}
