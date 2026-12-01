import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique, type Relation } from "typeorm";
import { Field, ID, ObjectType } from "type-graphql";
import { Category } from "./Category";

@ObjectType()
@Entity({ name: "products" })
@Unique("products_slug_key", ["slug"])
export class Product {
  @Field(() => ID)
  @PrimaryGeneratedColumn({ type: "integer", primaryKeyConstraintName: "products_pkey" })
  id!: number;

  @Field(() => String)
  @Column({ type: "text" })
  slug!: string;

  @Field(() => String)
  @Column({ type: "text" })
  name!: string;

  @Field(() => String)
  @Column({ name: "image_path", type: "text" })
  image!: string;

  @Column({ name: "sort_order", type: "integer" })
  sortOrder!: number;

  @Column({ name: "category_id", type: "integer" })
  categoryId!: number;

  @ManyToOne(() => Category, (category) => category.products, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "category_id", foreignKeyConstraintName: "products_category_id_fkey" })
  category!: Relation<Category>;
}
