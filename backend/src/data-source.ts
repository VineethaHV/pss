import "reflect-metadata";
import { DataSource } from "typeorm";
import { Patient } from "./entity/Patient";
import { Appointment } from "./entity/Appointment";
import * as dotenv from "dotenv";
dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "5432", 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [Patient, Appointment],
  synchronize: false,
  logging: false,
});