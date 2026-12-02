import { Arg, Ctx, Mutation, Resolver } from "type-graphql";
import { contactService } from "../../services/contact.service";
import type { Context } from "../context";
import { ContactInput } from "../types/inputs";

@Resolver()
export class ContactResolver {
  @Mutation(() => Boolean)
  async submitContact(
    @Arg("input", () => ContactInput) input: ContactInput,
    @Ctx() ctx: Context,
  ): Promise<boolean> {
    await contactService.submit(input, ctx.req.ip ?? "unknown");
    return true;
  }
}
