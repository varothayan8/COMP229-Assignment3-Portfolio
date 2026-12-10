import express from "express";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import qualificationRoutes from "./routes/qualification.routes.js";

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet({ contentSecurityPolicy: { directives: { styleSrc: ["'self'", "https://fonts.googleapis.com", "'unsafe-inline'"], fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"], imgSrc: ["'self'", "data:", "https:"] } } }));
app.use(cors());
const clientDist = fileURLToPath(new URL("../client/dist/", import.meta.url));
const hasClient = existsSync(path.join(clientDist, "index.html"));
if (!hasClient) app.get("/", (req,res) => res.json({message:"Portfolio API"}));
app.get("/api/health", (req,res) => res.json({status:"ok"}));

app.use("/", userRoutes);
app.use("/", authRoutes);
app.use("/", contactRoutes);
app.use("/", projectRoutes);
app.use("/", qualificationRoutes);

if (hasClient) {
  app.use("/assets", express.static(path.join(clientDist, "assets"), { maxAge: "1y", immutable: true }));
  app.use(express.static(clientDist));
  app.get("*", (req,res,next) => {
    if (/^\/(api|auth)(\/|$)/.test(req.path) || path.extname(req.path)) return next();
    res.set("Cache-Control", "no-cache").sendFile(path.join(clientDist, "index.html"));
  });
}
app.use((req,res) => res.status(404).json({error:"Route not found"}));

// Handle auth-related errors thrown by express-jwt when a token is missing/invalid
app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    res.status(401).json({ error: err.name + ": " + err.message });
  } else if (err) {
    res.status(err.status || 400).json({ error: err.message });
    console.log(err);
  }
});

export default app;
