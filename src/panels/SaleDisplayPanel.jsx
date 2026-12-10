import { useEffect, useState } from "react";
import Product from "../components/children/Product";

const SaleDisplayPanel = ({ editable }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products?onSale=true")
      .then((res) => {
        if (!res.ok) throw new Error(`Sale request failed: ${res.status}`);
        return res.json();
      })
      .then(setProducts)
      .catch(console.error);
  }, []);

  return (
    <div className={editable ? "product-display-editable" : "product-display"}>
      <div className="product-grid">
        {products.length === 0 ? (
          <p>No items are on sale right now.</p>
        ) : (
          products.map((p) => <Product key={p.product_id} product={p} />)
        )}
      </div>
    </div>
  );
};

export default SaleDisplayPanel;