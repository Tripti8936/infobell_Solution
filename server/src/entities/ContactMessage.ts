import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

/** Contact-form submissions. Stored only; not exposed through GraphQL. */
@Entity({ name: "contact_messages" })
@Index("contact_messages_ip_created_at_idx", ["ipAddress", "createdAt"])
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

  /** Client IP used for rate limiting. Nullable because older rows predate this column. */
  @Column({ name: "ip_address", type: "text", nullable: true })
  ipAddress!: string | null;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;
}
