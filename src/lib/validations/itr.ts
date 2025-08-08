import * as z from "zod";

// Step 1 schema
export const personalInfoSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  pan_number: z.string().min(10, { message: "PAN Number is required" }),
  password: z.string().min(1, { message: "Password is required" }),
  email: z.string().email({ message: "Valid email is required" }),
  contact_number: z.string().min(10, { message: "Contact number is required" }),
  current_address: z
    .string()
    .min(1, { message: "Current address is required" }),
  bank_account_name: z.string().optional(),
  account_type: z.string().optional(),
  ifsc_code: z.string().optional(),
  account_number: z.string().optional(),
  bank_name: z.string().optional(),
  director_id: z.string().optional(),
  foreign_assets: z.string().optional(),
});

// Step 3 schema - using string type for radio buttons
export const questionnaireSchema = z.object({
  income_from_house_property: z.string(),
  trade_in_securities: z.string(),
  holds_unlisted_or_foreign_shares: z.string(),
  is_director: z.string(),
  income_from_business: z.string(),
  has_foreign_account: z.string(),
  stayed_in_india_180_days: z.string(),
  additional_info: z.string().optional(),
});

export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;
export type QuestionnaireFormValues = z.infer<typeof questionnaireSchema>;
