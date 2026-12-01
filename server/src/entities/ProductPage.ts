import { Column, Entity, OneToMany, PrimaryColumn } from "typeorm";
import { Field, ObjectType } from "type-graphql";
import { ProductItem } from "./ProductItem";

@ObjectType()
@Entity({ name: "product_pages" })
export class ProductPage {
  @Field(() => String)
  @PrimaryColumn({ type: "text", primaryKeyConstraintName: "product_pages_pkey" })
  slug!: string;

  @Field(() => String)
  @Column({ type: "text" })
  title!: string;

  @Field(() => String)
  @Column({ type: "text" })
  description!: string;

  @Field(() => [ProductItem])
  @OneToMany(() => ProductItem, (item) => item.page)
  items!: ProductItem[];
}
