/**
 * Loads the site catalogue (categories, products, product pages, brands).
 * Re-running it replaces catalogue data only. Users and contact messages are never touched.
 */
import { connectDatabase, disconnectDatabase } from "../data-source";
import { Brand, Category, Product, ProductItem, ProductPage } from "../../entities";
import { BrandSection } from "../../graphql/types/BrandSection";
import { categories, productPages, serviceBrands, trustedBrands } from "./seed-data";

async function seed() {
  const dataSource = await connectDatabase();

  await dataSource.transaction(async (manager) => {
    await manager.query(
      "TRUNCATE product_items, product_pages, products, categories, brands RESTART IDENTITY CASCADE",
    );

    for (const [ci, data] of categories.entries()) {
      const category = await manager.save(manager.create(Category, { title: data.title, sortOrder: ci }));
      await manager.insert(
        Product,
        data.products.map((p, pi) => ({
          categoryId: category.id,
          slug: p.slug,
          name: p.name,
          image: p.image,
          sortOrder: pi,
        })),
      );
    }

    for (const page of productPages) {
      await manager.insert(ProductPage, { slug: page.slug, title: page.title, description: page.description });
      if (page.items.length === 0) continue;
      await manager.insert(
        ProductItem,
        page.items.map((item, ii) => ({
          pageSlug: page.slug,
          name: item.name,
          brand: item.brand,
          image: item.image,
          price: item.price,
          rating: item.rating,
          features: item.features,
          sortOrder: ii,
        })),
      );
    }

    const brandRows = (section: BrandSection, list: { name: string; logo: string }[]) =>
      list.map((b, bi) => ({ section, name: b.name, logo: b.logo, sortOrder: bi }));
    await manager.insert(Brand, [
      ...brandRows(BrandSection.service, serviceBrands),
      ...brandRows(BrandSection.trusted, trustedBrands),
    ]);
  });

  console.log("Seed complete.");
}

seed()
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exitCode = 1;
  })
  .finally(disconnectDatabase);
