import express from "express";
import ctrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();
const admin = [authCtrl.requireSignin, authCtrl.requireAdmin];
router.route("/api/contacts")
  .get(authCtrl.requireSignin, ctrl.list)
  .post(admin, ctrl.create)
  .delete(admin, ctrl.removeAll);
router.route("/api/contacts/:contactId")
  .get(authCtrl.requireSignin, ctrl.contactByID, ctrl.read)
  .put(admin, ctrl.contactByID, ctrl.update)
  .delete(admin, ctrl.contactByID, ctrl.remove);
export default router;
