function maxInArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return undefined;
  return arr.reduce((m, v) => (v > m ? v : m), arr[0]);
}

function minInArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return undefined;
  return arr.reduce((m, v) => (v < m ? v : m), arr[0]);
}

function sumArray(arr) {
  if (!Array.isArray(arr)) return undefined;
  return arr.reduce((s, v) => s + (Number(v) || 0), 0);
}

function filterArray(arr, predicate) {
  if (!Array.isArray(arr)) return [];
  if (typeof predicate !== 'function') return [];
  return arr.filter(predicate);
}

module.exports = {
  maxInArray,
  minInArray,
  sumArray,
  filterArray,
};
