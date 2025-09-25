import { useDispatch } from "react-redux";
import type { Product } from "../types";
import { addToCart } from "../features/cart/cartSlice";
import { useState } from "react";

const FALLBACK = "https://via.placeholder.com/300x300?text=No+Image";

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch();
  const [imgSrc, setImgSrc] = useState(product.image);

  return (
    <article className="card">
      <img
        src={imgSrc}
        alt={product.title}
        onError={() => setImgSrc(FALLBACK)}
        loading="lazy"
      />
      <div className="card-body">
        <h3 className="title">{product.title}</h3>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="meta">Category: {product.category}</p>
        {product.rating && (
          <p className="meta">Rating: {product.rating.rate} ⭐ ({product.rating.count})</p>
        )}
        <p className="desc">{product.description}</p>

        <button
          className="btn"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
