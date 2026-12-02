import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

/** Contact-form submissions. Stored only; not exposed through GraphQL. */
@Entity({ name: "contact_messages" })
export class ContactMessage {
  @PrimaryGeneratedColumn({ type: "integer", primaryKeyConstraintName: "contact_messages_pkey" })
  id!: number;

  @Column({ type: "text" })
  name!: string;

  @Column({ type: "text" })
  phone!: string;

  @Column({ type: "text" })
  email!: string;

  @Column({ type: "text" })
  message!: string;

  @Column({ type: "text", name: "ip" })
  ip!: string;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;
}
