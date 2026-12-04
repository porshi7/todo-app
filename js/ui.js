// This file creates and updates HTML. It never requests API data.
const itemForm = document.querySelector("#item-form");
const itemFields = document.querySelector("#item-fields");
const titleInput = document.querySelector("#item-title");
const titleError = document.querySelector("#title-error");
const itemList = document.querySelector("#item-list");
const itemCount = document.querySelector("#item-count");
const stateMessage = document.querySelector("#state-message");
const errorState = document.querySelector("#error-state");
const errorMessage = document.querySelector("#error-message");
const retryButton = document.querySelector("#retry-button");

export function renderItems(items, isLoading, error) {
  const boughtCount = items.filter(item => item.completed).length;
  itemCount.textContent = `${boughtCount} of ${items.length} bought`;
  itemFields.disabled = isLoading || Boolean(error);
  itemList.setAttribute("aria-busy", String(isLoading));
  errorState.hidden = !error;
  errorMessage.textContent = error;

  stateMessage.hidden = true;
  if (isLoading) {
    stateMessage.textContent = "Loading grocery items...";
    stateMessage.hidden = false;
  } else if (!error && items.length === 0) {
    stateMessage.textContent = "Your shopping list is empty. Add an item above.";
    stateMessage.hidden = false;
  }

  // Always rebuild the list from the current array.
  itemList.replaceChildren();
  if (isLoading || error) return;

  items.forEach(item => {
    const row = document.createElement("li");
    row.className = item.completed ? "shopping-item bought" : "shopping-item";

    const label = document.createElement("label");
    label.className = "item-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.completed;
    checkbox.dataset.id = item.id;

    const title = document.createElement("span");
    title.className = "item-title";
    title.textContent = item.title;

    const status = document.createElement("span");
    status.className = "item-status";
    status.textContent = item.completed ? "Bought" : "To buy";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.id = item.id;
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete item: ${item.title}`);

    label.append(checkbox, title);
    row.append(label, status, deleteButton);
    itemList.append(row);
  });
}

export function showFormError(message) {
  titleError.textContent = message;
  titleError.hidden = !message;
  titleInput.setAttribute("aria-invalid", String(Boolean(message)));
  if (message) titleInput.focus();
}

export function clearForm() {
  itemForm.reset();
  titleInput.focus();
}

// Pass user actions to main.js, which changes the array.
export function setupEvents(onAdd, onToggle, onDelete, onRetry) {
  itemForm.addEventListener("submit", event => {
    event.preventDefault();
    onAdd(titleInput.value);
  });

  // Listeners stay on the list even when its rows are rebuilt.
  itemList.addEventListener("change", event => {
    if (event.target.matches('input[type="checkbox"][data-id]')) {
      onToggle(Number(event.target.dataset.id));
    }
  });

  itemList.addEventListener("click", event => {
    const button = event.target.closest(".delete-button");
    if (button) onDelete(Number(button.dataset.id));
  });

  retryButton.addEventListener("click", onRetry);
}
