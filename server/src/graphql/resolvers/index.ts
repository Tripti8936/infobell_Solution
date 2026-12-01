import { AuthResolver } from "./AuthResolver";
import { CatalogResolver } from "./CatalogResolver";
import { ContactResolver } from "./ContactResolver";
import { UserResolver } from "./UserResolver";

export const resolvers = [AuthResolver, UserResolver, CatalogResolver, ContactResolver] as const;
