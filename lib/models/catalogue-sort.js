/**
 * ModelCard serializes missing context, stability and latency as 0, -1
 * and Number.MAX_SAFE_INTEGER respectively.
 * @param {string | undefined} raw
 * @param {string} order
 * @returns {number | null}
 */
function sortValue(raw, order) {
  if (!raw?.trim()) return null;

  const value = order === "updated" ? Date.parse(raw) : Number(raw);
  if (!Number.isFinite(value)) return null;
  if (order === "context" && value <= 0) return null;
  if (order === "success" && value < 0) return null;
  if (order === "latency" && (value < 0 || value === Number.MAX_SAFE_INTEGER)) return null;
  return value;
}

/**
 * @param {Record<string, string | undefined>} left
 * @param {Record<string, string | undefined>} right
 * @param {string} order
 */
export function compareCatalogueValues(left, right, order) {
  const nameOrder = (left.name ?? "").localeCompare(right.name ?? "", undefined, { numeric: true });
  if (order === "name") return nameOrder;

  const a = sortValue(left[order], order);
  const b = sortValue(right[order], order);
  if (a === null || b === null) {
    return a === b ? nameOrder : a === null ? 1 : -1;
  }
  return (order === "latency" ? a - b : b - a) || nameOrder;
}
