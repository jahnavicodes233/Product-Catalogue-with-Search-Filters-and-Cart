# Product Catalogue with Search, Filters and Cart

Responsive shopping catalogue built with HTML, CSS and vanilla JavaScript. Product cards load from `products.json`.

## Features
- 12 sample products in multiple categories
- Live name search, category filter and combined filtering
- Sort by price ascending, price descending, or rating
- Add to cart, adjust quantities, and remove items
- Cart count and calculated total
- Cart saved in browser `localStorage`
- Clear no-results message, image alt text, and mobile layout

## Run locally
The page uses `fetch()` to load `products.json`, so run it through a local web server:
1. Extract the ZIP and open the folder in VS Code.
2. Use the Live Server extension.
3. Right-click `index.html` and choose **Open with Live Server**.

## Publish on GitHub Pages
1. Create a public GitHub repository and upload all project files.
2. Go to **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. Copy the published URL into this README.

**Live website:** [Add your GitHub Pages URL]  
**Repository:** [Add your GitHub repository URL]

## Test checklist
- [ ] Search by a product name.
- [ ] Combine search with a category.
- [ ] Test each sorting option.
- [ ] Add an item more than once.
- [ ] Change quantities and verify the total.
- [ ] Remove an item.
- [ ] Refresh and verify the cart is saved.
- [ ] Search for a word with no match.
- [ ] Check the layout on a phone-sized screen.
