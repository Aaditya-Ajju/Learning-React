import React, { useState } from 'react';
import './ProductList.css';

function ProductList() {
  const productsData = [
    { id: 1, name: "Running Shoes", price: 1200, category: "Shoes" },
    { id: 2, name: "T-Shirt", price: 400, category: "Clothes" },
    { id: 3, name: "Jeans", price: 1500, category: "Clothes" },
    { id: 4, name: "Sneakers", price: 2000, category: "Shoes" },
    { id: 5, name: "Cap", price: 300, category: "Accessories" },
    { id: 6, name: "Socks", price: 150, category: "Accessories" },
    { id: 7, name: "Jacket", price: 2500, category: "Clothes" },
    { id: 8, name: "Boots", price: 3500, category: "Shoes" },
    { id: 9, name: "Belt", price: 800, category: "Accessories" },
    { id: 10, name: "Formal Shoes", price: 3000, category: "Shoes" },
    { id: 11, name: "Shorts", price: 600, category: "Clothes" },
    { id: 12, name: "Sunglasses", price: 1200, category: "Accessories" },
  ];

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("None");


  const filteredProducts = productsData
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "LowToHigh") return a.price - b.price;
      if (sort === "HighToLow") return b.price - a.price;
      return 0;
    });

  return (
    <div className="product-container">
      <h1>Product Listing</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-dropdown">
          <option value="None">Sort By Price</option>
          <option value="LowToHigh">Low to High</option>
          <option value="HighToLow">High to Low</option>
        </select>
      </div>

      <div className="product-list">
        {filteredProducts.map((p) => (
          <div key={p.id} className="product-card">
            <h2>{p.name}</h2>
            <p>Category: {p.category}</p>
            <p>Price: ₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
