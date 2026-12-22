import type { CartLine, Category } from '../types'
import { getProductById } from '../data/products'

// ---------------------------------------------------------------------------
// FREE-GIFT RULES (website redesign brief):
//   • Lip Care — free gifts at 4, 7 and 12 items (the bigger the better).
//   • Soaps    — buy 6, get 1 free (repeats every 6).
//   • Creams   — free gift when you buy 4 (repeats every 4).
// Perfume has no gift tier.
// ---------------------------------------------------------------------------

export interface GiftLine {
  category: Category
  count: number
  /** How many more items until the next free gift (0 once a tier is reached). */
  remaining: number
  /** The item count of the next gift tier, or null if already at the top tier. */
  next: number | null
  /** How many gifts have been unlocked so far. */
  earned: number
  message: string
  /** 0–100, progress toward the next gift (100 when the top tier is reached). */
  pct: number
}

export interface GiftStatus {
  /** One entry per gift-eligible category that currently has items in the cart. */
  active: GiftLine[]
  /** The single line best shown as the headline progress bar (closest to a gift). */
  primary: GiftLine | null
}

const LIP_TIERS = [4, 7, 12]
const SOAP_STEP = 6
const CREAM_STEP = 4

function plural(n: number, word: string): string {
  return `${n} more ${word}${n === 1 ? '' : 's'}`
}

function lipLine(count: number): GiftLine {
  const earned = LIP_TIERS.filter((t) => count >= t).length
  const next = LIP_TIERS.find((t) => t > count) ?? null
  const remaining = next ? next - count : 0
  const message = next
    ? `Add ${plural(remaining, 'lip product')} to unlock a free gift`
    : 'You have unlocked the biggest lip-care gift!'
  const pct = Math.min(100, (count / (next ?? LIP_TIERS[LIP_TIERS.length - 1])) * 100)
  return { category: 'Lip Care', count, remaining, next, earned, message, pct }
}

function steppedLine(
  category: Category,
  count: number,
  step: number,
  reward: string,
  word: string
): GiftLine {
  const earned = Math.floor(count / step)
  const next = (earned + 1) * step
  const remaining = next - count
  const into = count % step
  const message = `Add ${plural(remaining, word)} ${reward}`
  const pct = into === 0 && count > 0 ? 100 : (into / step) * 100
  return { category, count, remaining, next, earned, message, pct }
}

export function getGiftStatus(lines: CartLine[]): GiftStatus {
  const counts: Record<string, number> = {}
  for (const line of lines) {
    const product = getProductById(line.productId)
    if (!product) continue
    counts[product.category] = (counts[product.category] ?? 0) + line.quantity
  }

  const active: GiftLine[] = []
  if (counts['Lip Care']) active.push(lipLine(counts['Lip Care']))
  if (counts['Soaps']) active.push(steppedLine('Soaps', counts['Soaps'], SOAP_STEP, 'to get one free', 'soap'))
  if (counts['Creams']) active.push(steppedLine('Creams', counts['Creams'], CREAM_STEP, 'to unlock a free gift', 'cream'))

  // Headline the line closest to its next gift; a just-earned tier (remaining 0) wins.
  const primary =
    active.length > 0
      ? [...active].sort((a, b) => a.remaining - b.remaining)[0]
      : null

  return { active, primary }
}
