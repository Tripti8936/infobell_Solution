import { Brand } from "./Brand";
import { Category } from "./Category";
import { ContactMessage } from "./ContactMessage";
import { Product } from "./Product";
import { ProductItem } from "./ProductItem";
import { ProductPage } from "./ProductPage";
import { User } from "./User";

export { Brand, Category, ContactMessage, Product, ProductItem, ProductPage, User };

/** Every entity registered with the DataSource. */
export const entities = [User, Category, Product, ProductPage, ProductItem, Brand, ContactMessage];
