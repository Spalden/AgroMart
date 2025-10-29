import * as z from "zod";

export const UserSchema = z.object({
  username: z.string(),
  email: z.string(),
  phone: z.string(),
  password: z.string(),
  role: z.enum(["FARMER", "BUYER"])
});
 
export const LogSchema=z.object({
  email: z.string(),
  password: z.string(),

});

