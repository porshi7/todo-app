import { getItems } from "./api.js";
import { renderItems, showFormError, clearForm, setupEvents } from "./ui.js";

// All changes stay in this array until the page is refreshed.
let items = [];
let nextId = 1;
let isLoading = false;
let errorMessage = "";

function render() {
  renderItems(items, isLoading, errorMessage);
}

async function loadItems() {
  isLoading = true;
  errorMessage = "";
  showFormError("");
  render();

  try {
    const products = await getItems();
    // Each product becomes a shopping task that starts as not bought.
    items = products.map(product => ({
      id: product.id,
      title: product.title,
      completed: false
    }));
    nextId = Math.max(0, ...items.map(item => item.id)) + 1;
  } catch {
    items = [];
    errorMessage = "We couldn't load the grocery items. Check your connection and try again.";
  } finally {
    isLoading = false;
    render();
  }
}

function addItem(title) {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    showFormError("Please enter an item name.");
    return;
  }

  items.unshift({ id: nextId++, title: cleanTitle, completed: false });
  showFormError("");
  render();
  clearForm();
}

function toggleItem(id) {
  const item = items.find(item => item.id === id);
  if (item) {
    item.completed = !item.completed;
    render();
  }
}

function deleteItem(id) {
  items = items.filter(item => item.id !== id);
  render();
}

setupEvents(addItem, toggleItem, deleteItem, loadItems);
loadItems();
