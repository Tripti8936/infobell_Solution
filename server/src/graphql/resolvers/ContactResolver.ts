import { Arg, Ctx, Mutation, Resolver } from "type-graphql";
import { contactService } from "../../services/contact.service";
import { ContactInput } from "../types/inputs";
import type { Context } from "../context";

@Resolver()
export class ContactResolver {
  @Mutation(() => Boolean)
  async submitContact(
    @Arg("input", () => ContactInput) input: ContactInput,
    @Ctx() context: Context,
  ): Promise<boolean> {
    await contactService.submit(input, context.req.ip ?? "unknown");
    return true;
  }
}
