import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
const envPath = fileURLToPath(new URL("../../.env", import.meta.url));
if (existsSync(envPath)) process.loadEnvFile(envPath);
const config = {
  port: Number(process.env.PORT || 3000),
  jwtSecret: process.env.JWT_SECRET || "local-course-demo-secret-change-before-deployment",
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/PortfolioAssignment3",
  adminEmail: (process.env.ADMIN_EMAIL || "admin@portfolio.test").toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || "PortfolioAdmin123!",
};
export default config;
