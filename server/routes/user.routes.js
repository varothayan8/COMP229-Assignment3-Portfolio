import express from "express";
import ctrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router=express.Router();
const admin=[authCtrl.requireSignin,authCtrl.requireAdmin];
router.route("/api/users").post(ctrl.create).get(admin,ctrl.list).delete(admin,ctrl.removeAll);
router.route("/api/users/:userId").get(admin,ctrl.userByID,ctrl.read).put(admin,ctrl.userByID,ctrl.update).delete(admin,ctrl.userByID,ctrl.remove);
export default router;
