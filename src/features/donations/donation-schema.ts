import { z } from "zod";
export const donationFormSchema = z.object({
  projectId: z.string().min(1,"Choose a destination."),
  amount: z.string().refine(value => /^\d+(\.\d{1,2})?$/.test(value) && Number(value) >= 1 && Number(value) <= 100000, "Enter an amount from $1 to $100,000 with up to two decimal places."),
  frequency: z.enum(["once","monthly"]),
  name: z.string().trim().min(2,"Enter at least two characters for your name.").max(100),
  email: z.email("Enter a valid email address."),
  country: z.string().min(1,"Choose your country."),
  anonymous: z.boolean(), updates: z.boolean(), dedication: z.string().max(250,"Keep the dedication under 250 characters."),
  method: z.enum(["Card preview","PayPal preview","Bank transfer preview","Zelle preview","Check preview","Employer matching preview"]),
});
export type DonationFormValues = z.infer<typeof donationFormSchema>;
