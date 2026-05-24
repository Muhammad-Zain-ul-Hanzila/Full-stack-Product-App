import { useState } from "react";
import axios from "axios";

const FilterByCategory = () => {
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);

  const handleChange = async (e) => {
    const cat = e.target.value;
    setCategory(cat);

    if (cat === "") return;

    try {
      const res = await axios.get(
        `http://localhost:5000/api/products/category/${cat}`
      );
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Filter By Category</h2>

      <select value={category} onChange={handleChange}>
        <option value="">Select Category</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Books">Books</option>
        <option value="Food">Food</option>
        <option value="Other">Other</option>
      </select>

      <div className="product-grid" style={{ marginTop: "20px" }}>
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="price">Rs {p.price}</p>
            <p><b>{p.category}</b></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterByCategory;