// This file only requests and checks API data.
const API_URL = "https://dummyjson.com/products/category/groceries?limit=8";

export async function getItems() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("The grocery request failed.");
  }

  const data = await response.json();

  if (!Array.isArray(data.products)) {
    throw new Error("The response does not contain a product list.");
  }

  return data.products;
}
