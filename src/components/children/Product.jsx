const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

const Product = ({ product, children }) => {
  const price = Number(product.price);
  const discount = Number(product.sale_price);
  const onSale = product.sale_price != null && discount > 0 && discount < 100;
  const salePrice = price * (1 - discount / 100);

  return (
    <div className="product">
      {product.image_url && <img src={product.image_url} alt={product.product_name} />}
      <div className="product-toolbar">
        <h3>{product.product_name}&nbsp;</h3>
        <p className="product-price">
        {onSale ? (
          <>
            <s className="price-original">{formatPrice(price)}</s>{" "}
            <span className="price-sale">{formatPrice(salePrice)}</span>{" "}
            <span className="price-badge">-{discount}%</span>
          </>
        ) : (
          formatPrice(price)
        )}
      </p>
      </div>
      {children}
    </div>
  );
};

export default Product; 
