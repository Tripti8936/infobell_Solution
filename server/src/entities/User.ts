import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from "typeorm";
import { Field, ID, ObjectType } from "type-graphql";

@ObjectType()
@Entity({ name: "users" })
// Case-insensitive unique email: unique index on lower(email). TypeORM can't express
// that index, so the migration creates it and `synchronize: false` tells TypeORM to leave it alone.
@Index("users_email_lower_idx", { synchronize: false })
export class User {
  @Field(() => ID)
  @PrimaryGeneratedColumn({ type: "integer", primaryKeyConstraintName: "users_pkey" })
  id!: number;

  @Field(() => String)
  @Column({ type: "text" })
  name!: string;

  @Field(() => String)
  @Column({ type: "text" })
  email!: string;

  @Field(() => String)
  @Column({ type: "text" })
  phone!: string;

  @Field(() => String, { nullable: true })
  @Column({ type: "text", nullable: true })
  company!: string | null;

  // Not exposed through GraphQL.
  @Column({ name: "password_hash", type: "text" })
  passwordHash!: string;

  // Exposed as an ISO string by UserResolver.createdAt.
  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;
}
