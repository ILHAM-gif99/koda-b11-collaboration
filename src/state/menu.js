export async function fetchMenuCategories() {
  const response = await fetch("https://raw.githubusercontent.com/fulsep/koda-b11-collaboration/refs/heads/main/menuCategories.json")
  const data = await response.json()
  return data
}

export default fetchMenuCategories;
