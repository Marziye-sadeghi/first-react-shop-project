import { useCart } from "../context/cardcontext";
import { products } from "../data/products";

export default function CartPage() {

 const { items, removeFromCart, increaseQuantity, deleteFromCart } = useCart();

  const totalPrice = items.reduce((total, item) => {

  const product = products.find(
    (p) => p.id === item.productId
  );

  return total + (product ? product.price * item.quantity : 0);

    }, 0);


  
return (
  <div className="cart-page">

    <h1>سبد خرید من</h1>

    {items.length === 0 ? (
      <div className="empty-cart">
        <p>سبد خرید شما خالی است.</p>
      </div>
    ) : (

      <div className="cart-layout">

        {/* بخش محصولات */}
        <section className="cart-products">

          <h2>محصولات سبد خرید</h2>

          <div className="cart-items">

            {items.map((item) => {

              const product = products.find(
                (p) => p.id === item.productId
              );

              if (!product) return null;

              return (
                <div className="cart-item" key={item.productId}>

                  <div className="cart-product-info">

                    <img
                      src={product.image}
                      alt={product.title}
                    />

                    <div>
                      <h3>{product.title}</h3>

                      <p>
                        قیمت واحد: {product.price.toLocaleString()} تومان
                      </p>
                    </div>

                  </div>

                  <div className="cart-item-actions">

                    <div className="cart-quantity">

                      <button
                        onClick={() => removeFromCart(item.productId)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.productId)}
                      >
                        +
                      </button>

                    </div>
                    <button
                      className="delete-cart-btn"
                      onClick={() => deleteFromCart(item.productId)}
                    >
                      حذف محصول
                    </button>
                    <p className="cart-product-price">
                      {(product.price * item.quantity).toLocaleString()} تومان
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </section>

        {/* خلاصه سفارش */}
        <aside className="cart-summary">

          <h2>خلاصه سفارش</h2>

          <div className="summary-row">
            <span>تعداد کالاها</span>
            <span>
              {items.reduce((total, item) => total + item.quantity, 0)}
            </span>
          </div>

          <div className="summary-row">
            <span>جمع کل خرید</span>
            <span>
              {totalPrice.toLocaleString()} تومان
            </span>
          </div>

        </aside>

      </div>

    )}

  </div>
);

}