import { z } from "zod"

export const enquirySchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  phone: z.string().regex(/^[0-9+\s\-]{7,15}$/, "Invalid phone number"),
  preferWhatsapp: z.boolean(),
  message: z.string().max(1000, "Message too long").optional().default(""),
  productId: z.string().uuid().optional().or(z.literal("")),
  storeType: z.string().min(1),
  sessionId: z.string().min(1).max(100),
})
