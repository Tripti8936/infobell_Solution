import { Arg, Mutation, Resolver } from "type-graphql";
import { contactService } from "../../services/contact.service";
import { ContactInput } from "../types/inputs";

@Resolver()
export class ContactResolver {
  @Mutation(() => Boolean)
  async submitContact(@Arg("input", () => ContactInput) input: ContactInput): Promise<boolean> {
    await contactService.submit(input);
    return true;
  }
}
