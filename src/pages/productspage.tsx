import { useState } from "react";
import ProductList from "../components/productList";
import { products } from "../data/products";

export default function ProductsPage() {
const [search, setSearch] = useState(""); 
const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div className="products-container">
      <h1 className="products-title">محصولات</h1>
      <input
    type="text"
    placeholder="جست‌وجوی محصول..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="search-input"
  />
      {filteredProducts.length > 0 ? (
  <ProductList products={filteredProducts} />
) : (
  <p className="no-products">
    محصولی با این نام پیدا نشد
  </p>
)}
    </div>
  );
}