import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Patient } from "./Patient";

@Entity({ name: "appointment" })
export class Appointment {
  @PrimaryGeneratedColumn()
  appointment_id: number;

  @Column()
  patientid: number;

  @Column()
  date: string;

  @Column()
  time: string;

  @Column()
  reason: string;

  @ManyToOne(() => Patient)
  @JoinColumn({ name: "patientid" })
  patient: Patient;
}