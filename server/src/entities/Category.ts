import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Field, ID, ObjectType } from "type-graphql";
import { Product } from "./Product";

@ObjectType()
@Entity({ name: "categories" })
@Unique("categories_title_key", ["title"])
export class Category {
  @Field(() => ID)
  @PrimaryGeneratedColumn({ type: "integer", primaryKeyConstraintName: "categories_pkey" })
  id!: number;

  @Field(() => String)
  @Column({ type: "text" })
  title!: string;

  @Column({ name: "sort_order", type: "integer" })
  sortOrder!: number;

  @Field(() => [Product])
  @OneToMany(() => Product, (product) => product.category)
  products!: Product[];
}
