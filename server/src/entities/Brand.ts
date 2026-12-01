import { Check, Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Field, ID, ObjectType } from "type-graphql";
import { BrandSection } from "../graphql/types/BrandSection";

@ObjectType()
@Entity({ name: "brands" })
@Unique("brands_section_sort_order_key", ["section", "sortOrder"])
@Check("brands_section_check", `"section" IN ('service', 'trusted')`)
export class Brand {
  @Field(() => ID)
  @PrimaryGeneratedColumn({ type: "integer", primaryKeyConstraintName: "brands_pkey" })
  id!: number;

  @Column({ type: "text" })
  section!: BrandSection;

  @Field(() => String)
  @Column({ type: "text" })
  name!: string;

  @Field(() => String)
  @Column({ name: "logo_path", type: "text" })
  logo!: string;

  @Column({ name: "sort_order", type: "integer" })
  sortOrder!: number;
}
