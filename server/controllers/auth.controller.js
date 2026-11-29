import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import config from "../config/config.js";

const publicUser = (user) => ({ _id: user._id, name: user.name, email: user.email, role: user.role });
const signin = async (req, res) => {
  try {
    if (typeof req.body.email !== "string" || typeof req.body.password !== "string")
      return res.status(400).json({ error: "Email and password are required." });
    const user = await User.findOne({ email: req.body.email.trim().toLowerCase() });
    if (!user || !user.authenticate(req.body.password)) return res.status(401).json({ error: "Invalid email or password." });
    const token = jwt.sign({ _id: user._id.toString(), version: user.tokenVersion }, config.jwtSecret, { expiresIn: "2h", algorithm: "HS256" });
    res.json({ token, user: publicUser(user) });
  } catch (err) { res.status(500).json({ error: "Could not sign in." }); }
};
const verify = expressjwt({ secret: config.jwtSecret, algorithms: ["HS256"] });
const loadUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.auth._id);
    if (!user || user.tokenVersion !== req.auth.version) return res.status(401).json({ error: "Session expired. Sign in again." });
    req.currentUser = user; next();
  } catch (err) { next(err); }
};
const requireSignin = [verify, loadUser];
const requireAdmin = (req, res, next) => req.currentUser?.role === "admin" ? next() : res.status(403).json({ error: "Admin access required." });
const me = (req, res) => res.json(publicUser(req.currentUser));
const signout = async (req, res, next) => {
  try {
    await User.updateOne({ _id: req.currentUser._id }, { $inc: { tokenVersion: 1 } });
    res.json({ message: "Signed out" });
  } catch (err) { next(err); }
};
export default { signin, signout, requireSignin, requireAdmin, me };
