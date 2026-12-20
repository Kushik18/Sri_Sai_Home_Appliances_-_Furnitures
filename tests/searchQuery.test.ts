import { describe, expect, it } from "vitest"
import { normalizeSearchQuery, storeNameFor } from "@/lib/searchQuery"

describe("normalizeSearchQuery", () => {
  it("keeps letters, digits and spaces", () => {
    expect(normalizeSearchQuery("  LG 7kg washer ")).toBe("LG 7kg washer")
  })

  it("strips SQL wildcards and quotes", () => {
    expect(normalizeSearchQuery("100%' OR '1'='1")).toBe("100 OR 11")
    expect(normalizeSearchQuery("sofa_set")).toBe("sofaset")
  })

  it("returns empty for punctuation only", () => {
    expect(normalizeSearchQuery("%%__''")).toBe("")
  })
})

describe("storeNameFor", () => {
  it("maps the URL segment to the store name", () => {
    expect(storeNameFor("appliances")).toBe("Appliances")
    expect(storeNameFor("furniture")).toBe("Furniture")
  })
})
