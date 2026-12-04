# Grocery Shopping List

A grocery-themed to-do app made with HTML, original CSS and plain JavaScript. Each grocery is a task to buy something. Adding an item adds a task; checking Bought completes it. Users can delete items and see how many have been bought. Loading, readable error and empty states are included. All app text is in English.

## API

DummyJSON groceries: https://dummyjson.com/products/category/groceries?limit=8

The assignment permits another free public API when it is named in the README. This endpoint needs no key and returns an object containing a `products` array. `api.js` returns that array. `main.js` turns each product into a shopping task with `{ id, title, completed: false }`. Items initially mean things to buy, so they all start as not bought. Only the product names are used; prices, images and checkout are outside this app.

## Required folder structure

- `index.html`: page structure; loads only `js/main.js` with `type="module"`.
- `css/style.css`: original responsive styles, including a mobile layout for 375px.
- `js/api.js`: requests and checks the grocery API response. No DOM access.
- `js/ui.js`: renders the HTML, states, bought count and event listeners. No fetch calls.
- `js/main.js`: imports both modules, turns products into shopping tasks, stores the array, rejects empty names and updates the data before rendering again.

No framework, library, downloaded template or inline JavaScript is used. All changes stay in memory. Refresh fetches the grocery list again and resets the bought marks. There is no localStorage or database.

## Run

1. Extract `grocery-shopping-list.zip` into a new folder.
2. Open the inner `todo-app` folder in VS Code. Its name is kept to match the assignment.
3. Install Live Server, then right-click `index.html` and select **Open with Live Server**.
4. Use an address starting with `http://127.0.0.1`. Do not double-click the HTML file or use `file://`.
5. The heading will say **Grocery Shopping List**. Use Ctrl+Shift+R if an older page is cached.

## Check the features

- Load the page: grocery names arrive from the API, with a bought count.
- Add Milk: the list and total count update.
- Submit an empty or spaces-only name: a visible validation message appears.
- Check Milk: its status becomes Bought, its title is crossed out and the bought count increases.
- Uncheck it: it becomes To buy again.
- Delete an item: it disappears and the count updates.
- Delete all items: the empty message appears. Adding an item works again.
- Enable Offline in browser DevTools and reload: a readable error and Try Again appear. Disable Offline and click Try Again to recover.
- Use a 375px viewport: the form stacks and the rows adapt to fit the screen. Verify that no horizontal scrolling appears.
- Refresh after editing: the original API list returns.

## Simple viva explanation

"This is a grocery shopping to-do app. Each item is something I need to buy. The API module loads grocery names. The UI module displays the list. The main module connects them and stores the items in an array. When I add, buy or delete an item, I update the array and render the list again."

- **What does completed mean?** `true` means bought; `false` means still to buy.
- **Why trim()?** It removes spaces at both ends so a spaces-only name is rejected.
- **Why render again?** The page needs to show the latest array after every change.
- **How is the count calculated?** `filter()` finds bought items, then `.length` counts them.
- **How is an item found?** `find()` gets the item with the matching ID.
- **How is deletion done?** `filter()` keeps every item except the selected ID.
- **Why three JS files?** API communication, page updates and app logic have separate jobs. Import and export connect them.
- **Why does refresh reset the list?** The array is in memory, so it is recreated when the page loads.

## Submission

Push the contents of `todo-app` to your own public GitHub repository and submit the repository link in Google Classroom.
