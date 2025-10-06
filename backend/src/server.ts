import "reflect-metadata";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { AppDataSource } from "./data-source";
import patientRoutes from "./routes/patient.routes";
import appointmentRoutes from "./routes/appointment.routes";

const app = express();
app.use(cors());
app.use(bodyParser.json());

AppDataSource.initialize().then(() => {
  console.log("DB connected to " + process.env.DB_HOST + ":" + process.env.DB_PORT + "/" + process.env.DB_NAME);

  app.use("/api/patients", patientRoutes);
  app.use("/api/appointments", appointmentRoutes);

  app.listen(4000, () => {
    console.log("Server running on port 4000");
  });
}).catch((err) => {
  console.error("DB connection error:", err);
});