# FSD-SN-49: Product Details Page Using URL Params

A mini React application demonstrating dynamic routing and URL parameters using `react-router-dom`. Users can browse a list of products and click on any item to view its specific details on a dynamically generated route.

## Features
- **Dynamic Routing:** Uses `:id` route parameters (`/products/:id`) instead of static routes for every item.
- **URL Parameter Extraction:** Utilizes the `useParams()` hook to read the product ID from the URL.
- **Programmatic Navigation:** Uses the `useNavigate()` hook to return to the product listing page.
- **Type Conversion:** Converts string URL parameters to numbers (`Number(id)`) for accurate data matching.
- **Error Handling:** Gracefully handles non-existent or invalid product IDs without crashing the app.

## Tech Stack
- React (Vite)
- React Router DOM (`react-router-dom`)
- CSS3

## Folder Structure
```text
FSD-SN-49-React-URL-Params_Product Details Page Using URL Params/
└── frontend/
    ├── src/
    │   ├── data/
    │   │   └── products.js         # Mock product dataset
    │   ├── pages/
    │   │   ├── ProductList.jsx     # Displays all products with dynamic Links
    │   │   └── ProductDetails.jsx  # Extracts URL param and renders specific product
    │   ├── App.jsx                 # Route configuration
    │   ├── App.css                 # Styling
    │   └── main.jsx                # BrowserRouter setup
    └── README.md
```

## How to Run Locally

1. **Navigate to the project folder:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Visit `http://localhost:5173` to view the application.
