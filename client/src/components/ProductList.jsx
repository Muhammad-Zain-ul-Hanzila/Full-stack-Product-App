import { useEffect, useState } from "react";
import axios from "axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
  <div className="product-grid">
    {products.map((p) => (
      <div className="product-card" key={p.id}>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <p className="price">Rs {p.price}</p>
      </div>
    ))}
  </div>
);
 
};

export default ProductList;