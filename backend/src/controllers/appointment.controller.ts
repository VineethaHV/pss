import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Appointment } from "../entity/Appointment";
import { validateAppointment } from "../utils/validation";

export const getAppointments = async (req: Request, res: Response) => {
  try {
    const appointments = await AppDataSource.getRepository(Appointment).find();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

export const addAppointment = async (req: Request, res: Response) => {
  if (!validateAppointment(req.body)) {
    return res.status(400).json({ error: "Missing or invalid fields" });
  }
  try {
    const appointment = AppDataSource.getRepository(Appointment).create(req.body);
    const result = await AppDataSource.getRepository(Appointment).save(appointment);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

export const updateAppointment = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  try {
    await AppDataSource.getRepository(Appointment).update(id, req.body);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

export const deleteAppointment = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  try {
    await AppDataSource.getRepository(Appointment).delete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};