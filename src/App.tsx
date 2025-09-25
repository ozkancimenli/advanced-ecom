import { useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { selectCartCount } from "./features/cart/selectors";

export default function App() {
  const count = useSelector(selectCartCount);

  return (
    <BrowserRouter>
      <header className="header">
        <nav className="nav">
          <Link to="/" className="brand">Advanced Shop</Link>
          <div className="spacer" />
          <Link to="/cart" className="cart-link">
            Cart <span className="badge">{count}</span>
          </Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
