import type { GraphQLSchema } from "graphql";
import { buildSchema } from "type-graphql";
import { authChecker } from "./auth-checker";
import { resolvers } from "./resolvers";

/** Builds the GraphQL schema from the decorated resolver, entity and type classes. */
export function createSchema(): Promise<GraphQLSchema> {
  return buildSchema({
    resolvers,
    authChecker,
    validate: false, // inputs are validated with zod in the services
  });
}
