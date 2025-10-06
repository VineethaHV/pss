import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "patient" })
export class Patient {
  @PrimaryGeneratedColumn()
  patientid: number;

  @Column()
  first_name: string;

  @Column()
  last_name: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  phone: string;
}