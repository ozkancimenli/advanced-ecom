import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartTotal,
  selectCartCount,
} from "../features/cart/selectors";
import { clearCart, removeFromCart, updateQuantity } from "../features/cart/cartSlice";
import { useState } from "react";

const FALLBACK = "https://via.placeholder.com/100?text=No+Image";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const [checkoutMsg, setCheckoutMsg] = useState("");

  const handleCheckout = () => {
  dispatch(clearCart());
  setCheckoutMsg("✅ Checkout complete! Your cart has been cleared.");
  setTimeout(() => setCheckoutMsg(""), 3500);
};


  return (
    <section>
      <h2>Your Cart</h2>
      {checkoutMsg && <div className="notice">{checkoutMsg}</div>}

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-row">
                <img
                  src={product.image}
                  alt={product.title}
                  onError={(e) => (e.currentTarget.src = FALLBACK)}
                />
                <div className="cart-info">
                  <h4>{product.title}</h4>
                  <p className="meta">${product.price.toFixed(2)}</p>

                  <label>
                    Qty:&nbsp;
                    <input
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(e) =>
                        dispatch(
                          updateQuantity({
                            id: product.id,
                            quantity: Number(e.target.value),
                          })
                        )
                      }
                      className="qty"
                    />
                  </label>
                </div>

                <button
                  className="btn-outline"
                  onClick={() => dispatch(removeFromCart(product.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="totals">
            <div>Total items: <strong>{count}</strong></div>
            <div>Total price: <strong>${total.toFixed(2)}</strong></div>
          </div>

          <button className="btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </>
      )}
    </section>
  );
}
