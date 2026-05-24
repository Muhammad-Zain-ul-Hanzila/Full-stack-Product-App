import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";
import "./App.css";

import FilterByCategory from "./components/FilterByCategory";

function App() {
  return (
    <div className="app-container">
      <h1>Product Catalog</h1>

      <AddProduct />
      <ProductList />

      <FilterByCategory />
    </div>
  );
}

export default App;

