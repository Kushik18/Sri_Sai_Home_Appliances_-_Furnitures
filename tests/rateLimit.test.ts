import { afterEach, describe, expect, it, vi } from "vitest"
import { checkRateLimit } from "@/lib/rateLimit"

afterEach(() => vi.useRealTimers())

describe("checkRateLimit", () => {
  it("allows up to the limit, then blocks", () => {
    const id = `burst-${Math.random()}`
    expect(checkRateLimit(id, 3, 60_000)).toEqual({ success: true, remaining: 2 })
    expect(checkRateLimit(id, 3, 60_000)).toEqual({ success: true, remaining: 1 })
    expect(checkRateLimit(id, 3, 60_000)).toEqual({ success: true, remaining: 0 })
    expect(checkRateLimit(id, 3, 60_000)).toEqual({ success: false, remaining: 0 })
  })

  it("resets once the window has passed", () => {
    vi.useFakeTimers()
    const id = `window-${Math.random()}`
    checkRateLimit(id, 1, 1_000)
    expect(checkRateLimit(id, 1, 1_000).success).toBe(false)
    vi.advanceTimersByTime(1_001)
    expect(checkRateLimit(id, 1, 1_000).success).toBe(true)
  })

  it("counts each identifier separately", () => {
    const a = `a-${Math.random()}`, b = `b-${Math.random()}`
    checkRateLimit(a, 1, 60_000)
    expect(checkRateLimit(a, 1, 60_000).success).toBe(false)
    expect(checkRateLimit(b, 1, 60_000).success).toBe(true)
  })
})
