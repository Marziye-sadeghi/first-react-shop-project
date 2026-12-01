import {
  useParams,
  Navigate,
} from "react-router-dom";

import { useState } from "react";

import { products } from "../data/products";
import QuantitySelector from "../components/number";
import { useCart } from "../context/cardcontext";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  if (!product) {
    return <Navigate to="/" />;
  }

  const handleAddToCart = () => {
    

    addToCart(product.id, quantity);
  };

  return (
   <div className="product-details">
  <img
    src={product.image}
    alt={product.title}
  />

  <div className="product-info">
    <h1>{product.title}</h1>

    <p className="product-description">
      {product.description}
    </p>

    <p className="product-price-large">
      {product.price}$
    </p>

    <QuantitySelector
      value={quantity}
      onChange={setQuantity}
    />

    <button
      className="add-cart-btn"
      onClick={handleAddToCart}
    >
      افزودن به سبد خرید
    </button>
  </div>
</div>
  );
}