import { useEffect, useRef, useState } from "react";
import SearchBar from "../components/SearchBar";
import Product from "../components/children/Product";
import { useSelectedProducts } from "../components/functions/useSelectedProducts";

const CarouselDisplayPanel = ({ data, onChange, editable }) => {
  const { selected, registry, addProduct, removeProduct } = useSelectedProducts(data, onChange, editable);
  const trackRef = useRef(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  const measure = () => {
  const track = trackRef.current;
  if (!track || track.clientWidth === 0) return;
  const total = Math.max(1, Math.ceil(track.scrollWidth / track.clientWidth));
  const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
  setPages(total);
  setPage(atEnd ? total - 1 : Math.round(track.scrollLeft / track.clientWidth));
};

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(measure, [selected.length]);

  const scrollToPage = (p) => {
    const track = trackRef.current;
    track.scrollTo({ left: p * track.clientWidth, behavior: "smooth" });
  };

  const carousel = (cards) => (
  <>
    <div className="carousel">
      {page > 0 && (
        <button className="carousel-arrow carousel-arrow-left" onClick={() => scrollToPage(page - 1)}>‹</button>
      )}
      <div className="carousel-track" ref={trackRef} onScroll={measure}>
        {cards}
      </div>
      {page < pages - 1 && (
        <button className="carousel-arrow carousel-arrow-right" onClick={() => scrollToPage(page + 1)}>›</button>
      )}
    </div>
    {pages > 1 && (
      <div className="carousel-dots">
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            className={i === page ? "carousel-dot active" : "carousel-dot"}
            onClick={() => scrollToPage(i)}
          />
        ))}
      </div>
    )}
  </>
);

if (!editable) {
  return (
    <div className="carousel-panel">
      {carousel(selected.map((p) => (
        <Product key={p.product_id} product={p} />
      )))}
    </div>
  );
}

return (
  <div className="carousel-panel-edit">
    <SearchBar registry={registry} onSelect={addProduct} searchPrompt="Search products..." />
    {carousel(selected.map((p) => (
      <Product key={p.product_id} product={p}>
        <button onClick={() => removeProduct(p.product_id)}>Remove</button>
      </Product>
    )))}
  </div>
);
};

export default CarouselDisplayPanel;