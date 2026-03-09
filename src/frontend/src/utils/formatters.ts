/**
 * Format a bigint or number follower count to a compact string
 * e.g. 142000n → "142K", 1200000n → "1.2M"
 */
export function formatFollowers(count: bigint | number): string {
  const n = typeof count === "bigint" ? Number(count) : count;
  if (n >= 1_000_000) {
    const val = n / 1_000_000;
    return `${val % 1 === 0 ? val : val.toFixed(1)}M`;
  }
  if (n >= 1_000) {
    const val = n / 1_000;
    return `${val % 1 === 0 ? val : val.toFixed(1)}K`;
  }
  return String(n);
}
