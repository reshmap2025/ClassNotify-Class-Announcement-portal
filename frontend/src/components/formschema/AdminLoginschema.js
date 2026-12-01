
import { z } from "zod";

export const adminloginschema = z.object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Password must contain at least 6 characters")
});
