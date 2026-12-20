import { describe, expect, it } from "vitest"
import { enquirySchema } from "@/lib/enquirySchema"

const valid = {
  name: "Ravi",
  phone: "+91 98450 12345",
  preferWhatsapp: true,
  message: "Is the 7 kg washing machine in stock?",
  productId: "",
  storeType: "appliances",
  sessionId: "s-1",
}

describe("enquirySchema", () => {
  it("accepts a normal enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true)
  })

  it("defaults a missing message to an empty string", () => {
    const { message: _omit, ...rest } = valid
    const parsed = enquirySchema.parse(rest)
    expect(parsed.message).toBe("")
  })

  it.each([
    ["letters in the phone", { phone: "call me" }],
    ["a phone that is too short", { phone: "12345" }],
    ["an empty name", { name: "" }],
    ["a 1001-character message", { message: "x".repeat(1001) }],
    ["a product id that is not a UUID", { productId: "42" }],
    ["an empty session id", { sessionId: "" }],
  ])("rejects %s", (_label, patch) => {
    expect(enquirySchema.safeParse({ ...valid, ...patch }).success).toBe(false)
  })

  it("accepts a real product UUID", () => {
    const productId = "3f2b8c1e-4a5d-4e6f-9a7b-1c2d3e4f5a6b"
    expect(enquirySchema.safeParse({ ...valid, productId }).success).toBe(true)
  })
})
