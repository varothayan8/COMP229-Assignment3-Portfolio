import User from "../models/user.model.js";
import errorHandler from "../helpers/dbErrorHandler.js";
const safe = u => ({ _id: u._id, name: u.name, email: u.email, role: u.role });
const fail = (res, e) => res.status(400).json({ error: errorHandler.getErrorMessage(e) });
const create = async (req, res) => {
  try {
    const {name, email, password} = req.body;
    if (![name,email,password].every(v => typeof v === "string") || password.length < 6)
      return res.status(400).json({ error: "Name, email and password (6+ characters) required." });
    const u = await new User({ name, email, password, role: "user" }).save();
    res.status(201).json(safe(u));
  } catch (e) { fail(res,e); }
};
const list = async (req,res) => { try { res.json((await User.find()).map(safe)); } catch(e) { fail(res,e); } };
const userByID = async (req,res,next) => {
  try { req.profile = await User.findById(req.params.userId); if (!req.profile) return res.status(404).json({error:"User not found"}); next(); } catch(e) { fail(res,e); }
};
const read = (req,res) => res.json(safe(req.profile));
const update = async (req,res) => {
  try {
    const u = req.profile;
    if (u.role === "admin") return res.status(403).json({error:"Seeded admin cannot be edited here."});
    for (const k of ["name","email"]) if (typeof req.body[k] === "string") u[k] = req.body[k];
    if (req.body.password) { if (typeof req.body.password !== "string" || req.body.password.length < 6) return res.status(400).json({error:"Password must be 6+ characters."}); u.password=req.body.password; u.tokenVersion++; }
    u.updated=Date.now(); await u.save(); res.json(safe(u));
  } catch(e) { fail(res,e); }
};
const remove = async (req,res) => { try { if(req.profile.role === "admin") return res.status(403).json({error:"Seeded admin cannot be deleted."}); await req.profile.deleteOne(); res.json({message:"Deleted"}); } catch(e) { fail(res,e); } };
const removeAll = async (req,res) => { try { const r=await User.deleteMany({role:{$ne:"admin"}}); res.json({deletedCount:r.deletedCount}); } catch(e) { fail(res,e); } };
export default {create,list,userByID,read,update,remove,removeAll};
