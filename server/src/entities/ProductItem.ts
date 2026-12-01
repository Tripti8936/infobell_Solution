import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, type Relation } from "typeorm";
import { Field, Float, ID, ObjectType } from "type-graphql";
import { ProductPage } from "./ProductPage";
import { numericTransformer } from "../utils/transformers";

@ObjectType()
@Entity({ name: "product_items" })
export class ProductItem {
  /**
   * Integer in the database. Generated fallback pages (see catalog.service) use string ids
   * like "pos-1" so Apollo's client cache never mixes them up with real rows.
   */
  @Field(() => ID)
  @PrimaryGeneratedColumn({ type: "integer", primaryKeyConstraintName: "product_items_pkey" })
  id!: number | string;

  @Column({ name: "page_slug", type: "text" })
  pageSlug!: string;

  @ManyToOne(() => ProductPage, (page) => page.items, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({
    name: "page_slug",
    referencedColumnName: "slug",
    foreignKeyConstraintName: "product_items_page_slug_fkey",
  })
  page!: Relation<ProductPage>;

  @Field(() => String)
  @Column({ type: "text" })
  name!: string;

  @Field(() => String)
  @Column({ type: "text" })
  brand!: string;

  @Field(() => String)
  @Column({ name: "image_path", type: "text" })
  image!: string;

  @Field(() => String)
  @Column({ type: "text" })
  price!: string;

  @Field(() => Float)
  @Column({ type: "numeric", precision: 2, scale: 1, transformer: numericTransformer })
  rating!: number;

  @Field(() => [String])
  @Column({ type: "text", array: true, default: () => "'{}'" })
  features!: string[];

  @Column({ name: "sort_order", type: "integer" })
  sortOrder!: number;
}
