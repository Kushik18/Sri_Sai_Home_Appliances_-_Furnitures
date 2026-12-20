/** Strip everything but letters, digits and spaces so the query is safe inside ILIKE patterns. */
export function normalizeSearchQuery(query: string): string {
  return query.trim().replace(/[^a-zA-Z0-9\s]/g, "")
}

export function storeNameFor(storeType: string): "Appliances" | "Furniture" {
  return storeType === "appliances" ? "Appliances" : "Furniture"
}
