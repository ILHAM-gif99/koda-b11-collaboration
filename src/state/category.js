export function formatCategoryLabel(str) {
  const spaced = str.replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  if (!spaced) {
    return "";
  }
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).toLowerCase();
}
