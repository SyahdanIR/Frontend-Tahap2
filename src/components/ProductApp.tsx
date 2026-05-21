import { useState, useEffect } from "react";
import { fetchProducts } from "../api/product";
function useDebounce<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value),delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export function ProductApp() {
    const [name, setName] = useState("");
    const [productData, setProductData] = useState<{ name: string; stock: number } | null >(null);
    const [loading, setLoading] = useState(false);

    const debounceProduct = useDebounce(name, 500);

    useEffect(() => {
        if (debounceProduct) {
            setLoading(true);
            fetchProducts(debounceProduct).then((data)=> setProductData(data)).finally(() => setLoading(false));
        }
    }, [debounceProduct]);
    return (
        <div>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            {loading && <p>Loading...</p>}
            {productData && <p>{productData.name} has {productData.stock} stock</p>}
        </div>
    )
}