import { Field, InputType } from "type-graphql";

// GraphQL input shapes. Business validation (trimming, email format, lengths)
// lives in src/validators and runs in the services.

@InputType()
export class SignupInput {
  @Field(() => String)
  name!: string;

  @Field(() => String)
  email!: string;

  @Field(() => String)
  phone!: string;

  @Field(() => String, { nullable: true })
  company?: string | null;

  @Field(() => String)
  password!: string;
}

@InputType()
export class ContactInput {
  @Field(() => String)
  name!: string;

  @Field(() => String)
  phone!: string;

  @Field(() => String)
  email!: string;

  @Field(() => String)
  message!: string;
}
