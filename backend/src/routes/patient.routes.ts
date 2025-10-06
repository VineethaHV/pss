import { Router } from "express";
import { getPatients, addPatient, updatePatient, deletePatient } from "../controllers/patient.controller";
// import { authenticateJWT } from "../middleware/auth.middleware";

const router = Router();

// Remove authenticateJWT for dev/demo
router.get("/", /*authenticateJWT,*/ getPatients);
router.post("/", /*authenticateJWT,*/ addPatient);
router.put("/:id", /*authenticateJWT,*/ updatePatient);
router.delete("/:id", /*authenticateJWT,*/ deletePatient);

export default router;