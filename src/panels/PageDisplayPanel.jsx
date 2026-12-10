import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import Product from "../components/children/Product";
import { useSelectedProducts } from "../components/functions/useSelectedProducts";

const DEFAULT_PER_PAGE = 6;

const PageDisplayPanel = ({ data, onChange, editable }) => {
  const { selected, registry, addProduct, removeProduct } = useSelectedProducts(data, onChange, editable);
  const perPage = Math.min(50, Math.max(1, Number(data?.perPage) || DEFAULT_PER_PAGE));
  const [page, setPage] = useState(0);
  const [draftPerPage, setDraftPerPage] = useState(String(perPage));

  useEffect(() => {
    setDraftPerPage(String(perPage));
  }, [perPage]);

  const pageCount = Math.max(1, Math.ceil(selected.length / perPage));
  const current = Math.min(page, pageCount - 1);
  const items = selected.slice(current * perPage, current * perPage + perPage);

  const columns = Math.ceil(Math.sqrt(perPage));
  const rows = Math.ceil(perPage / columns);
  const gridStyle = {
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
  };

  const applyPerPage = () => {
    const value = Math.min(50, Math.max(1, Number(draftPerPage) || perPage));
    setDraftPerPage(String(value));
    setPage(0);
    onChange({ ...data, perPage: value });
  };

  const grid = (renderCard) => (
    <div className="paged-grid" style={gridStyle}>
      {items.map(renderCard)}
    </div>
  );

  const pager = pageCount > 1 && (
    <div className="paged-controls">
      <button disabled={current === 0} onClick={() => setPage(current - 1)}>‹</button>
      {Array.from({ length: pageCount }, (_, i) => (
        <button
          key={i}
          className={i === current ? "paged-number active" : "paged-number"}
          onClick={() => setPage(i)}
        >
          {i + 1}
        </button>
      ))}
      <button disabled={current === pageCount - 1} onClick={() => setPage(current + 1)}>›</button>
    </div>
  );

  if (!editable) {
    return (
      <div className="product-display">
        <div className="paged-display">
          {grid((p) => <Product key={p.product_id} product={p} />)}
          {pager}
        </div>
      </div>
    );
  }

  return (
    <div className="paged-display">
      <div className="paged-settings">
        <SearchBar registry={registry} onSelect={addProduct} searchPrompt="Search products..." />
        <label>
          Items per page
          <input
            type="number"
            min={1}
            max={50}
            value={draftPerPage}
            onChange={(e) => setDraftPerPage(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") applyPerPage(); }}
          />
        </label>
        <button onClick={applyPerPage} disabled={draftPerPage === String(perPage)}>Apply</button>
      </div>
      {grid((p) => (
        <Product key={p.product_id} product={p}>
          <button onClick={() => removeProduct(p.product_id)}>Remove</button>
        </Product>
      ))}
      {pager}
    </div>
  );
};

export default PageDisplayPanel;