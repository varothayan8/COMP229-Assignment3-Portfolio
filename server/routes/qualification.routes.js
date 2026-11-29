import express from "express";
import ctrl from "../controllers/qualification.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();
const admin = [authCtrl.requireSignin, authCtrl.requireAdmin];
router.route("/api/qualifications")
  .get(ctrl.list)
  .post(admin, ctrl.create)
  .delete(admin, ctrl.removeAll);
router.route("/api/qualifications/:qualificationId")
  .get(ctrl.qualificationByID, ctrl.read)
  .put(admin, ctrl.qualificationByID, ctrl.update)
  .delete(admin, ctrl.qualificationByID, ctrl.remove);
export default router;
