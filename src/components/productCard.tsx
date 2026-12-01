import { Link } from "react-router-dom";
import  type { product } from "../type/product";

type Props = {
  product: product;
};

export default function ProductCard({
  product,
}: Props) {
  return (
    <div className="product-card">
  <img
    src={product.image}
    alt={product.title}
  />

  <div className="product-card-content">
    <h3>{product.title}</h3>

    <p className="product-price">
      {product.price}$
    </p>

    <Link
      className="details-btn"
      to={`/products/${product.id}`}
    >
      مشاهده جزئیات
    </Link>
  </div>
</div>
  );
}