/**
 * Produces a short hex string that *looks* like a content hash for display
 * in audit log entries (e.g. `doc_hash=sha256:8f2a91e…`). This is explicitly
 * cosmetic — a real deployment would surface the actual hash GroundSet
 * computed, not generate one client-side. Isolating it here means the
 * moment real data is wired in, this is the one function to delete.
 */
export function fakeHash(length = 7): string {
  const chars = 'abcdef0123456789';
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}
