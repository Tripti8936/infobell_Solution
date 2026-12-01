import { Field, ObjectType } from "type-graphql";
import { User } from "../../entities";

@ObjectType()
export class AuthPayload {
  @Field(() => User)
  user!: User;
}
