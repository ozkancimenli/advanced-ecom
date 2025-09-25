import { useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCategories, fetchProducts, queryKeys } from "../api/fakestore";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("cat") || undefined;
  const [category, setCategory] = useState<string | undefined>(initialCat);

  const { data: categories } = useQuery({ queryKey: queryKeys.categories, queryFn: fetchCategories });
  const { data: products, isLoading, isError } = useQuery({
    queryKey: queryKeys.products(category),
    queryFn: () => fetchProducts(category),
  });

  useEffect(() => {
    if (category) {
      setSearchParams({ cat: category }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }, [category, setSearchParams]);

  const options = useMemo(() => ["all", ...(categories ?? [])], [categories]);

  return (
    <section>
      <div className="toolbar">
        <label htmlFor="cat">Category</label>
        <select
          id="cat"
          value={category ?? "all"}
          onChange={(e) => {
            const val = e.target.value;
            setCategory(val === "all" ? undefined : val);
          }}
        >
          {options.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {isLoading && <p>Loading…</p>}
      {isError && <p>Failed to load products.</p>}

      <div className="grid">
        {products?.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
