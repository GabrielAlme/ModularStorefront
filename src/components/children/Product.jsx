const Product = ({ product, children }) => {
  return (
    <div className="product">
      {product.image_url && <img src={product.image_url} alt={product.product_name} />}
      <h3>{product.product_name}</h3>
      {children}
    </div>
  )
}

export default Product
