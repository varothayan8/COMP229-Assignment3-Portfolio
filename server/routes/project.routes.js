import express from "express";
import ctrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();
const admin = [authCtrl.requireSignin, authCtrl.requireAdmin];
router.route("/api/projects")
  .get(ctrl.list)
  .post(admin, ctrl.create)
  .delete(admin, ctrl.removeAll);
router.route("/api/projects/:projectId")
  .get(ctrl.projectByID, ctrl.read)
  .put(admin, ctrl.projectByID, ctrl.update)
  .delete(admin, ctrl.projectByID, ctrl.remove);
export default router;
