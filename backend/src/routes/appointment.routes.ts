import { Router } from "express";
import { getAppointments, addAppointment, updateAppointment, deleteAppointment } from "../controllers/appointment.controller";
import { authenticateJWT } from "../middleware/auth.middleware";

const router = Router();

router.get("/", authenticateJWT, getAppointments);
router.post("/", authenticateJWT, addAppointment);
router.put("/:id", authenticateJWT, updateAppointment);
router.delete("/:id", authenticateJWT, deleteAppointment);

export default router;