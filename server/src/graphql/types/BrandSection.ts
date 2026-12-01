import { registerEnumType } from "type-graphql";

export enum BrandSection {
  service = "service",
  trusted = "trusted",
}

registerEnumType(BrandSection, { name: "BrandSection" });
