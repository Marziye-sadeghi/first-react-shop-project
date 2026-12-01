import ProductCard from "./productCard";
import type { product } from "../type/product";

type Props = {
  products: product[];
};

export default function ProductList({
  products,
}: Props) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}