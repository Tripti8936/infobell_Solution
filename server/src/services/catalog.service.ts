import { AppDataSource } from "../database/data-source";
import { Brand, Category, ProductItem, ProductPage } from "../entities";
import type { BrandSection } from "../graphql/types/BrandSection";

/** Same fallback the original site generated for product slugs without curated data. */
function defaultProductPage(slug: string): ProductPage {
  const spaced = slug.replace("-", " "); // the original replaced only the first hyphen
  const image = `/uploads/placeholder.svg?height=300&width=300&query=${slug}`;
  const item = (n: number, fields: Pick<ProductItem, "name" | "brand" | "price" | "rating" | "features">) =>
    Object.assign(new ProductItem(), { id: `${slug}-${n}`, image, ...fields });

  return Object.assign(new ProductPage(), {
    slug,
    title: slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    description: `Professional ${spaced} from leading brands`,
    items: [
      item(1, {
        name: `Premium ${spaced}`,
        brand: "Samsung",
        price: "₹25,000",
        rating: 4.5,
        features: ["High Quality", "Durable Design", "Professional Grade", "Warranty Included"],
      }),
      item(2, {
        name: `Professional ${spaced}`,
        brand: "Dell",
        price: "₹30,000",
        rating: 4.6,
        features: ["Enterprise Grade", "Advanced Features", "Reliable Performance", "24/7 Support"],
      }),
    ],
  });
}

export const catalogService = {
  getCategories(): Promise<Category[]> {
    return AppDataSource.getRepository(Category).find({
      relations: { products: true },
      order: { sortOrder: "ASC", products: { sortOrder: "ASC" } },
    });
  },

  async getProductPage(slug: string): Promise<ProductPage> {
    const page = await AppDataSource.getRepository(ProductPage).findOne({
      where: { slug },
      relations: { items: true },
      order: { items: { sortOrder: "ASC" } },
    });
    return page ?? defaultProductPage(slug);
  },

  getBrands(section: BrandSection): Promise<Brand[]> {
    return AppDataSource.getRepository(Brand).find({
      where: { section },
      order: { sortOrder: "ASC" },
    });
  },
};
