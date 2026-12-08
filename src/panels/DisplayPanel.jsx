import { useEffect, useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import Product from "../components/children/Product";

const DisplayPanel = ({ data, onChange, editable}) => {
  const productIds = data?.productIds ?? [];
  const idsKey = productIds.join(",");
  const [products, setProducts] = useState([]);

  const url = editable ? "/api/products" : idsKey ? `/api/products?ids=${idsKey}` : null;

  useEffect(() => {
    if (!url) {
      setProducts([]);
      return;
    }
    fetch(url).then((res) => {
      if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
      return res.json();
    }).then(setProducts).catch(console.error);
  }, [url]);

  const selected = useMemo(() => {
    const byId = Object.fromEntries(products.map((p) => [p.product_id, p]));
    return productIds.map((id) => byId[id]).filter(Boolean);
  }, [products, idsKey]);

  const registry = useMemo(() => Object.fromEntries(
    products.filter((p) => !productIds.includes(p.product_id)).map((p) => [p.product_id, { title: p.product_name }])
  ), [products, idsKey]);

  const addProduct = (id) => onChange({ ...data, productIds: [...productIds, Number(id)] });
  const removeProduct = (id) => onChange({ ...data, productIds: productIds.filter((p) => p !== id) });

    if (!editable) {
        return (
            <div>
                <div className="product-display">
                  <div className="product-grid">
                    {selected.map((p) => <Product key={p.product_id} product={p} />)}
                  </div>
                </div>
            </div>
        );
    }


  return (
    <div className="product-display-editable">
      <SearchBar registry={registry} onSelect={addProduct} searchPrompt={"Search products..."}/>
      <div className="product-grid">
        {selected.map((p) => (
          <Product key={p.product_id} product={p}>
            <button onClick={() => removeProduct(p.product_id)}>Remove</button>
          </Product>
        ))}
      </div>
    </div>
  );
};

export default DisplayPanel;