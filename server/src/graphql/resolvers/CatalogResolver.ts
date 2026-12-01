import { Arg, Query, Resolver } from "type-graphql";
import { Brand, Category, ProductPage } from "../../entities";
import { catalogService } from "../../services/catalog.service";
import { BrandSection } from "../types/BrandSection";

@Resolver()
export class CatalogResolver {
  @Query(() => [Category])
  categories(): Promise<Category[]> {
    return catalogService.getCategories();
  }

  @Query(() => ProductPage)
  productPage(@Arg("slug", () => String) slug: string): Promise<ProductPage> {
    return catalogService.getProductPage(slug);
  }

  @Query(() => [Brand])
  brands(@Arg("section", () => BrandSection) section: BrandSection): Promise<Brand[]> {
    return catalogService.getBrands(section);
  }
}
