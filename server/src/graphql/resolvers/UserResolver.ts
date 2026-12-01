import { FieldResolver, Resolver, Root } from "type-graphql";
import { User } from "../../entities";

/** Computed fields on the User type. */
@Resolver(() => User)
export class UserResolver {
  /** Exposed as an ISO-8601 string to keep the API's `createdAt: String!` contract. */
  @FieldResolver(() => String)
  createdAt(@Root() user: User): string {
    return user.createdAt.toISOString();
  }
}
