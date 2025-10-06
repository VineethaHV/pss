import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Patient } from "../entity/Patient";
import { validatePatient } from "../utils/validation";

export const getPatients = async (req: Request, res: Response) => {
  try {
    const patients = await AppDataSource.getRepository(Patient).find();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

export const addPatient = async (req: Request, res: Response) => {
  if (!validatePatient(req.body)) {
    return res.status(400).json({ error: "Missing or invalid fields" });
  }
  try {
    const patient = AppDataSource.getRepository(Patient).create(req.body);
    const result = await AppDataSource.getRepository(Patient).save(patient);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

export const updatePatient = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  try {
    await AppDataSource.getRepository(Patient).update(id, req.body);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

export const deletePatient = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  try {
    await AppDataSource.getRepository(Patient).delete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};